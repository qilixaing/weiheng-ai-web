// Independent clocks keep a rename and a pin from different devices from overwriting each other.
export function chatThreadMetadata(thread={}){
 const clock=value=>Number.isFinite(Number(value))&&Number(value)>0?Number(value):0;
 return {title:typeof thread.title==='string'?thread.title.trim().slice(0,80):'',pinned:thread.pinned===true,titleUpdatedAt:clock(thread.titleUpdatedAt),pinUpdatedAt:clock(thread.pinUpdatedAt)};
}
export function mergeThreadMetadata(left={},right={}){
 const a=chatThreadMetadata(left),b=chatThreadMetadata(right);
 const title=b.titleUpdatedAt>a.titleUpdatedAt?b:b.titleUpdatedAt<a.titleUpdatedAt?a:(b.title||b.titleUpdatedAt?b:a);
 const pin=b.pinUpdatedAt>=a.pinUpdatedAt?b:a;
 return {title:title.title,titleUpdatedAt:title.titleUpdatedAt,pinned:pin.pinned,pinUpdatedAt:pin.pinUpdatedAt};
}
export function conversationCopyText(thread){
 return (thread?.messages||[]).map(message=>{
  const text=String(message.content||'').trim(),files=(message.attachments||[]).map(file=>'[附件：'+file.name+']').join('\n');
  return text||files?(message.role==='user'?'我':'维衡 AI')+'：\n'+[text,files].filter(Boolean).join('\n'):'';
 }).filter(Boolean).join('\n\n');
}
