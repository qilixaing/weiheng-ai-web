export const CREDIT_COSTS = Object.freeze({chat:10,photo:30,plan:50});
export const DAILY_CREDITS = 200;
export const GUEST_DAILY_CREDITS = 30;
export const GUEST_PHOTO_TRIALS = 2;
export const JUDGE_DEMO_CREDITS = 3000;
export const MEMBER_TIERS = Object.freeze({
  basic:Object.freeze({label:'基础版',monthlyGrant:0,dailyClaim:DAILY_CREDITS,monthlyFen:0}),
  standard:Object.freeze({label:'标准版',monthlyGrant:3000,dailyClaim:0,monthlyFen:1500}),
  premium:Object.freeze({label:'高级版',monthlyGrant:10000,dailyClaim:0,monthlyFen:2000}),
});
export const CREDIT_FEATURES = Object.freeze({chat:'文字问答',photo:'照片识别',plan:'膳食方案'});
export const ANNUAL_PRICE_PERCENT = 80;
const billingPeriods = [{id:'month',label:'月会员',months:1,pricePercent:100},
  {id:'year',label:'年会员',months:12,pricePercent:ANNUAL_PRICE_PERCENT}];
export const MEMBERSHIP_PRODUCTS = Object.freeze(Object.entries(MEMBER_TIERS).flatMap(([tier, plan]) =>
  !plan.monthlyFen ? [] : billingPeriods.map(period => Object.freeze({
    id:tier+'-'+period.id,tier,period:period.id,months:period.months,
    label:plan.label+period.label,
    fen:Math.round(plan.monthlyFen*period.months*period.pricePercent/100),
  }))));
export const formatMembershipPrice = fen => '¥'+(fen/100).toLocaleString('zh-CN',{maximumFractionDigits:2});
export const CREDIT_REASONS = Object.freeze({...CREDIT_FEATURES,daily_claim:'每日领取',monthly_grant:'月度发放',refund:'失败退回',judge_demo:'评委演示积分',tier_demo:'演示切档',demo_topup:'演示充值',wechat_topup:'微信充值'});
