import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(480,854);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;document.body.appendChild(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(0x0a0e22);S.fog=new THREE.Fog(0x141a3a,9,24);
const cam=new THREE.PerspectiveCamera(38,480/854,.1,80);
const M=(c,o={})=>new THREE.MeshPhongMaterial({color:c,shininess:8,specular:0x111111,...o});
const mesh=(p,geo,mat,x=0,y=0,z=0)=>{const m=new THREE.Mesh(geo,mat.isMaterial?mat:M(mat));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m;};
const box=(p,w,h,d,mat,x,y,z,r=.06)=>mesh(p,new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)),mat,x,y,z);
const cap=(p,r,l,mat,x,y,z)=>mesh(p,new THREE.CapsuleGeometry(r,l,3,10),mat,x,y,z);
const bola=(p,r,mat,x,y,z,sx=1,sy=1,sz=1)=>{const m=mesh(p,new THREE.SphereGeometry(r,14,10),mat,x,y,z);m.scale.set(sx,sy,sz);return m;};
const G=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g;};
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const o={t,set(a){draw(g,a,w,h);t.needsUpdate=true;}};o.set({blink:0,lx:0,ly:0,susto:0});return o;}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const ruido=(base,pontos,rep)=>{const c=canvasTex(128,128,g=>{g.fillStyle=base;g.fillRect(0,0,128,128);for(let i=0;i<900;i++){g.fillStyle=pontos[i%pontos.length];g.fillRect(rnd()*128,rnd()*128,2+rnd()*2,2);}});c.t.wrapS=c.t.wrapT=THREE.RepeatWrapping;c.t.repeat.set(...rep);return c.t;};
S.add(new THREE.HemisphereLight(0xaab8ff,0x8a6a50,2.0));
const sun=new THREE.DirectionalLight(0xffdfae,2.0);sun.position.set(3,7,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;S.add(sun);
const l2=new THREE.PointLight(0xffb45a,16,16);l2.position.set(-1.6,3.6,2.4);S.add(l2);const l3=new THREE.PointLight(0x4a7bff,14,16);l3.position.set(2.4,2.8,-3);S.add(l3);
// onibus
const bus=G(S);const piso=M(0xffffff,{map:ruido('#3a3f4c',['#4a505e','#2d313c','#596070'],[4,10])});const tecido=M(0xffffff,{map:ruido('#23408a',['#2f55ad','#182c63','#c9a227'],[2,2])});const lata=M(0xffffff,{map:ruido('#7d8492',['#8a92a0','#6f7684'],[6,3]),shininess:40,specular:0x555566});
box(bus,7,.3,18,piso,0,-.15,-4);
for(const s of [-1,1]){box(bus,.2,1.5,18,lata,s*3.3,.75,-4);box(bus,.2,.8,18,lata,s*3.3,4.2,-4);for(let z=3;z>-13;z-=2.2)box(bus,.25,2.1,.22,lata,s*3.25,2.55,z);
  const bar=mesh(bus,new THREE.CylinderGeometry(.05,.05,18,8),M(0xf2b01e,{shininess:60}),s*2.3,3.7,-4);bar.rotation.x=Math.PI/2;for(let z=1;z>-12;z-=4.2)mesh(bus,new THREE.CylinderGeometry(.045,.045,4.6,8),M(0xf2b01e,{shininess:60}),s*2.75,2.3,z);}
box(bus,7,.2,18,lata,0,4.65,-4);box(bus,7,4,.3,lata,0,2.6,-13);box(bus,3.2,1.7,.1,M(0x070b1c),0,3.1,-12.8);
for(let z=2;z>-13;z-=3)box(bus,1.1,.07,.45,M(0xfff4d0,{emissive:0xffedb0}),0,4.52,z);
for(let z=-1.2;z>-12;z-=2.1)for(const x of [-2.25,-1.15,1.15,2.25]){box(bus,1,.26,.9,tecido,x,.95,z,.1);box(bus,1,1.3,.24,tecido,x,1.68,z-.5,.16);box(bus,.62,.3,.18,tecido,x,2.47,z-.5,.12);box(bus,.14,.8,.14,0x39415c,x,.4,z);}
const luzes=[];for(let i=0;i<60;i++){const s=i%2?1:-1;const m=bola(S,.09,M(0,{emissive:[0xffd27a,0x8fd3ff,0xff8a65][i%3]}),s*4.6,1.9+((i*37)%19)/12,0);m.castShadow=false;luzes.push([m,(i*173%320)/10]);}
// rosto pintado na cabeca
function rosto(o){return canvasTex(512,256,(g,a)=>{g.fillStyle=o.pele;g.fillRect(0,0,512,256);
  const el=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,Math.max(.5,ry),0,0,7);g.fill();};
  const ln=(x1,y1,cx,cy,x2,y2,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(cx,cy,x2,y2);g.stroke();};
  if(o.sombra)for(let i=0;i<500;i++)el(70+((i*97)%116),160+((i*53)%60),1,1,o.sombra);
  for(const d of [-1,1]){const x=128+d*29;el(x,112,o.olho+5,o.olho+2,o.orbita);const h=o.olho*.72*(1-a.blink);el(x,113,o.olho,h,'#f7f2ea');if(h>3){el(x+a.lx*7,113+a.ly*5,o.olho*.5,Math.min(o.olho*.5,h),o.iris);el(x+a.lx*7,113+a.ly*5,o.olho*.24,Math.min(o.olho*.24,h),'#120a08');el(x+a.lx*7+2,110+a.ly*5,2,2,'#fff');}ln(x-o.olho,109-h*.4,x,108-h,x+o.olho,109-h*.4,2.5,'#2a1810');
    ln(128+d*50,94-a.susto*2,128+d*30,84-a.susto*7,128+d*9,93-a.susto*12,8,o.pelo);}
  ln(120,118,114,146,128,149,3,'rgba(90,40,20,.55)');ln(128,149,142,146,136,118,2,'rgba(90,40,20,.3)');
  if(o.grin){g.fillStyle='#3c0a10';g.beginPath();g.moveTo(82,162);g.quadraticCurveTo(128,160,174,162);g.quadraticCurveTo(158,206,128,206);g.quadraticCurveTo(98,206,82,162);g.fill();g.fillStyle='#efe6c8';for(let i=0;i<9;i++)g.fillRect(88+i*9,163,8,11);ln(84,157,128,146,172,157,9,o.pelo);}
  else{ln(100,172,128,150,156,172,8,o.pelo);ln(111,178,128,170+a.susto*2,145,178,4,'#5a2318');el(128,203,17,17,o.pelo);ln(100,171,103,184,112,195,4,o.pelo);ln(156,171,153,184,144,195,4,o.pelo);}});}
function pessoa(o){const g=G(S);const pele=M(o.corPele);const roupa=M(o.roupa),calca=M(o.calca),sap=M(o.pe,{shininess:30});
  const hip=G(g,0,1.08,0);box(hip,.66,.28,.42,calca,0,.02,0,.12);
  const pernas=[];for(const s of [-1,1]){const c=G(hip,s*.2,0,0);cap(c,.17,.34,calca,0,-.27,0);const j=G(c,0,-.54,0);cap(j,.135,.34,calca,0,-.23,0);box(j,.3,.2,.52,sap,0,-.52,.1,.09);pernas.push([c,j]);}
  const tronco=G(hip,0,.1,0);const t=cap(tronco,.36,.38,roupa,0,.48,0);t.scale.set(1.3,1,.82);box(tronco,.62,.3,.46,roupa,0,.16,0,.13);
  const br=[];for(const s of [-1,1]){const a=G(tronco,s*.52,.82,0);bola(a,.17,roupa,0,0,0);cap(a,.135,.3,roupa,s*.03,-.24,0);const c=G(a,s*.05,-.48,0);cap(c,.115,.3,roupa,0,-.21,0);bola(c,.12,pele,0,-.48,.02,1,1.15,.8);br.push([a,c]);}
  cap(tronco,.13,.12,pele,0,1.0,0);const cab=G(tronco,0,1.06,0);const f=rosto(o.face);
  const h=mesh(cab,new THREE.SphereGeometry(.42,22,18),M(0xffffff,{map:f.t}),0,.38,0);h.scale.set(1,1.14,.96);h.receiveShadow=false;
  bola(cab,.072,pele,0,.29,.4,1,.9,.9);
  for(const s of [-1,1])bola(cab,.1,pele,s*.42,.34,0,.5,1.1,.8);
  o.extra&&o.extra(tronco,cab);return {g,hip,tronco,cab,br,f,pernas,sentar(){pernas.forEach(([c,j])=>{c.rotation.x=-1.5;j.rotation.x=1.5;});}};}
const cabelo=(cab,cor,topo=.34,tras=true)=>{const m=M(cor,{map:ruido('#ffffff',['#bbbbbb','#888888'],[3,2])});const a=mesh(cab,new THREE.SphereGeometry(.442,22,10,0,Math.PI*2,0,Math.PI*topo),m,0,.39,-.01);a.scale.set(1,1.14,.98);a.rotation.x=-.22;
  if(tras){const b=mesh(cab,new THREE.SphereGeometry(.432,16,12,Math.PI,Math.PI,Math.PI*.2,Math.PI*.5),m,0,.38,-.01);b.scale.set(1,1.14,.97);}};
const ALI={corPele:0xb5744c,roupa:0xd9990f,calca:0x2a3854,pe:0xf0f0f0,face:{pele:'#b5744c',pelo:'#1d120e',iris:'#5a321b',orbita:'#a4663f',olho:15,sombra:'rgba(40,20,10,.18)'},
  extra(t,c){cabelo(c,0x241612);const cz=mesh(t,new THREE.TorusGeometry(.27,.11,8,18),M(0xc98d0c),0,.93,-.08);cz.rotation.x=1.35;box(t,.56,.28,.1,M(0xc4880c),0,.28,.28,.05);for(const s of [-1,1])mesh(t,new THREE.CylinderGeometry(.018,.018,.38,6),M(0xf4e7c0),s*.12,.68,.33);}};
const ali=pessoa(ALI);ali.sentar();const banco=G(S);box(banco,1.5,.28,.95,tecido,0,.95,0,.12);box(banco,1.5,1.7,.28,tecido,0,1.95,-.55,.2);
let tongue;const mot=pessoa({corPele:0xc7a093,roupa:0x23305e,calca:0x161d3a,pe:0x121214,face:{pele:'#c7a093',pelo:'#dcdce2',iris:'#e2a900',orbita:'#86657c',olho:18,grin:true},
  extra(t,c){cabelo(c,0xcfcfd6,.3);mesh(c,new THREE.CylinderGeometry(.47,.42,.2,20),M(0x1b2650),0,.8,-.02);mesh(c,new THREE.CylinderGeometry(.44,.54,.16,20),M(0x223063),0,.97,-.02);
    const v=mesh(c,new THREE.CylinderGeometry(.36,.36,.04,16,1,false,-Math.PI/2,Math.PI),M(0x0b0b12,{shininess:80}),0,.72,.22);v.rotation.x=.12;bola(c,.09,M(0xf2c230,{shininess:90,specular:0xffffff}),0,.82,.45,1,1,.4);
    box(t,.12,.5,.05,M(0xc79a1b),0,.62,.31,.02);for(const s of [-1,1]){const g2=box(t,.22,.3,.05,M(0xe8e0d0),s*.14,.9,.26,.02);g2.rotation.z=s*.5;}for(let i=0;i<4;i++)bola(t,.028,M(0xf2c230),.14,.3+i*.15,.31);
    tongue=mesh(c,new THREE.BufferGeometry(),M(0xf2557c,{shininess:70,specular:0x884455}),0,0,0);}});
const vol=G(S);mesh(vol,new THREE.TorusGeometry(.72,.075,10,36),M(0x17171d,{shininess:50}));for(const a of [0,2.1,-2.1]){const p=G(vol);p.rotation.z=a+Math.PI;box(p,.09,.72,.06,0x17171d,0,.36,0,.03);}bola(vol,.17,M(0x22222a),0,0,0,1,1,.4);
const outros=[[0x7a3fa0,0xd9a577,'#d9a577',0x2b1a0a,-1.7,-3.3],[0x2f8f6b,0x8a553a,'#8a553a',0x111111,1.7,-3.3],[0xb03b3b,0xe8bc98,'#e8bc98',0xa8a8a8,1.7,-5.4],[0x3b6fb0,0xc08060,'#c08060',0x241505,-1.7,-5.4]].map(([r,p,hex,cb,x,z])=>{
  const q=pessoa({corPele:p,roupa:r,calca:0x222a3a,pe:0x333333,face:{pele:hex,pelo:'#241810',iris:'#3a2418',orbita:hex,olho:13},extra(t,c){cabelo(c,cb,.42);}});q.g.position.set(x,.02,z);q.g.scale.setScalar(.92);q.sentar();return q;});
const sua=[];for(let i=0;i<5;i++){const m=bola(ali.cab,.028,M(0xbfe8ff,{emissive:0x2a6a90,shininess:100}),0,0,0,1,1.7,1);sua.push(m);}
const E=x=>x<0?0:x>1?1:x*x*(3-2*x);let T;
window.init=d=>{T=d.t;return d.fim};
window.render=t=>{const sh=t<T[2][0]?0:t<T[3][0]?1:t<T[5][0]?2:3,k=t-[0,T[2][0],T[3][0],T[5][0]][sh];
  const blink=(t%2.3)<.14?Math.sin((t%2.3)/.14*Math.PI):0,bal=Math.sin(t*9)*.012,resp=Math.sin(t*2.4)*.012;
  luzes.forEach(([m,z])=>m.position.z=((z+t*7)%32)-24);
  mot.g.visible=vol.visible=sh===0||sh===3;mot.g.position.set(0,bal,.9);mot.sentar();
  const inc=E(k/2.6);mot.tronco.rotation.x=.08+inc*.16;mot.cab.rotation.set(-.08-inc*.08,sh===3?Math.sin(k*2.4)*.3:0,Math.sin(k*2.2)*.08+(sh===0?E((k-1.6)/.5)*.26:0));
  mot.br.forEach(([a,c],i)=>{a.rotation.x=-.75+Math.sin(t*3+i*2)*.06;a.rotation.z=(i?1:-1)*.12;c.rotation.x=-.95;c.rotation.z=(i?-1:1)*.22;});
  mot.f.set({blink,lx:sh===3?Math.sin(k*2.4):0,ly:0,susto:0});
  vol.position.set(0,1.45+bal,1.9);vol.rotation.set(-.5,0,Math.sin(t*2.1)*.35);
  const comp=sh===3?E((k-.3)/1.1):0;tongue.visible=comp>.02;
  if(tongue.visible){const bx=Math.sin(k*3.2)*comp;const curva=new THREE.CatmullRomCurve3([new THREE.Vector3(0,.15,.34),new THREE.Vector3(bx*.1,.12,.34+.3*comp),new THREE.Vector3(bx*.4,.12-.35*comp,.45+.4*comp),new THREE.Vector3(bx*.95,.12-.3*comp,.45+.6*comp)]);
    tongue.geometry.dispose();tongue.geometry=new THREE.TubeGeometry(curva,24,.075,8);let e=tongue.userData.ponta;if(!e)e=tongue.userData.ponta=bola(tongue,.075,tongue.material,0,0,0);e.position.copy(curva.getPoint(1));}
  ali.g.visible=banco.visible=sh===1||sh===2;const az=sh===1?.3:.55;ali.g.position.set(0,bal,az);banco.position.set(0,bal,az);
  const medo=sh===2?E(k/.6):.35,baixa=sh===2?E((k-2)/.7):0;ali.tronco.rotation.x=.04+baixa*.12+resp;
  ali.cab.rotation.set(baixa*.3,sh===2?(1-baixa)*Math.sin(k*2.6)*.2:Math.sin(k*3)*.06,0);ali.cab.position.x=sh===2&&k>2.6?Math.sin(t*55)*.008:0;
  ali.br.forEach(([a,c],i)=>{a.rotation.x=-.45;a.rotation.z=(i?1:-1)*.06;c.rotation.x=-1.0+Math.sin(t*14+i)*.02*medo;c.rotation.z=(i?-1:1)*.3;});
  ali.f.set({blink,lx:sh===2?(1-baixa)*Math.sin(k*3.4):.2,ly:baixa,susto:medo});
  sua.forEach((m,i)=>{m.visible=sh===2;const u=(k*.55+i*.21)%1;m.position.set((i%2?1:-1)*(.3+i*.012),.68-u*.4,.3);});
  outros.forEach((q,i)=>{q.g.visible=sh===1;q.cab.rotation.x=E((k-.5-i*.12)/.5)*.3;q.br.forEach(([a,c])=>{a.rotation.x=-.4;c.rotation.x=-1;});q.f.set({blink:((t+i)%2)<.14?1:0,lx:0,ly:E((k-.5)/.5),susto:.7});});
  if(sh===0){cam.position.set(.1,3.0,6.9-inc*1.8);cam.lookAt(0,2.2,.9);}
  else if(sh===1){cam.position.set(1.3-k*.4,3.2,7.4-k*.3);cam.lookAt(0,1.7,-1);}
  else if(sh===2){const z=E(k/3.2);cam.position.set(-.3,2.7,5.8-z*1.5);cam.lookAt(0,2.25,.6);}
  else{cam.position.set(Math.sin(k)*.3,2.75,5.8-E(k/2)*.4);cam.lookAt(0,2.1,1.2);}
  R.render(S,cam);return R.domElement.toDataURL('image/jpeg',.9);};
window.pronto=1;
