<script setup>
import {ref,nextTick,onMounted,onBeforeUnmount,watch} from 'vue';
import AppIcon from './AppIcon.vue';
import ModalShell from './ModalShell.vue';
import {recentConversationTime} from '../lib/recentConversations.js';
const props=defineProps({items:{type:Array,default:()=>[]},activeId:String,busy:Boolean});
const emit=defineEmits(['select','action']);
const menu=ref(null),menuPanel=ref(null),listPanel=ref(null),renameItem=ref(null),deleteItem=ref(null),renameText=ref(''),renameInput=ref(null);
let trigger=null;
function closeMenu(restore=false){menu.value=null;if(restore)trigger?.focus({preventScroll:true});}
async function openMenu(event,item){
 if(props.busy)return;trigger=event.currentTarget;
 const rect=trigger.getBoundingClientRect(),keyboard=event.type==='keydown'||event.type==='click'&&event.detail===0;
 menu.value={item,x:Math.max(10,Math.min(keyboard?rect.left:event.clientX,innerWidth-202)),y:Math.max(10,Math.min(keyboard?rect.bottom:event.clientY,innerHeight-190))};
 await nextTick();menuPanel.value?.querySelector('button')?.focus();
}
function dismiss(event){if(menu.value&&!menuPanel.value?.contains(event.target))closeMenu();}
function viewportChanged(){closeMenu();}
function menuKeys(event){
 if(event.key==='Escape'){event.preventDefault();closeMenu(true);return;}
 if(event.key==='Tab'){closeMenu();return;}
 const keys=['ArrowDown','ArrowUp','Home','End'];if(!keys.includes(event.key))return;event.preventDefault();
 const buttons=[...menuPanel.value.querySelectorAll('button')],index=buttons.indexOf(document.activeElement);
 buttons[event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();
}
async function choose(action){
 const item=menu.value?.item;closeMenu();if(!item)return;
 if(action==='rename'){renameText.value=item.title;renameItem.value=item;await nextTick();await nextTick();renameInput.value?.focus();renameInput.value?.select();}
 else if(action==='delete')deleteItem.value=item;
 else{emit('action',{id:item.id,action});trigger?.focus({preventScroll:true});}
}
function rename(){const title=renameText.value.trim();if(!title||!renameItem.value)return;emit('action',{id:renameItem.value.id,action:'rename',title});renameItem.value=null;}
function remove(){if(!deleteItem.value)return;emit('action',{id:deleteItem.value.id,action:'delete'});deleteItem.value=null;}
watch(()=>props.items.map(item=>item.id).join('|'),()=>{if(menu.value&&!props.items.some(item=>item.id===menu.value.item.id))closeMenu();if(renameItem.value&&!props.items.some(item=>item.id===renameItem.value.id))renameItem.value=null;if(deleteItem.value&&!props.items.some(item=>item.id===deleteItem.value.id))deleteItem.value=null;});
watch([renameItem,deleteItem],([renameValue,deleteValue],[oldRename,oldDelete])=>{if(!renameValue&&!deleteValue&&(oldRename||oldDelete))void nextTick(()=>{if(trigger?.isConnected)trigger.focus({preventScroll:true});else listPanel.value?.querySelector('button')?.focus({preventScroll:true});});});
onMounted(()=>{document.addEventListener('pointerdown',dismiss);window.addEventListener('resize',viewportChanged);document.addEventListener('scroll',viewportChanged,true);});
onBeforeUnmount(()=>{document.removeEventListener('pointerdown',dismiss);window.removeEventListener('resize',viewportChanged);document.removeEventListener('scroll',viewportChanged,true);});
</script>
<template>
 <section ref="listPanel" class="vb-recent-chats" aria-label="最近对话">
  <header><h2><AppIcon name="list" :size="15" />最近对话</h2><span v-if="items.length">{{ items.length }}</span></header>
  <ol v-if="items.length" class="vb-recent-chat-list">
   <li v-for="item in items" :key="item.id"><button type="button" :class="{'is-current':item.id===activeId}" :aria-current="item.id===activeId?'true':undefined" :aria-label="'继续对话：'+item.title" aria-haspopup="menu" :disabled="busy" @click="$emit('select',item.id)" @contextmenu.prevent="openMenu($event,item)" @keydown.shift.f10.prevent="openMenu($event,item)" @keydown.contextmenu.prevent="openMenu($event,item)"><span class="vb-recent-chat-title"><AppIcon v-if="item.pinned" name="pin" :size="12" />{{ item.title }}</span><time :datetime="item.updatedAt||undefined">{{ recentConversationTime(item.updatedAt) }}</time><i v-if="item.id===activeId" aria-hidden="true" /></button><button type="button" class="vb-recent-more" :aria-label="'对话操作：'+item.title" aria-haspopup="menu" :disabled="busy" @click.stop="openMenu($event,item)"><span aria-hidden="true">···</span></button></li>
  </ol>
  <p v-else class="vb-recent-chat-empty">开始聊天后，可在这里查看最近对话。</p>
 </section>
 <Teleport v-if="menu||renameItem||deleteItem" to=".vb-app">
  <div v-if="menu" ref="menuPanel" class="vb-recent-menu" role="menu" aria-label="对话操作" :style="{left:menu.x+'px',top:menu.y+'px'}" @keydown="menuKeys" @contextmenu.prevent>
   <button role="menuitem" type="button" @click="choose('rename')"><AppIcon name="edit" :size="16" />重命名</button>
   <button role="menuitem" type="button" @click="choose('pin')"><AppIcon name="pin" :size="16" />{{ menu.item.pinned?'取消置顶':'置顶' }}</button>
   <button role="menuitem" type="button" @click="choose('copy')"><AppIcon name="copy" :size="16" />复制对话</button>
   <button role="menuitem" type="button" class="is-danger" @click="choose('delete')"><AppIcon name="trash" :size="16" />删除</button>
  </div>
  <ModalShell v-if="renameItem" title="重命名对话" @close="renameItem=null"><form class="vb-recent-rename" @submit.prevent="rename"><label for="recent-conversation-name">对话名称</label><input id="recent-conversation-name" ref="renameInput" v-model="renameText" maxlength="80" autocomplete="off" /><div class="vb-reset-actions"><button type="button" class="vb-button vb-button-quiet" @click="renameItem=null">取消</button><button type="submit" class="vb-button vb-button-primary" :disabled="!renameText.trim()||busy">保存</button></div></form></ModalShell>
  <ModalShell v-if="deleteItem" title="删除这段对话？" @close="deleteItem=null"><p class="vb-recent-delete-title">{{ deleteItem.title }}</p><p>删除后无法恢复；登录账号的对话会同步删除，饮食记录不受影响。</p><div class="vb-reset-actions"><button type="button" class="vb-button vb-button-quiet" @click="deleteItem=null">取消</button><button type="button" class="vb-button vb-button-primary" :disabled="busy" @click="remove">删除对话</button></div></ModalShell>
 </Teleport>
</template>
<style scoped>
.vb-recent-chats{display:flex;flex-direction:column;height:100%;min-height:0;padding:14px 8px 8px;color:var(--vb-ink);border:1px solid var(--vb-liquid-edge,var(--vb-line));border-radius:18px;background:var(--vb-liquid-fill,var(--vb-surface));box-shadow:var(--vb-liquid-shadow);backdrop-filter:blur(16px) saturate(145%);-webkit-backdrop-filter:blur(16px) saturate(145%)}
.vb-recent-chats>header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 9px 10px;color:var(--vb-muted);flex:none}
.vb-recent-chats h2{display:flex;align-items:center;gap:8px;font-size:13px;line-height:1.5;font-weight:550;letter-spacing:.03em}
.vb-recent-chats>header>span{font-size:11px;font-variant-numeric:tabular-nums;opacity:.7}
.vb-recent-chat-list{display:grid;align-content:start;flex:1;gap:5px;list-style:none;margin:0;padding:2px;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--vb-sage) transparent;border:0;border-radius:12px;background:transparent}
.vb-recent-chat-list li{position:relative;min-width:0}
.vb-recent-chat-list button{position:relative;display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:54px;width:100%;padding:9px 11px;border:1px solid transparent;border-radius:11px;text-align:left;background:transparent;color:inherit;font:inherit;transition:background 180ms,border-color 180ms,box-shadow 180ms}
.vb-recent-chat-list button:not(:disabled):hover{background:var(--vb-accent-soft);border-color:var(--vb-line)}
.vb-recent-chat-list button.is-current{background:var(--vb-accent-soft);border-color:var(--vb-line);box-shadow:inset 2px 0 0 var(--vb-sage),inset 0 1px 0 rgba(255,255,255,.18)}
.vb-recent-chat-title{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:1.5;padding-right:20px}
.vb-recent-chat-list time{font-size:10px;color:var(--vb-muted);line-height:1.5}
.vb-recent-chat-list i{position:absolute;right:9px;top:17px;width:4px;height:4px;border-radius:50%;background:var(--vb-sage)}
.vb-recent-chat-list button:focus-visible{outline:2px solid var(--vb-sage);outline-offset:1px}
.vb-recent-chat-empty{margin:0 9px;font-size:12px;line-height:1.8;color:var(--vb-muted)}
@media(prefers-reduced-transparency:reduce){.vb-recent-chats{background:var(--vb-liquid-fallback,var(--vb-surface));backdrop-filter:none;-webkit-backdrop-filter:none}}
@media(prefers-reduced-motion:reduce){.vb-recent-chat-list button{transition:none}}
@media(forced-colors:active){.vb-recent-chats,.vb-recent-chat-list,.vb-recent-chat-list button{background:Canvas;color:CanvasText;border-color:CanvasText}.vb-recent-chat-list time{color:CanvasText}.vb-recent-chat-list button.is-current{outline:2px solid Highlight}}
.vb-recent-chat-title>svg{vertical-align:-2px;margin-right:5px;color:var(--vb-accent)}
.vb-recent-menu{position:fixed;z-index:240;width:192px;padding:6px;max-height:calc(100dvh - 20px);overflow:auto;border:1px solid rgba(223,245,234,.7);border-radius:15px;background:linear-gradient(135deg,rgba(232,249,242,.84),rgba(225,243,248,.75));color:#244b3e;box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 12px 35px rgba(19,51,39,.18);backdrop-filter:blur(22px) saturate(155%);-webkit-backdrop-filter:blur(22px) saturate(155%)}
.vb-recent-menu button{display:flex;align-items:center;gap:10px;width:100%;min-height:38px;padding:7px 10px;border:0;border-radius:9px;background:transparent;color:inherit;text-align:left;font-size:13px;transition:background 150ms}
.vb-recent-menu button:hover,.vb-recent-menu button:focus-visible{background:rgba(100,165,135,.17)}
.vb-recent-menu button.is-danger{color:#a44f43;border-top:1px solid rgba(84,131,111,.12);border-radius:0 0 9px 9px;margin-top:4px}
.vb-recent-rename{display:grid;gap:12px}.vb-recent-rename>label{color:var(--vb-muted);font-size:13px}.vb-recent-rename>input{width:100%;padding:11px 13px;border:1px solid var(--vb-line);border-radius:12px;background:var(--vb-input);color:var(--vb-ink);font:inherit}.vb-recent-delete-title{font-weight:600;margin-bottom:12px!important}
:global(.vb-app[data-theme="dark"] .vb-recent-menu){background:linear-gradient(135deg,rgba(29,62,49,.94),rgba(24,51,46,.88));color:#e2f3e9;border-color:rgba(190,225,208,.25)}
:global(.vb-app[data-theme="dark"] .vb-recent-menu .is-danger){color:#e5aaa1}
@media(prefers-reduced-transparency:reduce){.vb-recent-menu{background:#e7f3ed;backdrop-filter:none;-webkit-backdrop-filter:none}}
@media(prefers-reduced-motion:reduce){.vb-recent-menu button{transition:none}}
.vb-recent-chat-list .vb-recent-more{position:absolute;right:3px;top:6px;display:grid;place-items:center;min-height:40px;height:40px;width:28px;padding:0;color:var(--vb-muted);opacity:0;background:transparent;border:0;box-shadow:none;font-size:18px;letter-spacing:1px}
.vb-recent-chat-list li:hover .vb-recent-more,.vb-recent-chat-list li:focus-within .vb-recent-more{opacity:1}
.vb-recent-chat-list .vb-recent-more:hover{background:var(--vb-accent-soft)}
@media(hover:none),(pointer:coarse){.vb-recent-chat-list .vb-recent-more{opacity:1;min-width:40px;right:0}.vb-recent-chat-title{padding-right:30px}}
@media(max-width:1079px){.vb-recent-chat-list .vb-recent-more{opacity:1;min-width:40px;right:0}.vb-recent-chat-title{padding-right:30px}}
</style>
