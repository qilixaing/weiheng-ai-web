<script setup>
import {computed} from 'vue';
import {portionPresets} from '../lib/portionPresets.js';
const props=defineProps({food:Object});const emit=defineEmits(['choose']);
const options=computed(()=>portionPresets(props.food));
</script>
<template><div v-if="options.length" class="vb-portion-presets"><span>份量参考</span><button v-for="p in options" :key="p.label" class="vb-button vb-button-quiet" type="button" @click="emit('choose',p.grams)">{{ p.label }}</button><small>按份量大小调整克数。用杯估重时，请区分毫升和克。</small></div></template>
