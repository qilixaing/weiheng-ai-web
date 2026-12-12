import {renderer,layered} from './navOptics.js';

// Cache only navigation ink. Screen coordinates include any shell scaling or zoom.
function capture(canvas,buttons,box,dpr,dark){
 const ctx=canvas.getContext('2d');
 ctx.setTransform(dpr,0,0,dpr,-box.left*dpr,-box.top*dpr);
 ctx.clearRect(box.left,box.top,box.width,box.height);
 for(const button of buttons){
  const active=button.classList.contains('is-active');
  const color=active?(dark?'#94e6c6':'#226d55'):(dark?'#edfff9':'#203e35');
  ctx.fillStyle=ctx.strokeStyle=color;
  const svg=button.querySelector('svg'),icon=svg.getBoundingClientRect();
  ctx.save();
  ctx.translate(icon.left,icon.top);ctx.scale(icon.width/24,icon.height/24);
  ctx.lineWidth=1.6;ctx.lineCap=ctx.lineJoin='round';
  for(const path of svg.querySelectorAll('path'))ctx.stroke(new Path2D(path.getAttribute('d')));
  for(const c of svg.querySelectorAll('circle')){
   ctx.beginPath();ctx.arc(c.cx.baseVal.value,c.cy.baseVal.value,c.r.baseVal.value,0,2*Math.PI);ctx.fill();
  }
  ctx.restore();
  const label=button.querySelector('span'),style=getComputedStyle(label);
  const range=document.createRange();range.selectNodeContents(label);
  const rect=range.getBoundingClientRect();
  ctx.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
  if('letterSpacing' in ctx)ctx.letterSpacing=style.letterSpacing==='normal'?'0px':style.letterSpacing;
  ctx.textBaseline='middle';ctx.textAlign='center';
  ctx.fillText(label.textContent,rect.left+rect.width/2,rect.top+rect.height/2,rect.width+.5);
 }
}

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function spring(s,target,k,z,dt){
 s.v+=((target-s.x)*k-2*z*Math.sqrt(k)*s.v)*dt;
 s.x+=s.v*dt;
 if(Math.abs(target-s.x)<.001&&Math.abs(s.v)<.012){s.x=target;s.v=0;}
}

export function dragLens(nav,horizontal,reduced){
 const scene=document.createElement('canvas');
 let canvas,paint,frame=0,time=0,drag,block=false,points=[],target,unit,span,cross,box;
 const pos={x:0,v:0},lift={x:0,v:0};
 const buttons=[...nav.querySelectorAll('button')];
 const app=nav.closest('.vb-app');
 const forced=matchMedia('(forced-colors: active)');
 function create(simple){
  canvas?.remove();
  canvas=document.createElement('canvas');
  canvas.className='vb-optical-scene';
  canvas.setAttribute('aria-hidden','true');
  nav.append(canvas);
  if(simple)paint=layered(canvas,scene);
  else {
   try{paint=renderer(canvas,scene);}
   catch{create(true);return;}
   canvas.addEventListener('webglcontextlost',()=>{if(canvas.isConnected){create(true);measure();}},{once:true});
  }
 }
 function draw(){
  const p=clamp(lift.x,0,1),speed=Math.min(.09,Math.abs(pos.v)/unit*.006);
  const W=1.27*(horizontal?unit:span),H=1.23*(horizontal?span:unit);
  const width=(horizontal?unit-10:span-10)*(1-p)+W*p;
  const height=(horizontal?span-10:unit-10)*(1-p)+H*p;
  paint.draw(horizontal?pos.x:cross,horizontal?cross:pos.x,width*(horizontal?1+speed:1),height*(horizontal?1:1+speed),p,W,H);
 }
 function tick(now){
  frame=0;
  let dt=Math.min(.05,Math.max(0,(now-time)/1000));time=now;
  if(reduced.matches){pos.x=target;pos.v=lift.x=lift.v=0;}
  while(dt>0&&!reduced.matches){
   const step=Math.min(dt,1/240);
   spring(pos,target,400,.79,step);
   const held=drag?.held||drag?.moving;
   const goal=held?1:Math.min(.48,Math.abs(pos.v)/unit*.045);
   spring(lift,goal,held?420:275,.89,step);
   dt-=step;
  }
  draw();
  const goal=(drag?.held||drag?.moving)&&!reduced.matches?1:0;
  if(pos.x!==target||pos.v||lift.v||lift.x!==goal)
   frame=requestAnimationFrame(tick);
 }
 function wake(){
  if(!frame&&points.length){time=performance.now();frame=requestAnimationFrame(tick);}
 }
 function measure(){
  const rect=nav.getBoundingClientRect(),idx=buttons.findIndex(b=>b.classList.contains('is-active'));
  if(!rect.width||idx<0||forced.matches){
   cancelAnimationFrame(frame);frame=0;points=[];drag=null;
   nav.classList.remove('vb-refracting');return;
  }
  if(!canvas)create(false);
  nav.classList.add("vb-refracting");
  const css=getComputedStyle(nav);
  const sx=rect.width/nav.offsetWidth,sy=rect.height/nav.offsetHeight;
  const inset=Math.max(0,rect.left-nav.parentElement.getBoundingClientRect().left);
  const padX=horizontal?18:inset;
  const padY=22;
  const dpr=Math.min(3,window.devicePixelRatio||1);
  const width=Math.round((rect.width+2*padX)*dpr),height=Math.round((rect.height+2*padY)*dpr);
  const changed=width!==canvas.width||height!==canvas.height;
  if(changed){scene.width=canvas.width=width;scene.height=canvas.height=height;}
  Object.assign(canvas.style,{left:(-padX/sx-parseFloat(css.borderLeftWidth)+nav.scrollLeft)+'px',
   top:(-padY/sy-parseFloat(css.borderTopWidth)+nav.scrollTop)+'px',width:width/dpr/sx+'px',height:height/dpr/sy+'px'});
  box=canvas.getBoundingClientRect();
  const rects=buttons.map(b=>b.getBoundingClientRect());
  const initial=!points.length||changed;
  points=rects.map(b=>horizontal?b.left+b.width/2-box.left:b.top+b.height/2-box.top);
  unit=points[1]-points[0];
  span=horizontal?rect.height:Math.min(rects[0].width,(rect.width+2*inset-6)/1.27);
  cross=horizontal?rect.top+rect.height/2-box.top:rects[0].left+span/2-box.left;
  if(!drag?.moving)target=points[idx];
  if(initial){pos.x=target;pos.v=0;}
  const dark=app.dataset.theme==='dark';
  capture(scene,buttons,box,dpr,dark);
  paint.upload(dpr,dark);
  draw();

  if(pos.x!==target)wake();
 }
 const coord=e=>horizontal?e.clientX:e.clientY;
 function down(e){
  const button=e.target.closest('button');
  if(drag||!points.length||!button||!e.isPrimary||e.button!==0)return;
  block=false;
  const start=coord(e),bounds=canvas.getBoundingClientRect();
  const local=start-(horizontal?bounds.left:bounds.top);
  const held=Math.abs(local-pos.x)<=unit/2;
  drag={id:e.pointerId,start,held,origin:held?pos.x:local};
  button.setPointerCapture(e.pointerId);
  wake();
 }
 function move(e){
  if(!drag||drag.id!==e.pointerId)return;
  const delta=coord(e)-drag.start;
  if(!drag.moving&&Math.abs(delta)<4)return;
  drag.moving=true;
  pos.x=target=clamp(drag.origin+delta,points[0],points.at(-1));pos.v=0;wake();
 }
 function end(e){
  if(!drag||drag.id!==e.pointerId)return;
  if(e.type==="pointerup"&&drag.moving)move(e);
  const was=drag;drag=null;
  if(was.moving){
   block=true;
   const i=points.reduce((best,x,j)=>Math.abs(x-pos.x)<Math.abs(points[best]-pos.x)?j:best,0);
   if(e.type==='pointerup')buttons[i].click();
   target=points[buttons.findIndex(b=>b.classList.contains('is-active'))]??pos.x;
  }
  wake();
 }
 function click(e){if(block&&e.detail){e.preventDefault();e.stopImmediatePropagation();block=false;}}
 const events={pointerdown:down,pointermove:move,pointerup:end,pointercancel:end,lostpointercapture:end,click};
 for(const [name,fn] of Object.entries(events))nav.addEventListener(name,fn,true);
 const theme=new MutationObserver(measure);
 theme.observe(app,{attributes:true,attributeFilter:['data-theme']});
 forced.addEventListener('change',measure);
 return {measure,dispose(){
  cancelAnimationFrame(frame);theme.disconnect();forced.removeEventListener('change',measure);
  for(const [name,fn] of Object.entries(events))nav.removeEventListener(name,fn,true);
  nav.classList.remove('vb-refracting');paint?.dispose();canvas?.remove();
 }};
}
