import test from 'node:test';
import assert from 'node:assert/strict';
import {tooltipPosition,installCursorTooltips} from '../src/lib/cursorTooltips.js';

test('cursor data boxes follow the pointer and flip/clamp at viewport edges',()=>{
 const viewport={width:375,height:812},size={width:300,height:130};
 assert.deepEqual(tooltipPosition({x:20,y:30},size,viewport),{x:36,y:46,side:'below'});
 const edge=tooltipPosition({x:370,y:800},size,viewport);assert.equal(edge.side,'above');assert.ok(edge.x>=12&&edge.x+size.width<=363);assert.ok(edge.y>=12&&edge.y+size.height<=800);
 const giant=tooltipPosition({x:0,y:0},{width:900,height:1200},viewport);assert.ok(giant.x>=12&&giant.y>=12);
});

class Target{
 constructor(){this.events=new Map();}
 addEventListener(k,fn){if(!this.events.has(k))this.events.set(k,new Set());this.events.get(k).add(fn);}
 removeEventListener(k,fn){this.events.get(k)?.delete(fn);}
 fire(k,event){for(const fn of this.events.get(k)||[])fn(event);}
}
class Element extends Target{
 constructor(tag='div',attributes={}){super();this.tagName=tag;this.nodeType=1;this.attributes=new Map(Object.entries(attributes));this.children=[];this.style={};this.dataset={};this.hidden=false;this._text='';this.className='';this.classList={add:name=>this.className+=' '+name,remove:name=>this.className=this.className.split(' ').filter(n=>n!==name).join(' ')};}
 set textContent(text){this._text=text;this.children=[];}get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
 get childNodes(){return this._text?[{nodeType:3,textContent:this._text},...this.children]:this.children;}
 set id(id){this.setAttribute('id',id);}get id(){return this.getAttribute('id');}
 getAttribute(k){return this.attributes.get(k)??null;}setAttribute(k,v){this.attributes.set(k,String(v));}removeAttribute(k){this.attributes.delete(k);}
 append(child){child.remove();this.children.push(child);child.parentElement=this;}remove(){if(this.parentElement){const siblings=this.parentElement.children;const i=siblings.indexOf(this);if(i>=0)siblings.splice(i,1);this.parentElement=null;}}
 contains(child){return this===child||this.children.some(c=>c.contains(child));}
 matches(selector){return selector.split(',').some(s=>{s=s.trim();if(s.startsWith('.'))return this.className.split(/\s+/).includes(s.slice(1));const match=s.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);if(match)return match[1]==='hidden'?this.hidden:match[2]===undefined?this.getAttribute(match[1])!==null:this.getAttribute(match[1])===match[2];return false;});}
 closest(selector){for(let n=this;n;n=n.parentElement)if(n.matches(selector))return n;return null;}
 querySelector(selector){for(const child of this.children){if(child.matches(selector))return child;const found=child.querySelector(selector);if(found)return found;}return null;}
 getBoundingClientRect(){return this.rect||{left:40,top:40,bottom:80,width:220,height:80};}
}
function environment(){
 const root=new Element(),body=new Element('body'),frames=new Map(),observers=[];let key=0;body.append(root);
 const document=new Target();document.body=body;document.documentElement={clientWidth:800};document.createElement=tag=>new Element(tag);document.getElementById=id=>{const find=n=>n.id===id?n:n.children.map(find).find(Boolean);return find(body);};
 const window=new Target();window.innerWidth=800;window.innerHeight=600;window.matchMedia=()=>({matches:true});
 const env={document,window,requestAnimationFrame:fn=>{const id=++key;frames.set(id,fn);return id;},cancelAnimationFrame:id=>frames.delete(id),MutationObserver:class{constructor(fn){this.callback=fn;observers.push(this);}observe(){}disconnect(){this.disconnected=true;}}};
 return {root,body,document,window,frames,observers,env,flush(){const pending=[...frames.values()];frames.clear();pending.forEach(fn=>fn());},bubble:()=>body.children.find(n=>n.className==='vb-cursor-tooltip')};
}
test('one floating layer coalesces pointer moves, updates data and hides immediately on leaving, scrolling or Escape',()=>{
 const e=environment(),anchor=new Element('div',{'aria-describedby':'value-tip'}),source=new Element('span',{id:'value-tip',role:'tooltip'});anchor.className='vb-data-hint';source.textContent='蛋白质：83.72 g';anchor.append(source);e.root.append(anchor);
 const stop=installCursorTooltips(e.root,e.env);e.root.fire('pointerover',{target:anchor,pointerType:'mouse',clientX:100,clientY:100});e.flush();assert.equal(e.bubble().hidden,false);assert.equal(e.bubble().textContent,source.textContent);assert.equal(e.bubble().style.transform,'translate3d(116px,116px,0)');
 for(let i=0;i<300;i++)e.root.fire('pointermove',{target:anchor,pointerType:'mouse',clientX:200,clientY:140});assert.equal(e.frames.size,1);e.flush();assert.equal(e.bubble().style.transform,'translate3d(216px,156px,0)');
 source.textContent='蛋白质：100 g';e.observers[0].callback();e.flush();assert.equal(e.bubble().textContent,'蛋白质：100 g');
 e.root.fire('pointerout',{relatedTarget:e.body});assert.equal(e.bubble().hidden,true);assert.equal(e.frames.size,0);
 e.root.fire('focusin',{target:anchor});e.flush();assert.equal(e.bubble().dataset.mode,'focus');e.document.activeElement=anchor;e.document.fire('scroll',{});e.flush();assert.equal(e.bubble().hidden,false,'automatic scroll to keyboard focus preserves the data');e.document.fire('keydown',{key:'Escape'});assert.equal(e.bubble().hidden,true);
 e.root.fire('pointerover',{target:anchor,pointerType:'mouse',clientX:10,clientY:10});e.flush();e.document.fire('scroll',{});assert.equal(e.bubble().hidden,true);
 stop();assert.equal(e.bubble(),undefined);assert.equal(e.observers[0].disconnected,true);assert.ok(!e.root.className.includes('has-cursor-tooltips'));
});
test('native title data uses the same layer without HTML parsing and restores descriptions on exit; touch remains usable',()=>{
 const e=environment(),anchor=new Element('div',{title:'注册 3 · AI 请求 4 <img src=x>', 'aria-describedby':'original-description'});e.root.append(anchor);const stop=installCursorTooltips(e.root,e.env);
 e.root.fire('pointerover',{target:anchor,pointerType:'mouse',clientX:780,clientY:580});e.flush();assert.equal(anchor.getAttribute('title'),null);assert.equal(e.bubble().getAttribute('role'),'tooltip');assert.equal(e.bubble().textContent,'注册 3 · AI 请求 4 <img src=x>');
 e.root.fire('pointerout',{relatedTarget:e.body});assert.equal(anchor.getAttribute('title'),'注册 3 · AI 请求 4 <img src=x>');assert.equal(anchor.getAttribute('aria-describedby'),'original-description');
 e.root.fire('click',{target:anchor,pointerType:'touch'});e.flush();assert.equal(e.bubble().dataset.mode,'touch');assert.equal(e.bubble().hidden,false);e.document.fire('pointerdown',{target:e.body});assert.equal(e.bubble().hidden,true);stop();
});
