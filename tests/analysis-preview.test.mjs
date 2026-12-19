import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
import {parse,compileScript} from '@vue/compiler-sfc';
import ts from 'typescript';
import {createRenderer,h,ref,nextTick} from 'vue';
import {OVERVIEW_EXAMPLE_PROFILE} from '../src/lib/overviewPreview.js';
import {nutrientRows} from '../src/lib/intakeAnalysis.js';
import {formatNutrient,todayDate,calculateIntake} from '../src/lib/foodNutrition.js';

test('analysis shares the render-only 175cm preview and available nutrient references, switching to completed profile without creating intake',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'weiheng-analysis-preview-')),savedStorage=globalThis.localStorage;
 const vueUrl=pathToFileURL(createRequire(import.meta.url).resolve('vue')).href;
 let app,writes=0;globalThis.localStorage={setItem(){writes++;}};
 try{
  for(const name of ['AppIcon','NutrientSummary','DailyIntakeChart','NutrientMetricCharts','IntakeAnalysis']){
   const source=new URL('../src/components/'+name+'.vue',import.meta.url),{descriptor}=parse(await readFile(source,'utf8'));
   let code=compileScript(descriptor,{id:'analysis-preview-test',inlineTemplate:true,templateOptions:{compilerOptions:{hoistStatic:false}}}).content.replace(/^import ['"][^'"]+\.css['"];?$/gm,'').replace(/from (["'])vue\1/g,'from '+JSON.stringify(vueUrl));
   code=code.replace(/(['"])(\.\.?\/[^'"]+)\1/g,(_m,_q,p)=>JSON.stringify(p.endsWith('.vue')?pathToFileURL(join(dir,p.split('/').at(-1).replace('.vue','.mjs'))).href:new URL(p,source).href));
   if(descriptor.scriptSetup?.lang==='ts')code=ts.transpileModule(code,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
   await writeFile(join(dir,name+'.mjs'),code);
  }
  const {default:Analysis}=await import(pathToFileURL(join(dir,'IntakeAnalysis.mjs')).href);
  const node=(tag,text='')=>({tag,text,props:{},children:[],parent:null});
  const renderer=createRenderer({createElement:tag=>node(tag),createText:t=>node('#text',t),createComment:t=>node('#comment',t),setText:(el,t)=>el.text=t,setElementText:(el,t)=>{el.text=t;el.children=[];},parentNode:el=>el.parent,nextSibling:el=>el.parent?.children[el.parent.children.indexOf(el)+1]||null,patchProp:(el,k,_o,v)=>el.props[k]=v,insert(el,parent,anchor){if(el.parent){const i=el.parent.children.indexOf(el);if(i>=0)el.parent.children.splice(i,1);}el.parent=parent;const i=parent.children.indexOf(anchor);if(i<0)parent.children.push(el);else parent.children.splice(i,0,el);},remove(el){if(el.parent){const i=el.parent.children.indexOf(el);if(i>=0)el.parent.children.splice(i,1);}}});
  const profile=ref({}),records=ref([]),root=node('root');let navigated;
  app=renderer.createApp({render:()=>h(Analysis,{profile:profile.value,records:records.value,reports:[],onNavigate:page=>navigated=page})});app.mount(root);await nextTick();
  const all=el=>[el,...el.children.flatMap(all)],text=el=>el.text+el.children.map(text).join('');
  const card=id=>all(root).find(n=>n.props['data-nutrient']===id),note=()=>all(root).find(n=>n.props['data-reference-profile']==='example');
  assert.match(text(note()),/175cm · 65kg · 男性 · 25 岁 · 轻度活动/);
  for(const [section,id] of [['主要营养','energy'],['维生素','b1'],['矿物质','calcium'],['其他','fiber']]){
   all(root).find(n=>n.tag==='button'&&text(n)===section).props.onClick();await nextTick();
   const expected=nutrientRows([],OVERVIEW_EXAMPLE_PROFILE).find(r=>r.id===id);
   if(expected.reference)assert.ok(text(card(id)).includes(formatNutrient(expected.reference.value)));else assert.ok(text(card(id)).includes('暂无适用参考'));
   assert.ok(text(card(id)).includes('—'));assert.doesNotMatch(text(card(id)),/暂无数据|尚无摄入数值/);
  }
  all(note()).find(n=>n.tag==='button').props.onClick();assert.equal(navigated,'profile');
  const actual={sex:'female',age:40,height:160,weight:55,activity:'moderate'};profile.value=actual;await nextTick();assert.equal(note(),undefined);
  all(root).find(n=>n.tag==='button'&&text(n)==='主要营养').props.onClick();await nextTick();const expected=nutrientRows([],actual).find(r=>r.id==='energy');assert.ok(text(card('energy')).includes(formatNutrient(expected.reference.value)));assert.ok(text(card('energy')).includes('—'));assert.doesNotMatch(text(card('energy')),/暂无数据|尚无摄入数值/);
  const entry={id:'test-record',foodId:'banana',name:'香蕉',grams:100,source:'catalogue',meal:'lunch',referenceConfirmed:true};records.value=[{date:todayDate(),entries:[entry]}];await nextTick();assert.ok(text(card('energy')).includes(formatNutrient(calculateIntake([entry]).totals.energy.value)));assert.deepEqual(records.value[0].entries,[entry]);
  profile.value={height:175};await nextTick();assert.ok(note());assert.deepEqual(profile.value,{height:175});assert.equal(writes,0);
 }finally{app?.unmount();globalThis.localStorage=savedStorage;await rm(dir,{recursive:true,force:true});}
});
