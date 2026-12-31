const W=180,H=320,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');let T;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const R=(...a)=>a.map(hex);
const P={pele:R('#2a1420','#5a2b2a','#8a4a32','#b56e44','#d99a62','#f5c48a'),
 velho:R('#241a33','#4f3a55','#866570','#b8908c','#dcbcaa','#f6e2c8'),
 mostarda:R('#2b1418','#66321a','#a3590f','#d68a10','#f4b526','#ffe06a'),
 farda:R('#07061a','#11123a','#1c2660','#2c3f8c','#4762b4','#7f9be0'),
 cabelo:R('#07040a','#140b12','#261520','#3c2430','#573844','#7a5560'),
 branco:R('#3a3658','#6c6a8c','#a4a2bc','#d2d0de','#eeecf2','#ffffff'),
 lingua:R('#3a0a24','#7a1438','#b82a52','#e8486c','#ff7b92','#ffc0c8'),
 banco:R('#1a0618','#3e0f2c','#6a1c3c','#98304a','#c04c5c','#e2787a'),
 teto:R('#050410','#0c0a1e','#151330','#201d46','#2e2a60','#443f80'),
 parede:R('#061018','#0b2029','#12343f','#1b4b55','#29666c','#418a88'),
 ouro:R('#2a1408','#6a3c0c','#a86a10','#dca022','#ffd04a','#fff2a8'),
 jeans:R('#080816','#121630','#1d2648','#2b3962','#3f5280','#5e75a4'),
 preto:R('#030208','#08060f','#110e1c','#1d1930','#302a48','#4a426a'),
 boca:R('#10020a','#24060f','#3a0a16','#52101e','#6a1828','#822234'),
 verde:R('#06140e','#0e2a1c','#18452c','#26643c','#3c8650','#66b070'),
 roxo:R('#120820','#26103c','#3e1c5e','#5a2c82','#7a44a6','#a46cca')};
const B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
let buf,ids,nid;
const set=(x,y,col)=>{const i=(y*W+x)*4;buf[i]=col[0];buf[i+1]=col[1];buf[i+2]=col[2];buf[i+3]=255;};
// pinta uma forma: f(x,y) devolve a normal [nx,ny] se o ponto esta dentro
function forma(x0,y0,x1,y1,f,ramp,o={}){const id=++nid,pts=[];
  for(let y=Math.max(0,y0|0);y<Math.min(H,Math.ceil(y1));y++)for(let x=Math.max(0,x0|0);x<Math.min(W,Math.ceil(x1));x++){const n=f(x+.5,y+.5);if(!n)continue;
    const nz=Math.sqrt(Math.max(0,1-n[0]*n[0]-n[1]*n[1]));let l=(-n[0]*.55-n[1]*.6+nz*.55);l=(o.base??2.0)+l*(o.forca??2.4);
    let k=Math.floor(l+(B[y&3][x&3]/16-.5)*.9);k=Math.max(1,Math.min(5,k));let col=ramp[k];
    
    set(x,y,col);ids[y*W+x]=id;pts.push(x,y);}
  const borda=[];if(o.rim)for(let i=0;i<pts.length;i+=2){const x=pts[i],y=pts[i+1];if(x+2<W&&ids[y*W+x+2]!==id&&(x+y)%9!==0)borda.push(x,y);}
  if(o.contorno!==false)for(let i=0;i<pts.length;i+=2){const x=pts[i],y=pts[i+1];for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy;if(a<0||b<0||a>=W||b>=H||ids[b*W+a]!==id){set(x,y,ramp[0]);break;}}}
  for(let i=0;i<borda.length;i+=2)set(borda[i],borda[i+1],o.rim);}
const elip=(cx,cy,rx,ry,r,o)=>forma(cx-rx-1,cy-ry-1,cx+rx+1,cy+ry+1,(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry;return u*u+v*v<=1?[u,v]:null;},r,o);
const caixa=(x,y,w,h,rad,r,o={})=>forma(x,y,x+w,y+h,(px,py)=>{const dx=Math.max(x+rad-px,0,px-(x+w-rad)),dy=Math.max(y+rad-py,0,py-(y+h-rad));if(dx*dx+dy*dy>rad*rad)return null;
  const u=((px-x)/w*2-1),v=((py-y)/h*2-1);return o.chato?[0,0]:[u*Math.abs(u)*.85,v*Math.abs(v)*.6];},r,o);
function tubo(pts,esp,r,o){const s=[];for(let i=0;i<pts.length-1;i++)s.push([pts[i],pts[i+1]]);const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  forma(Math.min(...xs)-esp,Math.min(...ys)-esp,Math.max(...xs)+esp,Math.max(...ys)+esp,(x,y)=>{let best=1e9,n=null;for(const[[ax,ay],[bx,by]]of s){const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1))),ex=x-ax-dx*t,ey=y-ay-dy*t,d=Math.hypot(ex,ey);if(d<best){best=d;n=[ex/esp,ey/esp];}}return best<=esp?n:null;},r,o);}
const pt=(x,y,cor,w=1,h=1)=>{const col=hex(cor);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=Math.round(x)+i,b=Math.round(y)+j;if(a>=0&&b>=0&&a<W&&b<H)set(a,b,col);}};
const luz=(cx,cy,raio,cor,forca)=>{const cl=hex(cor);for(let y=Math.max(0,cy-raio|0);y<Math.min(H,cy+raio);y++)for(let x=Math.max(0,cx-raio|0);x<Math.min(W,cx+raio);x++){const d=Math.hypot(x-cx,y-cy)/raio;if(d>=1)continue;let a=(1-d)*forca;a=Math.floor(a*6+B[y&3][x&3]/16)/6;const i=(y*W+x)*4;for(let k=0;k<3;k++)buf[i+k]=Math.min(255,buf[i+k]+cl[k]*a);}};
const rgb=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
const esc=(f)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-90)/120,(y-160)/190);if(d<.62)continue;let a=Math.min(.82,(d-.62)*1.5);a=Math.floor(a*5+B[y&3][x&3]/16)/5;const i=(y*W+x)*4;buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a*.75;}};
function fundo(t,bal){ // ceu, lua, cidade
  const ceu=['#0b0824','#140d34','#211248','#3a1a5a','#5e2462','#8c3466','#c04c62','#e8745c'].map(hex);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=Math.max(0,Math.min(7,Math.floor((y-60)/21+(B[y&3][x&3]/16))));set(x,y,ceu[v]);}
  elip(132,96,13,13,P.ouro,{base:4.2,forca:1,contorno:false});luz(132,96,30,'#806030',.5);
  for(const[vel,alt,base,cor,jan]of[[9,40,196,'#2a1650','#8a5a9a'],[26,62,212,'#150c30','#ffd35a']]){for(let i=0;i<14;i++){const x=Math.round(((i*41-t*vel)%430+430)%430-60),h=alt+(i*53)%55;pt(x,base-h,cor,27,h+20);pt(x,base-h,'#4a2a70',27,1);
      for(let k=0;k<12;k++)if((i*7+k*5)%3===0)pt(x+4+(k%3)*8,base-h+5+Math.floor(k/3)*9,jan,3,4);}}
  // onibus com janelas vazadas
  const janela=(x,y)=>y>64+bal&&y<190+bal&&[[-38,62],[32,62],[102,62],[172,62]].some(([a,w])=>x>a&&x<a+w&&!((x<a+7||x>a+w-7)&&(y<71+bal||y>183+bal)));
  forma(0,0,W,H,(x,y)=>janela(x,y)?null:[(x-90)/300,(y-120)/900],P.parede,{contorno:false,base:1.2,forca:1.8});
  for(const a of [-38,32,102,172]){caixa(a-3,61+bal,68,4,2,P.preto);caixa(a-3,188+bal,68,5,2,P.preto);pt(a,66+bal,'#6fd0d8',1,30);pt(a+3,66+bal,'#6fd0d8',1,14);}
  caixa(-10,-10,200,52+bal,4,P.teto,{chato:true});for(const x of [20,120]){caixa(x,22+bal,40,9,4,P.ouro,{base:4.3,forca:1.2});luz(x+20,27+bal,44,'#705428',.55);}
  caixa(-10,196+bal,200,7,3,P.ouro);caixa(-10,262+bal,200,70,2,P.teto);for(let i=0;i<190;i++)pt((i*67)%180,268+bal+(i*29)%52,i%2?'#2e2a60':'#0c0a1e');
  for(const x of [10,166])caixa(x,38,6,240,3,P.ouro);}
function olho(cx,cy,rx,ry,blink,lx,ly,iris){const h=Math.max(1,ry*(1-blink));elip(cx,cy,rx,h,P.branco,{base:3.6,forca:1});if(h>ry*.45){const ix=cx+lx*rx*.4,iy=cy+ly*ry*.35;elip(ix,iy,rx*.52,Math.min(h-1,rx*.56),iris,{base:3,forca:1.6,contorno:false});pt(ix-1,iy-1,'#0a0408',3,3);pt(ix-2,iy-3,'#ffffff',2,2);}}
function motorista(t,k,sh,bal,blink){const inc=sh===0?Math.min(1,k/2.6):.7;const cx=90+Math.round(Math.sin(k*2.2)*4),cy=124+bal+Math.round(inc*5);const rim=hex('#ff5c8a'),rim2=hex('#56d8ff');
  caixa(32,178+bal,116,130,34,P.farda,{rim:rim2});forma(66,176+bal,114,208+bal,(x,y)=>Math.abs(x-90)<(208+bal-y)*.75?[0,0]:null,P.branco);forma(84,184+bal,97,238+bal,(x,y)=>Math.abs(x-90)<(y<230+bal?3+(y-184-bal)*.08:238+bal-y)?[(x-90)/9,0]:null,P.ouro);
  for(const d of [-1,1]){elip(cx+d*40,cy+4,11,17,P.velho,{rim:d>0?rim:null});elip(cx+d*40,cy+5,5,9,P.velho,{base:.8});}
  elip(cx,cy+6,39,51,P.velho,{rim});for(const d of [-1,1])tubo([[cx+d*36,cy-22],[cx+d*40,cy-2],[cx+d*35,cy+12]],6,P.branco);
  const lx=sh===3?Math.sin(k*2.4):0;for(const d of [-1,1]){elip(cx+d*16,cy-6,13,13,P.velho,{base:.6,forca:1.4,contorno:false});olho(cx+d*16,cy-6,10,10,blink,lx,0,P.ouro);
    palpebra(cx+d*16,cy-6,10,Math.max(1,10*(1-blink)),'#241a33');sobr(cx+d*5,cy-17,cx+d*17,cy-31,cx+d*32,cy-21,4.4,2,'#3a3658');sobr(cx+d*5,cy-18,cx+d*17,cy-32,cx+d*31,cy-22,3,1,'#eeecf2');tubo([[cx+d*26,cy+5],[cx+d*18,cy+10],[cx+d*8,cy+8]],1,P.velho,{base:.5,contorno:false});}
  nariz(cx,cy-8,cy+19,2.6,9.5,P.velho);
  forma(cx-28,cy+24,cx+28,cy+50,(x,y)=>{const u=(x-cx)/27;return Math.abs(u)<=1&&y>cy+25+u*u*2&&y<cy+26+23*(1-u*u)?[u*.3,.2]:null;},P.boca);
  for(let i=-3;i<=3;i++)caixa(cx+i*7-3,cy+27+Math.round(i*i*.25),6,7+((i+3)%2),1,P.branco,{base:3});
  tubo([[cx-26,cy+27],[cx-12,cy+21],[cx,cy+24],[cx+12,cy+21],[cx+26,cy+27]],3.2,P.branco);
  // quepe
  caixa(cx-41,cy-52,82,20,8,P.farda,{rim:rim2});elip(cx,cy-58,40,17,P.farda,{rim:rim2});caixa(cx-44,cy-37,88,9,4,P.preto);pt(cx-30,cy-35,'#7f9be0',22,1);elip(cx,cy-49,7,8,P.ouro,{base:3});
  if(sh===3){const L=Math.max(0,Math.min(1,(k-.3)/1.1));if(L>0){const ex=Math.sin(k*3.2)*52*L;const q=[];for(let i=0;i<=8;i++){const u=i/8;q.push([cx+ex*u*u,cy+38+52*L*u-10*L*u*u*u]);}tubo(q,8,P.lingua,{forca:2.8});tubo(q.slice(0,7).map(([x,y])=>[x,y]),1,P.lingua,{base:1,contorno:false});pt(q[8][0]-3,q[8][1]-4,'#ffffff',2,2);}}
  // volante e maos
  const a=Math.sin(t*2.1)*.25,vy=262+bal;const anel=[];for(let i=0;i<=28;i++){const q=i/28*Math.PI*2+a;anel.push([90+Math.cos(q)*62,vy+Math.sin(q)*36]);}
  tubo([[90,vy],[anel[14][0],anel[14][1]]],4,P.preto);tubo([[90,vy],[anel[0][0],anel[0][1]]],4,P.preto);tubo([[90,vy],[90,vy+36]],4,P.preto);tubo(anel,7,P.preto,{forca:3.4,base:2.6});elip(90,vy,14,9,P.preto,{base:3});
  for(const d of [-1,1]){tubo([[90+d*48,196+bal],[90+d*76,228+bal],[90+d*60,256+bal]],11,P.farda,{rim:d>0?rim2:null});mao(90+d*56,251+bal,1.05,d,P.velho);}}
function banco(x,y,w){caixa(x-w/2,y,w,120,18,P.banco);caixa(x-w/2+8,y+8,w-16,70,12,P.banco,{base:2.6});caixa(x-w/2-4,y+108,w+8,26,9,P.banco,{base:1.6});}
function alcides(t,k,x,y,s,o){const Q=v=>v*s,rim=hex('#56d8ff'),rim2=hex('#ff5c8a');const tx=o.tx||0;
  caixa(x-Q(46),y+Q(48),Q(92),Q(108),Q(30),P.mostarda,{rim});caixa(x-Q(27),y+Q(112),Q(54),Q(28),Q(9),P.mostarda,{base:1.6});for(const d of [-1,1])tubo([[x+Q(d*11),y+Q(56)],[x+Q(d*13),y+Q(96)]],Math.max(1.2,Q(2.2)),P.branco);
  for(const d of [-1,1]){tubo([[x+Q(d*16),y+Q(150)],[x+Q(d*22),y+Q(196)]],Q(14),P.jeans);elip(x+Q(d*25),y+Q(204),Q(16),Q(9),P.branco);}
  for(const d of [-1,1]){tubo([[x+Q(d*42),y+Q(66)],[x+Q(d*55),y+Q(110)],[x+Q(d*27),y+Q(136)]],Q(12),P.mostarda,{rim:d>0?rim:null});mao(x+Q(d*24),y+Q(143),s*.95,d,P.pele);}
  elip(x,y+Q(52),Q(34),Q(12),P.mostarda,{base:1.4});
  const hx=x+tx,hy=y+Q(o.baixa*9);for(const d of [-1,1]){elip(hx+Q(d*38),hy+Q(6),Q(8),Q(12),P.pele,{rim:d>0?rim2:null});}
  forma(hx-Q(42),hy-Q(50),hx+Q(42),hy+Q(50),(px,py)=>{const v=(py-hy)/Q(47);if(v<-1||v>1)return null;const w=Q(38)*(v<0?Math.sqrt(1-v*v):Math.pow(1-Math.pow(v,4),.6)*(1-v*.14)),u=(px-hx)/(w||1);return Math.abs(u)<=1?[u*.9,v*.8]:null;},P.pele,{rim:rim2});
  forma(hx-Q(40),hy-Q(52),hx+Q(40),hy-Q(8),(px,py)=>{const u=(px-hx)/Q(39),v=(py-hy)/Q(49);if(u*u+v*v>1)return null;return v<-.62+Math.pow(Math.abs(u),6)*.5?[u,v]:null;},P.cabelo,{forca:2.8});
  for(const d of [-1,1])for(let i=0;i<40;i++){const px=hx+d*Q(31+(i%5)*1.6),py=hy-Q(22)+Q(i*.55);if((i*7)%3)pt(px,py,'#261520');}
  for(const d of [-1,1]){olho(hx+Q(d*15),hy-Q(2),Q(10),Q(10),o.blink,o.lx,o.ly,P.pele);const m=o.medo;palpebra(hx+Q(d*15),hy-Q(2),Q(10),Math.max(1,Q(10)*(1-o.blink)),'#2a1420');sobr(hx+Q(d*5),hy-Q(18+m*5),hx+Q(d*16),hy-Q(23+m*2),hx+Q(d*29),hy-Q(16-m),Math.max(1.6,Q(3.4)),Math.max(.8,Q(1.4)),'#1a0e14');}
  nariz(hx,hy-Q(2),hy+Q(18),Math.max(1.4,Q(2.6)),Q(8.6),P.pele);
  tubo([[hx-Q(17),hy+Q(28)],[hx-Q(7),hy+Q(22)],[hx+Q(7),hy+Q(22)],[hx+Q(17),hy+Q(28)]],Math.max(1.4,Q(3)),P.cabelo);tubo([[hx-Q(7),hy+Q(31)],[hx,hy+Q(29)],[hx+Q(7),hy+Q(31)]],1,P.boca);elip(hx,hy+Q(40),Q(10),Q(8),P.cabelo);
  if(o.suor)for(let i=0;i<4;i++){const u=(t*.6+i*.27)%1,sx=hx+(i%2?1:-1)*Q(27+i*2),sy=hy-Q(24)+u*Q(44);pt(sx,sy-2,'#d8f6ff',1,2);pt(sx-1,sy,'#7fd4f4',3,3);pt(sx,sy,'#ffffff');}}
function passageiro(x,y,ramp,pele,i,t,olhar){
  for(const d of [-1,1]){tubo([[x+d*7,y+80],[x+d*12,y+92],[x+d*10,y+122]],7,P.jeans);elip(x+d*12,y+126,9,5,P.preto,{base:3});}
  caixa(x-19,y+20,38,66,13,ramp);for(const d of [-1,1]){tubo([[x+d*18,y+30],[x+d*24,y+56],[x+d*7,y+74]],6,ramp);elip(x+d*6,y+75,5,5,pele);}
  elip(x-17,y+2,4,6,pele);elip(x+17,y+2,4,6,pele);elip(x,y,17,21,pele);forma(x-19,y-24,x+19,y-6,(px,py)=>{const u=(px-x)/18,v=(py-y+2)/22;return u*u+v*v<=1&&py<y-11+u*u*5?[u,v]:null;},P[i?'branco':'cabelo'],{forca:2.6});
  for(const d of [-1,1]){olho(x+d*7,y,4,4,((t+i)%2)<.14?1:0,0,olhar,P.cabelo);sobr(x+d*3,y-7,x+d*7,y-9,x+d*12,y-6,1.3,.8,i?'#6c6a8c':'#140b12');}
  tubo([[x,y+2],[x-1,y+8]],1.6,pele,{base:2.6});tubo([[x-6,y+13],[x,y+11],[x+6,y+13]],1,P.boca);}
function sobr(ix,iy,mx,my,ox,oy,wi,wo,cor){const col=hex(cor);for(let i=0;i<=40;i++){const u=i/40,a=(1-u)*(1-u),b=2*u*(1-u),d=u*u,x=a*ix+b*mx+d*ox,y=a*iy+b*my+d*oy,w=wi+(wo-wi)*u;
  for(let py=Math.floor(y-w);py<=y+w;py++)for(let px=Math.floor(x-w);px<=x+w;px++)if(px>=0&&py>=0&&px<W&&py<H&&Math.hypot(px+.5-x,py+.5-y)<=w)set(px,py,col);}}
function palpebra(cx,cy,rx,ry,cor){sobr(cx-rx,cy-ry*.4,cx,cy-ry*1.3,cx+rx,cy-ry*.4,1,1,cor);}
// nariz: ponte, ponta, abas e narinas, com um lado na sombra
function nariz(cx,y0,y1,wt,wb,ramp){const h=y1-y0;
  for(let y=Math.round(y0);y<=y1;y++){const u=(y-y0)/h,w=wt+(wb*.55-wt)*u*u;for(let x=Math.floor(cx-w);x<=cx+w;x++){const d=(x+.5-cx)/w;set(x,y,ramp[d<-.45?3:d<.05?4:d<.55?3:2]);}
    if(u>.12)set(Math.ceil(cx+w),y,ramp[1]);}
  const ty=y1-wb*.15;
  for(const d of [-1,1])elip(cx+d*wb*.62,ty+wb*.14,wb*.46,wb*.4,ramp,{base:d<0?2.7:2.0,forca:1.6,contorno:false});
  elip(cx,ty,wb*.62,wb*.56,ramp,{base:3.0,forca:2.2,contorno:false});
  for(const d of [-1,1]){sobr(cx+d*wb*.92,ty-wb*.1,cx+d*wb*1.22,ty+wb*.34,cx+d*wb*.66,ty+wb*.52,.6,.6,rgb(ramp[1]));
    pt(cx+d*wb*.55-1,ty+wb*.42,rgb(ramp[0]),Math.max(2,Math.round(wb*.3)),2);}
  sobr(cx-wb*.4,ty+wb*.56,cx,ty+wb*.74,cx+wb*.4,ty+wb*.56,.6,.6,rgb(ramp[1]));
  pt(cx-wb*.3,ty-wb*.28,rgb(ramp[5]),2,2);}
// mao com palma, polegar e quatro dedos separados
function mao(x,y,s,d,ramp){const Q=v=>v*s;
  tubo([[x-d*Q(8),y-Q(5)],[x-d*Q(13),y+Q(3)],[x-d*Q(12),y+Q(11)]],Math.max(2,Q(3.6)),ramp,{base:2.4});
  caixa(x-Q(11),y-Q(10),Q(22),Q(16),Q(6),ramp,{base:2.6});
  const comp=[13,16,17,14];for(let i=0;i<4;i++){const j=d<0?3-i:i,fx=x-Q(11)+i*Q(5.5),len=Q(comp[j]);caixa(fx,y+Q(1),Math.max(4,Q(6.2)),len,Math.max(2,Q(3)),ramp,{base:2.7-j*.12,forca:1.8});
    pt(fx+1.5,y+Q(1)+len*.55,rgb(ramp[1]),Math.max(2,Math.round(Q(3))),1);}}
window.init=d=>{T=d.t;return d.fim};
window.render=t=>{const sh=t<T[2][0]?0:t<T[3][0]?1:t<T[5][0]?2:3,k=t-[0,T[2][0],T[3][0],T[5][0]][sh];
  const blink=(t%2.3)<.14?Math.sin((t%2.3)/.14*Math.PI):0,bal=Math.round(Math.sin(t*9)*1.2);
  const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  fundo(t,bal);
  if(sh===0||sh===3)motorista(t,k,sh,bal,blink);
  else if(sh===1){for(const[x,i]of[[30,0],[152,1]]){banco(x,170+bal,54);passageiro(x,166+bal,i?P.roxo:P.verde,i?P.velho:P.pele,i,t,Math.min(1,Math.max(0,(k-.5)*2)));}
    banco(90,150+bal,104);alcides(t,k,90,142+bal,.82,{blink,lx:.1,ly:Math.min(1,Math.max(0,k-.6)*2),medo:Math.min(1,k*2),baixa:0});}
  else{const b=Math.max(0,Math.min(1,(k-2)/.7));banco(90,122+bal,150);alcides(t,k,90,128+bal,1.25,{blink,lx:(1-b)*Math.sin(k*3.4),ly:b,medo:Math.min(1,k/.6),baixa:b,suor:true,tx:k>2.6?Math.round(Math.sin(t*55)):0});}
  for(let i=0;i<22;i++)pt((i*97+t*6*(1+i%3))%180,(i*151+t*4)%320,i%3?'#8a7aa8':'#fff2a8');
  esc();g.putImageData(im,0,0);return c.toDataURL('image/png');};
window.pronto=1;
