<script setup>
import {inject} from 'vue';
defineProps({columns:{type:Array,required:true},rows:{type:Array,default:()=>[]},empty:{type:String,default:'当前没有匹配记录。'}});
const clearFilters=inject('adminClearFilters',null);
</script>

<template>
  <div v-if="!rows.length" class="admin-empty">
    <slot name="empty"><span>{{empty}}</span><button v-if="clearFilters" type="button" @click="clearFilters()">清除筛选并刷新</button></slot>
  </div>
  <div v-else class="admin-table-scroll" tabindex="0" aria-label="数据表格">
    <table>
      <thead><tr><th v-for="column in columns" :key="column.key" scope="col">{{column.label}}</th></tr></thead>
      <tbody>
        <tr v-for="(row,index) in rows" :key="row.id??index">
          <td v-for="column in columns" :key="column.key">
            <slot :name="column.key" :row="row">{{row[column.key]??'—'}}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.admin-table-scroll{overflow:auto;border:1px solid var(--vb-line);border-radius:8px}
table{width:100%;border-collapse:collapse;text-align:left;min-width:max-content;background:var(--vb-surface)}
th,td{padding:10px 12px;border-bottom:1px solid var(--vb-line);vertical-align:top;max-width:500px;overflow-wrap:anywhere}
th{background:var(--vb-accent-soft);font-size:12px;color:var(--vb-muted)}
td{font-size:13px}
tr:last-child td{border-bottom:0}
.admin-empty{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px;margin:0;color:var(--vb-muted);border:1px dashed var(--vb-line);border-radius:8px}
.admin-empty :deep(button){border:1px solid var(--vb-line);border-radius:6px;padding:6px 10px;background:var(--vb-surface);color:var(--vb-accent);font:inherit;cursor:pointer}
</style>
