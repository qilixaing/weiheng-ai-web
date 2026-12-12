import test from 'node:test';
import assert from 'node:assert/strict';
import {createChatScroll} from '../src/lib/chatScroll.js';

test('welcome starts at the top, allows scrolling, and follows the first actual reply',()=>{
 let empty=true, jump;
 const view={scrollHeight:850,clientHeight:500,scrollTop:350,classList:{contains:key=>empty && key==='is-empty'}};
 const chat=createChatScroll({viewport:()=>view,onChange:value=>jump=value});
 chat.layout(true);
 assert.equal(view.scrollTop,0);
 view.scrollTop=120;
 chat.onScroll();
 chat.layout();
 assert.equal(view.scrollTop,120);
 assert.equal(jump,false);
 empty=false;
 chat.layout();
 assert.equal(view.scrollTop,350);
});
