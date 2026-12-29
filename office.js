// an endless office behind the search: every worker falls apart when the cursor comes near
import * as THREE from './three.module.min.js';
export function office(R){
const S=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,1,900),PX=25,PZ=27,YAW=.62,PT=.62;
S.add(new THREE.HemisphereLight(0xffffff,0xead9bb,2.2));const sun=new THREE.DirectionalLight(0xfff6e6,2.3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=4;sun.shadow.bias=-.0008;sun.shadow.normalBias=.12;sun.position.set(-120,190,110);S.add(sun,sun.target);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(2000,2000),new THREE.ShadowMaterial({color:0x6a4c22,opacity:.2}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
const rnd=(s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(11),any=a=>a[rnd()*a.length|0];
const U={uT:{value:0},uSt:{value:null},uG:{value:new THREE.Vector2()},uP2:{value:new THREE.Vector2(PX,PZ)},uAll:{value:0}};
const HEAD=`attribute vec3 aL;attribute vec3 aZ;attribute vec4 aK;attribute vec4 aG;uniform float uT,uAll;uniform vec2 uG,uP2;uniform sampler2D uSt;varying vec3 vC;
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
float st(){return max(texelFetch(uSt,ivec2(int(aG.z),0),0).r,uAll);}
float fall(){return aK.w<.5?0.:clamp(st()*1.6-aG.w*.6,0.,1.);}
mat3 spin(float f){return ry(f*(aG.w-.3)*7.)*rx(f*(fract(aG.w*17.3)-.5)*8.);}`,
POS=`float f=fall(),e=f*f*(3.-2.*f),r2=fract(aG.w*41.7),r3=fract(aG.w*97.1),on=st();vec3 l=aL;float ph=aG.z*1.7;
if(aK.w>1.5&&aK.w<2.5)l.y+=.45*max(0.,sin(uT*(9.+fract(ph)*4.)+ph+sign(aL.x)*1.6));
if(aK.w>2.5)l.z+=.35*sin(uT*.9+ph)*(l.y-10.)*.18;
l+=e*vec3((r2-.5)*15.,6.+aG.w*17.+sin(uT*1.3+r3*6.)*.8,(r3-.5)*15.);
vec3 transformed=spin(e)*(position*aZ*(1.-e*(.35+.65*smoothstep(.75,1.,f)*step(.45,r2))))+l;transformed=ry(${YAW.toFixed(2)})*transformed;
float dir=mod(aG.y,2.)*2.-1.;transformed.x+=mod(aG.x*uP2.x+dir*uT*2.6+aG.y*uP2.x*.5,uG.x*uP2.x)-uG.x*uP2.x*.5;transformed.z+=(aG.y-(uG.y-1.)*.5)*uP2.y;
vC=aK.w<-.5?mix(aK.rgb,vec3(.03,.13,1.),smoothstep(.3,.8,on)):aK.rgb;`;
const patch=m=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=HEAD+'\n'+s.vertexShader.replace('#include <begin_vertex>',POS).replace('#include <beginnormal_vertex>',`float q=fall();vec3 objectNormal=ry(${YAW.toFixed(2)})*spin(q*q*(3.-2.*q))*normal;`);if(!m.isMeshDepthMaterial)s.fragmentShader='varying vec3 vC;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=vC;')};return m};
const mat=patch(new THREE.MeshLambertMaterial()),dep=patch(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking})),C=h=>new THREE.Color(h);
const SH=['#2f6bff','#e2391c','#1a9a58','#f6f1e6','#2b2733','#7a4fd0','#ff8a3c','#2aa7b8','#d9477f'],SK=['#f0bd93','#d99a6c','#a86a43','#6f432b','#f7cfae'],HR=['#2a1a14','#111014','#6a3f22','#c98d3f','#8d8a8f'];
function worker(add){const sh=any(SH),sk=any(SK),hr=any(HR),pt=any(['#23202b','#34405c','#5b4a3a']),b=(x,y,z,c,p=1,w=1,h=1,d=1)=>add(x,y,z,w*.97,h*.97,d*.97,c,p),k=rnd(),job=k<.42?0:k<.54?1:k<.64?2:k<.75?3:k<.85?4:5;
 for(let y=0;y<5;y++)for(let x=0;x<4;x++)for(let z=0;z<3;z++)if(x%3==0||z!=1||y==4)b(x-1.5,y+6,z-5,job==4&&x>0&&x<3&&y%3==1?'#ffffff':sh);
 for(let y=0;y<4;y++)for(let x=0;x<4;x++)for(let z=0;z<4;z++){if(x%3&&z%3&&y<3)continue;const eye=z==3&&y==2&&x%3!=0||0;b(x-1.5,y+11,z-5.6,z==3&&y==1&&(x==0||x==3)?'#17131c':y==3||z==0||z==1&&y>1?hr:sk,3)}
 const top=(y,c,w=4)=>{for(let x=0;x<w;x++)for(let z=0;z<w;z++)b(x-(w-1)/2,y,z-4.1-(w-1)/2,c,3)};
 if(job==1){top(15,'#ff9a1f');for(let x=0;x<4;x++)b(x-1.5,14.6,-1.6,'#ff9a1f',3)}else if(job==2){top(15,'#ffffff');top(16,'#ffffff');top(17,'#ffffff')}else if(job==3){top(15,'#d8321a');for(let x=0;x<4;x++)b(x-1.5,14.5,-1.6,'#b3260f',3)}
 else if(job==4){for(let x=0;x<4;x++)b(x-1.5,15,-2.8,x==1||x==2?'#e2391c':'#ffffff',3)}else{for(let x=0;x<4;x++)for(let z=0;z<3;z++)if(rnd()<.8)b(x-1.5,15,z-5.6,hr,3);if(job==5){for(const s of[-1,1]){b(s*2.4,12.6,-4,'#17131c',3);b(s*2.4,13.6,-4,'#17131c',3)}b(0,15.6,-4,'#17131c',3,5,.6,1)}}
 for(const s of[-1,1]){b(s*2.6,9.4,-4,sh);b(s*2.6,8.4,-3.6,sh);for(let z=0;z<3;z++)b(s*(2.5-z*.15),8,z-2.7,sh);b(s*1.9,8.35,.5,sk,2);b(s*1.6,8.35,1.4,sk,2);for(let z=0;z<4;z++)b(s*1.1,5,z-3.6,pt);for(let y=0;y<3;y++)b(s*1.1,y+1.6,-.4,pt);b(s*1.1,.6,.2,'#f3efe6',1,1.2,1,2)}
 add(0,4.2,-4,5,.8,5,'#2a2731',0);add(0,8.6,-6.9,4.6,6,.8,'#2a2731',0);add(0,2,-4,.8,4,.8,'#8d8a92',0);add(0,.4,-4,5,.6,1,'#2a2731',0);add(0,.4,-4,1,.6,5,'#2a2731',0);
 const wd=any(['#d29a5e','#c88a4d','#e0b27c']);add(0,7.1,4,14,.8,7,wd,0);for(const s of[-1,1])for(const z of[1,7])add(s*6.4,3.4,z,.7,6.8,.7,'#3a3744',0);
 add(0,7.75,2.9,4.6,.35,3,'#c9c8cf',0);add(0,9.5,4.7,4.6,3.4,.4,'#c9c8cf',-1);
 if(rnd()<.6)add(4.6,8.1,3,1.2,1.4,1.2,any(['#ff5a3c','#ffffff','#2f6bff']),0);if(rnd()<.45){add(-4.8,7.8,4.5,2.6,.5,3.4,'#ffffff',0);add(-4.7,8.2,4.4,2.5,.35,3.3,'#dfe5f5',0)}else if(rnd()<.5){add(-5,8.1,5.4,1.5,1.4,1.5,'#f6f3ff',0);for(let i=0;i<9;i++)add(-5+(rnd()-.5)*2.4,9.4+rnd()*2.6,5.4+(rnd()-.5)*2.4,1.1,1.1,1.1,any(['#1f8f4e','#2aa85f','#187a41']),0)}}
let mesh,GX=0,GZ=0,stt,tex,hold=[],next=0,W=1,H=1,raf=0,last=0,t0=0,slow=0,pr=1,mx=null,mz=null;
function build(nx,nz){if(mesh){S.remove(mesh);mesh.geometry.dispose();tex.dispose()}GX=nx;GZ=nz;const n=nx*nz,L=[],Z=[],K=[],G=[];
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)worker((x,y,z,w,h,d,c,p)=>{const q=C(c),v=.95+rnd()*.1;L.push(x,y,z);Z.push(w,h,d);K.push(q.r*v,q.g*v,q.b*v,p);G.push(i,j,j*nx+i,rnd())});
 const bx=new THREE.BoxGeometry(1,1,1),g=new THREE.InstancedBufferGeometry();g.index=bx.index;for(const a of['position','normal','uv'])g.setAttribute(a,bx.attributes[a]);[['aL',L,3],['aZ',Z,3],['aK',K,4],['aG',G,4]].forEach(([a,v,s])=>g.setAttribute(a,new THREE.InstancedBufferAttribute(new Float32Array(v),s)));g.instanceCount=L.length/3;
 mesh=new THREE.Mesh(g,mat);mesh.customDepthMaterial=dep;mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;S.add(mesh);
 stt=new Float32Array(n*4);tex=new THREE.DataTexture(stt,n,1,THREE.RGBAFormat,THREE.FloatType);tex.needsUpdate=true;hold=new Float32Array(n);U.uSt.value=tex;U.uG.value.set(nx,nz);O.count=g.instanceCount}
function view(){const w=innerWidth,h=$h();W=w>h?Math.max(190,Math.min(290,w/5.4)):Math.max(118,w/4.6);H=W*h/w;pr=Math.min(devicePixelRatio,pr>1?pr:2);R.setPixelRatio(pr);R.setSize(w,h,false);
 Object.assign(cam,{left:-W/2,right:W/2,top:H/2,bottom:-H/2});cam.position.set(0,7+Math.sin(PT)*400,Math.cos(PT)*400);cam.lookAt(0,7,0);cam.updateProjectionMatrix();
 const nx=Math.ceil(W/PX)+2;let nz=Math.ceil(H/Math.sin(PT)/PZ)+2;if(nx!=GX||nz!=GZ)build(nx,nz);const r=Math.max(W/2+25,H/Math.sin(PT)/2+25);Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:700});sun.shadow.camera.updateProjectionMatrix()}
const $h=()=>document.querySelector('#st').clientHeight;
function cell(i,j){const d=j%2*2-1,w=GX*PX;return[((i*PX+d*U.uT.value*2.6+j*PX*.5)%w+w)%w-w/2,(j-(GZ-1)/2)*PZ]}
function step(dt){const T=U.uT.value;if(T>next){next=T+.28+Math.random()*.3;hold[Math.random()*hold.length|0]=2.2+Math.random()*1.6}
 for(let j=0;j<GZ;j++)for(let i=0;i<GX;i++){const k=j*GX+i;if(mx!=null){const[x,z]=cell(i,j);if(Math.hypot(x-mx,z-mz)<25)hold[k]=Math.max(hold[k],.9)}hold[k]=Math.max(0,hold[k]-dt);const s=stt[k*4];stt[k*4]=hold[k]>0?Math.min(1,s+dt*1.5):Math.max(0,s-dt*.85)}tex.needsUpdate=true}
function draw(){R.render(S,cam)}
function loop(n){raf=requestAnimationFrame(loop);const dt=Math.min(.05,(n-last)/1000||0);if(n-last>26)slow++;else slow=Math.max(0,slow-1);last=n;if(slow>45&&pr>1){pr=1;slow=0;R.setPixelRatio(1);R.setSize(innerWidth,$h(),false)}U.uT.value+=dt;step(dt);draw()}
const O={count:0,U,view,draw,step,start(){cancelAnimationFrame(raf);last=performance.now();view();raf=requestAnimationFrame(loop)},stop(){cancelAnimationFrame(raf);raf=0},
 point(x,y){if(x==null){mx=null;return}mx=(x/innerWidth-.5)*W;mz=((y/$h()-.5)*H+6*Math.cos(PT))/Math.sin(PT)},
 free(){if(mesh){S.remove(mesh);mesh.geometry.dispose()}}};return O}
