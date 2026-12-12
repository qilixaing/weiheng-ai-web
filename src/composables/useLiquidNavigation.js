import {dragLens} from './dragLens.js';
import {ref,watch,nextTick,onMounted,onBeforeUnmount} from 'vue';

// A single lens follows selection; real buttons retain focus, hit areas and semantics.
export function useLiquidNavigation(active,{media='(min-width:761px)',selector='.vb-nav-button.is-active',axis='y'}={}){
 const navRoot=ref(null),highlight=ref(null),liquidReady=ref(false);
 let optics;let motion=null,resizeObserver=null,frame=0,enabled,reduced,disposed=false;
 function place(animate=false){
  const nav=navRoot.value,layer=highlight.value;
  if(!nav||!layer||!enabled)return;
  if(optics){optics.measure();liquidReady.value=nav.classList.contains("vb-refracting");return;}
  if(!enabled.matches){motion?.cancel();motion=null;liquidReady.value=false;return;}
  const selected=nav.querySelector(selector);
  if(!selected){motion?.cancel();motion=null;liquidReady.value=false;return;}
  const navRect=nav.getBoundingClientRect(),target=selected.getBoundingClientRect();
  // Read the in-flight position before cancelling, including during rapid switching.
  const wasReady=liquidReady.value,previous=wasReady?layer.getBoundingClientRect():target;
  const navStyle=getComputedStyle(nav);
  const layoutWidth=navStyle.boxSizing==='border-box'?parseFloat(navStyle.width):nav.offsetWidth;
  const layoutHeight=navStyle.boxSizing==='border-box'?parseFloat(navStyle.height):nav.offsetHeight;
  const sx=navRect.width/layoutWidth||1,sy=navRect.height/layoutHeight||1;
  // Computed borders retain fractional device pixels; clientLeft rounds them.
  const borderX=parseFloat(navStyle.borderLeftWidth)||nav.clientLeft,borderY=parseFloat(navStyle.borderTopWidth)||nav.clientTop;
  const x=(target.left-navRect.left)/sx-borderX+nav.scrollLeft;
  const y=(target.top-navRect.top)/sy-borderY+nav.scrollTop;
  const fromX=(previous.left-navRect.left)/sx-borderX+nav.scrollLeft;
  const fromY=(previous.top-navRect.top)/sy-borderY+nav.scrollTop;
  const width=target.width/sx,height=target.height/sy,dx=x-fromX,dy=y-fromY;
  motion?.cancel();motion=null;
  const radius=getComputedStyle(selected).borderRadius;
  Object.assign(layer.style,{width:width+'px',height:height+'px',left:'0px',top:'0px',borderRadius:radius,transform:`translate3d(${x}px,${y}px,0)`});
  liquidReady.value=true;
  if(!animate||!wasReady||reduced.matches||Math.hypot(dx,dy)<.5||typeof layer.animate!=='function')return;
  const horizontal=axis==='x',distance=horizontal?dx:dy,size=horizontal?width:height;
  const stretch=1+Math.min(horizontal?size*.42:12,Math.abs(distance)*(horizontal?.26:.075))/size;
  const recoil=Math.sign(distance)*Math.min(2.5,Math.abs(distance)*.018);
  const transform=(px,py,scaleX=1,scaleY=1)=>`translate3d(${px}px,${py}px,0) scale(${scaleX},${scaleY})`;
  motion=layer.animate([
   {transform:transform(fromX,fromY,previous.width/sx/width,previous.height/sy/height),offset:0},
   {transform:transform(fromX+dx*.56-(horizontal?(stretch-1)*width/2:0),fromY+dy*.56+(horizontal?height*.045:0),horizontal?stretch:.97,horizontal?.91:stretch),offset:.44},
   {transform:transform(x+(horizontal?recoil:0),y+(horizontal?0:recoil),horizontal?.98:1.01,horizontal?1.01:.98),offset:.82},
   {transform:transform(x,y),offset:1}
  ],{duration:360,easing:horizontal?'cubic-bezier(.28,.45,.26,1)':'cubic-bezier(.22,.7,.26,1)',fill:'none'});
  motion.finished.catch(()=>{});
 }
 // Horizontal scrubbing previews the destination without changing the route.
 let drag=null,blockClick=false;
 function startDrag(event){
  if(optics||!event.isPrimary||event.button!==0||!liquidReady.value)return;
  blockClick=false;
  drag={id:event.pointerId,start:event.clientX,active:false};
 }
 function moveDrag(event){
  const root=navRoot.value,layer=highlight.value;
  if(!root||!layer||!drag||drag.id!==event.pointerId)return;
  if(!drag.active){
   if(Math.abs(event.clientX-drag.start)<7)return;
   root.setPointerCapture(event.pointerId);
   motion?.cancel();motion=null;
   drag.active=true;
   drag.buttons=Array.from(root.querySelectorAll('button'));
   drag.rect=root.getBoundingClientRect();
   drag.left=drag.buttons[0].getBoundingClientRect().left;
   drag.step=drag.buttons[1].getBoundingClientRect().left-drag.left;
   drag.width=drag.buttons[0].getBoundingClientRect().width;
  }
  const pos=Math.max(0,Math.min(drag.buttons.length-1,(event.clientX-drag.left-drag.width/2)/drag.step));
  drag.target=drag.buttons[Math.round(pos)];
  const expand=reduced.matches?0:drag.width*.04;
  const first=drag.buttons[0];
  layer.style.transform='translate3d('+(first.offsetLeft+pos*drag.step-expand)+'px,'+first.offsetTop+'px,0) scaleX('+(1+2*expand/drag.width)+')';
 }
 function endDrag(event){
  if(!drag||event.pointerId!==drag.id)return;
  const current=drag;drag=null;
  if(!current.active)return;
  blockClick=true;
  const rect=current.rect;
  if(event.type==='pointerup' && event.clientY>=rect.top-16 && event.clientY<=rect.bottom+16
   && event.clientX>=rect.left-12 && event.clientX<=rect.right+12){
   current.target.click();
  }
  nextTick(()=>{if(!disposed)place(true);});
 }
 const dragEvents={pointerdown:startDrag,pointermove:moveDrag,pointerup:endDrag,pointercancel:endDrag,lostpointercapture:endDrag,
  clickCapture(event){if(blockClick&&event.detail!==0){event.preventDefault();event.stopPropagation();blockClick=false;}}};
 function schedule(){if(drag?.active){drag=null;blockClick=true;}cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!disposed)place(false);});}
 function observe(){
  resizeObserver?.disconnect();optics?.dispose();optics=null;
  const nav=navRoot.value;
  drag=null;
  if(!nav){liquidReady.value=false;return;}
  if(typeof Path2D!=="undefined" && window.PointerEvent)optics=dragLens(nav,axis==="x",reduced);
  resizeObserver?.observe(nav);
  for(const item of nav.querySelectorAll('button'))resizeObserver?.observe(item);
  schedule();
 }
 watch(active,async()=>{await nextTick();if(!disposed)place(true);},{flush:'post'});
 // Phone navigation is mounted/unmounted when crossing the breakpoint.
 watch(navRoot,()=>{if(enabled)observe();},{flush:'post'});
 onMounted(()=>{
  enabled=matchMedia(media);reduced=matchMedia('(prefers-reduced-motion: reduce)');
  enabled.addEventListener('change',schedule);reduced.addEventListener('change',schedule);
  if(typeof ResizeObserver!=='undefined')resizeObserver=new ResizeObserver(schedule);
  observe();window.addEventListener('resize',schedule);place(false);
  document.fonts?.ready.then(()=>{if(!disposed)schedule();});
 });
 onBeforeUnmount(()=>{disposed=true;motion?.cancel();cancelAnimationFrame(frame);resizeObserver?.disconnect();optics?.dispose();optics=null;enabled?.removeEventListener('change',schedule);reduced?.removeEventListener('change',schedule);window.removeEventListener('resize',schedule);});
 return {navRoot,highlight,liquidReady,dragEvents};
}

