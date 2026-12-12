// Premultiplied scene. A single coverage mask replaces the original ink inside the lens.
const fragment = `
precision highp float;
uniform sampler2D labels;
uniform vec2 size, center, halfBox, extent;
uniform float lift, night, pixel;
vec4 over(vec4 a,vec4 b){return a+b*(1.-a.a);}
vec4 paint(vec3 rgb,float alpha){return vec4(rgb*alpha,alpha);}
void main(){
 vec2 uv=vec2(gl_FragCoord.x, size.y/pixel-gl_FragCoord.y)*pixel/size;
 vec4 base=texture2D(labels,uv);
 vec2 d=uv*size-center;
 float r=min(halfBox.x,halfBox.y);
 vec2 v=sign(d)*max(abs(d)-(halfBox-r),vec2(0.));
 float sd=length(v)-r;
 if(sd>12.){gl_FragColor=base;return;}
 float p=lift;
 vec3 shade=mix(vec3(.086,.302,.341),vec3(.008,.047,.094),night);
 vec4 shadow=paint(shade,(.09+.13*p)*exp(-max(sd,0.)*.31)*(.85+.3*d.y/halfBox.y));
 vec4 outside=over(base,shadow);
 if(sd>pixel){gl_FragColor=outside;return;}
 vec2 q=.5+.5*d/halfBox;
 vec3 top=mix(vec3(.969,1.,.996),vec3(.161,.298,.314),night);
 vec3 mid=mix(vec3(.894,.973,.965),vec3(.086,.2,.212),night);
 vec3 bot=mix(vec3(.894,.961,1.),vec3(.161,.341,.337),night);
 vec4 glass=paint(mix(mix(top,mid,min(q.y*2.,1.)),bot,max(q.y*2.-1.,0.)),(.61+.39*p)*.93);
 float y=q.y;
 float shine=.86*(1.-smoothstep(0.,.055,y))+.45*smoothstep(.78,.94,y)*(1.-smoothstep(.94,1.,y));
 float bevel=.44+.56*p;
 glass=over(paint(shade,.14*bevel*(smoothstep(0.,.055,y)*(1.-smoothstep(.055,.19,y))+smoothstep(.94,1.,y))),glass);
 glass=over(paint(vec3(1.),shine*bevel),glass);
 glass=over(paint(mix(vec3(.52,.875,.914),vec3(.69,.75,.97),q.x),(.24+.76*p)*(.67*(1.-smoothstep(0.,.075,q.x))+.61*smoothstep(.91,1.,q.x))),glass);
 float diag=dot(q,extent*extent)/dot(extent,extent);
 float dim=smoothstep(.3,.55,diag)*(1.-smoothstep(.55,.81,diag));
 float edge=1.-smoothstep(.8+.5*p-pixel,.8+.5*p+pixel,abs(sd));
 glass=over(paint(mix(vec3(1.),shade,dim),edge*(.9-.72*dim)),glass);

 // DragLens.kt samples in the fully expanded layer, compensating for its animated scale.
 vec2 scale=halfBox/extent;
 vec2 delta=d/scale;
 float radius=min(extent.x,extent.y);
 vec2 radial=sign(delta)*max(abs(delta)-(extent-radius),vec2(0.));
 float dist=length(radial);
 vec2 normal=radial/max(.001,dist);
 float rim=smoothstep(.66,1.,dist/radius);
 vec2 source=(center+scale*(delta*(1.-.257*p)+normal*radius*p*(.13*rim-.16*rim*rim)))/size;
 vec2 spread=scale*normal*p*(.004+.028*rim)*radius/size;
 float a=texture2D(labels,source).a;
 float b=texture2D(labels,source-spread).a;
 float g=texture2D(labels,source+spread).a;
 float opacity=max(a,max(b,g)*.62);
 vec3 accent=mix(vec3(0.,.486,.408),vec3(.541,1.,.871),night);
 vec3 light=mix(accent,vec3(.22,.73,.96),rim*p*.46);
 vec4 ink=vec4(light*vec3(g,a,b)+light*(opacity-a)*.28,opacity);
 gl_FragColor=mix(over(mix(base,ink,smoothstep(0.,.06,p)),glass),outside,smoothstep(-pixel*.6,pixel*.6,sd));
}`;

export function renderer(canvas,scene){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,powerPreference:'low-power'});
 if(!gl)return layered(canvas,scene);
 const program=gl.createProgram();
 function attach(type,source){
  const shader=gl.createShader(type);
  gl.shaderSource(shader,source);
  gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);
  gl.deleteShader(shader);
 }
 attach(gl.VERTEX_SHADER,'attribute vec2 point;void main(){gl_Position=vec4(point,0.,1.);}');
 attach(gl.FRAGMENT_SHADER,fragment);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const buf=gl.createBuffer(),tex=gl.createTexture(),point=gl.getAttribLocation(program,'point');
 gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(point);
 gl.vertexAttribPointer(point,2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 const u=Object.fromEntries('size center halfBox extent lift night pixel'.split(' ').map(k=>[k,gl.getUniformLocation(program,k)]));
 return {
  upload(dpr,dark){
   gl.viewport(0,0,canvas.width,canvas.height);
   gl.uniform2f(u.size,canvas.width/dpr,canvas.height/dpr);
   gl.uniform1f(u.pixel,1/dpr);
   gl.uniform1f(u.night,+dark);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,scene);
  },
  draw(x,y,w,h,p,W,H){
   gl.uniform2f(u.center,x,y);
   gl.uniform2f(u.halfBox,w/2,h/2);
   gl.uniform2f(u.extent,W/2,H/2);
   gl.uniform1f(u.lift,p);
   gl.drawArrays(gl.TRIANGLES,0,3);
  },
  dispose(){gl.deleteTexture(tex);gl.deleteBuffer(buf);gl.deleteProgram(program);}
 };
}

// Six disjoint bands, as on older Android. Never paint two copies of a glyph.
export function layered(canvas,scene){
 const ctx=canvas.getContext('2d');
 let ratio,dark;
 return {
  upload(d,n){ratio=d;dark=n;},
  draw(x,y,w,h,p){
   const r=Math.min(w,h)/2;
   ctx.setTransform(ratio,0,0,ratio,0,0);
   ctx.clearRect(0,0,canvas.width,canvas.height);
   function pill(path,i){
    const a=r*.06*i,b=w/2-a,c=h/2-a;
    path.moveTo(x+b,y);
    for(const [dx,dy,ex,ey] of [[b,c,0,c],[-b,c,-b,0],[-b,-c,0,-c],[b,-c,b,0]])
     path.arcTo(x+dx,y+dy,x+ex,y+ey,r-a);
    path.closePath();
   }
   const shape=new Path2D();
   pill(shape,0);
   ctx.shadowColor='#12393540';ctx.shadowBlur=6*ratio;
   const grad=ctx.createLinearGradient(0,y-h/2,0,y+h/2);
   (dark?['#426465','#173739','#325859']:['#ffffff','#ddf6f3','#e5f6ff']).forEach((c,i)=>grad.addColorStop(i/2,c));
   ctx.globalAlpha=.64+.33*p;ctx.fillStyle=grad;ctx.fill(shape);
   ctx.shadowBlur=0;ctx.globalAlpha=1;
   for(let i=-1;i<6;i++){
    const mask=new Path2D();
    if(i<0)mask.rect(0,0,canvas.width,canvas.height);else pill(mask,i);
    if(i<5)pill(mask,i+1);
    ctx.save();ctx.clip(mask,'evenodd');
    const zoom=i<0?1:1+p*(.18+.032*i);
    ctx.translate(x,y);ctx.scale(zoom,zoom);
    ctx.drawImage(scene,-x,-y,scene.width/ratio,scene.height/ratio);ctx.restore();
   }
   ctx.strokeStyle='#ffffffba';ctx.stroke(shape);
  },
  dispose(){}
 };
}
