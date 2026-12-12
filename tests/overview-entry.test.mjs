import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {parse,compileScript} from '@vue/compiler-sfc';
import {createSSRApp} from 'vue';
import {renderToString} from '@vue/server-renderer';

test('empty and existing users enter the normal overview without the first-visit screen',async()=>{
 const directory=await mkdtemp(join(tmpdir(),'weiheng-overview-entry-'));
 const vueUrl=pathToFileURL(createRequire(import.meta.url).resolve('vue')).href;
 try{
  for(const relative of ['components/AppIcon','components/DataHint','components/SourcesNote','components/MacroCarousel','components/MotionNumber','components/OverviewDataCards','pages/OverviewPage']){
   const sourceUrl=new URL('../src/'+relative+'.vue',import.meta.url);
   const {descriptor}=parse(await readFile(sourceUrl,'utf8'));
   let code=compileScript(descriptor,{id:'overview-entry',inlineTemplate:true}).content;
   code=code.replace(/^import ['"][^'"]+\.css['"];?$/gm,'');
   code=code.replace(/from (["'])vue\1/g,'from '+JSON.stringify(vueUrl));
   code=code.replace(/(['"])(\.\.?\/[^'"]+)\1/g,(_match,_quote,path)=>JSON.stringify(path.endsWith('.vue')?pathToFileURL(join(directory,path.split('/').at(-1).replace('.vue','.mjs'))).href:new URL(path,sourceUrl).href));
   await writeFile(join(directory,relative.split('/').at(-1)+'.mjs'),code);
  }
  const {default:Overview}=await import(pathToFileURL(join(directory,'OverviewPage.mjs')).href);
  for(const profile of [{},{sex:'male',age:21,height:172,weight:63,activity:'light'}]){
   const html=await renderToString(createSSRApp(Overview,{profile,records:[],reports:[],recordCount:0,deferIntake:true}));
   for(const label of ['你的营养工作台','你的身体档案','已记录的营养摄入','能量参考','三大营养素'])assert.ok(html.includes(label),label);
   assert.doesNotMatch(html,/从这一餐开始|vb-first-steps|实拍示意/);
   if(!profile.age){assert.ok(html.includes('示例档案 175cm'));assert.ok(html.includes('活动系数 1.375'));assert.ok(html.includes('填写我的档案'));assert.ok(!html.includes('计算状态'));}
  }
 }finally{await rm(directory,{recursive:true,force:true});}
});
