let activeOutput;
export function speechSummary(value,limit=600){
 const text=String(value||'').replace(/```[\s\S]*?```/g,'').replace(/!?\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/<[^>]*>/g,'').replace(/\[\d+\]/g,'').replace(/^[\s#>*|\-]+/gm,'').replace(/[*_`|]/g,'').replace(/\s+/g,' ').trim();
 if(text.length<=limit)return text;const short=text.slice(0,limit),end=Math.max(short.lastIndexOf('。'),short.lastIndexOf('；'),short.lastIndexOf('. '));return(end>limit/2?short.slice(0,end+1):short)+'。摘要播报结束，完整内容请查看页面。';
}
export function createSpeechOutput({host=globalThis,onState=()=>{}}={}){
 let utterance=null,disposed=false;
 const supported=()=>!!host.speechSynthesis&&typeof host.SpeechSynthesisUtterance==='function';
 function stop(){const owned=utterance;utterance=null;if(owned){owned.onend=owned.onerror=null;if(activeOutput===api){host.speechSynthesis.cancel();activeOutput=null;}onState({speaking:false,error:''});}}
 function speak(text){
  if(disposed)return false;if(!supported()){onState({speaking:false,error:'当前浏览器不支持语音播报，请阅读文字摘要。'});return false;}
  const content=speechSummary(text);if(!content)return false;activeOutput?.stop();
  try{const current=new host.SpeechSynthesisUtterance(content);utterance=current;activeOutput=api;current.lang='zh-CN';current.rate=1;
   const voices=host.speechSynthesis.getVoices();current.voice=voices.find(v=>/^zh[-_]CN$/i.test(v.lang)&&v.localService)||voices.find(v=>/^zh/i.test(v.lang)&&v.localService)||voices.find(v=>/^zh/i.test(v.lang))||null;
   current.onend=()=>{if(utterance===current){utterance=null;if(activeOutput===api)activeOutput=null;onState({speaking:false,error:''});}};
   current.onerror=()=>{if(utterance===current){utterance=null;if(activeOutput===api)activeOutput=null;onState({speaking:false,error:'浏览器未能完成播报，可以重试或阅读文字摘要。'});}};
   onState({speaking:true,error:''});host.speechSynthesis.speak(current);return true;
  }catch{stop();onState({speaking:false,error:'语音播报暂时不可用，请阅读文字摘要。'});return false;}
 }
 const api={speak,stop,supported,dispose(){stop();disposed=true;}};return api;
}
export function stopSpeechOutput(){activeOutput?.stop();}
