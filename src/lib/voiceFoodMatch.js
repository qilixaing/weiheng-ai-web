import {searchFoods} from '../data/catalogue.js';
const aliases=new Map([['rice','米饭'],['eggs','鸡蛋'],['egg','鸡蛋'],['milk','牛奶'],['chicken leg','鸡腿'],['chicken legs','鸡腿'],['drumstick','鸡腿'],['drumsticks','鸡腿']]);

// Keep the spoken query separate from the selected catalogue identity. Choosing
// one preparation must not replace the query or hide the other preparations.
export function voiceFoodOptions(name){
 const spoken=String(name||'').trim(),query=aliases.get(spoken.toLowerCase())||spoken;
 if(!query)return[];
 return searchFoods(query,30).filter(food=>{
  if(query==='鸡腿')return /^鸡(?:大|小)?腿(?:肉)?(?:[（(，,]|$)/.test(food.name);
  if(query==='米饭')return /^(?:白|熟|蒸|煮熟的?)?米饭(?:[（(，,]|$)/.test(food.name);
  if(query==='鸡蛋')return /^鸡蛋(?:[（(，,]|$)/.test(food.name);
  return food.name.toLowerCase().includes(query.toLowerCase());
 }).slice(0,8);
}
