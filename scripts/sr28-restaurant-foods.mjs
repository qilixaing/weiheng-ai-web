const applebees = {
  '36000': ["APPLEBEE'S,9 OZ HOUSE SIRLOIN STEAK", '招牌西冷牛排（9 盎司）', '08', 'protein', 'Sirloin steak'],
  '36001': ["APPLEBEE'S,DOUBLE CRUNCH SHRIMP", '双重脆炸虾', '12', 'fish', 'Fried shrimp'],
  '36002': ["APPLEBEE'S,FRENCH FR", '炸薯条', '02', 'staples', 'French fries'],
  '36003': ["APPLEBEE'S,KRAFT,MACARONI & CHS,FROM KID'S MENU", '卡夫奶酪通心粉（儿童菜单）', '01', 'staples', 'Macaroni and cheese'],
  '36004': ["APPLEBEE'S,MOZZARELLA STKS", '马苏里拉奶酪条', '10', 'dairy', 'Mozzarella sticks'],
};

export function restaurantFood(id, description) {
  if (!Object.hasOwn(applebees, id)) return null;
  const [expected, family, category, group, wikipediaArticle] = applebees[id];
  if (description !== expected) throw new Error('Unexpected SR28 restaurant description for ' + id);
  return {
    name: 'Applebee’s · ' + family,
    aliases: [description.toLowerCase(), family],
    category, group, family, wikipediaArticle,
    subcategory: '餐厅食品 · Applebee’s',
    localization: '中文为餐厅菜品译名，完整 USDA 英文原名见来源。',
  };
}

export function matchesFamilyPrefix(prefix, description) {
  return prefix === 'APPLE'
    ? /^APPLE(?:S|SAUCE)?(?=[\s,(-]|$)/.test(description)
    : description.startsWith(prefix);
}
