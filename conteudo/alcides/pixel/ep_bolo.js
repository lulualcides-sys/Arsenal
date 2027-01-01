// usa: bichos.js
// O bolo: interrogatorio em que a geladeira e a testemunha.
let BOCA,FALAS;
Object.assign(P,{olhov:R('#06140e','#0f3a24','#1c6a3c','#2fa05a','#5cd07e','#b0f4c0'),castanho:R('#0a0406','#1c0c0a','#321812','#4c261a','#6a3a24','#8e5636'),
 parede2:R('#0c0a1a','#16132a','#221d3c','#302a50','#423a68','#5a5084'),gelo:R('#1a3048','#3c6480','#6ca0b8','#a4d0dc','#d4f0f4','#ffffff')});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
const voz=(t,q)=>{const f=FALAS.find(([a,z,n])=>n===q&&t>=a&&t<=z);return f?(BOCA[(t*15)|0]||0):0;};
const pisca=(t,f)=>((t+f)%3.1)<.13?1:0;
// cachorro caramelo sentado; (x,y) = chao
function cachorro(t,x,y,s){const Q=v=>v*s,v=voz(t,'cachorro'),cor=P.laranja;sombra(x,y,Q(40),Q(8));
  tubo([[x+Q(26),y-Q(14)],[x+Q(46),y-Q(22)],[x+Q(48),y-Q(40+Math.sin(t*12)*5)]],[Q(6),Q(5),Q(3)],cor,{base:2.8});
  elip(x,y-Q(34),Q(30),Q(34),cor,{base:2.8});elip(x,y-Q(30),Q(17),Q(25),P.creme||P.velho,{base:3.4});
  for(const d of [-1,1]){tubo([[x+d*Q(13),y-Q(36)],[x+d*Q(14),y-Q(6)]],[Q(8),Q(6)],cor,{base:3});elip(x+d*Q(15),y-Q(4),Q(9),Q(5),P.velho,{base:3.4});}
  const hy=y-Q(86);for(const d of [-1,1])tubo([[x+d*Q(20),hy-Q(18)],[x+d*Q(34),hy-Q(8)],[x+d*Q(33),hy+Q(14)]],[Q(9),Q(9),Q(5)],P.ruivo,{base:2.4});
  elip(x,hy,Q(28),Q(27),cor,{base:3});for(const d of [-1,1]){olho(x+d*Q(11),hy-Q(6),Q(7),Q((t%3.1)<.13?1:7),0,0,0,P.preto);sobr(x+d*Q(4),hy-Q(17),x+d*Q(11),hy-Q(20),x+d*Q(18),hy-Q(15),Q(1.6),Q(1),'#5a1e0a');}
  elip(x,hy+Q(13),Q(17),Q(13),P.velho,{base:3.8});elip(x,hy+Q(6),Q(7),Q(5),P.preto,{base:3});
  if(v>.15){elip(x,hy+Q(19),Q(8),Q(3+v*7),P.boca);elip(x,hy+Q(22+v*5),Q(4.6),Q(3+v*3),P.lingua,{base:3});}else{sobr(x-Q(8),hy+Q(16),x-Q(4),hy+Q(21),x,hy+Q(16),Q(1),Q(1),'#2a0a10');sobr(x,hy+Q(16),x+Q(4),hy+Q(21),x+Q(8),hy+Q(16),Q(1),Q(1),'#2a0a10');}}

// ---------- Alcides (desenho aprovado) com boca que abre e sujeira de bolo ----------
function al(t,x,y,s,o={}){const v=o.mudo?0:voz(t,'alcides');y-=v>.2?2*s:0;
  alcides(t,t,x,y,s,Object.assign({empe:true,blink:pisca(t,.8),lx:0,ly:0,medo:0,baixa:0,boca:0,semBoca:v>.1},o));
  if(v>.1){const a=(2+v*6)*s;elip(x,y+31*s+a*.3,9*s,a,P.boca);pt(x-5*s,y+31*s+a*.3-a+1,'#f4ecd8',10*s,1.6*s);if(v>.35)elip(x,y+31*s+a*.75,5*s,a*.34,P.lingua,{contorno:false,base:3});}
  if(o.sujo!==false)sujo(x,y,s,o);}
function sujo(x,y,s,o){for(const[a,b,rx,ry]of[[-19,22,7,4.6],[23,12,5.4,4],[3,14,4,3.2],[-7,42,6,4],[-30,-6,3.6,3]])elip(x+a*s,y+b*s,rx*s,ry*s,P.branco,{base:4.4,forca:.8});
  ['#ff5c8a','#56d8ff','#ffd04a','#5cd07e','#ff5c8a','#c080ff','#ffd04a'].forEach((c,i)=>pt(x+[-22,-17,23,-9,-4,25,2][i]*s,y+[20,25,10,40,44,14,13][i]*s,c,2.4*s,1.4*s));
  if(o.vela!==false){caixa(x+13*s,y-62*s,5*s,17*s,1,P.rosa,{base:3.8});for(let i=0;i<3;i++)pt(x+13*s,y-(59-i*5)*s,'#ffffff',5*s,1.4*s);elip(x+15.5*s,y-66*s,2.8*s,(4.2+Math.sin(x+y)*.4)*s,P.ouro,{base:4.6,contorno:false});luz(x+15.5*s,y-66*s,13*s,'#a07020',.7);}}
function aureola(x,y,r){for(let i=0;i<24;i++){const a=i/24*Math.PI*2,b=(i+1)/24*Math.PI*2;sobr(x+Math.cos(a)*r,y+Math.sin(a)*r*.3,x+Math.cos((a+b)/2)*r*1.01,y+Math.sin((a+b)/2)*r*.303,x+Math.cos(b)*r,y+Math.sin(b)*r*.3,2,2,'#ffd04a');}luz(x,y,r*1.4,'#806018',.5);}
function oculos(x,y,s){for(const d of [-1,1]){caixa(x+d*15*s-11*s,y-9*s,22*s,14*s,5*s,P.preto,{base:2.2});pt(x+d*15*s-8*s,y-6*s,'#c8d8ff',6*s,2*s);}sobr(x-5*s,y-5*s,x,y-8*s,x+5*s,y-5*s,1.4*s,1.4*s,'#0a0408');}

// ---------- Jessica: olhos verdes enormes, cabelo castanho escuro, moletom roxo ----------
function jessica(t,x,y,o={}){const s=o.s??1,Q=n=>n*s,v=voz(t,'jessica'),hy=y-Q(v>.2?3:0),fx=x+Q(o.vira??4),cab=P.castanho;
  forma(x-Q(40),hy-Q(37),x+Q(40),hy+Q(54),(a,b)=>{const w=(b-hy)/s,u=(a-x)/s;const m=w<0?34*Math.sqrt(Math.max(0,1-(w/36)**2)):w<40?34+Math.sin(w*.09)*3.4:36*Math.sqrt(Math.max(0,1-((w-40)/13)**2));return m>0&&Math.abs(u)<=m?[u/m*.85,w<0?w/44:.1]:null;},cab,{forca:2.8});
  if(!o.semPernas)for(const d of [-1,1]){tubo([[x+d*Q(11),y+Q(94)],[x+d*Q(13),y+Q(130)]],[Q(10),Q(7)],P.jeans);elip(x+d*Q(14),y+Q(134),Q(11),Q(6),P.rosa,{base:3});}
  caixa(x-Q(26),y+Q(27),Q(52),Q(76),Q(18),P.roxo);elip(x,y+Q(31),Q(20),Q(8),P.roxo,{base:1.6});for(const d of [-1,1])tubo([[x+d*Q(6),y+Q(35)],[x+d*Q(8),y+Q(56)]],Q(1.4),P.branco);caixa(x-Q(16),y+Q(68),Q(32),Q(17),Q(7),P.roxo,{base:1.8});
  elip(x,hy,Q(28),Q(29),P.clara);
  forma(x-Q(30),hy-Q(32),x+Q(30),hy,(a,b)=>{const u=(a-x)/Q(29),w=(b-hy)/Q(30.5);return u*u+w*w<=1&&b<hy-Q(16)+u*u*Q(10)+u*Q(8)?[u,w]:null;},cab,{forca:2.8});
  elip(x-Q(22),hy-Q(24),Q(6),Q(4),P.roxo,{base:4});elip(x-Q(22),hy-Q(24),Q(2),Q(2),P.ouro,{base:4.4});
  for(const d of [-1,1]){const ex=fx+d*Q(12.5);olhao(ex,hy+Q(1),Q(10),Q(o.cerra?6.5:10.5),o.cam?0:pisca(t,.3),o.lx??.7,o.ly??0,P.olhov);
    sobr(ex-d*Q(8),hy-Q(o.bravo?8:o.triste?14:12),ex,hy-Q(14),ex+d*Q(9),hy-Q(o.bravo?17:o.triste?9:12),Q(2),Q(1.2),'#1c0c0a');}
  nariz(fx,hy+Q(6),hy+Q(14),Math.max(1,Q(1.2)),Q(3.4),P.clara);
  if(o.grito&&v>.05){elip(fx,hy+Q(22),Q(9),Q(7+v*3),P.boca);pt(fx-Q(6),hy+Q(16),'#f4ecd8',Q(12),Q(2));elip(fx,hy+Q(26),Q(5),Q(3),P.lingua,{contorno:false,base:3});}
  else if(v>.12){elip(fx,hy+Q(21),Q(6),Q(2+v*6),P.boca);pt(fx-Q(3.5),hy+Q(21)-Q(1+v*5),'#f4ecd8',Q(7),Q(1.4));}
  else sobr(fx-Q(5),hy+Q(o.triste?23:20.5),fx,hy+Q(o.triste?19.6:21),fx+Q(5),hy+Q(o.triste?23:20.5),1,1,'#5a1420');
  if(o.lagrima)lagrima(fx+Q(14),hy+Q(10),((t*.9)%1)*.38,Q(3));
  if(o.chapeu){forma(x-Q(16),hy-Q(62),x+Q(16),hy-Q(28),(a,b)=>Math.abs(a-x)<(b-hy+Q(62))*.46?[(a-x)/Q(16),0]:null,P.rosa,{base:3.4});for(let i=0;i<3;i++)elip(x+Q((i-1)*4),hy-Q(40+i*5),Q(2),Q(2),P.ouro,{base:4.4});elip(x,hy-Q(62),Q(4),Q(4),P.azulc,{base:4});}}
function olhao(x,y,rx,ry,blink,lx,ly,iris){const h=Math.max(1,ry*(1-blink));elip(x,y,rx,h,P.branco,{base:3.8,forca:.9});
  if(h>ry*.4){const ix=x+lx*rx*.34,iy=y+ly*ry*.3;elip(ix,iy,rx*.64,Math.min(h*.94,rx*.66),iris,{base:3.2,forca:1.8,contorno:false});elip(ix,iy,rx*.3,Math.min(h*.6,rx*.31),P.preto,{base:1,contorno:false});
    pt(ix-rx*.36,iy-Math.min(h,rx)*.36,'#ffffff',rx*.26,rx*.26);pt(ix+rx*.16,iy+Math.min(h,rx)*.18,'#d8ffe4',rx*.12,rx*.12);}
  sobr(x-rx,y-h*.35,x,y-h*1.32,x+rx,y-h*.35,Math.max(1,rx*.1),Math.max(1,rx*.1),'#14080c');}
function mao5(x,y,r,d,pele){elip(x,y,r,r*.8,pele,{base:2.8});for(let i=0;i<4;i++)tubo([[x-d*r*.5+d*i*r*.34,y],[x-d*r*.6+d*i*r*.46,y+r*1.05]],[r*.2,r*.17],pele,{base:2.8});}
function braco(pts,r,roupa){tubo(pts,[r,r*.8,r*.62],roupa);}
// Jessica com bracos; maos = [[xe,ye],[xd,yd]]
function jess(t,x,y,o={}){const s=o.s??1;if(!o.atras)jessica(t,x,y,o);else{jessica(t,x,y,Object.assign({},o,{semPernas:true}));mesa();}const m=o.maos||[[x-12*s,y+74*s],[x+12*s,y+74*s]];
  m.forEach((h,i)=>{const d=i?1:-1;braco([[x+d*23*s,y+37*s],[x+d*33*s,(y+58*s+h[1])/2],h],8*s,P.roxo);mao5(h[0],h[1]+1,6*s,d,P.clara);});}

// ---------- a geladeira ----------
function geladeira(t,x,pe,s,o={}){const Q=n=>n*s,v=voz(t,'geladeira'),anda=o.anda?Math.sin(t*11):0,y=pe-Q(160)-Math.abs(anda)*Q(4)-(v>.2?Q(2):0),w=Q(74),x0=x-w/2;
  sombra(x,pe,Q(48),Q(9));
  for(const d of [-1,1]){const p=pe-Math.max(0,d*anda)*Q(8);tubo([[x+d*Q(18),y+Q(146)],[x+d*Q(20),p-Q(4)]],Q(5),P.preto,{base:3});elip(x+d*Q(23),p-Q(3),Q(12),Q(6),P.vermelho,{base:3});}
  caixa(x0,y,w,Q(150),Q(12),P.gelo,{base:3.4,forca:1.6});sobr(x0+Q(2),y+Q(62),x,y+Q(63),x0+w-Q(2),y+Q(62),Q(1.6),Q(1.6),'#1a3048');pt(x0+Q(6),y+Q(8),'#ffffff',Q(3),Q(46));pt(x0+Q(6),y+Q(70),'#ffffff',Q(3),Q(60));
  caixa(x0+w-Q(11),y+Q(68),Q(5),Q(30),Q(2),P.preto,{base:3.4});
  // imas: referencias escondidas
  caixa(x-Q(27),y+Q(76),Q(24),Q(15),1,P.ouro,{base:4,chato:true});texto(x-Q(15),y+Q(83.5),'67','#2a0a10',Q(11));
  caixa(x-Q(30),y+Q(100),Q(50),Q(13),1,P.branco,{base:4,chato:true});texto(x-Q(5),y+Q(106.5),'HEXA 2030','#14502c',Q(7));
  caixa(x-Q(16),y+Q(118),Q(40),Q(20),1,P.rosa,{base:4,chato:true});texto(x+Q(4),y+Q(123.5),'05 15 35','#2a0a10',Q(5.6));texto(x+Q(4),y+Q(131.5),'49 54 59','#2a0a10',Q(5.6));
  // rosto no congelador
  const fy=y+Q(26);for(const d of [-1,1]){const ex=x+d*Q(15);olhao(ex,fy,Q(10),Q(o.arregala?12:9),pisca(t,2),o.lx??0,o.ly??0,P.castanho);
    sobr(ex-d*Q(8),fy-Q(o.calma?13:9),ex,fy-Q(15),ex+d*Q(11),fy-Q(o.calma?13:19),Q(2.6),Q(1.8),'#14202c');}
  if(v>.12||o.grito){const a=Q(o.grito?9:3+v*7);elip(x,y+Q(47),Q(o.grito?14:11),a,P.boca);pt(x-Q(8),y+Q(47)-a+1,'#ffffff',Q(16),Q(2.4));elip(x,y+Q(47)+a*.5,Q(6),a*.4,P.lingua,{contorno:false,base:3});}
  else sobr(x-Q(10),y+Q(50),x,y+Q(o.sorri?54:43),x+Q(10),y+Q(50),Q(1.8),Q(1.8),'#14202c');
  const m=o.maos||[[x-Q(50),y+Q(108)],[x+Q(50),y+Q(108)]];
  m.forEach((h,i)=>{const d=i?1:-1;tubo([[x+d*Q(35),y+Q(72)],[(x+d*Q(54)+h[0])/2,(y+Q(82)+h[1])/2+Q(4)],h],[Q(6),Q(5),Q(4)],P.gelo,{base:2.6});elip(h[0],h[1],Q(9),Q(9),P.branco,{base:3.8});});
  return{y,m};}
function colher(x,y,s){tubo([[x,y],[x+6*s,y-24*s]],2.4*s,P.branco,{base:2.8});elip(x+8*s,y-31*s,6*s,9*s,P.branco,{base:3.2,forca:2});elip(x+8*s,y-33*s,4*s,4*s,P.rosa,{base:4});}
function cubos(x,y,u){if(u<=0||u>=1)return;for(let i=0;i<14;i++){const a=-2.9+i*.43,r=14+u*(70+(i*29)%40),cx=x+Math.cos(a)*r,cy=y+Math.sin(a)*r*.75+u*u*40,l=8-(i%3)*1.4;caixa(cx-l/2,cy-l/2,l,l,2,P.gelo,{base:3.8});pt(cx-l*.2,cy-l*.3,'#ffffff',2,2);}}
function bolo(x,y,s){elip(x,y+12*s,26*s,7*s,P.branco,{base:3});caixa(x-19*s,y-6*s,38*s,18*s,3*s,P.castanho,{base:3.4});caixa(x-19*s,y+1*s,38*s,4*s,1,P.rosa,{base:3.6,chato:true});elip(x,y-7*s,19*s,6*s,P.rosa,{base:4});for(const d of [-1,0,1])elip(x+d*10*s,y-11*s,3.4*s,3.4*s,P.vermelho,{base:3.6});}

// ---------- cenarios ----------
function tijolos(chao){tela(0,0,180,chao,(x,y,px,py)=>{const l=Math.floor(y/9),xx=x+(l%2)*10;let v=1.5+ruido(Math.floor(xx/20),l)*.7+Math.max(0,1-Math.hypot((x-90)/110,(y-130)/120))*1.6;if(y%9<1||((xx%20)+20)%20<1)v-=1.1;return tom(P.parede2,v,px,py);});
  caixa(-10,chao-3,200,6,1,P.preto);tela(0,chao+3,180,320,(x,y,px,py)=>tom(P.preto,1.5+Math.max(0,1-Math.hypot((x-90)/110,(y-chao-40)/60))*1.8+(((Math.floor(x/22)+Math.floor(y/12))%2)?.5:0),px,py));}
// sala de interrogatorio; perto = close (sem enfeites atras da legenda)
function sala(t,perto){tijolos(228);
  if(!perto){caixa(10,60,62,18,3,P.vermelho,{base:2.6});texto(41,66,'DELEGACIA','#ffffff',7.6);texto(41,74,'DO BOLO','#ffe06a',7.6);
    // espelho falso com curiosos
    caixa(106,52,66,48,3,P.preto,{base:3});caixa(110,56,58,40,1,P.gelo,{base:.9,chato:true});bodeRosto(126,80);capivaraRosto(152,80);sobr(112,92,124,76,136,60,.6,.6,'#c8e8f0');caixa(110,96,58,3,1,P.preto);
    const bx=90+Math.sin(t*1.7)*3;sobr(90,0,(90+bx)/2,30,bx,58,.8,.8,'#0a0810');forma(bx-18,56,bx+18,72,(a,b)=>Math.abs(a-bx)<5+(b-56)*.8?[(a-bx)/18,-.2]:null,P.verde,{base:2.8});elip(bx,72,7,3.4,P.ouro,{base:4.8,contorno:false});luz(bx,82,64,'#705020',.55);}
  else{luz(90,80,120,'#503818',.55);for(let i=0;i<5;i++)tela(0,62+i*24,180,70+i*24,(x,y,px,py)=>((px+py)&3)===0&&ruido(px,py)>.4?[92,76,128]:null);}}
function bodeRosto(x,y){for(const d of [-1,1]){tubo([[x+d*5,y-11],[x+d*11,y-22],[x+d*16,y-19]],[3,2,.8],P.ouro,{base:2});tubo([[x+d*9,y-5],[x+d*18,y+1]],[3.4,1.4],P.velho,{base:2});}
  elip(x,y,11,13,P.velho,{base:2.8});elip(x,y+8,7,6,P.velho,{base:3.6});for(const d of [-1,1]){elip(x+d*5,y-3,3,2.6,P.ouro,{base:4.2});pt(x+d*5-2,y-3.6,'#0a0408',4,1.4);}}
function capivaraRosto(x,y){for(const d of [-1,1])elip(x+d*9,y-9,4,4,P.ruivo,{base:1.8});caixa(x-12,y-9,24,26,9,P.ruivo,{base:2.4});for(const d of [-1,1]){elip(x+d*6,y-1,2.6,2.6,P.branco,{base:4});pt(x+d*6-1,y-2,'#0a0408',2,2);pt(x+d*3-1,y+8,'#1a0a08',2,2);}}
function mesa(){caixa(4,240,172,90,2,P.ruivo,{base:1.1});for(const x of [10,94])caixa(x,252,76,60,3,P.ruivo,{base:1.6});caixa(-2,230,184,13,3,P.ruivo,{base:3.2});}
function porta(x,ab){caixa(x-42,56,84,176,3,P.ruivo,{base:1.4});tela(x-37,61,x+37,228,(a,b,px,py)=>tom(P.ouro,4.6-Math.hypot((a-x)/55,(b-145)/110)*2,px,py));
  const w=74*(1-ab);if(w>2){caixa(x-37,61,w,167,2,P.ruivo,{base:2.4});if(w>30){caixa(x-37+w*.15,75,w*.7,60,2,P.ruivo,{base:1.8});caixa(x-37+w*.15,150,w*.7,60,2,P.ruivo,{base:1.8});elip(x-37+w-8,146,3,3,P.ouro,{base:4});}}}
function cozinha(t){tela(0,0,180,320,(x,y,px,py)=>{let v=y<232?1.4+ruido(px>>1,py>>1)*.2:1;if(y<232&&(x%22<1||y%22<1))v-=.7;if(y>=232)v=1.2+(((Math.floor(x/20)+Math.floor(y/14))%2)?.9:0);return tom(P.parede2,v,px,py);});
  caixa(14,66,52,54,3,P.preto,{base:3});caixa(18,70,44,46,1,P.farda,{base:1.2,chato:true});elip(46,86,9,9,P.ouro,{base:4.4,contorno:false});sobr(40,70,40,92,40,116,.8,.8,'#0a0810');
  caixa(-6,206,80,10,2,P.gelo,{base:2});caixa(-2,214,72,60,2,P.farda,{base:1.6});}
// geladeira aberta vista de frente: interior aceso e porta de lado
function abertaFundo(x,y,w,h){caixa(x-w/2-5,y-5,w+10,h+10,8,P.gelo,{base:3});tela(x-w/2,y,x+w/2,y+h,(a,b,px,py)=>tom(P.gelo,4.9-Math.hypot((a-x)/w,(b-y)/h)*2.2,px,py));
  for(const f of [.3,.66]){caixa(x-w/2,y+h*f,w,3,1,P.gelo,{base:1.8});}
  caixa(x-w/2+5,y+h*.3-24,11,24,2,P.branco,{base:4});caixa(x-w/2+5,y+h*.3-17,11,7,1,P.azulc,{base:3,chato:true});elip(x+w/2-14,y+h*.3-7,8,7,P.laranja,{base:3.4});elip(x+w/2-30,y+h*.3-6,6,6,P.verde,{base:3});}
function pudim(x,y,s){elip(x,y+9*s,19*s,5*s,P.branco,{base:3});forma(x-15*s,y-8*s,x+15*s,y+9*s,(a,b)=>Math.abs(a-x)<(11+(b-y+8*s)/s*.26)*s?[(a-x)/(15*s),0]:null,P.mostarda,{base:3.6});elip(x,y-8*s,11*s,4*s,P.ruivo,{base:2.4});}
function delegaciaRua(t){ceuNoite(t);caixa(96,96,90,150,3,P.parede2,{base:2.6});caixa(102,110,72,20,2,P.farda,{base:3.4});texto(138,120,'DELEGACIA','#ffffff',9);caixa(120,176,34,70,2,P.preto,{base:2.6});
  for(const x of [106,160])caixa(x,144,12,18,1,P.ouro,{base:3.6,chato:true});const p=((t*5)|0)%2;elip(108,94,5,5,p?P.vermelho:P.azulc,{base:4});luz(108,94,34,p?'#901810':'#103890',.7);}
function sirene(t,f){const p=((t*6)|0)%2;luz(p?10:170,90,110,p?'#a01018':'#1030a0',f);}
function foto(x,y0,y1,desenha){caixa(x-66,y0,132,y1-y0+30,3,P.branco,{chato:true,base:4});desenha();caixa(x-66,y1,132,30,2,P.branco,{chato:true,base:4});caixa(x-66,y0,8,y1-y0,0,P.branco,{chato:true,base:4});caixa(x+58,y0,8,y1-y0,0,P.branco,{chato:true,base:4});}
function celular(){caixa(26,56,128,232,14,P.roxo,{base:3});caixa(32,66,116,212,4,P.branco,{chato:true,base:4.6});}

// ---------- cenas ----------
const SHOTS=[
// 0 brisa: comendo o bolo; depois a geladeira na delegacia
(t,k,d)=>{if(k<d*.55){cozinha(t);abertaFundo(134,90,66,180);luz(134,180,130,'#486880',.55);const m=Math.sin(k*9)*4;al(t,68,150,.82,{mudo:true,blink:.93,vela:false,maos:[[46,212+m],[92,212-m]]});bolo(70,214,1.5);for(const d2 of [-1,1])mao5(70+d2*30,214+(d2<0?m:-m)*.5,8,d2,P.pele);
    for(let i=0;i<8;i++){const u=(k*1.6+i*.13)%1;pt(52+i*5,182+u*u*70,i%2?'#ff7b92':'#f4ecd8',3,3);}return[90,170,1.04+.12*suave(k/(d*.55))];}
  const u=suave((k-d*.55)/(d*.4));delegaciaRua(t);geladeira(t,34+62*u,292,.9,{anda:u<1,lx:.8});return[90,180,1+.06*u];},
// 1 onde voce estava
(t,k,d)=>{const u=suave(k/.5);sala(t);al(t,132,148,.68,{mudo:true,medo:.6,lx:-.8,maos:[[114,228],[150,228]]});jess(t,48,154,{atras:true,bravo:true,maos:[[38,228],[72+14*u,228-40*(1-u)]]});return[90,168,1+.08*suave(k/d)];},
// 2 igual um anjo
(t,k,d)=>{sala(t,true);al(t,90,156,1,{blink:.93,maos:[[78,232],[102,232]]});aureola(90,90+Math.sin(t*3)*2,26);return[90,164,1.18+.14*suave(k/d)];},
// 3 anjo com chantilly
(t,k,d)=>{sala(t,true);jess(t,90,146,{s:1.25,cerra:true,bravo:true,lx:0,vira:0,maos:[[66,238],[116,214]]});const lx=116,ly=146+Math.sin(t*2)*3;
  tubo([[lx+8,ly+22],[lx+20,ly+66]],5,P.ruivo);elip(lx-12,ly,27,27,P.ouro,{base:3});elip(lx-12,ly,22,22,P.clara,{base:3});olhao(lx-12,ly,19,19,0,-.2,0,P.olhov);pt(lx-26,ly-14,'#ffffff',4,9);mao5(lx+19,ly+62,8,1,P.clara);return[90,168,1.15+.14*suave(k/d)];},
// 4 pasta de dente
(t,k,d)=>{sala(t,true);al(t,90,146,1,{medo:.4,lx:.6,maos:[[70,226],[128,206]]});elip(96,180+Math.sin(t*10)*1.5,4,4,P.lingua,{base:3.4});return[90,164,1.3+.12*suave(k/d)];},
// 5 com granulado: lupa na barba
(t,k,d)=>{sala(t,true);al(t,90,140,1.25,{medo:1,ly:.8,vela:false});const x=88+Math.sin(k*2.4)*8,y=190;
  for(let i=0;i<24;i++){const a=i/24*6.283,b=(i+1)/24*6.283;sobr(x+Math.cos(a)*30,y+Math.sin(a)*30,x+Math.cos((a+b)/2)*30.3,y+Math.sin((a+b)/2)*30.3,x+Math.cos(b)*30,y+Math.sin(b)*30,3.4,3.4,'#dca022');}
  ['#ff5c8a','#56d8ff','#ffd04a','#5cd07e','#c080ff','#ff5c8a','#56d8ff'].forEach((c,i)=>caixa(x-20+((i*13)%36),y-14+((i*11)%28),9,4,2,R(c,c,c,c,c,c),{chato:true}));
  tubo([[x+22,y+22],[x+56,y+62]],6,P.ruivo);mao5(x+54,y+60,9,1,P.clara);return[90,172,1.2+.3*suave(k/d)];},
// 6 e importada
(t,k,d)=>{sala(t,true);al(t,90,150,1,{maos:[[62,232],[118,232]]});oculos(90,148-(k<.3?(1-k/.3)*40:0),1);return[90,164,1.2+.1*suave(k/d)];},
// 7 pode entrar
(t,k,d)=>{tijolos(228);porta(126,suave((k-d*.5)/.6));jess(t,44,158,{bravo:k<d*.6,lx:1,vira:7,maos:[[36,232],[86,178]]});return[90,174,1+.08*suave(k/d)];},
// 8 dezessete vezes
(t,k,d)=>{const u=suave(k/.8);tijolos(228);porta(90,1);geladeira(t,90,252+44*u,.62+.3*u,{anda:u<1,maos:k>d*.5?[[38,196],[128,140]]:undefined});
  if(k>d*.55){const z=1+Math.max(0,.4-(k-d*.55))*1.6;caixa(122-22*z,90-14*z,44*z,28*z,5,P.vermelho,{base:3.2});texto(122,90,'17x','#ffffff',16*z);}return[90,178,1+.08*suave(k/d)];},
// 9 eu tava so olhando
(t,k,d)=>{const u=suave(k/.25);sala(t,true);al(t,90,156-18*u,.92,{medo:1,maos:[[30,150-18*u],[150,150-18*u]]});mesa();return[90+Math.sin(k*40)*1.2,168,1.08+.14*suave(k/d)];},
// 10 olhando com uma colher
(t,k,d)=>{tijolos(240);sirene(t,.25);const x=84;const r=geladeira(t,x,310,1.18,{lx:.4,maos:[[40,240],[134,176+Math.sin(t*9)*5]]});colher(134,176+Math.sin(t*9)*5,1.5);return[90,166,1.12+.22*suave(k/d)];},
// 11 resfriado e espirro
(t,k,d)=>{const at=k-(d-1);tijolos(240);const espirro=at>0&&at<.5,sh=espirro?Math.sin(at*80)*5*(1-at*2):0;geladeira(t,90+sh,300,1.08,{calma:true,arregala:at>-.35&&at<0,grito:espirro,maos:[[48,226],[132,226]]});
  elip(90+sh,300-160*1.08+52,5,4,P.vermelho,{base:3.8});cubos(90,166,at/.9);return[90+sh,170,1.1+.1*suave(k/d)];},
// 12 foi o cachorro
(t,k,d)=>{sala(t,true);al(t,80,146,.95,{medo:1,lx:.9,ly:.8,maos:[[56,226],[142,214]]});return[92,166,1.15+.12*suave(k/d)];},
// 13 mentira
(t,k,d)=>{const u=suave(k/.35);sala(t);al(t,136,148,.62,{mudo:true,medo:1,lx:-1,ly:.8,maos:[[122,226],[152,226]]});cachorro(t,62,318-70*u,1.05);mesa();for(const x of [44,80])elip(x,231,8,5,P.velho,{base:3.4});return[90,160,1.02+.04*suave(k/d)];},
// 14 um pedacinho deste tamanho
(t,k,d)=>{sala(t,true);cachorro(t,80,290,1.2);tubo([[104,244],[128,214]],8,P.laranja);elip(128,212,9,9,P.velho,{base:3.4});const z=suave((k-d*.3)/.4);caixa(126,196,5+2*z,4+2*z,1,P.castanho,{base:3.6});pt(127,195,'#ff7b92',3,2);
  return k<d*.5?[90,190,1.1]:[104,196,1.55];},
// 15 a foto
(t,k,d)=>{const u=suave(k/.3),dy=(1-u)*150;tijolos(240);foto(90,62+dy,232+dy,()=>{abertaFundo(90,70+dy,108,158);al(t,90,132+dy,.6,{mudo:true,blink:.05,vela:false,maos:[[68,190+dy],[124,160+dy]]});bolo(72,190+dy,1);tubo([[124,160+dy],[124,147+dy]],3.4,P.pele);});
  texto(90,247+dy,'HOJE  03:17','#2a0a10',9);return[90,168,1+.14*suave(k/d)];},
// 16 inteligencia artificial
(t,k,d)=>{sala(t,true);al(t,90,148,1,{medo:1,maos:[[36,176+Math.sin(t*14)*6],[144,176-Math.sin(t*14)*6]]});return[90,164,1.15+.3*suave(k/d)];},
// 17 postou
(t,k,d)=>{tijolos(240);celular();texto(90,76,'@alcides_fit','#2a0a10',7.6);caixa(36,84,108,130,2,P.farda,{chato:true,base:1.8});al(t,90,130,.58,{mudo:true,vela:false,maos:[[66,176],[116,176]]});bolo(90,186,1.4);caixa(36,214,108,62,1,P.branco,{chato:true,base:4.6});
  const likes=Math.min(6767,Math.floor(suave(k/d)*6767));texto(90,224,'♥ '+likes,'#c42a26',9);texto(90,244,'DIA 1','#2a0a10',13);texto(90,260,'DA DIETA','#2a0a10',13);return[90,170,1.02+.12*suave(k/d)];},
// 18 voce esta preso
(t,k,d)=>{const sh=Math.sin(k*60)*5*Math.max(0,1-k*1.4);sala(t);sirene(t,.5);al(t,100,158,.5,{mudo:true,medo:1,lx:-1,maos:[[90,228],[110,228]]});capivara(t,151,284,.62,{policia:true});
  jess(t,40,128,{atras:true,bravo:true,grito:true,lx:.8,maos:[[34,196],k<.12?[88,150]:[70,228]]});if(k>.12&&k<.8)for(let i=0;i<7;i++){const a=Math.PI+i/6*Math.PI;sobr(70+Math.cos(a)*11,229+Math.sin(a)*9,70+Math.cos(a)*18,229+Math.sin(a)*15,70+Math.cos(a)*25,229+Math.sin(a)*20,1.4,.8,'#ffe06a');}
  return[90+sh,160+sh*.5,1.03+.04*suave(k/d)];},
// 19 por causa de um bolo
(t,k,d)=>{sala(t,true);sirene(t,.4);al(t,90,148,1,{medo:1,suor:1,maos:[[50,214],[130,214]]});return[90,166,1.2+.14*suave(k/d)];},
// 20 meu bolo de aniversario
(t,k,d)=>{sala(t,true);jess(t,90,152,{s:1.2,triste:true,lagrima:true,chapeu:k>.5,lx:0,vira:0,cam:true,maos:[[74,234],[106,234]]});return[90,164,1.12+.3*suave(k/d)];},
// 21 parabens
(t,k,d)=>{sala(t,true);al(t,90,168,.6,{vela:false,medo:1,suor:1,lx:-.4,maos:[[74,228],[112,196]]});caixa(110,176,5,18,1,P.rosa,{base:3.8});elip(112.5,171,3,4.6,P.ouro,{base:4.6,contorno:false});luz(112,171,18,'#a07020',.8);mesa();return[90,182,1.3+.2*suave(k/d)];},
// 22 a pena
(t,k,d)=>{const u=suave((k-.6)/(d-1.4));tijolos(240);abertaFundo(126,90,72,180);const x=78+46*u;al(t,x,156,.6-.06*u,{mudo:true,medo:1,lx:-1,maos:[[x-24,176],[x+24,176]]});capivara(t,x-46,298,.6,{policia:true,maos:[[x-68,238],[x-18,222]]});
  const f=suave((k-d+.5)/.4);if(f>0){caixa(90,85,72*f,190,6,P.gelo,{base:3.2});}return[90,180,1.02+.06*suave(k/d)];},
// 23 tem pudim
(t,k,d)=>{abertaFundo(90,8,168,316);const ve=suave((k-.3)/.4);al(t,66,158,.82,{vela:true,ly:.3,lx:.9*ve,maos:[[44,236],[104,222]]});pudim(134,214,1.5);colher(106,226,1.3);return[90,170,1.02+.08*suave(k/d)];},
// 24 de novo nao
(t,k,d)=>{tijolos(240);sirene(t,.3);const sh=Math.sin(t*45)*(voz(t,'geladeira')>.1?3:1);geladeira(t,90+sh,308,1.2,{arregala:true,grito:k>.25&&k<d-.9,ly:.8,maos:[[38,212+sh*3],[142,212-sh*3]]});return[90,166,1.08+.14*suave(k/d)];}];
function acabamento(t){esc();if(window.CINEMA)cinema(t);}
window.init=d=>{T=d.t;BOCA=d.boca;FALAS=d.falas;return d.fim};
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);g.putImageData(im,0,0);
  g2.fillStyle='#000';if(i===T.length-1&&k>d-.5){g2.fillRect(0,0,W,H);return c2.toDataURL('image/png');}
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
