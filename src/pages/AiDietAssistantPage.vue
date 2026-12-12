<script setup lang="ts">
import { appStorage, accountUser, currentActor, chatSyncStatus, clearSyncedChat, syncChat } from '../lib/storageScope.js';
import { computed, nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue';
import AppIcon from '../components/AppIcon.vue';
import RecentConversations from '../components/RecentConversations.vue';
import SpeechPlayback from '../components/SpeechPlayback.vue';
import {stopSpeechOutput} from '../lib/speechOutput.js';
import CreditCostHint from '../components/CreditCostHint.vue';
import {currentCreditCost,insufficientCredits} from '../lib/creditClient';
import {createSpeechInput,appendSpeechDraft} from '../lib/speechInput.js';
import ChatMessageExport from '../components/ChatMessageExport.vue';
import SafeMarkdown from '../components/SafeMarkdown.js';
import {useChatScroll} from '../composables/useChatScroll';
import {useChatGlassLayout} from '../composables/useChatGlassLayout.js';
import ModalShell from '../components/ModalShell.vue';
import { aiStream } from '../lib/aiClient.js';
import { aiDisplayName } from '../lib/aiBranding.js';
import { appendPendingAssistantMessage } from '../lib/aiChatState.js';
import {requestedDocumentFormat} from '../lib/chatDocumentIntent.js';
import {selectChatThreads} from '../lib/chatSelection.js';
import {recentConversations} from '../lib/recentConversations.js';
import {chatThreadMetadata,conversationCopyText} from '../lib/chatThreadMetadata.js';
import { buildConversationMemory } from '../lib/chatMemory.js';
import { snapshotChatProfile } from '../lib/chatProfile.js';
import { isAppResetting } from '../lib/appDataReset.js';
import { prepareChatAttachment, saveChatAttachment, loadChatAttachment, deleteChatAttachment } from '../lib/chatAttachments';
import { uploadAccountImage } from '../lib/accountMedia.js';
import { CHAT_ATTACHMENT_ACCEPT, MAX_CHAT_ATTACHMENTS, MAX_HISTORY_ATTACHMENT_TEXT, MAX_HISTORY_IMAGES, chatFileKind } from '../lib/chatAttachmentRules.js';
import { todayDate, validDate } from '../lib/foodNutrition.js';
import type {
  AiLocalSource,
  AiWebSource,
  AiDietChatMessage,
  AiDietChatRequestMessage,
  AiDietChatStreamEvent,
  AiDietChatTargets,
  ChatAttachment,
  ChatAttachmentMeta,
  DailyRecord,
  NutritionTargets,
  NutritionProfile,
} from '../types/nutrition';

interface ChatThread {
  id: string;
  date: string;
  createdAt: string;
  messages: AiDietChatMessage[];
  title?: string;
  pinned?: boolean;
  titleUpdatedAt?: number;
  pinUpdatedAt?: number;
}

const props = withDefaults(defineProps<{
  active?: boolean;
  records: DailyRecord[];
  targets: NutritionTargets | null;
  profile: NutritionProfile | null;
  initialDate?: string;
}>(), {
  active: true,
  records: () => [],
  targets: null,
  profile: null,
  initialDate: '',
});

const emit=defineEmits(['propose-voice-record','cancel-voice-record']);
const STORAGE_KEY = 'weiheng.ai-diet-chat.v1';
const QUICK_QUESTIONS = [
  '分析今天已记录的营养摄入，并说明数据完整性。',
  '查看已记录食物的维生素和矿物质摄入情况，缺失数据请说明。',
  '解释我的营养参考值及其适用范围。',
  '根据饮食记录安排下一餐，先询问必要的就餐条件。',
];

function makeId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function normalizeWebSources(value: unknown): AiWebSource[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item): AiWebSource[] => {
    if (!item || typeof item !== 'object') return [];
    const source = item as Partial<AiWebSource>;
    try {
      const url = new URL(String(source.url || ''));
      if (!['https:', 'http:'].includes(url.protocol)) return [];
      return [{
        title: typeof source.title === 'string' ? source.title.slice(0, 180) : '网页来源',
        url: url.href,
        siteName: typeof source.siteName === 'string' ? source.siteName.slice(0, 100) : undefined,
        date: typeof source.date === 'string' ? source.date.slice(0, 40) : undefined,
      }];
    } catch { return []; }
  }).slice(0, 5);
}

function normalizeLocalSources(value: unknown): AiLocalSource[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item): AiLocalSource[] => {
    if (!item || typeof item !== 'object') return [];
    const source = item as Partial<AiLocalSource>;
    try {
      const url = new URL(String(source.url || ''));
      if (url.protocol !== 'https:' || typeof source.id !== 'string' || typeof source.title !== 'string') return [];
      return [{
        id: source.id.slice(0, 80), title: source.title.slice(0, 180),
        sourceTitle: typeof source.sourceTitle === 'string' ? source.sourceTitle.slice(0, 180) : undefined,
        version: typeof source.version === 'string' ? source.version.slice(0, 100) : '',
        url: url.href,
        summary: typeof source.summary === 'string' ? source.summary.slice(0, 1200) : '',
        kind: typeof source.kind === 'string' ? source.kind.slice(0, 40) : '本地整理摘要',
        matchedTerms: Array.isArray(source.matchedTerms) ? source.matchedTerms.filter((term): term is string => typeof term === 'string').slice(0, 8) : [],
        rank: typeof source.rank === 'number' ? source.rank : undefined,
      }];
    } catch { return []; }
  }).slice(0, 3);
}

function loadStoredState(): { threads: ChatThread[]; activeByDate: Record<string, string>; memoryEnabled: boolean; webSearchEnabled: boolean; deleted: Record<string,number> } {
  try {
    const parsed: unknown = JSON.parse(appStorage.getItem(STORAGE_KEY) || 'null');
    if (!parsed || typeof parsed !== 'object') return { threads: [], activeByDate: {}, memoryEnabled: true, webSearchEnabled: false, deleted: {} };
    const stored = parsed as { threads?: unknown; activeByDate?: unknown; memoryEnabled?: unknown; webSearchEnabled?: unknown; deleted?: unknown };
    const threads = Array.isArray(stored.threads) ? stored.threads.flatMap((item): ChatThread[] => {
      if (!item || typeof item !== 'object') return [];
      const thread = item as Partial<ChatThread>;
      if (typeof thread.id !== 'string' || !validDate(thread.date) || !Array.isArray(thread.messages)) return [];
      return [{
        ...chatThreadMetadata(thread),
        id: thread.id,
        date: thread.date,
        createdAt: typeof thread.createdAt === 'string' ? thread.createdAt : new Date().toISOString(),
        messages: thread.messages.filter((message): message is AiDietChatMessage => Boolean(
          message && typeof message === 'object'
          && ['user', 'assistant'].includes((message as AiDietChatMessage).role)
          && typeof (message as AiDietChatMessage).content === 'string',
        )).map((message) => ({
          ...message,
          status: message.status === 'sending' ? 'failed' : message.status,
          error: message.status === 'sending' ? '页面刷新时请求中断。点击重试可继续这条问题。' : message.error,
          webSearch: typeof message.webSearch === 'boolean' ? message.webSearch : undefined,
          webSearchStatus: typeof message.webSearchStatus === 'string' ? message.webSearchStatus.slice(0, 80) : undefined,
          webSearchWarning: typeof message.webSearchWarning === 'string' ? message.webSearchWarning.slice(0, 160) : undefined,
          webSources: normalizeWebSources(message.webSources),
          localSources: normalizeLocalSources(message.localSources),
        })),
      }];
    }) : [];
    const activeByDate = stored.activeByDate && typeof stored.activeByDate === 'object'
      ? Object.fromEntries(Object.entries(stored.activeByDate as Record<string, unknown>).filter(([date, id]) => validDate(date) && typeof id === 'string'))
      : {};
    const deleted:Record<string,number>=stored.deleted&&typeof stored.deleted==='object'?Object.fromEntries(Object.entries(stored.deleted).filter(([id,time])=>id.length<=120&&Number.isFinite(time)&&Number(time)>0)):{};
    return { deleted, threads: threads.filter(thread=>!deleted[thread.id]).slice(-60), activeByDate: activeByDate as Record<string, string>, memoryEnabled: stored.memoryEnabled !== false, webSearchEnabled: stored.webSearchEnabled === true };
  } catch {
    return { threads: [], activeByDate: {}, memoryEnabled: true, webSearchEnabled: false, deleted: {} };
  }
}

const stored = loadStoredState();
const threads = ref<ChatThread[]>(stored.threads);
const deletedThreads=ref<Record<string,number>>(stored.deleted);
const activeByDate = ref<Record<string, string>>(selectChatThreads(stored,stored.activeByDate));
const explicitEmptyThreads=new Set<string>();
const memoryEnabled = ref(stored.memoryEnabled);
const webSearchEnabled = ref(stored.webSearchEnabled);
const date = ref(todayDate());
watch(() => props.initialDate, value => { if (value && validDate(value) && value <= todayDate()) date.value = value; });
const draft = ref('');
const draftInput=ref<HTMLTextAreaElement|null>(null);
function fitDraftInput():void{
 const input=draftInput.value;if(!input)return;
 input.style.height='auto';input.style.height=Math.min(input.scrollHeight,120)+'px';
}
watch(draft,()=>{void nextTick(fitDraftInput);},{flush:'post'});
onMounted(()=>{fitDraftInput();window.addEventListener('resize',fitDraftInput);});
onBeforeUnmount(()=>window.removeEventListener('resize',fitDraftInput));
interface DraftAttachment extends ChatAttachmentMeta {
  status: 'reading' | 'ready' | 'failed';
  value?: ChatAttachment;
  error?: string;
}
const fileInput = ref<HTMLInputElement | null>(null);
const draftAttachments = ref<DraftAttachment[]>([]);
const attachmentCache = ref<Record<string, ChatAttachment>>({});
const previewAttachment = ref<ChatAttachment | null>(null);
const hasReadyAttachment = computed(() => draftAttachments.value.some((item) => item.status === 'ready'));
let attachmentBatchVersion = 0;
const storageError = ref('');
const notice = ref('');
const confirmClear = ref(false);
const historyOpen=ref(false);
const historyMounted=ref(false);
onMounted(()=>{historyMounted.value=true;});
const historyPosition=ref<Record<string,string>>({});
const chatOptions=ref<HTMLDetailsElement|null>(null);
function updateHistoryPosition():void{
 if(!historyOpen.value||!chatRoot.value||!chatHeader.value||!chatComposer.value)return;
 const root=chatRoot.value.getBoundingClientRect(),header=chatHeader.value.getBoundingClientRect(),composer=chatComposer.value.getBoundingClientRect();
 historyPosition.value={'--vb-history-left':Math.round(root.left+12)+'px','--vb-history-top':Math.round(header.bottom+12)+'px','--vb-history-bottom':Math.max(12,Math.round(innerHeight-composer.top+12))+'px'};
}
function toggleHistory():void{if(chatOptions.value)chatOptions.value.open=false;historyOpen.value=!historyOpen.value;}
watch(historyOpen,open=>{if(open)void nextTick(updateHistoryPosition);});
onMounted(()=>window.addEventListener('resize',updateHistoryPosition));
onBeforeUnmount(()=>window.removeEventListener('resize',updateHistoryPosition));
watch(()=>props.active,active=>{if(!active)historyOpen.value=false;});
function chooseHistory(id:string){openRecentThread(id);historyOpen.value=false;}
const chatRoot = ref<HTMLElement | null>(null);
const chatHeader = ref<HTMLElement | null>(null);
const chatComposer = ref<HTMLElement | null>(null);
const conversation = ref<HTMLElement | null>(null);
const conversationContent = ref<HTMLElement | null>(null);
const sending = computed(() => threads.value.some((thread) => thread.messages.some((message) => message.status === 'sending')));
const record = computed(() => props.records.find((item) => item.date === date.value));
const entries = computed(() => record.value?.entries || []);
const dailyTargets = computed<AiDietChatTargets>(() => ({
  energy: typeof props.targets?.tdee === 'number' ? props.targets.tdee : null,
  protein: props.targets?.macros?.find((item) => item.id === 'protein')?.grams ?? null,
  carbs: props.targets?.macros?.find((item) => item.id === 'carbs')?.grams ?? null,
  fat: props.targets?.macros?.find((item) => item.id === 'fat')?.grams ?? null,
}));
const currentThread = computed(() => threads.value.find((thread) => thread.id === activeByDate.value[date.value]));
const currentMessages = computed(() => currentThread.value?.messages || []);
const {showJump,onScroll,onContentLoad,jumpToLatest}=useChatScroll({viewport:conversation,content:conversationContent,active:computed(()=>props.active),thread:computed(()=>currentThread.value?.id),messages:currentMessages});
useChatGlassLayout({root:chatRoot,header:chatHeader,composer:chatComposer,onResize:onContentLoad});
const dateThreads = computed(() => threads.value
  .filter((thread) => thread.date === date.value)
  .sort((left, right) => right.createdAt.localeCompare(left.createdAt)));

const historyThreads=computed(()=>threads.value.filter(t=>t.messages.length).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)));
function openRecentThread(id:string){if(!props.active||sending.value)return;const thread=threads.value.find(t=>t.id===id);if(thread){date.value=thread.date;activeByDate.value[thread.date]=thread.id;}}
function openHistory(event:Event){openRecentThread((event.target as HTMLSelectElement).value);}
const recentItems=computed(()=>recentConversations(threads.value));
async function manageRecentThread(action:{id:string;action:string;title?:string}){
 if(!props.active||sending.value)return;
 const thread=threads.value.find(item=>item.id===action.id);if(!thread)return;
 if(action.action==='rename'){
  const title=action.title?.trim().slice(0,80);if(!title)return;
  thread.title=title;thread.titleUpdatedAt=Date.now();
 }else if(action.action==='pin'){
  thread.pinned=!thread.pinned;thread.pinUpdatedAt=Date.now();
 }else if(action.action==='copy'){
  try{await navigator.clipboard.writeText(conversationCopyText(thread));notice.value='对话文字已复制。';}
  catch{notice.value='暂时无法访问剪贴板，可在回复下方使用导出。';}return;
 }else if(action.action==='delete'){
  deletedThreads.value[thread.id]=Date.now();
  threads.value=threads.value.filter(item=>item.id!==thread.id);
  const retained=new Set(threads.value.flatMap(item=>item.messages.flatMap(message=>message.attachments||[])).map(file=>file.id));
  discardAttachments(thread.messages.map(message=>({...message,attachments:message.attachments?.filter(file=>!retained.has(file.id))})));
  for(const [day,id] of Object.entries(activeByDate.value))if(id===thread.id)delete activeByDate.value[day];
  explicitEmptyThreads.delete(thread.id);ensureThread(date.value);notice.value='这段对话已删除。';
 }else return;
 persistState();
}
defineExpose({openRecentThread,manageRecentThread});
function exportQuestion(messageId:string){const list=currentMessages.value,index=list.findIndex(m=>m.id===messageId);return list.slice(0,index).reverse().find(m=>m.role==='user')?.content||'';}
function attachmentMeta(value: ChatAttachment): ChatAttachmentMeta {
  const { id, kind, name, size, mimeType } = value;
  return { id, kind, name, size, mimeType };
}

function formatFileSize(size: number): string {
  return size >= 1024 * 1024 ? `${(size / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(size / 1024))} KB`;
}

async function addAttachments(files: File[]): Promise<void> {
  const batchVersion = attachmentBatchVersion;
  notice.value = '';
  for (const file of files) {
    if (batchVersion !== attachmentBatchVersion) break;
    if (draftAttachments.value.length >= MAX_CHAT_ATTACHMENTS) { notice.value = '每条消息最多添加 3 个附件。'; break; }
    let kind: 'image' | 'document';
    try { kind = chatFileKind(file); }
    catch (error) { notice.value = error instanceof Error ? error.message : '这个文件暂不支持。'; continue; }
    const id = makeId();
    draftAttachments.value.push({ id, kind, name: file.name.slice(0, 180), size: file.size, mimeType: file.type, status: 'reading' });
    try {
      const value = await prepareChatAttachment(file, id);
      if (!draftAttachments.value.some((item) => item.id === id)) continue;
      const textLength = draftAttachments.value.reduce((sum, item) => sum + (item.value?.text?.length || 0), value.text?.length || 0);
      if (textLength > MAX_HISTORY_ATTACHMENT_TEXT) throw new Error('本条消息的附件文字总量不能超过 60,000 字。');
      await saveChatAttachment(value);
      const item = draftAttachments.value.find((entry) => entry.id === id);
      if (!item) { await deleteChatAttachment(id); continue; }
      attachmentCache.value[id] = value;
      item.value = value;
      item.status = 'ready';
    } catch (error) {
      const item = draftAttachments.value.find((entry) => entry.id === id);
      if (item) { item.status = 'failed'; item.error = error instanceof Error ? error.message : '附件读取失败，请重新选择。'; }
    }
  }
}

function chooseAttachments(event: Event): void {
  const input = event.target as HTMLInputElement;
  const files = Array.from(input.files || []);
  input.value = '';
  void addAttachments(files);
}

function pasteAttachments(event: ClipboardEvent): void {
  const files = Array.from(event.clipboardData?.files || []).filter((file) => file.type.startsWith('image/'));
  if (!files.length) return;
  event.preventDefault();
  void addAttachments(files);
}

function dragAttachments(event: DragEvent): void {
  if (event.dataTransfer?.types.includes('Files')) event.preventDefault();
}

function dropAttachments(event: DragEvent): void {
  const files = Array.from(event.dataTransfer?.files || []);
  if (!files.length) return;
  event.preventDefault();
  void addAttachments(files);
}

function removeAttachment(id: string): void {
  draftAttachments.value = draftAttachments.value.filter((item) => item.id !== id);
  delete attachmentCache.value[id];
  void deleteChatAttachment(id).catch(() => { notice.value = '本地附件未能移除，请检查存储设置。'; });
}

function takeReadyAttachments(): ChatAttachment[] {
  const attachments = draftAttachments.value.flatMap((item) => item.status === 'ready' && item.value ? [item.value] : []);
  const ids = new Set(attachments.map((item) => item.id));
  draftAttachments.value = draftAttachments.value.filter((item) => !ids.has(item.id));
  return attachments;
}

async function previewFile(meta: ChatAttachmentMeta): Promise<void> {
  try {
    const value = attachmentCache.value[meta.id] || await loadChatAttachment(meta.id);
    if (!value) throw new Error('附件已不在本地存储中，请重新添加。');
    previewAttachment.value = value;
  } catch (error) { notice.value = error instanceof Error ? error.message : '无法预览附件。'; }
}

const mediaRevision = ref(0);
const onMediaSynced = () => { mediaRevision.value++; };
window.addEventListener('weiheng-media-synced', onMediaSynced);
onBeforeUnmount(() => window.removeEventListener('weiheng-media-synced', onMediaSynced));
watch(() => [currentMessages.value.flatMap((message) => message.attachments || []).map((item) => item.id).join(','), mediaRevision.value], async () => {
  for (const meta of currentMessages.value.flatMap((message) => message.attachments || [])) {
    if (attachmentCache.value[meta.id]) continue;
    try {
      const value = await loadChatAttachment(meta.id);
      if (value) attachmentCache.value[meta.id] = value;
    } catch { /* Retry reports a missing attachment without losing the conversation. */ }
  }
}, { immediate: true });

function createThread(forDate: string): ChatThread {
  const thread: ChatThread = { id: makeId(), date: forDate, createdAt: new Date().toISOString(), messages: [] };
  threads.value.push(thread);
  if (threads.value.length > 60) {
    const removed = threads.value.splice(0, threads.value.length - 60);
    discardAttachments(removed.flatMap((item) => item.messages));
  }
  activeByDate.value[forDate] = thread.id;
  return thread;
}

function discardAttachments(messages: AiDietChatMessage[]): void {
  for (const item of messages.flatMap((message) => message.attachments || [])) {
    delete attachmentCache.value[item.id];
    void deleteChatAttachment(item.id).catch(() => { storageError.value = '部分旧附件未能清理，请检查浏览器存储设置。'; });
  }
}

function ensureThread(forDate: string): void {
  const activeId = activeByDate.value[forDate];
  if (activeId && threads.value.some((thread) => thread.id === activeId)) return;
  const latest = threads.value.filter((thread) => thread.date === forDate)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))[0];
  if (latest) activeByDate.value[forDate] = latest.id;
  else createThread(forDate);
}

ensureThread(date.value);
watch(date, (value) => {
  if (!validDate(value) || value > todayDate()) {
    date.value = todayDate();
    return;
  }
  ensureThread(value);
  notice.value = '';
});

let applyingRemote=false,pendingRemoteChat=false;
function applyRemoteChat(){
 if(sending.value){pendingRemoteChat=true;return;}
 pendingRemoteChat=false;applyingRemote=true;const next=loadStoredState();threads.value=next.threads;deletedThreads.value=next.deleted;activeByDate.value=selectChatThreads(next,activeByDate.value,[...explicitEmptyThreads]);memoryEnabled.value=next.memoryEnabled;webSearchEnabled.value=next.webSearchEnabled;
 ensureThread(date.value);
 void nextTick(()=>{applyingRemote=false;});
}
window.addEventListener('weiheng-chat-synced',applyRemoteChat);
onBeforeUnmount(()=>window.removeEventListener('weiheng-chat-synced',applyRemoteChat));
let persistTimer: ReturnType<typeof setTimeout> | undefined;

function persistState(): void {
  if (persistTimer) clearTimeout(persistTimer);
  persistTimer = undefined;
  if (isAppResetting()) return;
  try {
    appStorage.setItem(STORAGE_KEY, JSON.stringify({ deleted:deletedThreads.value,threads: threads.value, activeByDate: activeByDate.value, memoryEnabled: memoryEnabled.value, webSearchEnabled: webSearchEnabled.value }));
    storageError.value = '';
  } catch {
    storageError.value = '浏览器未能保存对话记录；请检查本地存储空间或隐私设置。';
  }
}

function schedulePersist(): void {
  if(applyingRemote)return;
  if (persistTimer) clearTimeout(persistTimer);
  // Streaming can produce many tiny deltas. Batch local writes so storage work
  // does not compete with rendering each incoming chunk.
  persistTimer = setTimeout(persistState, 160);
}

watch([threads, deletedThreads, activeByDate, memoryEnabled, webSearchEnabled], schedulePersist, { deep: true });

function handlePageHide(): void {
  // Save the latest partial response before a real tab close or reload.
  persistState();
}

if (typeof window !== 'undefined') {window.addEventListener('pagehide', handlePageHide);window.addEventListener('weiheng-chat-flush',handlePageHide);}
onBeforeUnmount(() => {
  persistState();
  if (typeof window !== 'undefined') {window.removeEventListener('pagehide', handlePageHide);window.removeEventListener('weiheng-chat-flush',handlePageHide);}
});



let activeRequest: { controller: AbortController; assistantMessage: AiDietChatMessage } | undefined;

function interruptActiveRequest(): void {
  const request = activeRequest;
  if (!request) return;
  activeRequest = undefined;
  request.controller.abort();
  if (request.assistantMessage.status === 'sending') {
    request.assistantMessage.status = 'failed';
    request.assistantMessage.error = '这条回复已被新消息打断。你可以继续聊天，也可以重试这条问题。';
  }
  persistState();
}

function formatThreadTime(value: string): string {
  const dateValue = new Date(value);
  return Number.isNaN(dateValue.getTime()) ? '新对话' : dateValue.toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
}

function formatMessageTime(value: string): string {
  const dateValue = new Date(value);
  return Number.isNaN(dateValue.getTime()) ? '' : dateValue.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
}

function apiEntries() {
  return entries.value.map((entry) => ({
    foodId: entry.foodId,
    name: entry.name,
    grams: entry.grams,
    meal: entry.meal,
    referenceConfirmed: entry.referenceConfirmed,
    source: entry.source,
    nutritionSnapshot: entry.nutritionSnapshot,
  }));
}

async function buildRequestHistory(messages: AiDietChatMessage[], endIndex: number): Promise<AiDietChatRequestMessage[]> {
  // A failed assistant turn can be followed by newer successful turns. Keep only
  // the history before the requested turn, and discard unanswered/orphaned
  // messages so one old failure cannot break every later prompt.
  const complete = messages.slice(0, endIndex).filter((message) => message.status === 'complete');
  const balanced: AiDietChatRequestMessage[] = [];
  for (const { role, content, attachments } of complete) {
    const message = { role, content: content.slice(0, 1200), attachments };
    if (role === 'user') {
      if (balanced.at(-1)?.role === 'user') balanced[balanced.length - 1] = message;
      else balanced.push(message);
    } else if (balanced.at(-1)?.role === 'user') {
      balanced.push(message);
    }
  }
  while (balanced[0]?.role !== 'user') balanced.shift();
  const history = balanced.slice(-11);
  while (history.reduce((sum, message) => sum + message.content.length, 0) > 9000) history.splice(0, 2);
  let textLength = 0, imageCount = 0;
  for (let index = history.length - 1; index >= 0; index--) {
    const message = history[index];
    const attachments: ChatAttachment[] = [];
    let omitted = false;
    for (const meta of message.attachments || []) {
      const value = attachmentCache.value[meta.id] || await loadChatAttachment(meta.id);
      if (!value) {
        if (index === history.length - 1) throw new Error('找不到这条问题的本地附件，请重新添加后发送。');
        omitted = true; continue;
      }
      if (textLength + (value.text?.length || 0) > MAX_HISTORY_ATTACHMENT_TEXT || (value.kind === 'image' && imageCount >= MAX_HISTORY_IMAGES)) { omitted = true; continue; }
      textLength += value.text?.length || 0;
      if (value.kind === 'image') imageCount++;
      attachments.push(value);
    }
    message.attachments = attachments.length ? attachments : undefined;
    if (omitted) message.content = message.content.slice(0, 1100) + '\n（这条较早消息的附件未带入本次请求，请勿推测其内容。）';
  }
  return history;
}

async function sendQuestion(rawQuestion: string, retryAssistantId?: string, attachments: ChatAttachment[] = []): Promise<boolean> {
  if(insufficientCredits('chat'))return false;
  const question = rawQuestion.trim() || (attachments.length ? '请帮我分析这些附件。' : '');
  if (!question || question.length > 1200) return false;
  interruptActiveRequest();
  ensureThread(date.value);
  const thread = currentThread.value;
  if (!thread) return false;

  let assistantMessage: AiDietChatMessage;
  let assistantIndex: number;
  let requestWebSearch = webSearchEnabled.value;
  if (retryAssistantId) {
    assistantIndex = thread.messages.findIndex((message) => message.id === retryAssistantId && message.role === 'assistant');
    const previous = thread.messages[assistantIndex - 1];
    if (assistantIndex < 1 || previous?.role !== 'user') {
      notice.value = '找不到这条问题对应的对话，请开始新对话后重试。';
      return false;
    }
    requestWebSearch = previous.webSearch !== false;
    assistantMessage = thread.messages[assistantIndex];
    assistantMessage.status = 'sending';
    assistantMessage.error = undefined;
    assistantMessage.content = '';
    assistantMessage.webSearchWarning = undefined;
    assistantMessage.webSources = undefined;
    assistantMessage.localSources = undefined;
    assistantMessage.webSearchStatus = requestWebSearch ? '正在联网搜索…' : '正在回复…';
  } else {
    for (const attachment of attachments) {
      if (attachment.kind === 'image') void uploadAccountImage('chat-image', attachment).catch(() => {});
    }
    thread.messages.push({ id: makeId(), role: 'user', content: question, attachments: attachments.length ? attachments.map(attachmentMeta) : undefined, webSearch: requestWebSearch, status: 'complete', createdAt: new Date().toISOString() });
    assistantMessage = appendPendingAssistantMessage(thread.messages, makeId(), new Date().toISOString());
    assistantMessage.webSearchStatus = requestWebSearch ? '正在联网搜索…' : '正在回复…';
    if (thread.messages.length > 120) discardAttachments(thread.messages.splice(0, thread.messages.length - 120));
    assistantIndex = thread.messages.length - 1;
  }

  jumpToLatest();
  // Make the pending turn recoverable before the network request starts.
  persistState();
  notice.value = '';
  const controller = new AbortController();
  const request = { controller, assistantMessage };
  activeRequest = request;
  const requestDate = date.value, requestEntries = apiEntries(), requestTargets = dailyTargets.value;
  const requestProfile = snapshotChatProfile(props.profile);
  const conversationMemory = buildConversationMemory(threads.value, thread.id, memoryEnabled.value);
  try {
    const requestMessages = await buildRequestHistory(thread.messages, assistantIndex);
    if (activeRequest !== request) return false;
    if (requestMessages.at(-1)?.role !== 'user') throw new Error('对话状态不完整，请点击重试或开始新对话。');
    const response = await aiStream('chat', {
      date: requestDate,
      messages: requestMessages,
      entries: requestEntries,
      targets: requestTargets,
      profile: requestProfile,
      memory: conversationMemory,
      webSearch: requestWebSearch,
    }, (event: AiDietChatStreamEvent) => {
      if (activeRequest !== request) return;
      if (event.type === 'status') {
        assistantMessage.webSearchStatus = event.message;
      } else if (event.type === 'delta') {
        assistantMessage.content += event.text;
      } else if (event.type === 'done') {
        if(typeof event.content==='string')assistantMessage.content=event.content;
        assistantMessage.model = event.model;
        assistantMessage.context = event.contextSummary;
        assistantMessage.createdAt = event.generatedAt || new Date().toISOString();
        assistantMessage.webSources = normalizeWebSources(event.webSources);
        assistantMessage.localSources = normalizeLocalSources(event.localSources);
        assistantMessage.webSearchWarning = event.webSearchWarning;
        assistantMessage.webSearchStatus = '';
      }
    }, controller.signal);
    if (activeRequest !== request) return false;
    if (!assistantMessage.content.trim() || typeof response.model !== 'string') {
      throw new Error('AI 返回的数据格式不正确，请重试。');
    }
    assistantMessage.model = response.model;
    assistantMessage.context = response.contextSummary;
    assistantMessage.createdAt = response.generatedAt || new Date().toISOString();
    assistantMessage.webSources = normalizeWebSources(response.webSources);
    assistantMessage.localSources = normalizeLocalSources(response.localSources);
    assistantMessage.webSearchWarning = response.webSearchWarning;
    assistantMessage.webSearchStatus = '';
    assistantMessage.status = 'complete';
    persistState();
    void syncChat();
    return true;
  } catch (error: unknown) {
    if (activeRequest !== request) return false;
    assistantMessage.status = 'failed';
    assistantMessage.error = error instanceof Error ? error.message : 'AI 暂时无法回复，请重试。';
    assistantMessage.webSearchStatus = '';
    persistState();
    return false;
  } finally {
    if (activeRequest === request) activeRequest = undefined;
    if(pendingRemoteChat&&!sending.value)applyRemoteChat();
  }
}

const voiceRecordTranscript=ref(''),voiceDraftBefore=ref(''),voiceDraftAfter=ref('');
function recordVoiceDraft():void{
 if(!props.active||voiceBusy.value||!draft.value.trim())return;
 voiceDraftBefore.value='';voiceDraftAfter.value=draft.value;voiceRecordTranscript.value=draft.value;
 emit('propose-voice-record',{transcript:draft.value,date:date.value,actor:currentActor(),onSaved:voiceRecordSaved,onClose:()=>{voiceRecordTranscript.value='';}});
}
function voiceRecordSaved():void{if(draft.value===voiceDraftAfter.value)draft.value=voiceDraftBefore.value;voiceRecordTranscript.value='';voiceState.value.message='语音食物已保存，可在饮食记录中查看。';notice.value='已确认写入饮食日记。';}
const voiceState=ref({phase:'idle',interim:'',message:'',error:false});
const voiceBusy=computed(()=>voiceState.value.phase!=='idle');
const voiceInput=createSpeechInput({host:window,onState:value=>{voiceState.value=value;},onTranscript:text=>{
 if(!props.active)return;
 const next=appendSpeechDraft(draft.value,text);draft.value=next.text;
 if(next.truncated){voiceInput.cancel();notice.value='输入已达到 1200 字上限，请编辑后发送。';}
}});
function warmVoice():void{if(props.active)void fetch('/api/speech/status',{credentials:'same-origin'}).catch(()=>{});}
watch(()=>props.active,warmVoice,{immediate:true});
function toggleVoice():void{if(voiceBusy.value)voiceInput.stop();else{stopSpeechOutput();voiceInput.start();}}
function pauseVoiceOnHide():void{if(document.hidden)voiceInput.cancel();}
watch([()=>props.active,()=>currentThread.value?.id,date,currentActor],()=>{voiceInput.cancel();voiceRecordTranscript.value='';emit('cancel-voice-record');stopSpeechOutput();});
onMounted(()=>{document.addEventListener('visibilitychange',pauseVoiceOnHide);window.addEventListener('pagehide',voiceInput.cancel);});
onBeforeUnmount(()=>{voiceInput.dispose();document.removeEventListener('visibilitychange',pauseVoiceOnHide);window.removeEventListener('pagehide',voiceInput.cancel);});

function submit(): void {
  if(voiceBusy.value||insufficientCredits('chat'))return;
  const question = draft.value.trim();
  if ((!question && !hasReadyAttachment.value) || question.length > 1200) return;
  const attachments = takeReadyAttachments();
  draft.value = '';
  void sendQuestion(question, undefined, attachments);
}

function sendQuickQuestion(question: string): void {
  draft.value = question;
  nextTick(() => document.getElementById('vb-diet-chat-input')?.focus());
}

function handleInputKey(event: KeyboardEvent): void {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    void submit();
  }
}

const copiedId=ref('');
const repeatId=ref('');
let copiedTimer:ReturnType<typeof setTimeout> | undefined;
async function copyReply(message:AiDietChatMessage){
 try {
  await navigator.clipboard.writeText(message.content);
  copiedId.value=message.id;
  clearTimeout(copiedTimer);
  copiedTimer=setTimeout(()=>{copiedId.value='';},1800);
 } catch {
  notice.value='无法访问剪贴板，请选中回答文字手动复制。';
 }
}
onBeforeUnmount(()=>clearTimeout(copiedTimer));
watch([()=>props.active,()=>currentThread.value?.id,()=>currentMessages.value.at(-1)?.id],()=>{repeatId.value='';});
function repeatReply(id:string){
 const messages=currentMessages.value;
 const previous=messages.at(-2);
 if(repeatId.value!==id || messages.at(-1)?.id!==id || previous?.role!=='user'||sending.value||voiceBusy.value)return;
 repeatId.value='';
 if(previous.attachments?.length){notice.value='请重新添加原文件并发送问题，确保使用正确的附件。';return;}
 if(insufficientCredits('chat')){notice.value='积分不足，请先前往会员中心。';return;}
 void sendQuestion(previous.content);
}

function retry(messageId: string): void {
  const index = currentMessages.value.findIndex((item) => item.id === messageId);
  const previous = currentMessages.value[index - 1];
  if (index > 0 && previous?.role === 'user') void sendQuestion(previous.content, messageId);
}

function startNewConversation(): void {
  attachmentBatchVersion++;
  explicitEmptyThreads.add(createThread(date.value).id);
  for (const item of draftAttachments.value) removeAttachment(item.id);
  notice.value = '';
}

function clearLocalHistory(): void {
  confirmClear.value = false;
  const attachments = threads.value.flatMap((thread) => thread.messages.flatMap((message) => message.attachments || []));
  for (const item of attachments) {
    delete attachmentCache.value[item.id];
    void deleteChatAttachment(item.id).catch(() => { storageError.value = '部分本地附件未能清除，请检查浏览器存储设置。'; });
  }
  clearSyncedChat();
  threads.value = [];
  activeByDate.value = {};
  storageError.value = '';
  ensureThread(date.value);
  notice.value = '当前空间的聊天记录已清除。';
}
</script>

<template>
  <section ref="chatRoot" class="vb-chat-page vb-simple-chat" aria-label="维衡 AI 助手对话">
    <header ref="chatHeader" class="vb-simple-header">
      <div class="vb-simple-title">
        <h1>维衡 AI 助手</h1>
        <p>聊聊想法；开启记忆后，也能延续之前的对话。</p>
      </div>
      <div class="vb-simple-actions">
        <label class="vb-simple-date">
          <AppIcon name="calendar" :size="16" />
          <span class="vb-sr-only">选择饮食日期</span>
          <input v-model="date" type="date" :max="todayDate()" :disabled="sending" aria-label="选择饮食日期" />
        </label>
        <button type="button" class="vb-simple-new" @click="startNewConversation"><AppIcon name="plus" :size="16" />新对话</button>
        <button type="button" class="vb-simple-history-button" aria-label="历史对话" aria-haspopup="dialog" :aria-expanded="historyOpen" title="历史对话" @click="toggleHistory"><AppIcon name="list" :size="18" /></button>
        <details ref="chatOptions" class="vb-simple-options" @keydown.esc.prevent="chatOptions?.removeAttribute('open')">
          <summary aria-label="对话选项">更多<AppIcon name="chevron" :size="14" /></summary>
          <div class="vb-simple-options-panel">
            <label v-if="historyThreads.length" class="vb-simple-history">
              历史对话
              <select :value="currentThread?.id" :disabled="sending" aria-label="切换历史对话" @change="openHistory">
                <option v-if="!currentMessages.length" :value="currentThread?.id">当前新对话</option>
                <option v-for="thread in historyThreads" :key="thread.id" :value="thread.id">{{ thread.date }} · {{ formatThreadTime(thread.createdAt) }} · {{ thread.messages.length }} 条消息</option>
              </select>
            </label>
            <label class="vb-memory-toggle">
              <input v-model="memoryEnabled" type="checkbox" />
              <span><strong>跨对话记忆</strong><small>开启后，新对话会参考近期完整文字交流（不含附件），并随提问发送给 AI。</small></span>
            </label>
            <p>游客对话保存在当前浏览器，登录后文字对话按账号同步。测试账号为多人共用，其他使用者也能看到该账号的聊天；个人聊天请使用自己的账号。</p>
            <button type="button" :disabled="sending" @click="confirmClear=true">清除本地记录</button>
          </div>
        </details>
      </div>
    </header>

    <Teleport v-if="historyMounted" to=".vb-app"><Transition name="vb-history-reveal"><ModalShell v-if="active&&historyOpen" title="历史对话" class="vb-chat-history-modal" :style="historyPosition" @close="historyOpen=false"><div class="vb-chat-history-dialog-body"><RecentConversations :items="recentItems" :active-id="currentThread?.id" :busy="sending" @select="chooseHistory" @action="manageRecentThread" /></div></ModalShell></Transition></Teleport>
    <div ref="conversation" class="vb-simple-scroll" @scroll.passive="onScroll" @load.capture="onContentLoad" :class="{ 'is-empty': !currentMessages.length }" role="log" aria-live="polite" aria-relevant="additions text">
      <div v-if="!currentMessages.length" ref="conversationContent" class="vb-simple-welcome">
        <h2>今天想聊些什么？</h2>
        <p>从一个问题开始，或试试下面的提问。</p>
        <div class="vb-simple-starters">
          <button v-for="question in QUICK_QUESTIONS" :key="question" type="button" @click="sendQuickQuestion(question)">
            <span>{{ question }}</span><AppIcon name="arrow" :size="16" />
          </button>
        </div>
        <small class="vb-simple-context">饮食参考日期：{{ date }}</small>
      </div>
      <div v-else ref="conversationContent" class="vb-simple-thread">
        <article v-for="message in currentMessages" :key="message.id" class="vb-simple-message" :class="[`is-${message.role}`, `is-${message.status}`]">
          <span v-if="message.role === 'assistant'" class="vb-simple-avatar" aria-label="维衡 AI"><AppIcon name="sparkles" :size="18" /></span>
          <div class="vb-simple-message-body" :aria-busy="message.status==='sending'">
            <div v-if="message.attachments?.length" class="vb-chat-sent-attachments">
              <button v-for="attachment in message.attachments" :key="attachment.id" type="button" class="vb-chat-file" :aria-label="'查看附件：' + attachment.name" @click="previewFile(attachment)">
                <img v-if="attachment.kind === 'image' && attachmentCache[attachment.id]?.dataUrl" :src="attachmentCache[attachment.id].dataUrl" :alt="attachment.name" />
                <AppIcon v-else :name="attachment.kind === 'image' ? 'image' : 'report'" :size="22" />
                <span><strong>{{ attachment.name }}</strong><small>{{ attachment.kind === 'image' ? '照片' : '文件文字' }} · {{ formatFileSize(attachment.size) }}</small></span>
              </button>
            </div>
            <div v-if="message.status === 'sending' && !message.content" class="vb-simple-loading" role="status"><span class="vb-stream-dots" aria-hidden="true"><i/><i/><i/></span><span>{{ message.webSearchStatus || '正在回复…' }}</span></div>
            <div v-else-if="message.status === 'sending'" class="vb-simple-text"><SafeMarkdown :content="message.content" /><span class="vb-chat-stream-cursor" aria-label="正在生成">▍</span></div>
            <template v-else-if="message.status === 'failed'">
              <SafeMarkdown v-if="message.content" class="vb-simple-text" :content="message.content" />
              <p class="vb-simple-error" role="alert">{{ message.error || 'AI 回复失败。' }}</p>
              <button class="vb-text-button vb-simple-retry" type="button" :disabled="insufficientCredits('chat')" @click="retry(message.id)"><AppIcon name="activity" :size="14" />重试这条问题</button>
            </template>
            <p v-else-if="message.role!=='assistant'" class="vb-simple-text">{{ message.content }}</p>
            <SafeMarkdown v-else-if="!requestedDocumentFormat(exportQuestion(message.id))" class="vb-simple-text" :content="message.content" />
            <ChatMessageExport v-if="message.role==='assistant'&&message.status==='complete'&&message.content.trim()&&requestedDocumentFormat(exportQuestion(message.id))" :content="message.content" :question="exportQuestion(message.id)" :auto="currentMessages.at(-1)?.id===message.id" @retry="retry(message.id)" />
            <small v-if="message.status==='sending'&&message.content&&message.webSearchStatus" class="vb-chat-search-status" role="status">{{ message.webSearchStatus }}</small>
            <p v-if="message.role==='assistant'&&message.status==='complete'&&message.webSearchWarning" class="vb-chat-search-warning">{{ message.webSearchWarning }}</p>
            <details v-if="message.role==='assistant'&&message.status==='complete'&&message.localSources?.length" class="vb-chat-sources">
              <summary>本地参考依据 · {{ message.localSources.length }}</summary>
              <ol>
                <li v-for="(source, index) in message.localSources" :key="source.id">
                  <a :href="source.url" target="_blank" rel="noopener noreferrer"><span>[{{ index + 1 }}]</span> {{ source.sourceTitle||source.title }}</a>
                  <small>{{ source.version }} · {{ source.kind }} · {{ source.title }}：{{ source.summary }}</small>
                </li>
              </ol>
            </details>
            <details v-if="message.role==='assistant'&&message.status==='complete'&&message.webSources?.length" class="vb-chat-sources">
              <summary>联网来源 · {{ message.webSources.length }}</summary>
              <ol>
                <li v-for="(source, index) in message.webSources" :key="source.url">
                  <a :href="source.url" target="_blank" rel="noopener noreferrer"><span>[{{ index + 1 }}]</span> {{ source.title }}</a>
                  <small v-if="source.siteName||source.date">{{ [source.siteName, source.date].filter(Boolean).join(' · ') }}</small>
                </li>
              </ol>
            </details>
            <div v-if="message.role==='assistant'&&message.status==='complete'&&message.content.trim()" class="vb-answer-actions">
              <SpeechPlayback :text="message.content" :active="active" />
              <button type="button" class="vb-text-button" @click="copyReply(message)" aria-live="polite">
                <AppIcon :name="copiedId===message.id?'check':'copy'" :size="15" />{{ copiedId===message.id?'已复制':'复制回答' }}
              </button>
              <button v-if="currentMessages.at(-1)?.id===message.id && currentMessages.at(-2)?.role==='user'" type="button"
                class="vb-text-button" :aria-expanded="repeatId===message.id" :disabled="sending||voiceBusy"
                @click="repeatId=repeatId===message.id?'':message.id"><AppIcon name="activity" :size="15" />重新生成</button>
              <div v-if="repeatId===message.id" class="vb-repeat-prompt" @keydown.esc="repeatId=''">
                <p v-if="currentMessages.at(-2)?.attachments?.length">这条问题包含附件，请重新添加文件后再发送。</p>
                <p v-else-if="insufficientCredits('chat')">积分不足，请先前往会员中心。</p>
                <template v-else>
                  <p>按当前设置再次提问，保留原回答。将消耗 {{ currentCreditCost('chat') }} 积分。</p>
                  <button type="button" class="vb-button vb-button-soft" @click="repeatReply(message.id)">确认生成</button>
                </template>
                <button type="button" class="vb-text-button" @click="repeatId=''">取消</button>
              </div>
            </div>
            <small v-if="message.status === 'complete'" class="vb-simple-message-meta">
              {{ formatMessageTime(message.createdAt) }}<template v-if="message.role === 'assistant'"> · {{ aiDisplayName(message.model) }}</template>
            </small>
          </div>
        </article>
      </div>
    </div>

    <footer ref="chatComposer" class="vb-simple-composer">
      <button v-if="showJump" type="button" class="vb-chat-jump-bottom" aria-label="回到最新消息" title="一键到底" @click="jumpToLatest"><AppIcon name="arrow" :size="20" /></button>
      <div class="vb-simple-composer-inner">
        <div class="vb-simple-editor" @dragover="dragAttachments" @drop="dropAttachments">
          <input ref="fileInput" class="vb-chat-file-input" type="file" multiple :accept="CHAT_ATTACHMENT_ACCEPT" aria-label="选择照片或文件" @change="chooseAttachments" />
          <div v-if="draftAttachments.length" class="vb-chat-draft-attachments" aria-label="待发送附件">
            <div v-for="attachment in draftAttachments" :key="attachment.id" class="vb-chat-file" :class="{ 'is-failed': attachment.status === 'failed' }">
              <button type="button" class="vb-chat-file-preview" :disabled="attachment.status !== 'ready'" :aria-label="'预览附件：' + attachment.name" @click="previewFile(attachment)">
                <img v-if="attachment.value?.dataUrl" :src="attachment.value.dataUrl" :alt="attachment.name" />
                <AppIcon v-else :name="attachment.kind === 'image' ? 'image' : 'report'" :size="22" />
                <span><strong>{{ attachment.name }}</strong><small v-if="attachment.status === 'reading'" role="status">正在读取…</small><small v-else-if="attachment.status === 'failed'" role="alert">{{ attachment.error }}</small><small v-else>{{ formatFileSize(attachment.size) }} · 待发送</small></span>
              </button>
              <button type="button" class="vb-chat-file-remove" :aria-label="'移除附件：' + attachment.name" @click="removeAttachment(attachment.id)"><AppIcon name="close" :size="13" /></button>
            </div>
          </div>
          <label class="vb-sr-only" for="vb-diet-chat-input">输入你想聊的内容</label>
          <textarea ref="draftInput" id="vb-diet-chat-input" v-model="draft" rows="1" maxlength="1200" placeholder="问一个问题，或添加照片、文件…" @keydown="handleInputKey" @paste="pasteAttachments" />
          <div class="vb-simple-editor-bottom">
            <div class="vb-chat-input-tools">
              <button type="button" class="vb-chat-attach-button" aria-label="添加照片或文件" title="添加照片或文件：最多 3 个；照片 8 MB，文件 10 MB" @click="fileInput?.click()"><AppIcon name="paperclip" :size="18" /><span>附件</span></button>
              <label class="vb-chat-search-toggle" title="开启后会用本条问题文字搜索网页；不会把档案、饮食记录或附件发送给搜索接口。">
                <input v-model="webSearchEnabled" type="checkbox" aria-label="联网搜索" />
                <span>联网搜索</span>
              </label>
            </div>
            <CreditCostHint kind="chat" class="vb-chat-credit" />
            <div class="vb-chat-send-actions">
              <button v-if="draft.trim()" type="button" class="vb-chat-voice-button vb-voice-record-open" aria-label="识别食物" :disabled="voiceBusy" title="从输入框文字识别食物，核对后再写入日记" @click="recordVoiceDraft"><AppIcon name="bowl" :size="18" /><span>识别食物</span></button>
              <button type="button" class="vb-chat-voice-button" :class="{'is-listening':voiceBusy}" :aria-label="voiceBusy?'停止语音输入':'语音输入'" :aria-pressed="voiceBusy" aria-describedby="vb-voice-help" :disabled="voiceState.phase==='stopping'||(!voiceBusy&&draft.length>=1200)" title="云端中英语音识别：支持英文和数字，停止录音后转写，核对并点击发送" @click="toggleVoice"><AppIcon :name="voiceBusy?'stop':'microphone'" :size="18" /><span>{{voiceBusy?'停止':'语音'}}</span></button>
              <button type="button" class="vb-button vb-button-primary vb-simple-send" :aria-label="sending?'打断并发送':'发送'" :disabled="voiceBusy||insufficientCredits('chat')||(!draft.trim()&&!hasReadyAttachment)" @click="submit()"><AppIcon name="arrow" :size="16" /><span>{{ sending ? '打断并发送' : '发送' }}</span></button>
            </div>
          </div>
        </div>
        <p id="vb-voice-help" class="vb-sr-only">停止后上传录音至本站服务器识别，不保存录音；文字核对后可点击“识别食物”，确认后才写入日记。</p>
        <p v-if="voiceState.interim||(voiceState.message&&(voiceState.error||voiceBusy))" class="vb-voice-status" :class="{'is-error':voiceState.error}" :role="voiceState.error?'alert':'status'" aria-live="polite">{{voiceState.interim||voiceState.message}}</p>
        <p v-if="accountUser && chatSyncStatus === 'error'" class="vb-simple-notice" role="alert">聊天同步暂时失败，本机记录已保留，将自动重试。</p>
        <p v-if="storageError || notice" class="vb-simple-notice" :role="storageError ? 'alert' : 'status'">{{ storageError || notice }}</p>
        <div class="vb-simple-footnote">
          <details v-if="currentMessages.length" class="vb-simple-quick">
            <summary>快捷提问<AppIcon name="chevron" :size="12" /></summary>
            <div class="vb-simple-quick-panel">
              <button v-for="question in QUICK_QUESTIONS" :key="question" type="button" @click="sendQuickQuestion(question)">{{ question }}<AppIcon name="arrow" :size="14" /></button>
            </div>
          </details>
          <details class="vb-simple-privacy">
            <summary><AppIcon name="lock" :size="12" />隐私与使用说明</summary>
            <div class="vb-simple-privacy-panel">
              <p>语音在停止录音后上传至本站服务器识别，不保存录音。文字核对后可点击“识别食物”，确认后才写入日记。</p>
              <p>附件支持 JPG、PNG、WebP、PDF、DOCX 和常见文本文件，每条消息最多 3 个。照片每张最多 8 MB，文件每个最多 10 MB、24,000 字；PDF 最多 40 页，仅提取可读文字，扫描件请改发截图。</p>
              <p>发送前，附件只在当前浏览器读取。点击发送后，压缩照片、提取的文件文字和问题会发送给维衡 AI。登录后，已发送的聊天照片和文字对话按账号同步，聊天文件文字附件留在原浏览器。</p>
              <p>点击发送时，会携带你当前浏览器中最新保存的身体档案（性别、年龄、身高、体重、活动水平），以及所选日期的食物名称、克数、餐次、程序计算的营养汇总与每日目标，供 维衡 AI 回答相关问题。修改档案后，下次提问会使用新数据；未填写的档案不会被猜测或补全。饮食记录中的照片、备注、健康标记和偏好备注不会自动发送。</p>
              <p>开启“联网搜索”后，仅把本条问题文字（最多 128 字）发送给网页搜索接口；身体档案、饮食记录、附件和跨对话记忆不会发送给搜索接口。联网检索由 DeepSeek Search &amp; Fetch 提供，可能产生搜索 API 费用。</p>
              <p>跨对话记忆开启时，发送新问题会额外携带最多最近 50 轮完整的纯文字对话作为背景（不含附件）。为控制请求长度，每条记忆最多保留 220 字。可在“更多”中关闭；多人共用此浏览器时建议关闭。当前问题和最新身体档案优先于旧对话。</p>
              <p>饮食相关回复仅供一般参考；引用营养数据时会区分程序计算值与未知项，不把缺失数据当作 0。</p>
            </div>
          </details>
          <span v-if="sending" class="vb-simple-status" role="status">正在回复，发送新消息可打断</span>
          <span class="vb-chat-footnote-end"><span class="vb-chat-keyboard-hint">Enter 发送 · Shift+Enter 换行</span>{{ draft.length ? `${draft.length}/1200` : 'AI 内容仅供参考' }}</span>
        </div>
      </div>
    </footer>
    <ModalShell v-if="confirmClear" title="确认清空 AI 对话？" @close="confirmClear=false"><p>将清除当前使用空间的全部 AI 对话。登录账号的删除会同步到其他设备，且无法撤销。</p><div class="vb-reset-actions"><button class="vb-button vb-button-quiet" @click="confirmClear=false">取消</button><button class="vb-button vb-button-primary" @click="clearLocalHistory">确认清空</button></div></ModalShell>
    <ModalShell v-if="previewAttachment" :title="previewAttachment.name" wide @close="previewAttachment = null">
      <img v-if="previewAttachment.kind === 'image'" class="vb-chat-image-preview" :src="previewAttachment.dataUrl" :alt="previewAttachment.name" />
      <pre v-else class="vb-chat-text-preview">{{ previewAttachment.text }}</pre>
      <p class="vb-data-note">{{ previewAttachment.kind === 'image' ? '照片将压缩后发送。' : '这里只展示提取的文件文字。' }}</p>
    </ModalShell>
  </section>
</template>

<style scoped>
:global(.vb-app.is-chat .vb-main) { display: flex; flex-direction: column; height: 100dvh; min-height: 0; padding-bottom: 0; overflow: hidden; }
:global(.vb-app.is-chat .vb-topbar), :global(.vb-app.is-chat .vb-footer) { display: none; }
:global(.vb-app.is-chat .vb-content) { display: flex; flex: 1; flex-direction: column; min-height: 0; max-width: none; margin: 0; padding: 0; }
.vb-simple-chat { display: flex; flex: 1; flex-direction: column; gap: 0; min-height: 0; min-width: 0; background: var(--vb-surface); }
.vb-simple-header { position: relative; z-index: 4; display: flex; flex: none; align-items: center; justify-content: space-between; gap: 24px; padding: 24px 36px; border-bottom: 1px solid var(--vb-line); }
.vb-simple-title { min-width: 0; }
.vb-simple-title h1 { font-size: 21px; font-weight: 650; letter-spacing: -.025em; }
.vb-simple-title p { margin-top: 5px; font-size: 12px; color: var(--vb-muted); line-height: 1.6; }
.vb-simple-actions { display: flex; flex: none; align-items: center; gap: 10px; }
.vb-simple-date { display: flex; align-items: center; gap: 8px; padding: 8px 11px; border: 1px solid var(--vb-line); border-radius: 9px; color: var(--vb-accent); background: var(--vb-surface-strong); }
.vb-simple-date input { width: 120px; min-width: 0; border: 0; padding: 0; color: var(--vb-ink); background: transparent; font: inherit; font-size: 12px; }
.vb-simple-new { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 37px; padding: 8px 12px; border: 1px solid var(--vb-line); border-radius: 9px; background: var(--vb-accent-soft); color: var(--vb-accent); font-size: 12px; white-space: nowrap; }
.vb-simple-options, .vb-simple-quick, .vb-simple-privacy { position: relative; }
.vb-simple-options summary, .vb-simple-quick summary, .vb-simple-privacy summary { display: flex; align-items: center; gap: 6px; list-style: none; cursor: pointer; color: var(--vb-muted); }
summary::-webkit-details-marker { display: none; }
.vb-simple-options summary { padding: 8px 4px; font-size: 12px; white-space: nowrap; }
.vb-simple-options summary svg, .vb-simple-quick summary svg { transform: rotate(90deg); transition: transform .15s ease; }
.vb-simple-options[open] summary svg, .vb-simple-quick[open] summary svg { transform: rotate(-90deg); }
.vb-simple-options-panel, .vb-simple-quick-panel, .vb-simple-privacy-panel { position: absolute; z-index: 6; border: 1px solid var(--vb-line); border-radius: 12px; background: var(--vb-surface-strong); box-shadow: var(--vb-shadow-hover); }
.vb-simple-options-panel { right: 0; top: calc(100% + 9px); width: 260px; padding: 15px; }
.vb-simple-options-panel p { color: var(--vb-muted); font-size: 12px; }
.vb-memory-toggle { display: flex; align-items: flex-start; gap: 9px; margin-top: 12px; color: var(--vb-ink); cursor: pointer; }
.vb-memory-toggle input { flex: none; margin-top: 2px; accent-color: var(--vb-accent); }
.vb-memory-toggle strong, .vb-memory-toggle small { display: block; }
.vb-memory-toggle strong { font-size: 12px; font-weight: 600; }
.vb-memory-toggle small { margin-top: 4px; color: var(--vb-muted); font-size: 10px; line-height: 1.6; }
.vb-simple-options-panel .vb-memory-toggle + p { margin-top: 10px; font-size: 10px; line-height: 1.6; }
.vb-simple-options-panel button { width: 100%; margin-top: 12px; padding: 9px 11px; border: 1px solid var(--vb-line); border-radius: 8px; background: transparent; color: var(--vb-danger); font-size: 12px; text-align: left; }
.vb-simple-history { display: grid; gap: 7px; color: var(--vb-muted); font-size: 11px; }
.vb-simple-history select { width: 100%; padding: 8px; border: 1px solid var(--vb-line); border-radius: 7px; color: var(--vb-ink); background: var(--vb-input); font: inherit; }
.vb-simple-scroll { display: flex; flex: 1; flex-direction: column; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 30px 36px; scrollbar-width: thin; scrollbar-color: var(--vb-sage) transparent; }
.vb-simple-welcome { width: 100%; max-width: 820px; margin: 0 auto; padding: clamp(35px, 9vh, 110px) 0 48px; }
.vb-simple-welcome h2 { font-size: clamp(24px, 2.3vw, 32px); line-height: 1.4; font-weight: 620; letter-spacing: -.03em; }
.vb-simple-welcome > p { margin-top: 12px; color: var(--vb-muted); font-size: 13px; }
.vb-simple-starters { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 28px; }
.vb-simple-starters button { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-width: 0; min-height: 77px; padding: 17px 19px; border: 1px solid var(--vb-line); border-radius: 12px; background: var(--vb-surface-strong); color: var(--vb-ink); font-size: 13px; line-height: 1.7; text-align: left; transition: border-color .15s, background .15s; }
.vb-simple-starters button svg { flex: none; color: var(--vb-sage); }
.vb-simple-starters button:hover { border-color: var(--vb-sage); background: var(--vb-accent-soft); }
.vb-simple-context { display: block; margin-top: 20px; color: var(--vb-faint); font-size: 11px; }
.vb-simple-thread { display: flex; flex-direction: column; gap: 30px; width: 100%; max-width: 820px; margin: 0 auto; padding: 10px 0 30px; }
.vb-simple-message { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.vb-simple-message.is-user { align-self: flex-end; max-width: 85%; }
.vb-simple-avatar { display: grid; flex: none; place-items: center; width: 26px; height: 28px; color: var(--vb-accent); }
.vb-simple-message-body { min-width: 0; padding-top: 1px; }
.vb-simple-message.is-user .vb-simple-message-body { padding: 12px 17px 10px; border-radius: 14px 4px 14px 14px; background: var(--vb-accent-soft); }
.vb-simple-text { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 14px; line-height: 1.95; }
:deep(.vb-safe-markdown) { white-space: normal; overflow-wrap: anywhere; }
:deep(.vb-safe-markdown :is(p,ul,ol,pre,table)) { margin: 0 0 .7em; }
:deep(.vb-safe-markdown :last-child) { margin-bottom: 0; }
:deep(.vb-safe-markdown :is(h1,h2,h3,h4,h5,h6)) { margin: .7em 0 .25em; font-size: 1.08em; line-height: 1.5; }
:deep(.vb-safe-markdown :is(ul,ol)) { padding-left: 1.6em; }
:deep(.vb-safe-markdown pre) { overflow-x: auto; padding: .7em; border-radius: 8px; background: #eef5f1; white-space: pre; }
:deep(.vb-safe-markdown code) { padding: .08em .25em; border-radius: 4px; background: #eef5f1; }
:deep(.vb-safe-markdown pre code) { padding: 0; }
:deep(.vb-markdown-table-wrap) { max-width: 100%; overflow-x: auto; }
:deep(.vb-safe-markdown table) { border-collapse: collapse; width: max-content; min-width: 100%; }
:deep(.vb-safe-markdown :is(th,td)) { border: 1px solid #dce9e2; padding: .35em .6em; text-align: left; }
:deep(.vb-safe-markdown th) { background: #e9f4ed; }
.vb-simple-message-meta { display: block; margin-top: 7px; color: var(--vb-faint); font-size: 10px; }
.vb-simple-message.is-user .vb-simple-message-meta { text-align: right; }
.vb-simple-loading { display: flex; align-items: center; gap: 9px; min-height: 28px; color: var(--vb-muted); font-size: 13px; }
.vb-simple-loading .vb-loading-ring { width: 16px; height: 16px; }
.vb-simple-error { color: var(--vb-danger); font-size: 12px; line-height: 1.8; }
.vb-simple-retry { margin-top: 8px; font-size: 11px; }
.vb-simple-composer { position: relative; z-index: 3; flex: none; padding: 16px 36px 14px; border-top: 1px solid var(--vb-line); background: var(--vb-surface); }
.vb-chat-jump-bottom { position:absolute; left:50%; top:-54px; transform:translateX(-50%); z-index:5; width:42px; height:42px; display:grid; place-items:center; padding:0; border:1px solid var(--vb-line); border-radius:50%; background:var(--vb-surface-strong); color:var(--vb-accent); box-shadow:var(--vb-shadow-hover); cursor:pointer; }
.vb-chat-jump-bottom svg { transform:rotate(90deg); }
.vb-chat-jump-bottom:hover { background:var(--vb-accent-soft); }
.vb-chat-jump-bottom:focus-visible { outline:2px solid var(--vb-accent); outline-offset:3px; }
.vb-simple-composer-inner { max-width: 820px; margin: 0 auto; }
.vb-simple-tools { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 3px 10px; }
.vb-simple-quick summary { font-size: 11px; }
.vb-simple-quick-panel { bottom: calc(100% + 12px); left: 0; display: grid; gap: 3px; width: min(420px, calc(100vw - 50px)); padding: 7px; }
.vb-simple-quick-panel button { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 11px; border: 0; border-radius: 7px; background: transparent; color: var(--vb-ink); font-size: 12px; line-height: 1.6; text-align: left; }
.vb-simple-quick-panel button svg { flex: none; color: var(--vb-sage); }
.vb-simple-quick-panel button:hover { background: var(--vb-accent-soft); }
.vb-simple-status { color: var(--vb-muted); font-size: 10px; }
.vb-simple-editor { padding: 13px 15px 10px; border: 1px solid var(--vb-line); border-radius: 15px; background: var(--vb-surface-strong); transition: border-color .15s, box-shadow .15s; }
.vb-simple-editor:focus-within { border-color: var(--vb-sage); box-shadow: 0 0 0 3px color-mix(in srgb, var(--vb-sage) 10%, transparent); }
.vb-simple-editor textarea { display: block; width: 100%; min-height: 54px; max-height: 160px; padding: 0; border: 0; border-radius: 0; outline: none; background: transparent; color: var(--vb-ink); resize: vertical; font: inherit; font-size: 14px; line-height: 1.8; }
.vb-simple-editor textarea:focus-visible { outline: none; }
.vb-simple-editor-bottom { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 7px; }
.vb-chat-input-tools{flex-wrap:wrap;min-width:0}
.vb-chat-attach-button,.vb-chat-search-toggle{flex-shrink:0;white-space:nowrap}
.vb-chat-send-actions{display:flex;align-items:center;gap:8px;flex:none}
.vb-chat-send-actions .vb-simple-send{min-height:44px}
.vb-chat-voice-button{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:44px;min-height:44px;padding:8px 11px;border:1px solid var(--vb-line);border-radius:12px;background:var(--vb-accent-soft);color:var(--vb-accent);font:inherit;font-size:12px;cursor:pointer;white-space:nowrap;transition:background 160ms,border-color 160ms}
.vb-chat-voice-button:hover{border-color:var(--vb-sage)}
.vb-chat-voice-button:focus-visible{outline:2px solid var(--vb-accent);outline-offset:3px}
.vb-chat-voice-button.is-listening{background:var(--vb-accent);color:#fff;border-color:var(--vb-accent)}
.vb-chat-voice-button:disabled{opacity:.55;cursor:default}
.vb-voice-help,.vb-voice-status{margin:7px 2px 0;color:var(--vb-muted);font-size:11px;line-height:1.6;overflow-wrap:anywhere}
.vb-voice-status.is-error{color:var(--vb-danger)}
.vb-simple-editor-bottom > span { color: var(--vb-faint); font-size: 10px; }
.vb-chat-file-input { display: none; }
.vb-chat-input-tools { display: flex; align-items: center; gap: 12px; min-width: 0; }
.vb-chat-input-tools > span { color: var(--vb-faint); font-size: 10px; }
.vb-chat-attach-button { display: inline-flex; align-items: center; gap: 4px; padding: 5px; border: 0; border-radius: 6px; color: var(--vb-accent); background: transparent; font-size: 11px; }
.vb-chat-attach-button:hover { background: var(--vb-accent-soft); }
.vb-chat-search-toggle { display: inline-flex; align-items: center; gap: 5px; padding: 5px 7px; border-radius: 7px; color: var(--vb-accent); background: var(--vb-accent-soft); font-size: 11px; cursor: pointer; white-space: nowrap; }
.vb-chat-search-toggle input { margin: 0; accent-color: var(--vb-accent); }
.vb-chat-search-status, .vb-chat-search-warning { display: block; margin-top: 8px; color: var(--vb-muted); font-size: 11px; line-height: 1.6; }
.vb-chat-search-warning { color: var(--vb-danger); }
.vb-chat-sources { margin-top: 9px; color: var(--vb-muted); font-size: 11px; }
.vb-chat-sources summary { width: fit-content; color: var(--vb-accent); cursor: pointer; }
.vb-chat-sources ol { display: grid; gap: 7px; margin: 8px 0 0; padding-left: 21px; }
.vb-chat-sources li { padding-left: 2px; line-height: 1.55; overflow-wrap: anywhere; }
.vb-chat-sources a { color: var(--vb-accent); text-decoration: underline; text-underline-offset: 2px; }
.vb-chat-sources li small { display: block; margin-top: 2px; color: var(--vb-faint); font-size: 10px; }
.vb-chat-draft-attachments, .vb-chat-sent-attachments { display: flex; flex-wrap: wrap; gap: 8px; }
.vb-chat-draft-attachments { max-height: 140px; margin-bottom: 12px; overflow-y: auto; }
.vb-chat-sent-attachments { margin-bottom: 9px; }
.vb-chat-file { display: flex; align-items: center; gap: 8px; max-width: 100%; min-width: 0; padding: 8px 10px; border: 1px solid var(--vb-line); border-radius: 10px; background: var(--vb-surface-strong); color: var(--vb-ink); text-align: left; }
.vb-chat-file > svg, .vb-chat-file-preview > svg { flex: none; color: var(--vb-accent); }
.vb-chat-file img { width: 40px; height: 40px; flex: none; border-radius: 5px; object-fit: cover; }
.vb-chat-file span { min-width: 0; }
.vb-chat-file strong { display: block; max-width: 210px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; font-weight: 500; }
.vb-chat-file small { display: block; max-width: 230px; margin-top: 3px; color: var(--vb-muted); font-size: 10px; line-height: 1.5; overflow-wrap: anywhere; }
.vb-chat-file.is-failed { border-color: var(--vb-danger); }
.vb-chat-file.is-failed small { color: var(--vb-danger); }
.vb-chat-file-preview { display: flex; align-items: center; gap: 8px; min-width: 0; padding: 0; border: 0; background: transparent; color: inherit; text-align: left; }
.vb-chat-file-preview:disabled { opacity: 1; }
.vb-chat-file-remove { display: grid; place-items: center; align-self: flex-start; flex: none; width: 23px; height: 23px; padding: 0; border: 0; border-radius: 5px; background: transparent; color: var(--vb-muted); }
.vb-chat-file-remove:hover { background: var(--vb-accent-soft); color: var(--vb-ink); }
.vb-chat-image-preview { display: block; max-width: 100%; max-height: 65vh; margin: 0 auto; object-fit: contain; }
.vb-chat-text-preview { max-height: 60vh; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--vb-ink); font: inherit; font-size: 13px; line-height: 1.9; }
.vb-simple-send { flex: none; min-height: 34px; padding: 7px 13px; border-radius: 9px; font-size: 12px; box-shadow: none; }
.vb-simple-footnote { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 9px 3px 0; color: var(--vb-faint); font-size: 10px; }
.vb-simple-privacy summary { color: var(--vb-faint); font-size: 10px; }
.vb-simple-privacy-panel { bottom: calc(100% + 12px); left: 0; width: min(510px, calc(100vw - 45px)); padding: 15px 17px; }
.vb-simple-privacy-panel p { color: var(--vb-muted); font-size: 11px; line-height: 1.85; }
.vb-simple-privacy-panel p + p { margin-top: 8px; }
.vb-simple-notice { margin-top: 9px; color: var(--vb-danger); font-size: 11px; line-height: 1.6; }
@media (max-width: 1000px) {
  .vb-simple-header { gap: 16px; padding: 22px 25px; }
  .vb-simple-title p { max-width: 230px; font-size: 11px; }
  .vb-simple-actions { gap: 7px; }
  .vb-simple-scroll { padding-inline: 25px; }
  .vb-simple-composer { padding-inline: 25px; }
}
@media (max-width: 760px) {
  :global(.vb-app.is-chat .vb-main) { height: calc(100dvh - 112px - env(safe-area-inset-bottom)); }
  .vb-simple-header { gap: 12px; padding: 18px 21px; }
  .vb-simple-title h1 { font-size: 19px; }
  .vb-simple-title p { max-width: none; }
  .vb-simple-scroll { padding: 22px 21px; }
  .vb-simple-welcome { padding-top: 25px; }
  .vb-simple-welcome h2 { font-size: 25px; }
  .vb-simple-welcome > p { font-size: 12px; }
  .vb-simple-starters { gap: 10px; margin-top: 23px; }
  .vb-simple-starters button { min-height: 76px; padding: 13px 15px; font-size: 12px; }
  .vb-simple-composer { padding: 12px 21px 10px; }
  .vb-simple-thread { gap: 24px; padding-top: 2px; }
  .vb-simple-text { font-size: 13px; }
}
@media(max-width:360px){.vb-chat-voice-button>span{display:none}}
@media (max-width: 580px) {
  .vb-simple-editor-bottom:has(.vb-voice-record-open){flex-wrap:wrap}
  .vb-simple-editor-bottom:has(.vb-voice-record-open) .vb-chat-send-actions{margin-left:auto}
  .vb-chat-input-tools > span:not(.is-credit-short) { display: none; }
  .vb-chat-input-tools:has(> .is-credit-short) { flex-wrap: wrap; flex: 1; }
  .vb-chat-input-tools > .is-credit-short { flex-basis: 100%; font-size: 11px; line-height: 1.5; }
  .vb-chat-send-actions{gap:6px}
  .vb-chat-voice-button{padding:6px 8px;font-size:11px}
  .vb-chat-draft-attachments { max-height: 100px; }
  .vb-chat-file strong { max-width: 170px; }
  .vb-simple-header { flex-wrap: wrap; gap: 12px; padding: 16px 18px; }
  .vb-simple-title { width: 100%; }
  .vb-simple-title p { margin-top: 3px; font-size: 11px; }
  .vb-simple-actions { width: 100%; }
  .vb-simple-options { margin-left: auto; }
  .vb-simple-date { padding: 7px 9px; }
  .vb-simple-date input { width: 115px; font-size: 11px; }
  .vb-simple-new { min-height: 34px; padding: 7px 10px; font-size: 11px; }
  .vb-simple-scroll { padding: 16px 18px; }
  .vb-simple-welcome { padding-top: 16px; padding-bottom: 24px; }
  .vb-simple-welcome h2 { font-size: 24px; }
  .vb-simple-starters { grid-template-columns: 1fr; gap: 8px; margin-top: 20px; }
  .vb-simple-starters button { min-height: 56px; padding: 12px 14px; }
  .vb-simple-context { margin-top: 15px; font-size: 10px; }
  .vb-simple-composer { padding: 11px 15px 10px; }
  .vb-simple-editor { padding: 11px 12px 9px; border-radius: 13px; }
  .vb-simple-editor textarea { min-height: 48px; font-size: 13px; }
  .vb-simple-editor-bottom > span { font-size: 9px; }
  .vb-simple-send { padding: 6px 10px; font-size: 11px; }
  .vb-simple-status { font-size: 9px; text-align: right; }
  .vb-simple-message { gap: 8px; }
  .vb-simple-message.is-user { max-width: 90%; }
  .vb-simple-message.is-user .vb-simple-message-body { padding: 10px 13px 8px; }
}
/* Match the overview glass material without changing chat, scroll or sending logic. */
.vb-simple-chat{background:transparent}
.vb-simple-header,.vb-simple-composer{background:var(--vb-liquid-fill);backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%)}
.vb-simple-starters button,.vb-simple-editor,.vb-simple-date,.vb-simple-message .vb-simple-message-body{background:var(--vb-liquid-fill);border:1px solid var(--vb-liquid-edge);border-radius:22px;box-shadow:var(--vb-liquid-shadow);backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);color:var(--vb-ink)}
.vb-simple-starters button{transition:transform 180ms,box-shadow 180ms,border-color 180ms}
.vb-simple-starters button:is(:hover,:focus-visible){border-color:var(--vb-sage);box-shadow:inset 0 1px 0 #ffffff99,0 12px 28px #1c3f311a}
.vb-simple-editor:focus-within{border-color:var(--vb-sage);box-shadow:var(--vb-liquid-shadow),0 0 0 3px color-mix(in srgb,var(--vb-sage) 18%,transparent)}
.vb-simple-message .vb-simple-message-body{padding:14px 17px;max-width:100%}
.vb-simple-message.is-user .vb-simple-message-body{background:color-mix(in srgb,var(--vb-accent-soft) 74%,transparent);border-radius:22px 8px 22px 22px}
.vb-simple-chat{--vb-muted:var(--vb-liquid-muted);--vb-faint:var(--vb-liquid-faint)}
@media(hover:hover){.vb-simple-starters button:hover{transform:translateY(-2px)}}
@supports not ((backdrop-filter:blur(18px)) or (-webkit-backdrop-filter:blur(18px))){.vb-simple-header,.vb-simple-composer,.vb-simple-starters button,.vb-simple-editor,.vb-simple-date,.vb-simple-message .vb-simple-message-body{background:var(--vb-liquid-fallback)}}
@media(prefers-reduced-transparency:reduce){.vb-simple-header,.vb-simple-composer,.vb-simple-starters button,.vb-simple-editor,.vb-simple-date,.vb-simple-message .vb-simple-message-body{background:var(--vb-liquid-fallback);backdrop-filter:none;-webkit-backdrop-filter:none}}
@media(prefers-reduced-motion:reduce){.vb-simple-starters button{transition:none}.vb-simple-starters button:hover{transform:none}}
@media(forced-colors:active){.vb-simple-header,.vb-simple-composer,.vb-simple-starters button,.vb-simple-editor,.vb-simple-date,.vb-simple-message .vb-simple-message-body{background:Canvas;color:CanvasText;border-color:CanvasText;box-shadow:none;backdrop-filter:none}}
/* Keep the composer compact; reserve the pane for the answer. */
.vb-simple-composer{padding:8px 36px 6px}
.vb-simple-editor{padding:8px 12px 7px}
.vb-simple-editor textarea{min-height:28px;max-height:120px;line-height:1.6;resize:none;overflow-y:auto}
.vb-simple-editor-bottom{flex-wrap:wrap;gap:6px 8px;margin-top:3px}
.vb-chat-input-tools{gap:8px;flex:none}
.vb-chat-credit{min-width:0;flex:1;font-size:10px;line-height:1.5}
.vb-simple-footnote{justify-content:flex-start;gap:6px 14px;margin-top:3px;min-height:24px}
.vb-simple-footnote summary{min-height:24px}
.vb-chat-footnote-end{display:flex;align-items:center;gap:12px;margin-left:auto;white-space:nowrap}
.vb-simple-footnote .vb-simple-status{margin-left:auto}
@media(max-width:1000px){.vb-simple-composer{padding-inline:25px}}
@media(max-width:760px){
 .vb-simple-composer{padding:5px 12px 4px}
 .vb-simple-header{padding:10px 14px;gap:6px}
 .vb-simple-title p{display:none}
 .vb-simple-title h1{font-size:18px}
 .vb-simple-actions{gap:6px}
 .vb-simple-date{padding:6px 8px}
 .vb-simple-new{min-height:36px;padding:6px 9px}
 .vb-simple-options summary{min-height:36px;padding-block:4px;box-sizing:border-box}
 .vb-simple-editor{padding:7px 10px 6px}
 .vb-simple-editor textarea{font-size:16px;line-height:1.5}
 .vb-chat-credit:not(.is-credit-short){display:none}
 .vb-chat-credit.is-credit-short{order:3;flex:1 0 100%;font-size:11px;line-height:1.4}
 .vb-chat-send-actions{gap:6px;margin-left:auto}
 .vb-chat-input-tools{gap:6px}
 .vb-chat-attach-button{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0}
 .vb-chat-attach-button>span,.vb-chat-voice-button>span{display:none}
 .vb-chat-voice-button{width:44px;padding:6px}
 .vb-chat-search-toggle{min-height:44px;padding:4px 6px;font-size:11px;box-sizing:border-box}
 .vb-simple-footnote{gap:5px 12px;min-height:28px}
 .vb-simple-footnote summary{min-height:28px}
 .vb-simple-privacy{position:static}
 .vb-simple-privacy-panel{left:12px;right:12px;width:auto;bottom:calc(100% + 8px);max-height:min(360px,max(100px,calc(100dvh - var(--vb-chat-header-height) - var(--vb-chat-composer-height) - 100px)));overflow-y:auto}
 .vb-chat-keyboard-hint{display:none}
 .vb-simple-scroll{padding-inline:12px}
 .vb-simple-thread{gap:18px;padding-top:0}
 .vb-simple-message.is-assistant{display:block}
 .vb-simple-avatar{display:none}
 .vb-simple-message.is-assistant .vb-simple-message-body{width:100%;padding:12px 14px}
}
@media(max-width:360px){
 .vb-chat-search-toggle{width:44px;justify-content:center}
 .vb-chat-search-toggle>span{display:none}
 .vb-simple-send{width:44px;padding:6px;justify-content:center}
 .vb-simple-send>span{display:none}
 .vb-simple-send>svg{margin:0}
}
.vb-simple-history-button{display:inline-grid;place-items:center;flex:none;width:40px;height:40px;min-height:40px;padding:0;border:1px solid rgba(170,207,190,.48);border-radius:50%;background:var(--vb-liquid-fill);color:var(--vb-accent);box-shadow:inset 0 1px 0 rgba(255,255,255,.65),0 4px 14px rgba(28,63,49,.07);backdrop-filter:blur(14px) saturate(150%);-webkit-backdrop-filter:blur(14px) saturate(150%);transition:background 160ms,box-shadow 160ms,transform 160ms}
.vb-simple-history-button:hover,.vb-simple-history-button[aria-expanded="true"]{background:var(--vb-accent-soft);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 5px 18px rgba(28,63,49,.13)}
.vb-simple-history-button:active{transform:scale(.96)}
.vb-chat-history-dialog-body{height:min(520px,calc(100dvh - 200px));min-height:160px}
@media(min-width:1080px){.vb-simple-history-button{position:absolute;left:16px;top:calc(100% + 16px)}}
@media(prefers-reduced-motion:reduce){.vb-simple-history-button{transition:none}.vb-simple-history-button:active{transform:none}}
@media(max-width:380px){.vb-simple-actions{gap:4px}.vb-simple-date input{width:90px}.vb-simple-new{padding-inline:8px}}
@media(max-width:360px){.vb-simple-new>svg{display:none}}
</style>
