import test from 'node:test';
import assert from 'node:assert/strict';
import {startWorkspace} from '../workspace-loader.js';
function documentStub(){const events=new Map(),link={addEventListener(k,fn){events.set(k,fn);}},document={createElement:()=>link,head:{append(node){assert.equal(node,link);}}};return {document,events,link};}
test('content mounts only after its stylesheet loads, keeping the boot layer over unstyled content',async()=>{
 const {document,events,link}=documentStub();let mounted=0;
 const task=startWorkspace(document,()=>{mounted++;return 'ready';});await Promise.resolve();assert.equal(mounted,0);assert.equal(link.href,'/content-dist/vitabalance.css');
 events.get('load')();assert.equal(await task,'ready');assert.equal(mounted,1);
});
test('stylesheet failure does not reveal an unstyled workspace',async()=>{
 const {document,events}=documentStub();let mounted=false;const task=startWorkspace(document,()=>mounted=true);events.get('error')();await assert.rejects(task,/stylesheet/);assert.equal(mounted,false);
});
