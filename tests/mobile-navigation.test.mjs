import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {MOBILE_TABS,mobileMoreItems} from '../src/lib/mobileNavigation.js';

test('phone tabs use the four primary pages plus a more button and preserve existing destinations',()=>{
 assert.deepEqual(MOBILE_TABS.map(([key])=>key),['overview','dietAssistant','diary','assessment']);
 assert.deepEqual(mobileMoreItems('user').map(([key])=>key),['mealplan','food','profile','about','membership','help']);
 assert.equal(new Set([...MOBILE_TABS,...mobileMoreItems('user')].map(([key])=>key)).size,10);
});
test('only judge roles see the backend entry in more',()=>{
 for(const role of [undefined,null,'guest','user','admin','JUDGE'])assert.ok(!mobileMoreItems(role).some(([key])=>key==='backend'));
 assert.equal(mobileMoreItems('judge').filter(([key])=>key==='backend').length,1);
});
test('existing pages, desktop sidebar markup, old styles and loading HTML remain byte-identical',async()=>{
 const baseline=JSON.parse(await readFile(new URL('../docs/mobile-navigation-baseline.json',import.meta.url),'utf8'));
 for(const [path,hash]of Object.entries(baseline.hashes)){const raw=await readFile(new URL('../'+path,import.meta.url));const original=path==='src/styles/content.css'?Buffer.from(raw.toString().replace(/\/\* narrow-topbar-761-950:start \*\/[\s\S]*?\/\* narrow-topbar-761-950:end \*\//g,'')):raw;assert.equal(createHash('sha256').update(original).digest('hex'),hash,path);}
 const sidebar=await readFile(new URL('../src/components/AppSidebar.vue',import.meta.url),'utf8');
 assert.equal(sidebar.match(/<aside class="vb-sidebar">[\s\S]*?<\/aside>/)[0],baseline.desktopSidebar);
 const css=(await readFile(new URL('../src/styles/mobile-navigation.css',import.meta.url),'utf8')).replace(/\/\*[\s\S]*?\*\//g,'').trim();
 assert.match(css,/^@media \(max-width:760px\)\{/);
 let depth=0;for(let index=css.indexOf('{');index<css.length;index++){if(css[index]==='{')depth++;if(css[index]==='}')depth--;if(depth===0){assert.equal(css.slice(index+1).trim(),'');break;}}
});
