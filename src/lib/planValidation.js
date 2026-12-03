import { ALL_FOODS, FOOD_BY_ID } from '../data/catalogue.js';
import { allowedMealFood, calculateMealCost, foodConflicts } from './mealConditions.js';

const check = (id, label, status, detail) => ({ id, label, status, detail });

/** Validate a proposed meal without trusting model text or treating missing prices as zero. */
export function validateMealPlan(items, conditions, { detailedIds = null } = {}) {
  const checks = [];
  const failures = [];
  const warnings = [];
  const add = (id, label, status, detail) => {
    checks.push(check(id, label, status, detail));
    if (status === 'fail') failures.push(detail);
    if (status === 'warn') warnings.push(detail);
  };
  if (!Array.isArray(items) || items.length < 1 || items.length > 8) {
    add('item_count', '食物条目', 'fail', '方案需包含 1–8 项食物。');
  } else {
    add('item_count', '食物条目', 'pass', `共 ${items.length} 项。`);
  }
  const list = Array.isArray(items) ? items : [];
  const ids = list.map(item => item?.foodId);
  const known = list.every(item => typeof item?.foodId === 'string' && !!FOOD_BY_ID[item.foodId] && (!detailedIds || detailedIds.has(item.foodId)));
  add('food_identity', '目录身份与详情读取', known ? 'pass' : 'fail', known ? '全部食物已从目录读取详情。' : '存在未检索并读取详情的食物 ID。');
  const gramsValid = list.every(item => typeof item?.grams === 'number' && Number.isFinite(item.grams) && item.grams >= 0.1 && item.grams <= 5000);
  add('grams', '可食部克数', gramsValid ? 'pass' : 'fail', gramsValid ? '每项均在 0.1–5000 克范围内。' : '存在无效克数，单项须在 0.1–5000 克。');
  const unique = new Set(ids).size === ids.length;
  add('duplicates', '重复条目', unique ? 'pass' : 'fail', unique ? '无重复食物。' : '同一食物 ID 重复出现，请合并份量。');
  const avoidHits = known ? list.flatMap(item => foodConflicts(FOOD_BY_ID[item.foodId], conditions.avoids).map(term => `${FOOD_BY_ID[item.foodId].name} 命中回避项“${term}”`)) : [];
  add('avoids', '回避项', avoidHits.length ? 'fail' : 'pass', avoidHits.length ? avoidHits.join('；') + '；目录不含完整配料与交叉污染信息。' : '未命中显式回避项；仍需人工核对配料与交叉污染。');
  const outside = conditions.onlyAvailable ? ids.filter(id => !conditions.availableFoods.some(item => item.foodId === id)) : [];
  add('availability', '仅用备选食物', outside.length ? 'fail' : 'pass', outside.length ? '包含备选范围外食物：' + outside.join('、') : conditions.onlyAvailable ? '均在用户备选范围内。' : '未限定可选食物；不能保证实际有售。');
  const totalGrams = gramsValid ? list.reduce((sum, item) => sum + item.grams, 0) : null;
  add('portion', '整餐份量', totalGrams !== null && totalGrams > 2500 ? 'warn' : 'pass', totalGrams !== null && totalGrams > 2500 ? '整餐超过 2500 克，可能是多人份，请核对。' : '未超过 2500 克提示阈值。');
  const missing = known ? list.flatMap(item => ['energy', 'protein', 'carbs', 'fat'].filter(id => typeof FOOD_BY_ID[item.foodId].nutrients?.[id] !== 'number').map(id => `${FOOD_BY_ID[item.foodId].name}：${id}`)) : [];
  add('nutrition', '营养缺失', missing.length ? 'warn' : 'pass', missing.length ? '缺失指标保持未知：' + missing.join('、') : '四项宏量营养素均有目录数值。');
  let cost = null;
  if (gramsValid && known) {
    cost = calculateMealCost(list, conditions);
    add('budget', '预算状态', cost.status === 'over_budget' ? 'fail' : cost.status === 'unknown' ? 'warn' : 'pass', cost.status === 'over_budget' ? `已录入价格估算 ¥${cost.total}，超过预算 ¥${cost.budget}。` : cost.status === 'unknown' ? '价格未录入完整，不能宣称预算内。' : cost.status === 'within_budget' ? '按已录入价格估算在预算内。' : '未设置预算。');
  } else add('budget', '预算状态', 'warn', '身份或克数无效，暂不能核算费用。');
  const valid = failures.length === 0;
  return {
    status: valid ? 'ready' : 'invalid', valid, checks,
    errors: failures, warnings,
    repairInstruction: valid ? '' : '请只在已读取详情的目录食物中重新选择或调整份量，避开显式回避项与备选范围限制，合并重复条目，并在已知价格下满足预算；不得编造价格、营养或食物 ID。',
    cost,
  };
}

/** Explain which user constraints leave no eligible catalogue candidate. */
export function diagnoseMealConstraints(conditions) {
  const candidates = input => ALL_FOODS.filter(food => !food.__summary && allowedMealFood(food, input)).length;
  const proposals = [
    ...(conditions.onlyAvailable ? [{ id:'expand_foods', label:'扩大可选食物范围', next:{...conditions,onlyAvailable:false} }] : []),
    ...(conditions.avoids.length ? [{ id:'review_avoids', label:'重新核对并调整回避项', next:{...conditions,avoids:[]} }] : []),
    ...(conditions.budget !== null ? [{ id:'review_budget', label:'重新核对预算或录入价格', next:{...conditions,budget:null} }] : []),
  ].slice(0,3);
  return {
    conflicts: [
      ...(conditions.onlyAvailable ? ['只从指定备选食物中选择'] : []),
      ...(conditions.avoids.length ? ['回避项：'+conditions.avoids.join('、')] : []),
      ...(conditions.budget !== null ? ['预算：¥'+conditions.budget+'；缺价不能判断预算内'] : []),
    ],
    suggestions: proposals.map(({id,label,next})=>({id,label,candidateCount:candidates(next),canFindCandidate:candidates(next)>0,solvability:'需要按新条件重解；有目录候选不等于一定能组成合规餐食'})),
  };
}
