import {onMounted,onBeforeUnmount,watch} from 'vue';

// Desktop scrolls the document; the phone workspace scrolls .vb-main. Keep the
// same header in normal flow and derive anchor clearance from its actual size.
export function useStickyTopbar(topbar,mainShell,route){
 let mounted=false,disposed=false,observer=null,observed=null,host=null,frame=0,previous='',priority='';
 const property='--vb-sticky-topbar-height';
 function update(){
  frame=0;if(disposed)return;
  const header=topbar.value,height=Math.ceil(header?.getBoundingClientRect().height||0);
  const value=height+'px',style=document.documentElement.style;
  if(style.getPropertyValue(property)!==value)style.setProperty(property,value);
  header?.classList.toggle('is-scrolled',height>0&&(Math.max(0,window.scrollY||0)+Math.max(0,mainShell.value?.scrollTop||0)>4));
 }
 function schedule(){if(!frame&&!disposed)frame=requestAnimationFrame(update);}
 function connect(){
  if(!mounted||disposed)return;
  if(host!==mainShell.value){host?.removeEventListener('scroll',schedule);host=mainShell.value;host?.addEventListener('scroll',schedule,{passive:true});}
  if(observed!==topbar.value){if(observed)observer?.unobserve(observed);observed=topbar.value;if(observed)observer?.observe(observed);}
  update();
 }
 watch([topbar,mainShell,route],connect,{flush:'post'});
 onMounted(()=>{
  mounted=true;const style=document.documentElement.style;previous=style.getPropertyValue(property);priority=style.getPropertyPriority(property);
  if(typeof ResizeObserver!=='undefined')observer=new ResizeObserver(schedule);
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});connect();
 });
 onBeforeUnmount(()=>{
  disposed=true;cancelAnimationFrame(frame);observer?.disconnect();host?.removeEventListener('scroll',schedule);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);
  topbar.value?.classList.remove('is-scrolled');const style=document.documentElement.style;if(previous)style.setProperty(property,previous,priority);else style.removeProperty(property);
 });
}
