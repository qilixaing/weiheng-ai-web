import test from 'node:test';
import assert from 'node:assert/strict';
import {recentConversations,recentConversationTime} from '../src/lib/recentConversations.js';
const thread=(id,createdAt,messages)=>({id,date:'2026-12-07',createdAt,messages});
const message=(role,content,createdAt)=>({role,content,createdAt});
test('recent conversations sort by latest activity, omit empty drafts and retain selection IDs without modifying history',()=>{
 const rows=[thread('older','2026-12-01T08:00:00Z',[message('user','  午餐  怎么搭配\n比较好？ ','2026-12-01T08:00:00Z'),message('assistant','建议','2026-12-07T09:00:00Z')]),thread('newer','2026-12-06T08:00:00Z',[message('user','维生素参考','2026-12-06T08:00:00Z')]),thread('empty','2026-12-07T10:00:00Z',[])];
 const before=JSON.stringify(rows),items=recentConversations(rows);
 assert.deepEqual(items.map(r=>r.id),['older','newer']);assert.equal(items[0].title,'午餐 怎么搭配 比较好？');assert.equal(items[0].updatedAt,'2026-12-07T09:00:00.000Z');assert.equal(JSON.stringify(rows),before);assert.equal(recentConversations(rows,1).length,1);
 assert.ok(!('messages' in items[0]),'sidebar receives metadata rather than a second message store');
});
test('attachment-only conversations, malformed timestamps and long titles remain usable',()=>{
 const items=recentConversations([null,thread('file','invalid',[{role:'user',content:'',attachments:[{name:'午餐照片.jpg'}]}]),thread('long','2026-12-07T08:00:00Z',[message('user','中'.repeat(100),'invalid')])]);
 assert.equal(items.find(r=>r.id==='file').title,'午餐照片.jpg');assert.equal(items.find(r=>r.id==='long').title.length,80);assert.equal(recentConversationTime('invalid'),'较早对话');assert.deepEqual(recentConversations(null),[]);
});
test('time labels distinguish today, yesterday and earlier conversations without UTC day shifts',()=>{
 const now=new Date(2026,11,7,12);assert.match(recentConversationTime(new Date(2026,11,7,8).toISOString(),now),/^今天 /);assert.match(recentConversationTime(new Date(2026,11,6,8).toISOString(),now),/^昨天 /);assert.ok(!recentConversationTime(new Date(2026,11,4,8).toISOString(),now).includes('今天'));
});

test('pinned conversations stay above newer activity and custom names do not change messages',()=>{
 const rows=[{...thread('pinned','2026-12-01T08:00:00Z',[message('user','原文','2026-12-01T08:00:00Z')]),title:'我的午餐',pinned:true},thread('latest','2026-12-07T08:00:00Z',[message('user','新问题','2026-12-07T08:00:00Z')])];
 assert.deepEqual(recentConversations(rows).map(r=>r.title),['我的午餐','新问题']);assert.equal(rows[0].messages[0].content,'原文');
});
