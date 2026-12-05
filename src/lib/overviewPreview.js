// Render-only preview: never imported by persistence, account sync or AI requests.
export const OVERVIEW_EXAMPLE_PROFILE=Object.freeze({sex:'male',age:25,height:175,weight:65,activity:'light'});
export function overviewDisplayProfile(profile){
 const p=profile||{};
 const complete=['male','female'].includes(p.sex)&&['age','height','weight'].every(key=>p[key]!==''&&p[key]!=null&&Number.isFinite(Number(p[key])))&&['sedentary','light','moderate','heavy'].includes(p.activity);
 return complete?p:OVERVIEW_EXAMPLE_PROFILE;
}
