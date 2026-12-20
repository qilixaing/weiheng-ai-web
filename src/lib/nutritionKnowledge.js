import { REFERENCES } from '../data/referenceRegistry.js';
import { KNOWLEDGE_EVIDENCE } from '../data/knowledgeEvidence.js';

const byId = new Map(REFERENCES.map(reference => [reference.id, reference]));
const normalized = value => String(value || '').toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, '');
const tokens = value => {
  const text = String(value || '').toLowerCase();
  const latin = text.match(/[a-z][a-z0-9-]*/g) || [];
  const chinese = text.match(/[\p{Script=Han}]+/gu) || [];
  return [...latin, ...chinese.flatMap(word => word.length < 2 ? [word] : [...word].slice(0, -1).map((char, i) => char + word[i + 1]))];
};
const corpus = KNOWLEDGE_EVIDENCE.map(passage => {
  const words = tokens([passage.title, ...passage.terms, passage.summary].join(' '));
  const frequencies = new Map();
  for (const word of words) frequencies.set(word, (frequencies.get(word) || 0) + 1);
  return { passage, words, frequencies };
});
const averageLength = corpus.reduce((sum, item) => sum + item.words.length, 0) / corpus.length;
const documentFrequency = new Map();
for (const item of corpus) for (const word of item.frequencies.keys()) documentFrequency.set(word, (documentFrequency.get(word) || 0) + 1);

// Match a topic AND its intent. Keep the user's actual words for citation details.
const intents = [
  ['diet-rule-1', /食堂|外卖|早餐|晚餐|午餐|午饭|晚饭|早饭/, /搭配|怎么搭|怎么选|吃什么|吃啥|点什么/],
  ['diet-rule-2', /减脂|减肥|控制体重/, /饭|吃|主食|饮食|运动/],
  ['diet-rule-3', /主食|米饭|馒头/, /换|替代|卖完|没了/],
  ['diet-rule-4', /鸡蛋|鸭蛋|禽蛋/, /吃几|吃多少|吃[一二两三四五六七八九十0-9]+个|怎么吃/],
  ['diet-rule-5', /食盐|太咸|口味重|用盐|少盐|减盐|吃盐|盐分|放盐/, /少吃|减少|减盐|少放|少盐|降盐|怎么|控制|摄入/],
  ['diet-rule-6', /夜宵|宵夜|晚自习|半夜|加餐/, /饿|吃啥|吃什么|怎么吃|能吃/],
  ['calcium-foods', /牛奶|喝奶|奶制品|乳制品|豆腐|豆浆|不吃奶/, /补钙|含钙|摄入钙|钙来源/],
  ['dri-ul-limit', /维生素[a-k]?|维[cde]|钙片|补充剂/, /多吃|吃多|过量|越多|上限|超量/],
];

function intentMatches(query) {
  const matches = new Map();
  for (const [id, topic, intent] of intents) {
    const a = query.match(topic), b = query.match(intent);
    if (a && b) matches.set(id, [...new Set([a[0], b[0]])]);
  }
  return matches;
}

/** Bounded local BM25 retrieval with exact terminology boosts and a rejection floor. */
export function retrieveNutritionKnowledge(question, { limit = 3 } = {}) {
  const query = normalized(question).slice(0, 600);
  const queryWords = [...new Set(tokens(String(question || '').slice(0, 600)))];
  if (!query || !queryWords.length) return [];
  const inferred = intentMatches(query);
  const scores = corpus.map(({ passage, words, frequencies }) => {
    const matchedTerms = passage.terms.filter(term => {
      const key = normalized(term);
      if (key === 'ai' && !/摄入|营养|参考|膳食|rni|ear|ul/.test(query)) return false;
      return key.length > 1 && query.includes(key);
    });
    const hints = inferred.get(passage.id);
    if (!matchedTerms.length && !hints) return null;
    let bm25 = 0;
    for (const word of queryWords) {
      const frequency = frequencies.get(word) || 0;
      if (!frequency) continue;
      const df = documentFrequency.get(word) || 0;
      const idf = Math.log(1 + (corpus.length - df + 0.5) / (df + 0.5));
      bm25 += idf * frequency * 2.2 / (frequency + 1.2 * (0.25 + 0.75 * words.length / averageLength));
    }
    const phraseScore = matchedTerms.reduce((sum, term) => sum + 4 + Math.min(normalized(term).length, 8) * 0.5, 0) + Math.max(0, matchedTerms.length - 1) * 10;
    return { passage, matchedTerms: matchedTerms.length ? matchedTerms : hints, score: bm25 + phraseScore + (hints ? 6 : 0) };
  }).filter(Boolean).filter(item => item.score >= 5.5).sort((a, b) => b.score - a.score || a.passage.id.localeCompare(b.passage.id));
  const sourceCounts = new Map();
  const results = [];
  for (const item of scores) {
    if (results.length >= Math.max(0, Math.min(5, Number(limit) || 0))) break;
    const count = sourceCounts.get(item.passage.referenceId) || 0;
    if (count >= 2) continue;
    const source = byId.get(item.passage.referenceId);
    if (!source) continue;
    sourceCounts.set(source.id, count + 1);
    results.push({ id: item.passage.id, title: item.passage.title, sourceTitle: source.title, version: source.version, url: source.url, summary: item.passage.summary, scope: item.passage.scope, matchedTerms: item.matchedTerms, rank: results.length + 1, kind: '本地整理摘要' });
  }
  return results;
}
