import {onMounted,onBeforeUnmount,watch} from 'vue';

export function useWorkspaceMotion(active,content){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const pointer=matchMedia('(hover:hover) and (pointer:fine)');
 let frame=0,lit=null,transition=null,point=null;
 function reset(){
  cancelAnimationFrame(frame);
  frame=0;
  lit?.style.removeProperty('--light-x');
  lit?.style.removeProperty('--light-y');
  lit?.removeAttribute('data-glint');
  lit=null;
 }
 function paint(){
  frame=0;
  const next=point.target.closest?.('.vb-app :is(.vb-button,.vb-account-trigger,.vb-photo-button,.vb-chat-voice-button,.vb-simple-new,.vb-simple-starters button,.lc-card,.vb-glass,.vb-food-card,.vb-tier-card)');
  if(lit!==next)reset();
  if(!next||!next.isConnected||next.matches(':disabled'))return;
  const rect=next.getBoundingClientRect();
  lit=next;
  lit.style.setProperty('--light-x',Math.round(point.clientX-rect.left)+'px');
  lit.style.setProperty('--light-y',Math.round(point.clientY-rect.top)+'px');
  lit.setAttribute('data-glint','');
 }
 function move(e){
  if(!pointer.matches||reduced.matches||e.pointerType!=='mouse')return;
  point=e;
  if(!frame)frame=requestAnimationFrame(paint);
 }
 function stop(){reset();transition?.cancel();}
 watch(active,()=>{
  stop();
  const page=content.value;
  if(!page?.animate||reduced.matches||active.value==='backend')return;
  transition=page.animate([{opacity:.6,translate:'0 6px'},{opacity:1,translate:'none'}],
    {duration:210,easing:'cubic-bezier(.2,.75,.28,1)'});
 },{flush:'post'});
 onMounted(()=>{
  document.addEventListener('pointermove',move,{passive:true});
  document.addEventListener('scroll',reset,true);
  document.documentElement.addEventListener('pointerleave',reset);
  window.addEventListener('blur',reset);
  reduced.addEventListener('change',stop);
 });
 onBeforeUnmount(()=>{
  stop();
  document.removeEventListener('pointermove',move);
  document.removeEventListener('scroll',reset,true);
  document.documentElement.removeEventListener('pointerleave',reset);
  window.removeEventListener('blur',reset);
  reduced.removeEventListener('change',stop);
 });
}
