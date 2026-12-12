export function createChatScroll({viewport,isActive=()=>true,onChange=()=>{},threshold=64}){
 let following=true;
 const visible=()=>isActive()&&viewport()&&viewport().clientHeight>0;
 const welcome=el=>el.classList?.contains('is-empty');
 const distance=el=>Math.max(0,el.scrollHeight-el.clientHeight-el.scrollTop);
 function update(){const el=viewport();onChange(!!(visible()&&!welcome(el)&&distance(el)>threshold));}
 function layout(force=false){
  if(force)following=true;
  if(!visible()){onChange(false);return;}
  const el=viewport();
  // Welcome suggestions start at the top. Leave manual scrolling alone on resize.
  if(welcome(el)){
   following=true;
   if(force)el.scrollTop=0;
   onChange(false);
   return;
  }
  if(following)el.scrollTop=Math.max(0,el.scrollHeight-el.clientHeight);update();
 }
 function onScroll(){if(!visible())return;following=welcome(viewport())||distance(viewport())<=threshold;update();}
 return{layout,onScroll,jump:()=>layout(true)};
}
