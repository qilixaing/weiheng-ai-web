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

/** Bounded local BM25 retrieval with exact terminology boosts and a rejection floor. */
export function retrieveNutritionKnowledge(question, { limit = 3 } = {}) {
  const query = normalized(question).slice(0, 600);
  const queryWords = [...new Set(tokens(String(question || '').slice(0, 600)))];
  if (!query || !queryWords.length) return [];
  const scores = corpus.map(({ passage, words, frequencies }) => {
    const matchedTerms = passage.terms.filter(term => {
      const key = normalized(term);
      if (key === 'ai' && !/摄入|营养|参考|膳食|rni|ear|ul/.test(query)) return false;
      return key.length > 1 && query.includes(key);
    });
    if (!matchedTerms.length) return null;
    let bm25 = 0;
    for (const word of queryWords) {
      const frequency = frequencies.get(word) || 0;
      if (!frequency) continue;
      const df = documentFrequency.get(word) || 0;
      const idf = Math.log(1 + (corpus.length - df + 0.5) / (df + 0.5));
      bm25 += idf * frequency * 2.2 / (frequency + 1.2 * (0.25 + 0.75 * words.length / averageLength));
    }
    const phraseScore = matchedTerms.reduce((sum, term) => sum + 4 + Math.min(normalized(term).length, 8) * 0.5, 0) + Math.max(0, matchedTerms.length - 1) * 10;
    return { passage, matchedTerms, score: bm25 + phraseScore };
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
