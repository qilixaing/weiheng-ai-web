// The boot overlay may close only after content styles can actually be painted.
export async function startWorkspace(document,loadContent){
  await new Promise((resolve,reject)=>{
    const link=document.createElement('link');
    link.rel='stylesheet';link.href='/content-dist/vitabalance.css';
    link.addEventListener('load',resolve,{once:true});
    link.addEventListener('error',()=>reject(new Error('Workspace stylesheet could not be loaded.')),{once:true});
    document.head.append(link);
  });
  return loadContent();
}
