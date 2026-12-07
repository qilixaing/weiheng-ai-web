<script setup>
import {computed,onBeforeUnmount,onMounted,ref,useId,watch} from 'vue';
import AppIcon from './AppIcon.vue';
import DataHint from './DataHint.vue';
import '../styles/liquid-carousel.css';
const props=defineProps({items:{type:Array,default:()=>[]},label:{type:String,required:true}});
const emit=defineEmits(['view-all']);
const root=ref(null),active=ref(0),direction=ref(1),bubble=ref(null),reduced=ref(false),manual=ref(false);
const uid=useId();
let hovered=false,focused=false,interval,resumeTimer,media,touch;
const visible=computed(()=>props.items.map((item,index)=>({item,index})).filter(({index})=>props.items.length<=3||[active.value,(active.value+1)%props.items.length,(active.value-1+props.items.length)%props.items.length].includes(index)));
const number=value=>value==null?'—':typeof value==='number'?new Intl.NumberFormat('zh-CN',{maximumFractionDigits:2}).format(value):value;
function stop(){clearInterval(interval);clearTimeout(resumeTimer);}
function start(){stop();if(!reduced.value&&!hovered&&!focused&&props.items.length>1)interval=setInterval(()=>go(active.value+1,false),4200);}
function resume(){stop();if(!hovered&&!focused)resumeTimer=setTimeout(start,1500);}
function go(index,isManual=true){if(!props.items.length)return;direction.value=index<active.value?-1:1;active.value=(index+props.items.length)%props.items.length;bubble.value=null;manual.value=isManual;if(isManual)start();}
function enter(){hovered=true;stop();}
function leave(){hovered=false;bubble.value=null;resume();}
function focusIn(){focused=true;stop();}
function focusOut(event){if(root.value?.contains(event.relatedTarget))return;focused=false;bubble.value=null;resume();}
function metricClick(index,event){if(event.detail===0||event.pointerType==='touch'||!window.matchMedia('(hover:hover)').matches)bubble.value=bubble.value===index?null:index;else bubble.value=index;}
function pointerBubble(index,event){if(event.pointerType!=='touch')bubble.value=index;}
function outside(event){if(!root.value?.contains(event.target))bubble.value=null;}
function touched(event){const p=event.changedTouches[0];touch={x:p.clientX,y:p.clientY};}
function swiped(event){if(!touch)return;const p=event.changedTouches[0],dx=p.clientX-touch.x,dy=p.clientY-touch.y;touch=null;if(Math.abs(dx)>=40&&Math.abs(dx)>Math.abs(dy))go(active.value+(dx<0?1:-1));}
function motion(){reduced.value=media.matches;start();}
watch(()=>props.items.length,()=>{if(active.value>=props.items.length)active.value=0;start();});
onMounted(()=>{media=window.matchMedia('(prefers-reduced-motion: reduce)');media.addEventListener('change',motion);motion();document.addEventListener('pointerdown',outside);});
onBeforeUnmount(()=>{stop();media?.removeEventListener('change',motion);document.removeEventListener('pointerdown',outside);});
</script>
<template>
 <section ref="root" class="vb-liquid-carousel" role="region" aria-roledescription="carousel" :aria-label="label" :class="{'is-reduced':reduced}" @mouseenter="enter" @mouseleave="leave" @focusin="focusIn" @focusout="focusOut" @keydown.left.prevent="go(active-1)" @keydown.right.prevent="go(active+1)" @keydown.esc="bubble=null" @click="!$event.target.closest('.lc-metric')&&(bubble=null)" @touchstart.passive="touched" @touchend.passive="swiped">
  <div class="lc-stage" :class="direction<0?'lc-backward':'lc-forward'">
   <article v-for="{item,index} in visible" :key="item.id" class="lc-card" :class="{'is-active':index===active,'is-before':index===(active-1+items.length)%items.length}" :aria-hidden="index===active?'false':'true'" :inert="index!==active" role="group" aria-roledescription="slide" :aria-label="`${index+1} / ${items.length} ${item.name}`">
    <header class="lc-heading"><span class="lc-icon"><AppIcon :name="item.icon||'leaf'" :size="22" /></span><h3>{{ item.name }}</h3><span v-if="item.rows" class="lc-count">{{ item.count }} 项</span><span v-else class="lc-kicker">{{ item.badge||'每日参考' }}</span></header>
    <slot :item="item" :index="index">
    <template v-if="!item.rows">
     <div class="lc-macro-body">
      <button type="button" class="lc-metric lc-value" :aria-label="`${item.name}每日 ${number(item.grams)} 克，查看来源`" :aria-describedby="bubble===index?`${uid}-tip-${index}`:undefined" @pointerenter="pointerBubble(index,$event)" @pointerleave="$event.pointerType!=='touch'&&(bubble=null)" @focus="$event.target.matches(':focus-visible')&&(bubble=index)" @blur="bubble=null" @click="metricClick(index,$event)"><strong class="lc-breathe">{{ number(item.grams) }}</strong><span>克 / 天</span></button>
      <button type="button" class="lc-metric lc-ring" :style="{'--lc-percent':`${item.percent||0}%`}" :aria-label="`${item.name}占能量 ${item.percent==null?'未匹配':item.percent+'%'}，查看来源`" :aria-describedby="bubble===index?`${uid}-tip-${index}`:undefined" @pointerenter="pointerBubble(index,$event)" @pointerleave="$event.pointerType!=='touch'&&(bubble=null)" @focus="$event.target.matches(':focus-visible')&&(bubble=index)" @blur="bubble=null" @click="metricClick(index,$event)"><span><strong>{{ item.percent==null?'—':item.percent+'%' }}</strong><small>供能占比</small></span></button>
     </div>
     <p class="lc-source">{{ item.source }}</p>
     <div v-if="bubble===index" :id="`${uid}-tip-${index}`" class="lc-tooltip" role="tooltip">{{ item.tooltip }}</div>
    </template>
    <template v-else><div class="lc-micro-values"><DataHint v-for="row in item.rows.slice(0,3)" :key="row.id" as="dl" class="lc-micro-row" tooltip-label="每日参考依据" :text="row.tooltip || `${row.name}：${row.value} ${row.unit} / 天 · ${row.kind}${row.note?' · '+row.note:''}`" :aria-label="`${row.name}每日参考依据`"><div><dt>{{ row.name }}<small>{{ row.kind }}</small></dt><dd><strong class="lc-breathe">{{ row.value }}</strong> <span>{{ row.unit }}</span></dd></div></DataHint></div><p v-if="!item.rows.length" class="lc-source">适用档案条件满足后显示参考值，未知值不填零。</p><button type="button" class="lc-view-all" @click="emit('view-all',item.id)">查看全部 <AppIcon name="arrow" :size="16" /></button></template>
    </slot>
   </article>
  </div>
  <div class="lc-controls"><button type="button" class="lc-arrow" aria-label="上一张营养卡片" :disabled="items.length<2" @click="go(active-1)"><AppIcon name="chevron" :size="18" class="lc-left" /></button><div class="lc-dots" aria-label="选择营养卡片"><button v-for="(item,index) in items" :key="item.id" type="button" :aria-label="`查看${item.name}`" :aria-current="index===active?'true':undefined" @click="go(index)"><i /></button></div><button type="button" class="lc-arrow" aria-label="下一张营养卡片" :disabled="items.length<2" @click="go(active+1)"><AppIcon name="chevron" :size="18" /></button></div>
  <span class="vb-sr-only" :aria-live="manual?'polite':'off'" aria-atomic="true">{{ items[active]?.name }}，第 {{ active+1 }} 张，共 {{ items.length }} 张</span>
 </section>
</template>
