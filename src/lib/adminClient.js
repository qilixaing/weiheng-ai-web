export async function adminRequest(path, params = {}, {method='GET',body,signal} = {}) {
  const query=new URLSearchParams();
  for(const [key,value] of Object.entries(params))if(value!==''&&value!=null)query.set(key,String(value));
  const response=await fetch('/api/admin/'+path+(query.size?'?'+query:''),{
    method,cache:'no-store',signal,
    ...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{}),
  });
  if(response.headers.get('content-type')?.includes('application/zip')&&response.ok)return response.blob();
  const result=await response.json();
  if(!response.ok)throw new Error(result.error||'后台请求失败。');
  return result;
}
