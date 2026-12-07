// Display metadata only: messages remain in the existing account-scoped chat store.
export function recentConversations(threads,limit=60){
 if(!Array.isArray(threads))return [];
 return threads.flatMap(thread=>{
  if(!thread||typeof thread.id!=='string'||!Array.isArray(thread.messages))return [];
  const first=thread.messages.find(message=>message?.role==='user'&&(message.content?.trim()||message.attachments?.length));
  if(!first)return [];
  const text=String(first.content||'').replace(/\s+/g,' ').trim();
  const title=(typeof thread.title==='string'&&thread.title.trim())||text||first.attachments?.[0]?.name||'附件对话';
  const dates=[thread.createdAt,...thread.messages.map(message=>message?.createdAt)].map(value=>Date.parse(value)).filter(Number.isFinite);
  const updatedAt=dates.length?new Date(Math.max(...dates)).toISOString():'';
  return [{id:thread.id,title:title.slice(0,80),pinned:thread.pinned===true,updatedAt,date:thread.date}];
 }).sort((a,b)=>Number(b.pinned)-Number(a.pinned)||b.updatedAt.localeCompare(a.updatedAt)||a.id.localeCompare(b.id)).slice(0,limit);
}
export function recentConversationTime(value,now=new Date()){
 const date=new Date(value);if(!value||Number.isNaN(date.getTime()))return '较早对话';
 const day=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime();
 const days=Math.round((day(now)-day(date))/86400000);
 const time=date.toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});
 if(days===0)return '今天 '+time;
 if(days===1)return '昨天 '+time;
 return date.toLocaleDateString('zh-CN',{...(date.getFullYear()!==now.getFullYear()?{year:'numeric'}:{}),month:'numeric',day:'numeric'});
}
