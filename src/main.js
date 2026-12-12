import {createApp} from 'vue';
import {initializeStorageScope} from './lib/storageScope.js';
import './styles/content.css';
import './styles/campus.css';
import './styles/liquid-cards.css';
import './styles/theme-palette.css';
import './styles/cursor-tooltips.css';
import './styles/sticky-topbar.css';
import './styles/chat-glass.css';
import './styles/control-glass.css';
import './styles/glass-finish.css';
import {installCursorTooltips} from './lib/cursorTooltips.js';
// Mount the real workspace once. The HTML preloads its code without evaluating
// account storage; identity must be confirmed before App reads that storage.
function mountReady(component){
 createApp(component).mount('#app');
 const stopTooltips=installCursorTooltips(document.getElementById('app'));
 window.addEventListener('pagehide',event=>{if(!event.persisted)stopTooltips();});
 requestAnimationFrame(()=>requestAnimationFrame(()=>window.dispatchEvent(new Event('app-ready'))));
}
async function start(){
 try{
  await initializeStorageScope();
  const {default:App}=await import('./App.vue');
  mountReady(App);
 }catch{
  const {default:HomeEntry}=await import('./HomeEntry.vue');
  mountReady(HomeEntry);
 }
}
void start();
