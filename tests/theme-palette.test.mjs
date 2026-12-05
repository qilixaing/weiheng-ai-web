import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const luminance=hex=>{const rgb=hex.replace('#','').match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;};
const contrast=(a,b)=>{const l=[luminance(a),luminance(b)].sort((x,y)=>y-x);return (l[0]+.05)/(l[1]+.05);};
test('theme text and primary controls retain readable contrast in light and dark palettes',async()=>{
 const css=await readFile(new URL('../src/styles/theme-palette.css',import.meta.url),'utf8');
 const light=css.split('.vb-app.vb-app[data-theme="dark"]')[0],dark=css.split('.vb-app.vb-app[data-theme="dark"]')[1].split('}')[0];
 const value=(block,name)=>block.match(new RegExp('--vb-'+name+':(#[a-f0-9]{6})'))[1];
 for(const name of ['ink','muted','faint']){assert.ok(contrast(value(light,name),'#e1f1f5')>=4.5,'light '+name);assert.ok(contrast(value(dark,name),'#213e38')>=4.5,'dark '+name);}
 for(const name of ['accent','accent-hover','accent-pressed']){assert.ok(contrast(value(light,name),'#ffffff')>=4.5,'light button '+name);assert.ok(contrast(value(dark,name),'#17382b')>=4.5,'dark button '+name);}
 assert.ok(contrast('#c1d8ca','#34594e')>=4.5,'sidebar secondary copy');
});
