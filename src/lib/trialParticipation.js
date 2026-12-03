const prefix='weiheng.trial.local.v1:';
const consentVersion=1;
const labels={record:'保存一天饮食记录',photo:'使用照片识别',plan:'使用膳食方案',feedback:'提交一条体验反馈'};
const countTarget={record:3,photo:1,plan:1,feedback:1};
const header=['匿名参与者编号','任务编号','任务说明','实际参与时间','设备及网络','是否独立完成','结果成功失败中断','实际用时秒未测留空','协助情况','操作体验1至5','解释清晰度1至5','问题与建议','是否同意用于脱敏汇总'];
const dayAt=value=>new Date(Date.parse(value)+8*3600000).toISOString().slice(0,10);
const localTime=value=>new Date(Date.parse(value)+8*3600000).toISOString().replace('Z','+08:00');
const escape=value=>'"'+String(value??'').replace(/^(?=[=+@\-\t\r])/,"'").replaceAll('"','""')+'"';

export function readTrial(storage,actor){
  try{
    const data=JSON.parse(storage.getItem(prefix+actor)||'null');
    return data?.version===consentVersion&&typeof data.id==='string'&&Array.isArray(data.events)?data:null;
  }catch{return null;}
}
export function enrollTrial(storage,actor,{consented,independent},now=new Date().toISOString()){
  if(consented!==true)throw Error('请先阅读并勾选自愿参与和同意脱敏汇总。');
  if(typeof independent!=='boolean')throw Error('请选择是否独立完成任务。');
  const existing=readTrial(storage,actor);
  if(existing)return existing;
  const data={version:consentVersion,id:'T-'+crypto.randomUUID(),startedAt:now,independent,events:[]};
  storage.setItem(prefix+actor,JSON.stringify(data));
  return data;
}
export function withdrawTrial(storage,actor){storage.removeItem(prefix+actor);}

export function saveTrialEvent(storage,actor,kind,{recordDate,feedback,now=new Date().toISOString()}={}){
  if(!Object.hasOwn(labels,kind))return null;
  const data=readTrial(storage,actor);
  if(!data)return null;
  const completed=data.events.filter(item=>item.kind===kind);
  if(kind==='record'&&(!/^\d{4}-\d{2}-\d{2}$/.test(recordDate||'')||recordDate<dayAt(data.startedAt)||recordDate>dayAt(now)||completed.some(item=>item.recordDate===recordDate)))return data;
  if(kind!=='feedback'&&completed.length>=countTarget[kind])return data;
  const text=kind==='feedback'?String(feedback??'').trim().slice(0,300):'';
  if(kind==='feedback'&&!text)throw Error('请填写实际体验反馈。');
  if(kind==='feedback')data.events=data.events.filter(item=>item.kind!==kind);
  data.events.push({kind,at:now,...(kind==='record'?{recordDate}:{}),...(text?{feedback:text}:{})});
  storage.setItem(prefix+actor,JSON.stringify(data));
  return data;
}
export function captureTrialEvent(actor,kind,details){
  if(typeof window==='undefined')return;
  try{saveTrialEvent(window.localStorage,actor,kind,details);}catch{ /* Trial storage must not block normal app actions. */ }
}
export function trialProgress(data) {
  return Object.entries(labels).map(([kind,label])=>({kind,label,total:countTarget[kind],done:data?.events.filter(item=>item.kind===kind).length||0}));
}
export function trialCsv(data){
  if(!data||!trialProgress(data).every(item=>item.done>=item.total))throw Error('请完成任务清单后再导出。');
  const rows=data.events.map(item=>[data.id,item.kind==='record'?'record-'+item.recordDate:item.kind,labels[item.kind],localTime(item.at),'',
    data.independent?'是':'否','成功','','','','',item.feedback||'','同意']);
  return '\uFEFF'+[header,...rows].map(row=>row.map(escape).join(',')).join('\r\n')+'\r\n';
}
