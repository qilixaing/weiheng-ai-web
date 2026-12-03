import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { createMcpHandler } from '../server/mcp-server.mjs';

test('read-only MCP initialize, list, call and error boundaries',async t=>{
 const handler=createMcpHandler(),server=createServer(async(req,res)=>{if(!await handler(req,res,new URL(req.url,'http://localhost')))res.end();});
 server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>server.close());
 const url=`http://127.0.0.1:${server.address().port}/mcp`;
 const call=async(id,method,params)=>{const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id,method,...(params?{params}:{})})});assert.equal(response.status,200);return response.json();};
 const init=await call(1,'initialize');assert.equal(init.result.serverInfo.name,'weiheng-readonly-foods');
 const listed=await call(2,'tools/list');assert.deepEqual(listed.result.tools.map(tool=>tool.name),['search_foods','get_food_detail','calculate_nutrition','compare_with_targets']);
 const search=JSON.parse((await call(3,'tools/call',{name:'search_foods',arguments:{query:'香蕉',limit:1}})).result.content[0].text);
 assert.ok(search.foods.length);const foodId=search.foods[0].foodId;
 const detail=JSON.parse((await call(4,'tools/call',{name:'get_food_detail',arguments:{foodId}})).result.content[0].text);
 assert.equal(detail.foodId,foodId);assert.equal(detail.basis,'每 100 克可食部');
 const nutrition=JSON.parse((await call(5,'tools/call',{name:'calculate_nutrition',arguments:{items:[{foodId,grams:100}]}})).result.content[0].text);
 assert.equal(nutrition.totals.energy.value,detail.per100.energy);
 const invalid=(await call(6,'tools/call',{name:'save_record',arguments:{}})).result;
 assert.equal(invalid.isError,true);
 assert.equal((await call(7,'unknown/method')).error.code,-32601);
});
