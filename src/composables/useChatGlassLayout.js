import {onMounted,onBeforeUnmount,watch} from 'vue';
/** Reserve real toolbar sizes inside the scroll layer while letting text pass behind glass. */
export function useChatGlassLayout({root,header,composer,onResize=()=>{}}){
 let observer,frame,mounted=false,lastHeader=-1,lastComposer=-1;
 function measure(){
  frame=undefined;if(!mounted||!root.value)return;
  const top=Math.ceil(header.value?.getBoundingClientRect().height||0),bottom=Math.ceil(composer.value?.getBoundingClientRect().height||0);
  // Keep the last visible dimensions while the cached chat page is hidden.
  if(!top||!bottom)return;
  if(top===lastHeader&&bottom===lastComposer)return;
  lastHeader=top;lastComposer=bottom;
  root.value.style.setProperty('--vb-chat-header-height',top+'px');
  root.value.style.setProperty('--vb-chat-composer-height',bottom+'px');
  onResize();
 }
 function schedule(){if(mounted&&frame===undefined)frame=requestAnimationFrame(measure);}
 function observe(){observer?.disconnect();for(const element of [header.value,composer.value])if(element)observer?.observe(element);schedule();}
 watch([root,header,composer],observe,{flush:'post'});
 onMounted(()=>{mounted=true;if(typeof ResizeObserver!=='undefined')observer=new ResizeObserver(schedule);observe();window.addEventListener('resize',schedule,{passive:true});});
 onBeforeUnmount(()=>{mounted=false;observer?.disconnect();window.removeEventListener('resize',schedule);if(frame!==undefined)cancelAnimationFrame(frame);});
}
