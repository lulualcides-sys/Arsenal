const W=720,H=1280,c=document.createElement('canvas');c.width=W;c.height=H;document.body.appendChild(c);const g=c.getContext('2d');
let T,D25=false;const INK='#1b1530';
const E=x=>x<0?0:x>1?1:x*x*(3-2*x);
function path(f){g.beginPath();f();}
function paint(fill,lw=6){g.fillStyle=fill;g.fill();if(lw){g.lineWidth=lw;g.strokeStyle=INK;g.lineJoin='round';g.stroke();}}
const rr=(x,y,w,h,r,fill,lw)=>{path(()=>g.roundRect(x,y,w,h,r));paint(fill,lw);};
const el=(x,y,rx,ry,fill,lw,rot=0)=>{path(()=>g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,7));paint(fill,lw);};
const ln=(x1,y1,cx,cy,x2,y2,w,col=INK)=>{path(()=>{g.moveTo(x1,y1);g.quadraticCurveTo(cx,cy,x2,y2);});g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.stroke();};
// volume (so no 2.5D): sombra lateral e luz de borda recortadas na forma
function vol(forma){if(!D25)return;g.save();path(forma);g.clip();let l=g.createLinearGradient(-180,0,180,0);l.addColorStop(0,'rgba(255,225,160,.35)');l.addColorStop(.45,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(20,5,60,.45)');g.fillStyle=l;g.fillRect(-600,-600,1200,1200);g.restore();}
function camada(prof,cam,fn,blur=0){g.save();const z=D25?1+(cam.z-1)*prof:cam.z,px=D25?cam.x*prof:cam.x*.6;g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2-px,-H/2);if(D25&&blur)g.filter=`blur(${blur}px)`;fn();g.restore();}
function janelas(t,cam){camada(.25,cam,()=>{const s=g.createLinearGradient(0,150,0,700);s.addColorStop(0,'#2b1b6b');s.addColorStop(1,'#ff7a59');g.fillStyle=s;g.fillRect(-200,0,1120,900);
  el(560,300,55,55,'#ffe9a8',0);for(let i=0;i<14;i++){const x=((i*137-t*260)%1200+1200)%1200-200,h=130+(i*83)%220;g.fillStyle='#1d1548';g.fillRect(x,700-h,95,h+100);g.fillStyle='#ffd35a';for(let k=0;k<8;k++)if((i+k)%3)g.fillRect(x+15+(k%2)*40,715-h+Math.floor(k/2)*38,18,18);}},3);}
function onibus(cam,bal){camada(.55,cam,()=>{g.translate(0,bal*.5);
  path(()=>{g.rect(-300,-100,1320,1500);for(const x of [-190,135,460,785])g.roundRect(x,330,285,330,34);});g.fillStyle='#2f9e9a';g.fill('evenodd');
  for(const x of [-190,135,460,785]){path(()=>g.roundRect(x,330,285,330,34));g.lineWidth=14;g.strokeStyle=INK;g.stroke();}
  rr(-300,-100,1320,330,0,'#1f6f74',6);for(const x of [90,480])rr(x,150,150,46,23,'#fff3b8',5);
  rr(-300,690,1320,30,0,'#f4b423',6);rr(-300,1090,1320,320,0,'#4a3b66',6);
  for(const x of [70,650]){rr(x-9,190,18,900,9,'#f4b423',5);}});}
function banco(x,y,s){g.save();g.translate(x,y);g.scale(s,s);rr(-170,-170,340,470,60,'#e8526a',7);vol(()=>g.roundRect(-170,-170,340,470,60));rr(-130,-130,260,300,44,'#f36b80',0);rr(-200,250,400,90,35,'#c93f58',7);rr(-30,340,60,200,10,'#3b2f55',6);g.restore();}
function olho(x,y,rx,ry,blink,lx,ly,iris){const h=Math.max(3,ry*(1-blink));el(x,y,rx,h,'#fff',5);if(h>ry*.4){el(x+lx*rx*.4,y+ly*ry*.4,rx*.45,Math.min(rx*.45,h),iris,0);el(x+lx*rx*.4,y+ly*ry*.4,rx*.22,Math.min(rx*.22,h),'#120a10',0);el(x+lx*rx*.4+6,y+ly*ry*.4-7,6,6,'#fff',0);}}
function alcides(x,y,s,o){g.save();g.translate(x,y);g.scale(s,s);const pele='#b9744d',mo='#f2b01e';
  // pernas sentadas
  for(const d of [-1,1]){rr(d*78-55,285,110,150,40,'#2c3a63',7);rr(d*82-48,420,96,130,26,'#26335a',7);el(d*88,560,72,38,'#fff',7);}
  const corpo=()=>{g.moveTo(-150,330);g.quadraticCurveTo(-165,30,-70,5);g.lineTo(70,5);g.quadraticCurveTo(165,30,150,330);g.closePath();};
  path(corpo);paint(mo,7);vol(corpo);rr(-90,210,180,80,28,'#d99a12',5);for(const d of [-1,1])ln(d*35,30,d*42,90,d*36,150,9,'#fff4d0');
  for(const d of [-1,1]){const tr=Math.sin(o.t*30+d)*o.medo*3;ln(d*128,70,d*215,190,d*108+tr,285,78,INK);ln(d*128,70,d*215,190,d*108+tr,285,65,mo);el(d*100+tr,295,36,34,pele,6);}
  g.translate(o.tx||0,-5+o.baixa*35);g.rotate(o.gira||0);
  for(const d of [-1,1])el(d*142,-140,30,42,pele,6);
  const cab=()=>g.roundRect(-140,-290,280,300,[110,110,125,125]);path(cab);paint(pele,7);vol(cab);
  path(()=>{g.moveTo(-142,-170);g.quadraticCurveTo(-160,-325,0,-325);g.quadraticCurveTo(160,-325,142,-170);g.quadraticCurveTo(128,-245,85,-250);g.quadraticCurveTo(0,-232,-85,-250);g.quadraticCurveTo(-128,-245,-142,-170);});paint('#211512',6);
  const b=o.blink;for(const d of [-1,1]){olho(d*60,-160,42,44,b,o.lx,o.ly,'#6b3d22');ln(d*108,-210,d*65,-245-o.medo,d*18,-215-o.medo*5,19,'#211512');}
  ln(-4,-140,-24,-95,12,-90,7,'#7c4428');ln(-62,-52,0,-92,62,-52,20,'#211512');ln(-34,-38,0,-48+(o.medo?-6:14),34,-38,8,'#5a2318');
  path(()=>{g.moveTo(-42,-18);g.quadraticCurveTo(0,-30,42,-18);g.quadraticCurveTo(30,30,0,30);g.quadraticCurveTo(-30,30,-42,-18);});paint('#211512',0);
  if(o.suor)for(let i=0;i<4;i++){const u=(o.t*.6+i*.27)%1,sx=(i%2?1:-1)*(108+i*5);el(sx,-240+u*150,9,15,'#9fe3ff',4);}
  g.restore();}
function motorista(x,y,s,o){g.save();g.translate(x,y);g.scale(s,s);const pele='#d3aaa2',az='#26356b';
  const corpo=()=>{g.moveTo(-190,460);g.quadraticCurveTo(-200,30,-90,0);g.lineTo(90,0);g.quadraticCurveTo(200,30,190,460);g.closePath();};
  path(corpo);paint(az,7);vol(corpo);path(()=>{g.moveTo(-50,0);g.lineTo(0,75);g.lineTo(50,0);});paint('#fff1d6',5);path(()=>{g.moveTo(-18,45);g.lineTo(18,45);g.lineTo(28,190);g.lineTo(0,220);g.lineTo(-28,190);g.closePath();});paint('#f2b01e',5);
  g.save();g.rotate(o.gira);
  for(const d of [-1,1]){path(()=>{g.ellipse(d*150,-150,42,58,d*.3,0,7);});paint(pele,6);}
  const cab=()=>g.roundRect(-145,-320,290,345,[120,120,135,135]);path(cab);paint(pele,7);vol(cab);
  for(const d of [-1,1])el(d*138,-200,26,70,'#d9d9e2',5);
  for(const d of [-1,1]){el(d*62,-180,54,58,'#8d6c8f',0);olho(d*62,-182,45,50,o.blink,o.lx,0,'#f0b400');ln(d*122,-250,d*62,-300,d*14,-232,22,'#e8e8ee');}
  ln(-5,-170,-38,-95,18,-92,8,'#8a5650');
  const boca=()=>{g.moveTo(-115,-65);g.quadraticCurveTo(0,-55,115,-65);g.quadraticCurveTo(85,45,0,45);g.quadraticCurveTo(-85,45,-115,-65);};path(boca);paint('#4a0e1c',7);
  g.save();path(boca);g.clip();g.fillStyle='#fffbe8';g.fillRect(-120,-72,240,30);for(let i=-90;i<100;i+=30)ln(i,-72,i,-55,i,-42,4);g.restore();
  ln(-95,-78,0,-105,95,-78,18,'#d9d9e2');
  rr(-150,-362,300,70,26,'#202c5c',7);path(()=>{g.moveTo(-135,-355);g.quadraticCurveTo(-160,-460,0,-455);g.quadraticCurveTo(160,-460,135,-355);g.closePath();});paint('#26356b',7);rr(-170,-308,340,30,15,'#14142a',6);el(0,-375,30,30,'#f2c230',6);
  if(o.lingua>0.02){const L=o.lingua,ex=Math.sin(o.k*3.2)*250*L,ey=-15+230*L;ln(0,-5,ex*.1,190*L,ex,ey,62,INK);ln(0,-5,ex*.1,190*L,ex,ey,49,'#ff5c86');ln(0,0,ex*.08,150*L,ex*.75,ey-10,6,'#d93a66');}
  g.restore();
  // volante e maos
  g.save();g.translate(0,330);g.rotate(o.vol);path(()=>g.ellipse(0,0,240,150,0,0,7));g.lineWidth=52;g.strokeStyle=INK;g.stroke();g.lineWidth=38;g.strokeStyle='#3a3350';g.stroke();ln(-235,0,0,30,235,0,30,'#3a3350');g.restore();
  for(const d of [-1,1]){ln(d*165,110,d*300,200,d*235,310,88,INK);ln(d*165,110,d*300,200,d*235,310,74,az);el(d*232,325,48,44,pele,6);}
  g.restore();}
window.init=(d,m)=>{T=d.t;D25=m;return d.fim};
window.render=t=>{const sh=t<T[2][0]?0:t<T[3][0]?1:t<T[5][0]?2:3,k=t-[0,T[2][0],T[3][0],T[5][0]][sh];
  const blink=(t%2.3)<.14?Math.sin((t%2.3)/.14*Math.PI):0,bal=Math.sin(t*9)*5;
  const cam=[{z:1+.2*E(k/3),x:-20+k*8},{z:1.06,x:-60+k*70},{z:1+.28*E(k/3.2),x:25-k*10},{z:1.14-.1*E(k/2),x:Math.sin(k*1.3)*35}][sh];
  g.clearRect(0,0,W,H);janelas(t,cam);onibus(cam,bal);
  if(sh===1){camada(.75,cam,()=>{for(const [x,i] of [[140,0],[590,1]]){banco(x,700,.6);alcidesMini(x,700+bal,.5,i,t,k);}},2.5);
    camada(1,cam,()=>{banco(360,760+bal,1.05);alcides(360,720+bal,.95,{t,blink,lx:.2,ly:E((k-.6)/.5),medo:5*E(k/.5),baixa:0});});}
  else if(sh===2){const baixa=E((k-2)/.7);camada(1,cam,()=>{banco(360,730+bal,1.3);alcides(360,700+bal,1.2,{t,blink,lx:(1-baixa)*Math.sin(k*3.4),ly:baixa,medo:6*E(k/.6),baixa,suor:true,tx:k>2.6?Math.sin(t*55)*4:0});});}
  else{camada(1,cam,()=>motorista(360,690+bal,1.02,{k,blink,lx:sh===3?Math.sin(k*2.4):0,gira:Math.sin(k*2.2)*.07+(sh===0?E((k-1.6)/.5)*.24:0),lingua:sh===3?E((k-.3)/1.1):0,vol:Math.sin(t*2.1)*.3}));}
  if(D25){camada(1.7,cam,()=>{g.fillStyle='#160f2b';g.beginPath();g.roundRect(-150,1130,300,330,70);g.roundRect(600,1170,300,300,70);g.fill();},7);
    camada(1.5,cam,()=>{for(let i=0;i<30;i++){g.fillStyle='rgba(255,240,190,.55)';g.beginPath();g.arc((i*197+t*14*(1+i%3))%760-20,(i*331+t*9)%1200,2+i%4,0,7);g.fill();}},1);
    let l=g.createRadialGradient(W/2,560,200,W/2,640,900);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(12,4,40,.7)');g.fillStyle=l;g.fillRect(0,0,W,H);}
  return c.toDataURL('image/jpeg',.93);};
function alcidesMini(x,y,s,i,t,k){g.save();g.translate(x,y);g.scale(s,s);const pele=i?'#e8bc98':'#8a553a';rr(-130,0,260,330,70,i?'#7a4fc0':'#3f8f5a',7);el(0,-130,130,145,pele,7);
  path(()=>g.ellipse(0,-200,138,95,0,Math.PI,0));paint(i?'#c9c9d4':'#1c1210',6);for(const d of [-1,1]){olho(d*52,-135,34,38,((t+i)%2)<.14?1:0,0,E((k-.5)/.5),'#3a2418');}ln(-35,-55,0,-75,35,-55,10);g.restore();}
window.pronto=1;
