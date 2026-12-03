// Existing destinations only. The server remains the authorization boundary.
export const MOBILE_TABS=[
 ['overview','概览','grid'],['dietAssistant','维衡 AI 助手','sparkles'],
 ['diary','饮食记录','list'],['assessment','营养分析','chart']
];
const MORE_ITEMS=[
 ['mealplan','膳食方案','bowl'],['food','食物浏览','apple'],
 ['profile','个人档案','person'],['about','关于','info'],
 ['membership','会员','person'],['help','帮助','info']
];
export function mobileMoreItems(role){
 return role==='judge'?[...MORE_ITEMS,['backend','后端管理','shield']]:MORE_ITEMS;
}
