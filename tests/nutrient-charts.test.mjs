import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
import {parse,compileScript} from '@vue/compiler-sfc';
import {createSSRApp} from 'vue';
import {renderToString} from '@vue/server-renderer';
import {nutrientChartRows,nutrientChartGroups} from '../src/lib/nutrientCharts.js';
import {nutrientRows} from '../src/lib/intakeAnalysis.js';
import {applyAiEstimateToEntry} from '../src/lib/nutritionSnapshot.js';
const profile={sex:'male',age:25,height:175,weight:65,activity:'light'};

test('collapsible vitamin/mineral summaries retain each metric once, including unknown or future metrics',()=>{
 for(const section of ['维生素','矿物质']){
  const charts=nutrientChartRows(nutrientRows([],profile).filter(r=>r.section===section));
  const groups=nutrientChartGroups(charts,section),items=groups.flatMap(g=>g.items);
  assert.deepEqual(items.map(c=>c.id).sort(),charts.map(c=>c.id).sort());assert.ok(groups.every(g=>g.collapsible));assert.ok(items.every(c=>c.value===null));
  assert.ok(groups.length<charts.length);
 }
 const b=nutrientChartGroups(nutrientChartRows(nutrientRows([],profile).filter(r=>r.section==='维生素')),'维生素')[0];
 assert.equal(b.name,'B 族维生素');assert.deepEqual(b.items.map(c=>c.id),['b1','b2','b6','b12','folate']);
 const future={id:'future',value:null},groups=nutrientChartGroups([future],'维生素');assert.equal(groups[0].items[0],future);
 assert.equal(nutrientChartGroups([future],'主要营养')[0].collapsible,false);
});

test('nutrient charts distinguish unknown intake from recorded zero and keep scales per metric',()=>{
 const base={id:'energy',name:'热量',unit:'kcal',value:null,range:null,reference:{value:2000,unit:'kcal',kind:'个人估算'},ratio:null,complete:false};
 const unknown=nutrientChartRows([base])[0];assert.equal(unknown.mode,'reference');assert.equal(unknown.value,null);assert.equal(unknown.bars[0].width,null);assert.equal(unknown.bars[1].width,100);assert.match(unknown.accessible,/暂无数据/);
 const zero=nutrientChartRows([{...base,value:0,ratio:0,complete:true}])[0];assert.equal(zero.mode,'compare');assert.equal(zero.bars[0].width,0);assert.equal(zero.bars[0].text,'0 kcal');
 const over=nutrientChartRows([{...base,value:3000,ratio:1.5,complete:true}])[0];assert.equal(over.bars[0].width,100);assert.ok(over.bars[1].width<100);assert.equal(over.value,3000,'above-reference values are not clamped in the display');
});

test('non-comparable units, partial data and AI estimates use actual meal data instead of a misleading reference ratio',()=>{
 const entries=[{id:'known',foodId:'banana',name:'香蕉',grams:100,source:'catalogue',meal:'lunch',referenceConfirmed:true}];
 const rows=nutrientRows(entries,profile),vitE=nutrientChartRows(rows.filter(r=>r.id==='vitaminE'),entries)[0];assert.equal(vitE.mode,'meals');assert.ok(vitE.bars.every(b=>b.kind!=='reference'));assert.match(vitE.note,/口径不同/);
 const partialEntries=[...entries,{id:'unknown',foodId:null,name:'未知食物',grams:50,meal:'dinner',source:'manual'}],partial=nutrientChartRows(nutrientRows(partialEntries,profile).filter(r=>r.id==='protein'),partialEntries)[0];assert.equal(partial.mode,'meals');assert.equal(partial.status,'已知小计');assert.ok(partial.bars.some(b=>b.value===null&&b.width===null));
 const estimated=applyAiEstimateToEntry({id:'mock',name:'自动化模拟餐食',grams:100,foodId:null,source:'photo',meal:'breakfast',referenceConfirmed:true},{values:{energy:{value:123,unit:'kcal'}}});
 const estimate=nutrientChartRows(nutrientRows([estimated],profile).filter(r=>r.id==='energy'),[estimated])[0];assert.equal(estimate.value,123);assert.equal(estimate.status,'含 AI 估算');assert.equal(estimate.mode,'meals');assert.equal(estimate.bars[0].kind,'estimate');
 const water=nutrientChartRows(rows.filter(r=>r.id==='water'),entries)[0];assert.equal(water.mode,'meals');assert.equal(water.bars[0].label,'午餐');assert.ok(water.bars[0].value>0);
});

test('all four nutrient tabs render one accessible chart per metric with references and no fabricated empty intake',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'weiheng-metric-charts-')),vueUrl=pathToFileURL(createRequire(import.meta.url).resolve('vue')).href;
 try{
  for(const name of ['AppIcon','NutrientMetricCharts']){
   const source=new URL('../src/components/'+name+'.vue',import.meta.url),{descriptor}=parse(await readFile(source,'utf8'));
   let code=compileScript(descriptor,{id:'nutrient-charts-ui',inlineTemplate:true}).content.replace(/^import ['"][^'"]+\.css['"];?$/gm,'').replace(/from (["'])vue\1/g,'from '+JSON.stringify(vueUrl));
   code=code.replace(/(['"])(\.\.?\/[^'"]+)\1/g,(_m,_q,p)=>JSON.stringify(p.endsWith('.vue')?pathToFileURL(join(dir,p.split('/').at(-1).replace('.vue','.mjs'))).href:new URL(p,source).href));await writeFile(join(dir,name+'.mjs'),code);
  }
  const {default:Charts}=await import(pathToFileURL(join(dir,'NutrientMetricCharts.mjs')).href);
  for(const section of ['主要营养','维生素','矿物质','其他']){
   const rows=nutrientRows([],profile).filter(r=>r.section===section),html=await renderToString(createSSRApp(Charts,{rows,entries:[],section}));
   assert.equal((html.match(/data-nutrient=/g)||[]).length,rows.length);assert.equal((html.match(/role="img"/g)||[]).length,rows.length);assert.match(html,/暂无数据/);assert.match(html,/查看数值与依据/);for(const row of rows)assert.ok(html.includes('data-nutrient="'+row.id+'"'));
   if(['维生素','矿物质'].includes(section)){assert.match(html,/<details[^>]*data-nutrient-group=/);assert.doesNotMatch(html,/<details[^>]*\sopen(?:\s|>)/);assert.match(html,/展开详情/);assert.equal((html.match(/data-comparison=/g)||[]).length,rows.length);assert.match(html,/vb-nutrient-group__preview/);}
  }
 }finally{await rm(dir,{recursive:true,force:true});}
});

test('compact paired bars preserve comparison scale, zero, unknown and incompatible reference meanings',()=>{
 const base={id:'b1',name:'维生素 B₁',unit:'mg',value:0.7,range:null,complete:true,reference:{value:1.4,unit:'mg',kind:'RNI'},ratio:0.5};
 const paired=nutrientChartRows([base])[0];assert.deepEqual(paired.comparisonBars.map(b=>b.width),[50,100]);
 const zero=nutrientChartRows([{...base,value:0,ratio:0}])[0];assert.equal(zero.comparisonBars[0].width,0);
 const unknown=nutrientChartRows([{...base,value:null,ratio:null,complete:false}])[0];assert.equal(unknown.comparisonBars[0].width,null);assert.equal(unknown.comparisonBars[1].width,100);
 const incompatible=nutrientChartRows([{...base,id:'vitaminE',reference:{value:14,unit:'mg α-TE',kind:'AI'}}])[0];assert.ok(incompatible.comparisonBars.every(b=>b.width===null));assert.match(incompatible.comparisonBars[1].text,/14 mg α-TE/);assert.match(incompatible.comparisonNote,/口径不同/);
 const partial=nutrientChartRows([{...base,complete:false,ratio:null}])[0];assert.ok(partial.comparisonBars.every(b=>b.width===null));assert.match(partial.comparisonNote,/数据不完整/);
});
