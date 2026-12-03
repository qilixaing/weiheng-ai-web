<script setup>
import {computed,onMounted,onBeforeUnmount} from 'vue';
import {accountUser} from '../lib/storageScope.js';
import {mobileMoreItems} from '../lib/mobileNavigation.js';
import ModalShell from './ModalShell.vue';
import AppIcon from './AppIcon.vue';
defineProps({active:String});
defineEmits(['close','select']);
const items=computed(()=>mobileMoreItems(accountUser.value?.role));
let main,previousMainOverflow,previousBodyOverflow;
onMounted(()=>{
 main=document.querySelector('.vb-main');
 previousBodyOverflow=document.body.style.overflow;
 previousMainOverflow=main?.style.overflowY;
 document.body.style.overflow='hidden';
 if(main)main.style.overflowY='hidden';
});
onBeforeUnmount(()=>{
 document.body.style.overflow=previousBodyOverflow;
 if(main)main.style.overflowY=previousMainOverflow||'';
});
</script>
<template>
 <ModalShell title="更多" class="vb-mobile-more-overlay" @close="$emit('close')">
  <nav id="vb-mobile-more" class="vb-mobile-more-links" aria-label="更多功能">
   <button v-for="[key,label,icon] in items" :key="key" type="button" :aria-current="active===key?'page':undefined" :class="{'is-active':active===key}" @click="$emit('select',key)"><AppIcon :name="icon" :size="20" /><span>{{ label }}</span><AppIcon name="chevron" :size="16" /></button>
  </nav>
 </ModalShell>
</template>
