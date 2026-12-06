import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
import {parse,compileScript} from '@vue/compiler-sfc';
import {transpileModule,ModuleKind,ScriptTarget} from 'typescript';
import {createSSRApp} from 'vue';
import {renderToString} from '@vue/server-renderer';
import {creditState,insufficientCredits} from '../src/lib/creditClient.js';

test('zero and insufficient credits show a membership action without blocking remaining guest photo trials',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'weiheng-credit-hint-')),saved=creditState.value;
 try{
  const source=new URL('../src/components/CreditCostHint.vue',import.meta.url);
  const {descriptor}=parse(await readFile(source,'utf8'));
  const vueUrl=pathToFileURL(createRequire(import.meta.url).resolve('vue')).href;
  let code=compileScript(descriptor,{id:'credit-hint-test',inlineTemplate:true}).content;
  code=code.replace(/from (["'])vue\1/g,'from '+JSON.stringify(vueUrl)).replace(/from (["'])\.\.\/lib\/creditClient\1/g,'from '+JSON.stringify(new URL('../src/lib/creditClient.js',import.meta.url).href));
  code=transpileModule(code,{compilerOptions:{module:ModuleKind.ESNext,target:ScriptTarget.ES2022}}).outputText;
  const file=join(dir,'hint.mjs');await writeFile(file,code);const {default:Hint}=await import(pathToFileURL(file).href);
  const render=async(kind,balance,remaining=0)=>{
   creditState.value={balance,guest:true,todayClaimable:true,guestPhotos:{remaining,limit:2,used:2-remaining}};
   const app=createSSRApp(Hint,{kind});app.provide('openMembership',()=>{});return renderToString(app);
  };
  for(const kind of ['chat','photo','plan']){
   const html=await render(kind,0);assert.match(html,/当前暂无积分/);assert.match(html,/可领取今日免费积分/);assert.match(html,/<button[^>]*>前往会员中心<\/button>/);
  }
  const trial=await render('photo',0,2);assert.match(trial,/本次消耗 0 分/);assert.match(trial,/前往会员中心/);assert.equal(insufficientCredits('photo'),false);
  assert.match(await render('plan',30),/当前积分不足以完成本次操作/);
  assert.doesNotMatch(await render('chat',200),/当前暂无积分|前往会员中心/);
 }finally{creditState.value=saved;await rm(dir,{recursive:true,force:true});}
});
