/** Viewport coordinates: flip at the edges and keep a gap from the pointer. */
export function tooltipPosition(point,size,viewport){
 const inset=12,gap=16,w=Math.min(size.width,Math.max(0,viewport.width-inset*2)),h=Math.min(size.height,Math.max(0,viewport.height-inset*2));
 const x=point.x+gap+w>viewport.width-inset?point.x-w-gap:point.x+gap;
 const above=point.y+gap+h>viewport.height-inset;
 const y=above?point.y-h-gap:point.y+gap;
 return {x:Math.round(Math.max(inset,Math.min(x,viewport.width-w-inset))),y:Math.round(Math.max(inset,Math.min(y,viewport.height-h-inset))),side:above?'above':'below'};
}

/** One visual layer for all existing accessible data tooltips and native titles.
 * Original Vue tooltip nodes stay in place for aria-describedby; no portal moves
 * Vue-owned DOM, no per-pointer Vue render, and no user content is parsed as HTML.
 */
export function installCursorTooltips(root,env={}){
 if(!root)return ()=>{};
 const doc=env.document||root.ownerDocument,win=env.window||doc.defaultView;
 const request=env.requestAnimationFrame||win.requestAnimationFrame.bind(win),cancel=env.cancelAnimationFrame||win.cancelAnimationFrame.bind(win);
 const Observer=env.MutationObserver||win.MutationObserver;
 const bubble=doc.createElement('div');bubble.className='vb-cursor-tooltip';bubble.id='vb-cursor-tooltip';bubble.hidden=true;bubble.setAttribute('aria-hidden','true');
 doc.body.append(bubble);root.classList.add('has-cursor-tooltips');
 let anchor=null,source=null,point=null,mode='pointer',frame=0,text='',size=null,native=null,disposed=false;
 const selector='[aria-describedby],.vb-data-hint,.lc-metric,.od-trend-point,.vb-energy-trend__point,[title]';
 function restoreNative(){
  if(!native)return;
  if(native.title!==null)native.anchor.setAttribute('title',native.title);
  if(native.node)native.anchor.append(native.node);
  if(native.described===null)native.anchor.removeAttribute('aria-describedby');else native.anchor.setAttribute('aria-describedby',native.described);
  native=null;bubble.removeAttribute('role');bubble.setAttribute('aria-hidden','true');
 }
 function hide(){cancel(frame);frame=0;anchor=source=point=null;size=null;text='';bubble.hidden=true;restoreNative();}
 function nativeTitle(target){
  const titled=target.closest?.('[title]');if(titled&&root.contains(titled)&&titled.getAttribute('title')?.trim())return {anchor:titled,title:titled.getAttribute('title'),node:null};
  for(let node=target;node&&node!==root;node=node.parentElement){const title=[...(node.children||[])].find(child=>child.tagName?.toLowerCase()==='title');if(title?.textContent?.trim())return {anchor:node,title:null,node:title};}
  return null;
 }
 function trigger(target){
  if(!target||!root.contains(target))return null;
  const candidate=target.closest?.(selector);if(candidate&&root.contains(candidate))return candidate;
  return nativeTitle(target)?.anchor||null;
 }
 function schedule(){if(!frame&&!disposed)frame=request(render);}
 function begin(target,event,kind){
  const next=trigger(target);if(!next){hide();return;}
  if(anchor!==next){hide();anchor=next;}
  mode=kind;point=kind==='pointer'&&Number.isFinite(event.clientX)&&Number.isFinite(event.clientY)?{x:event.clientX,y:event.clientY}:null;
  const title=nativeTitle(target);
  if(!native&&title?.anchor===anchor){
   native={...title,described:anchor.getAttribute('aria-describedby')};
   if(title.title!==null)anchor.removeAttribute('title');if(title.node)title.node.remove();
   anchor.setAttribute('aria-describedby',[native.described,bubble.id].filter(Boolean).join(' '));bubble.setAttribute('role','tooltip');bubble.removeAttribute('aria-hidden');
  }
  schedule();
 }
 function readSource(){
  const ids=(anchor.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean);
  for(const id of ids){const found=doc.getElementById(id);if(found&&found!==bubble&&found.getAttribute('role')==='tooltip'&&!found.closest('[inert],[aria-hidden="true"],[hidden]'))return found;}
  return null;
 }
 function contents(node){
  const lines=node.querySelector('.vb-data-hint__lines');if(lines)return lines.textContent;
  return [...node.childNodes].map(child=>child.nodeType===3?child.textContent:(child.innerText||child.textContent)).filter(Boolean).join('\n');
 }
 function render(){
  frame=0;if(!anchor||!root.contains(anchor)||anchor.closest('[inert],[aria-hidden="true"],[hidden]')){hide();return;}
  source=native?null:readSource();const nextText=native?(native.title??native.node.textContent):source?contents(source):'';
  if(!nextText?.trim()){bubble.hidden=true;return;}
  if(nextText!==text||!size){
   text=nextText;bubble.textContent=text;bubble.hidden=false;bubble.style.visibility='hidden';const rect=bubble.getBoundingClientRect();size={width:rect.width,height:rect.height};
  }
  const bounds=doc.documentElement,viewport={width:bounds.clientWidth||win.innerWidth,height:win.innerHeight};
  const rect=point?null:anchor.getBoundingClientRect(),origin=point||{x:rect.left+Math.min(rect.width/2,100),y:rect.bottom};
  const position=tooltipPosition(origin,size,viewport);
  bubble.style.transform=`translate3d(${position.x}px,${position.y}px,0)`;bubble.style.visibility='visible';bubble.dataset.side=position.side;bubble.dataset.mode=mode;bubble.hidden=false;
 }
 function over(event){if(event.pointerType!=='touch')begin(event.target,event,'pointer');}
 function move(event){if(event.pointerType==='touch')return;const next=trigger(event.target);if(next!==anchor)begin(event.target,event,'pointer');else{mode='pointer';point={x:event.clientX,y:event.clientY};schedule();}}
 function out(event){if(mode==='pointer'&&anchor&&!anchor.contains(event.relatedTarget))hide();}
 function focus(event){if(mode==='pointer'&&point&&anchor===trigger(event.target))schedule();else begin(event.target,event,'focus');}
 function blur(event){if(anchor&&!anchor.contains(event.relatedTarget))hide();}
 function click(event){if(event.pointerType==='touch'||!win.matchMedia('(hover:hover)').matches)begin(event.target,event,'touch');}
 function down(event){if(anchor&&!anchor.contains(event.target))hide();}
 function key(event){if(event.key==='Escape')hide();else if(event.key==='Tab'){mode='focus';point=null;}}
 function scroll(){if(mode==='focus'&&anchor?.contains(doc.activeElement))schedule();else hide();}
 const listeners=[[root,'pointerover',over],[root,'pointermove',move],[root,'pointerout',out],[root,'focusin',focus],[root,'focusout',blur],[root,'click',click],[doc,'pointerdown',down],[doc,'keydown',key],[doc,'scroll',scroll],[win,'resize',hide],[win,'blur',hide]];
 for(const [target,event,handler] of listeners)target.addEventListener(event,handler,{capture:true,passive:true});
 const observer=new Observer(()=>{if(anchor)schedule();});observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-describedby','aria-hidden','inert','hidden']});
 return ()=>{disposed=true;hide();observer.disconnect();for(const [target,event,handler] of listeners)target.removeEventListener(event,handler,true);root.classList.remove('has-cursor-tooltips');bubble.remove();};
}
