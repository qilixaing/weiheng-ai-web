import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
import {parse,compileScript} from '@vue/compiler-sfc';
import {createRenderer,h,ref,nextTick} from 'vue';
import {calculateNutrition} from '../src/lib/nutrition.js';
import {OVERVIEW_EXAMPLE_PROFILE} from '../src/lib/overviewPreview.js';
import {todayDate} from '../src/lib/foodNutrition.js';

test('overview carousel renders calculated preview without saving it, changes immediately after profile completion and supports manual/reduced-motion controls',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'weiheng-carousel-ui-'));
 const saved=Object.fromEntries(['window','document','localStorage','setInterval','clearInterval','setTimeout','clearTimeout'].map(k=>[k,globalThis[k]]));
 const vueUrl=pathToFileURL(createRequire(import.meta.url).resolve('vue')).href;
 const intervals=new Map(),timeouts=new Map(),media=[],listeners=new Map();let sequence=0,writes=0,app;
 try{
  globalThis.localStorage={setItem(){writes++;}};
  globalThis.document={addEventListener(k,f){listeners.set(k,f);},removeEventListener(k){listeners.delete(k);}};
  globalThis.window={matchMedia(query){const m={matches:false,addEventListener(_k,f){this.changed=f;},removeEventListener(){}};if(query.includes('reduced-motion'))media.push(m);return m;}};
  globalThis.setInterval=(fn,delay)=>{const id=++sequence;intervals.set(id,{fn,delay});return id;};globalThis.clearInterval=id=>intervals.delete(id);
  globalThis.setTimeout=(fn,delay)=>{const id=++sequence;timeouts.set(id,{fn,delay});return id;};globalThis.clearTimeout=id=>timeouts.delete(id);
  for(const relative of ['components/AppIcon','components/DataHint','components/SourcesNote','components/MacroCarousel','components/OverviewDataCards','pages/OverviewPage']){
   const source=new URL('../src/'+relative+'.vue',import.meta.url),{descriptor}=parse(await readFile(source,'utf8'));
   let code=compileScript(descriptor,{id:'carousel-test',inlineTemplate:true}).content.replace(/^import ['"][^'"]+\.css['"];?$/gm,'').replace(/from (["'])vue\1/g,'from '+JSON.stringify(vueUrl));
   code=code.replace(/(['"])(\.\.?\/[^'"]+)\1/g,(_m,_q,p)=>JSON.stringify(p.endsWith('.vue')?pathToFileURL(join(dir,p.split('/').at(-1).replace('.vue','.mjs'))).href:new URL(p,source).href));
   await writeFile(join(dir,relative.split('/').at(-1)+'.mjs'),code);
  }
  const {default:Overview}=await import(pathToFileURL(join(dir,'OverviewPage.mjs')).href);
  const node=(tag,text='')=>({tag,text,props:{},children:[],parent:null,contains(other){return this===other||this.children.some(c=>c.contains(other));},scrollIntoView(){},matches(){return false;}});
  const renderer=createRenderer({createElement:tag=>node(tag),createText:t=>node('#text',t),createComment:t=>node('#comment',t),setText:(el,t)=>el.text=t,setElementText:(el,t)=>{el.text=t;el.children=[];},parentNode:el=>el.parent,nextSibling:el=>el.parent?.children[el.parent.children.indexOf(el)+1]||null,patchProp:(el,k,_o,v)=>el.props[k]=v,insert(el,parent,anchor){if(el.parent){const i=el.parent.children.indexOf(el);if(i>=0)el.parent.children.splice(i,1);}el.parent=parent;const i=parent.children.indexOf(anchor);if(i<0)parent.children.push(el);else parent.children.splice(i,0,el);},remove(el){if(el.parent){const i=el.parent.children.indexOf(el);if(i>=0)el.parent.children.splice(i,1);}}});
  const profile=ref({}),records=ref([]),root=node('root');app=renderer.createApp({render:()=>h(Overview,{profile:profile.value,records:records.value,reports:[],recordCount:records.value.length,deferIntake:true})});app.mount(root);await nextTick();
  const all=el=>[el,...el.children.flatMap(all)],text=el=>el.text+el.children.map(text).join('');
  const carousel=()=>all(root).find(el=>el.props['aria-label']==='三大营养素每日参考');
  const current=()=>all(carousel()).find(el=>el.tag==='article'&&el.props['aria-hidden']==='false');
  const button=label=>all(carousel()).find(el=>el.tag==='button'&&el.props['aria-label']===label);
  const format=n=>new Intl.NumberFormat('zh-CN',{maximumFractionDigits:2}).format(n);
  const sample=calculateNutrition(OVERVIEW_EXAMPLE_PROFILE);assert.ok(text(root).includes('示例档案 175cm'));assert.ok(text(current()).includes(format(sample.macros[0].grams)));assert.equal(writes,0);assert.equal(Object.keys(profile.value).length,0);
  const profileHint=()=>all(root).find(el=>el.props['aria-label']==='身体档案参数');
  profileHint().props.onPointerenter({pointerType:'mouse'});await nextTick();
  assert.match(text(profileHint()),/年龄：25 岁\n身高：175 cm\n体重：65 kg\n活动水平：轻度活动/);
  profileHint().props.onPointerleave({pointerType:'mouse'});await nextTick();assert.ok(!all(profileHint()).some(n=>n.props.role==='tooltip'));
  const energy=all(root).find(el=>String(el.props.class).includes('od-ring-layout'));
  energy.props.onFocus({target:{matches:()=>true}});await nextTick();assert.ok(all(energy).some(n=>n.props.role==='tooltip'&&text(n).includes(format(sample.tdee))));
  profileHint().props.onFocus();await nextTick();assert.equal(all(root).filter(n=>n.props.role==='tooltip').length,1,'moving focus between hints never stacks overlapping bubbles');assert.ok(all(profileHint()).some(n=>n.props.role==='tooltip'));energy.props.onFocus();await nextTick();
  document.activeElement={matches:()=>true};profileHint().props.onPointerenter({pointerType:'mouse'});await nextTick();assert.ok(all(profileHint()).some(n=>n.props.role==='tooltip'),'entering another region hands the tooltip back to the mouse');delete document.activeElement;energy.props.onFocus();await nextTick();
  for(const handler of [energy.props.onKeydown].flat())handler({key:'Escape',stopPropagation(){},preventDefault(){}});await nextTick();assert.ok(!all(energy).some(n=>n.props.role==='tooltip'));
  energy.props.onClick({detail:1,pointerType:'touch'});await nextTick();assert.ok(all(energy).some(n=>n.props.role==='tooltip'));
  energy.props.onClick({detail:1,pointerType:'touch'});await nextTick();assert.ok(!all(energy).some(n=>n.props.role==='tooltip'));
  energy.props.onPointerdown({pointerType:'touch'});energy.props.onFocus({target:{matches:()=>false}});energy.props.onClick({detail:1,pointerType:'touch'});await nextTick();assert.ok(all(energy).some(n=>n.props.role==='tooltip'),'first tap remains open when the browser also focuses the target');
  energy.props.onPointerdown({pointerType:'touch'});energy.props.onClick({detail:1,pointerType:'touch'});await nextTick();assert.ok(!all(energy).some(n=>n.props.role==='tooltip'));
  assert.ok(!all(root).some(n=>n.tag==='button'&&['暂停','播放'].includes(text(n))),'all carousel pause/play buttons are removed');
  assert.equal(carousel().props['aria-roledescription'],'carousel');assert.equal(all(carousel()).filter(n=>n.tag==='article'&&n.props['aria-hidden']==='false').length,1);assert.ok([...intervals.values()].every(t=>t.delay===4200));
  button('下一张营养卡片').props.onClick();await nextTick();assert.ok(text(current()).includes('脂肪'));
  const metric=all(current()).find(el=>el.tag==='button'&&String(el.props.class).includes('lc-value'));metric.props.onClick({detail:1,pointerType:'touch'});await nextTick();assert.ok(all(current()).some(n=>n.props.role==='tooltip'));metric.props.onClick({detail:1,pointerType:'touch'});await nextTick();assert.ok(!all(current()).some(n=>n.props.role==='tooltip'));
  carousel().props.onMouseenter();assert.equal(intervals.size,3);carousel().props.onMouseleave();assert.ok([...timeouts.values()].some(t=>t.delay===1500));
  const actual={sex:'female',age:35,height:160,weight:55,activity:'light'};profile.value=actual;await nextTick();assert.ok(!text(root).includes('示例档案 175cm'));assert.ok(text(current()).includes(format(calculateNutrition(actual).macros[1].grams)));assert.equal(writes,0);assert.deepEqual(profile.value,actual);
  profileHint().props.onPointerenter({pointerType:'mouse'});await nextTick();assert.match(text(profileHint()),/年龄：35 岁\n身高：160 cm\n体重：55 kg/);profileHint().props.onPointerleave({pointerType:'mouse'});
  for(const m of media){m.matches=true;m.changed();}await nextTick();assert.equal(intervals.size,0);button('下一张营养卡片').props.onClick();await nextTick();assert.ok(text(current()).includes('碳水化合物'));
  profile.value={};await nextTick();assert.ok(text(root).includes('示例档案 175cm'));assert.equal(writes,0);
  // A synthetic saved-food fixture verifies the SVG point UI without making an AI request.
  records.value=[{date:todayDate(),entries:[{id:'chart-test',foodId:'banana',name:'香蕉',grams:100,source:'catalogue',meal:'lunch',referenceConfirmed:true}]}];await nextTick();
  const reference=all(root).find(n=>n.props['aria-label']==='能量参考动态图表');all(reference).find(n=>n.props['aria-label']==='查看近 7 日摄入变化').props.onClick();await nextTick();
  const point=all(reference).find(n=>String(n.props.class).includes('od-trend-point'));assert.ok(point);assert.equal(point.tag,'g');assert.equal(point.props.tabindex,'0');
  const hit=point.children.find(n=>n.props.class==='od-trend-hit'),dot=point.children.find(n=>n.props.class==='od-trend-dot');
  assert.equal(Number(hit.props.r),20,'hover target covers the space around the dot');assert.equal(Number(dot.props.r),4,'the resting visual size stays unchanged');
  point.props.onPointerenter({pointerType:'mouse'});await nextTick();assert.ok(all(reference).some(n=>n.props.role==='tooltip'&&text(n).includes(todayDate())&&text(n).includes('kcal')));assert.ok(!all(reference).some(n=>n.tag==='title'));
  point.props.onPointerleave({pointerType:'mouse'});await nextTick();assert.ok(!all(reference).some(n=>n.props.role==='tooltip'));assert.equal(writes,0);
  point.props.onPointerdown();point.props.onFocus();point.props.onClick({pointerType:'touch',stopPropagation(){}});await nextTick();assert.ok(all(reference).some(n=>n.props.role==='tooltip'));point.props.onPointerdown();point.props.onClick({pointerType:'touch',stopPropagation(){}});await nextTick();assert.ok(!all(reference).some(n=>n.props.role==='tooltip'));
 }finally{app?.unmount();Object.assign(globalThis,saved);await rm(dir,{recursive:true,force:true});}
});
