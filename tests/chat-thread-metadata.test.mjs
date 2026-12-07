import test from 'node:test';import assert from 'node:assert/strict';
import {mergeChat,stampChat} from '../src/lib/chatSyncMerge.js';import {conversationCopyText} from '../src/lib/chatThreadMetadata.js';
const thread={id:'test-thread',date:'2026-12-07',createdAt:'2026-12-07T08:00:00Z',messages:[{id:'q1',role:'user',content:'今天吃了米饭',createdAt:'2026-12-07T08:00:00Z'},{id:'a1',role:'assistant',content:'请核对份量',createdAt:'2026-12-07T08:01:00Z'}]};
test('independent rename and pin changes merge across devices without losing messages or newer fields',()=>{
 const a={threads:[{...thread,title:'午餐记录',titleUpdatedAt:20}]},b={threads:[{...thread,pinned:true,pinUpdatedAt:30}]};
 for(const result of [mergeChat(a,b),mergeChat(b,a)]){assert.equal(result.threads[0].title,'午餐记录');assert.equal(result.threads[0].pinned,true);assert.equal(result.threads[0].messages.length,2);}
 const later=mergeChat(mergeChat(a,b),{threads:[{...thread,pinned:false,pinUpdatedAt:40}]});assert.equal(later.threads[0].pinned,false);assert.equal(later.threads[0].title,'午餐记录');
 const stamped=stampChat(a,{threads:[{...thread,title:'晚餐记录',titleUpdatedAt:50,pinned:true,pinUpdatedAt:60}]},60);assert.equal(stamped.threads[0].title,'晚餐记录');assert.equal(stamped.threads[0].pinUpdatedAt,60);
});
test('deleted conversation tombstones prevent stale devices from restoring a renamed or pinned thread',()=>{
 const removed={threads:[],deleted:{'test-thread':50}};for(const state of [mergeChat({threads:[thread]},removed),mergeChat(removed,{threads:[{...thread,title:'旧设备',titleUpdatedAt:90,pinned:true,pinUpdatedAt:90}]})])assert.equal(state.threads.length,0);
});
test('copy includes the complete text exchange and attachment names, rather than only the sidebar title',()=>{
 const value=conversationCopyText({...thread,title:'自定义名称',messages:[...thread.messages,{id:'q2',role:'user',content:'',attachments:[{name:'午餐照片.jpg'}]}]});assert.match(value,/我：\n今天吃了米饭/);assert.match(value,/维衡 AI：\n请核对份量/);assert.match(value,/附件：午餐照片.jpg/);assert.ok(!value.includes('自定义名称'));
});
