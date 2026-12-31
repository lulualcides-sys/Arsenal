import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
const R = new THREE.WebGLRenderer({antialias:false, preserveDrawingBuffer:true});
R.setSize(240,426); R.shadowMap.enabled=false; R.shadowMap.type=THREE.PCFSoftShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=1.3; document.body.appendChild(R.domElement);
const S = new THREE.Scene(); S.background=new THREE.Color(0x07081a); S.fog=new THREE.Fog(0x07081a,7,17);
const cam = new THREE.PerspectiveCamera(38,720/1280,.1,80);
const tremer=m=>{m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n gl_Position.xy=floor(gl_Position.xy/gl_Position.w*vec2(90.,160.))/vec2(90.,160.)*gl_Position.w;');};return m;};
const M=(c,o={})=>tremer(new THREE.MeshLambertMaterial({color:c,flatShading:true,emissive:o.emissive||0,emissiveIntensity:o.emissiveIntensity??1}));
function box(p,w,h,d,mat,x=0,y=0,z=0,r=.08){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat.isMaterial?mat:M(mat));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m;}
const G=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g;};
S.add(new THREE.HemisphereLight(0x8fa6ff,0x8a6a50,2.6));
const sun=new THREE.DirectionalLight(0xffe2b0,2.6); sun.position.set(3,8,6); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8}); sun.shadow.radius=4; sun.shadow.bias=-0.0004; sun.shadow.normalBias=0.04; S.add(sun);
const fill=new THREE.PointLight(0xffc46b,26,18); fill.position.set(-1.5,3.6,2); S.add(fill);
// onibus
const bus=G(S);
box(bus,7,.3,18,0x2b3348,0,-.15,-4);
for(const s of [-1,1]){ box(bus,.2,1.5,18,0x1c2a63,s*3.3,.75,-4); box(bus,.2,.8,18,0x1c2a63,s*3.3,4.2,-4);
  for(let z=3;z>-13;z-=2.2) box(bus,.25,2.1,.22,0xf2b01e,s*3.25,2.55,z);
  box(bus,.12,.12,18,0xf2b01e,s*2.3,3.75,-4); }
box(bus,7,.2,18,M(0x33458c,{emissive:0x1d2a60}),0,4.65,-4);box(bus,7,3.4,.3,0x2a3a80,0,2.9,-13);box(bus,3,1.8,.1,M(0x0b1030,{emissive:0x101a45}),0,3.2,-12.8);
for(let z=2;z>-13;z-=3) box(bus,1.1,.06,.5,M(0xfff2c0,{emissive:0xffe9a0,emissiveIntensity:1.6}),0,4.52,z);
for(let z=-1;z>-12;z-=2.1) for(const x of [-2.25,-1.15,1.15,2.25]){ box(bus,1,.3,.9,0x24408f,x,.95,z); box(bus,1,1.35,.25,0x2c4ca8,x,1.7,z-.5,.14); box(bus,.14,.8,.14,0x39415c,x,.4,z); }
const luzes=[]; for(let i=0;i<60;i++){const s=i%2?1:-1; const m=box(S,.1,.12+(i%3)*.08,.16,M(0x000000,{emissive:[0xffd27a,0x8fd3ff,0xff8a65][i%3],emissiveIntensity:1.4}),s*4.6,1.9+((i*37)%19)/12,0,.03);m.castShadow=false;luzes.push([m,(i*173%320)/10]);}
// rostos desenhados
function tex(draw){const c=document.createElement('canvas');c.width=c.height=64;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;return {t,set(a){const g=c.getContext('2d');g.setTransform(.125,0,0,.125,0,0);g.clearRect(0,0,512,512);draw(g,a);t.needsUpdate=true;}};}
const el=(g,x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();};
const ln=(g,pts,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(pts[0],pts[1]);g.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);g.stroke();};
function olhos(g,a,iris){const h=Math.max(6,62*(1-a.blink));for(const x of [160,352]){el(g,x,205,64,h,'#fff');if(h>20){el(g,x+a.lx*24,205+a.ly*22,30,Math.min(30,h),iris);el(g,x+a.lx*24,205+a.ly*22,14,Math.min(16,h),'#140a05');el(g,x+a.lx*24+9,196+a.ly*22,7,7,'#fff');}}}
const faceA=a=>tex((g,a)=>{olhos(g,a,'#5a321b');const s=a.susto;ln(g,[88,130-s*10,160,105-s*30,230,128-s*45],26,'#17100c');ln(g,[282,128-s*45,352,105-s*30,424,130-s*10],26,'#17100c');
  ln(g,[232,240,215,305,256,308],10,'#7a4327');ln(g,[170,372,256,318,342,372],30,'#17100c');
  if(a.boca>.1)el(g,256,395,44,10+a.boca*26,'#3a0f0f');else ln(g,[208,400,256,390,304,400],12,'#4a1a12');el(g,256,465,58,46,'#17100c');});
const faceM=a=>tex((g,a)=>{olhos(g,a,'#e8b400');ln(g,[80,125,160,70,235,135],30,'#d9d9d9');ln(g,[277,135,352,70,432,125],30,'#d9d9d9');
  ln(g,[232,245,210,310,262,312],11,'#8d5a48');
  g.fillStyle='#3a0d10';g.beginPath();g.moveTo(95,355);g.quadraticCurveTo(256,350,417,355);g.quadraticCurveTo(360,505,256,505);g.quadraticCurveTo(150,505,95,355);g.fill();
  g.fillStyle='#fff';for(let i=0;i<8;i++)g.fillRect(128+i*33,358,29,36);ln(g,[100,350,256,305,412,350],26,'#cfcfcf');});
function pessoa(o){const g=G(S);
  const pernas=[];for(const s of [-1,1]){const l=G(g,s*.23,.8,0);box(l,.42,.48,.46,o.calca,0,-.22,0);const j=G(l,0,-.42,0);box(j,.4,.4,.42,o.calca,0,-.18,0);box(j,.44,.2,.56,o.pe,0,-.32,.07);pernas.push([l,j]);}
  const corpo=G(g,0,.8,0);box(corpo,1.05,1.15,.62,o.roupa,0,.57,0,.14);
  const br=[];for(const s of [-1,1]){const b=G(corpo,s*.69,1.02,0);box(b,.34,.95,.42,o.roupa,0,-.4,0,.12);box(b,.28,.28,.34,o.pele,0,-.98,0,.1);br.push(b);}
  const cab=G(corpo,0,1.17,0);box(cab,1.12,1.02,.96,o.pele,0,.5,0,.3);
  const f=o.face&&o.face();if(f){const p=new THREE.Mesh(new THREE.PlaneGeometry(.92,.92),tremer(new THREE.MeshLambertMaterial({map:f.t,alphaTest:.5})));p.position.set(0,.49,.486);cab.add(p);}
  for(const s of [-1,1]) box(cab,.14,.28,.2,o.pele,s*.6,.5,0,.06);
  o.extra&&o.extra(corpo,cab);return {g,corpo,cab,br,f,pernas,sentar(){pernas.forEach(([l,j])=>{l.rotation.x=-1.5;j.rotation.x=1.5;});}};}
const pele=0xb0704a;
const ali=pessoa({pele,roupa:0xe0a010,calca:0x26334d,pe:0xf2f2f2,face:faceA,extra(c,h){box(h,1.15,.3,.99,0x17100c,0,.96,0,.14);box(h,1.15,.3,.5,0x3a2a22,0,.74,-.25,.1);
  box(c,.7,.3,.08,0xc98d0c,0,.3,.33);for(const s of [-1,1])box(c,.05,.5,.05,0xf4e7c0,s*.16,.82,.34,.02);const cap=box(c,.95,.4,.3,0xc98d0c,0,1.1,-.36,.15);}});
ali.sentar();const banco=G(S);box(banco,1.7,.3,1,0x24408f,0,.95,0);box(banco,1.7,1.9,.3,0x2c4ca8,0,2.0,-.62,.16);
const lingua=[];
const mot=pessoa({pele:0xc9a09a,roupa:0x1d2a52,calca:0x141c38,pe:0x111111,face:faceM,extra(c,h){box(h,1.22,.24,1.08,0x172144,0,1.06,0,.1);box(h,.98,.3,.86,0x172144,0,1.28,0,.14);box(h,.9,.08,.4,0x0c0c12,0,.97,.56,.03);
  box(h,.2,.2,.08,M(0xf2c230,{metalness:.6,roughness:.3}),0,1.14,.55,.05);for(const s of [-1,1])box(h,.16,.5,.7,0xbfbfbf,s*.56,.66,-.1);
  box(c,.18,.55,.06,0xc79a1b,0,.8,.33);for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.13-i*.0055,5,4),M(0xff4f7a,{roughness:.25}));m.castShadow=true;h.add(m);lingua.push(m);}}});
const volante=G(S);const an=new THREE.Mesh(new THREE.TorusGeometry(.75,.09,4,10),M(0x15151c,{roughness:.35}));an.castShadow=true;volante.add(an);box(volante,1.4,.1,.08,0x15151c);
const outros=[[0x7a3fa0,0xd9a577,0x3b2a1a,-1.7,-3.1],[0x2f8f6b,0x8a553a,0x111111,1.7,-3.1],[0xb03b3b,0xe8bc98,0x9a9a9a,1.7,-5.2],[0x3b6fb0,0xc08060,0x241505,-1.7,-5.2]].map(([r,p,cb,x,z])=>{
  const q=pessoa({pele:p,roupa:r,calca:0x222a3a,pe:0x333333,face:faceA,extra(c,h){box(h,1.18,.34,1.02,cb,0,.98,0,.16);}});q.g.position.set(x,.35,z);q.g.scale.setScalar(.85);q.sentar();return q;});
const sua=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.05,4,3),M(0x9fe0ff,{emissive:0x2a6a90,roughness:.1}));m.scale.y=1.6;ali.cab.add(m);sua.push(m);}
const E=x=>x<0?0:x>1?1:x*x*(3-2*x);
let T;
window.init=d=>{T=d.t;return d.fim};
window.render=t=>{
  const fala=T.some(([a,b])=>t>=a&&t<b); const sh = t<T[2][0]?0 : t<T[3][0]?1 : t<T[5][0]?2 : 3;
  const ini=[0,T[2][0],T[3][0],T[5][0]][sh], k=t-ini;
  const blink=((t%2.3)<.14)?Math.sin((t%2.3)/.14*Math.PI):0;
  luzes.forEach(([m,z],i)=>m.position.z=((z+t*7)%32)-24);
  const bal=Math.sin(t*9)*.012;
  // motorista
  mot.g.position.set(0,.15+bal,1.0); mot.g.visible=sh===0||sh===3;
  const inc=E(k/2.6); mot.corpo.rotation.x=.12+inc*.14; mot.cab.rotation.z=Math.sin(k*2.2)*.09+(sh===0?E((k-1.6)/.5)*.22:0); mot.cab.rotation.y=sh===3?Math.sin(k*2.4)*.28:0;
  mot.br.forEach((b,i)=>{b.rotation.x=-1.05+Math.sin(t*3+i*2)*.08;b.rotation.z=(i?-1:1)*-.1;});
  mot.f.set({blink,lx:sh===3?Math.sin(k*2.4)*.9:0,ly:0,susto:0,boca:0});
  const comp=sh===3?E((k-.3)/1.1):0;
  lingua.forEach((m,i)=>{const u=i/13*comp;m.visible=comp>0.02;m.position.set(Math.sin(k*3.2)*u*u*1.0,.17-u*.55+u*u*.5,.5+u*1.0+i*.004);});
  volante.visible=mot.g.visible; volante.position.set(0,1.35+bal,2.05); volante.rotation.set(-.45,0,Math.sin(t*2.1)*.35);
  // alcides
  ali.g.visible=sh===1||sh===2; ali.g.position.set(0,.4+bal,sh===1?.4:.6);banco.visible=ali.g.visible;banco.position.set(0,bal,ali.g.position.z);
  const medo=sh===2?E(k/.6):.4, baixa=sh===2?E((k-2.0)/.7):0;
  ali.cab.rotation.x=baixa*.32; ali.cab.rotation.y=sh===2?(1-baixa)*Math.sin(k*2.6)*.16:Math.sin(k*3)*.05; ali.cab.position.x=sh===2&&k>2.6?Math.sin(t*55)*.012:0;
  ali.br.forEach((b,i)=>{b.rotation.x=-.55+Math.sin(t*14+i)*.015*medo;b.rotation.z=(i?-1:1)*-.12;});
  ali.f.set({blink,lx:sh===2?(k<2?Math.sin(k*3.4):0):.2,ly:baixa*.9,susto:medo,boca:fala&&sh===2?Math.abs(Math.sin(t*15))*.0:0});
  sua.forEach((m,i)=>{m.visible=sh===2;const u=((k*.55+i*.21)%1);m.position.set((i%2?1:-1)*(.42+i*.012),.82-u*.55,.5);});
  outros.forEach((q,i)=>{q.g.visible=sh===1;q.cab.rotation.x=E((k-.5-i*.12)/.5)*.3;q.br.forEach(b=>b.rotation.x=-.5);q.f.set({blink:((t+i)%2)<.14?1:0,lx:0,ly:.8*E((k-.5)/.5),susto:1,boca:0});});
  // camera
  if(sh===0){cam.position.set(.1,2.75,8.0-inc*2.0);cam.lookAt(0,2.25,1);}
  else if(sh===1){cam.position.set(1.2-k*.35,3.3,8.2-k*.3);cam.lookAt(0,1.6,-1.5);}
  else if(sh===2){const z=E(k/3.2);cam.position.set(-.25,2.75,6.6-z*1.5);cam.lookAt(0,2.3,.6);}
  else {cam.position.set(Math.sin(k)*.25,2.6,6.6-E(k/2)*.5);cam.lookAt(0,2.05,1.4);}
  R.render(S,cam); return R.domElement.toDataURL('image/jpeg',.93);
};
window.pronto=1;
