// O interrogatorio (roteiro do usuario). Sala escura, mesa, duas cadeiras e luminaria.
let BOCA,FALAS,PERTO=false;
Object.assign(P,{olhov:R('#06140e','#0f3a24','#1c6a3c','#2fa05a','#5cd07e','#b0f4c0'),castanho:R('#0a0406','#1c0c0a','#321812','#4c261a','#6a3a24','#8e5636'),
 parede2:R('#07060e','#0e0c1a','#161427','#201d36','#2c2948','#403c60')});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
const voz=(t,q)=>{const f=FALAS.find(([a,z,n])=>n===q&&t>=a&&t<=z);return f?(BOCA[(t*15)|0]||0):0;};
const pisca=(t,f)=>((t+f)%3.1)<.13?1:0;

function olhao(x,y,rx,ry,blink,lx,ly,iris){const h=Math.max(1,ry*(1-blink));elip(x,y,rx,h,P.branco,{base:3.8,forca:.9});
  if(h>ry*.4){const ix=x+lx*rx*.34,iy=y+ly*ry*.3;elip(ix,iy,rx*.64,Math.min(h*.94,ry*.64),iris,{base:3.2,forca:1.8,contorno:false});elip(ix,iy,rx*.3,Math.min(h*.6,ry*.3),P.preto,{base:1,contorno:false});
    pt(ix-rx*.36,iy-ry*.36,'#ffffff',rx*.26,ry*.26);pt(ix+rx*.16,iy+ry*.18,'#d8ffe4',rx*.12,ry*.12);}
  sobr(x-rx,y-h*.35,x,y-h*1.32,x+rx,y-h*.35,1,1,'#14080c');}
function bocaF(x,y,w,v,grito){if(grito||v>.14){const a=grito?9:2+v*8;elip(x,y+a*.4,w*.75,a,P.boca);pt(x-w*.4,y+a*.4-a+1,'#f4ecd8',w*.8,1.6);elip(x,y+a*.4+a*.5,w*.4,a*.35,P.lingua,{contorno:false,base:3});return true;}return false;}
function maoF(x,y,r,d,pele){elip(x,y,r,r*.8,pele,{base:2.8});for(let i=0;i<4;i++)tubo([[x-d*r*.5+d*i*r*.34,y],[x-d*r*.6+d*i*r*.46,y+r*1.05]],[r*.2,r*.17],pele,{base:2.8});tubo([[x-d*r*.7,y-r*.3],[x-d*r*1.25,y+r*.25]],[r*.24,r*.17],pele,{base:2.6});}
function braco(ombro,cot,mao,r,roupa){tubo([ombro,cot,mao],[r,r*.8,r*.62],roupa);}

// ---------- Jessica: olhos verdes enormes, cabelo castanho escuro, moletom roxo ----------
function jessica(t,x,y,o={}){const s=o.s??1,Q=n=>n*s,v=voz(t,'jessica'),hy=y-Q(v>.2?2:0),fx=x+Q(o.vira??4),cab=P.castanho;
  // cabelo atras
  elip(x,hy+Q(2),Q(35),Q(36),cab,{forca:2.6});for(const d of [-1,1])tubo([[x+d*Q(24),hy-Q(16)],[x+d*Q(32),hy+Q(24)],[x+d*Q(29),hy+Q(54)]],[Q(7),Q(10),Q(4)],cab);
  // corpo
  caixa(x-Q(27),y+Q(27),Q(54),Q(76),Q(20),P.roxo);elip(x,y+Q(32),Q(22),Q(9),P.roxo,{base:1.6});for(const d of [-1,1])tubo([[x+d*Q(6),y+Q(35)],[x+d*Q(8),y+Q(56)]],Q(1.4),P.branco);
  caixa(x-Q(17),y+Q(70),Q(34),Q(18),Q(7),P.roxo,{base:1.8});
  elip(x,hy,Q(29),Q(29),P.clara);
  // franja e mechas
  forma(x-Q(31),hy-Q(33),x+Q(31),hy,(a,b)=>{const u=(a-x)/Q(30),w=(b-hy)/Q(31);return u*u+w*w<=1&&b<hy-Q(15)+u*u*Q(11)+u*Q(7)?[u,w]:null;},cab,{forca:2.8});
  for(const d of [-1,1]){tubo([[x+d*Q(25),hy-Q(16)],[x+d*Q(28),hy+Q(4)],[x+d*Q(31),hy+Q(30)]],[Q(3),Q(5),Q(2)],cab);}
  const bravo=o.grito||o.bravo;
  for(const d of [-1,1]){const ex=fx+d*Q(12.5);olhao(ex,hy+Q(1),Q(10),Q(o.cerra?7:10.5),o.cam?0:pisca(t,.3),o.lx??.75,o.ly??0,P.olhov);
    sobr(ex-d*Q(8),hy-Q(bravo?9:13),ex,hy-Q(14),ex+d*Q(9),hy-Q(bravo?16:12.5),Q(2),Q(1.2),'#1c0c0a');}
  nariz(fx,hy+Q(6),hy+Q(14),Math.max(1,Q(1.2)),Q(3.4),P.clara);
  if(!bocaF(fx,hy+Q(19),Q(8),v,o.grito&&v>.05))sobr(fx-Q(5),hy+Q(20.5),fx,hy+Q(o.sorri?23:19.6),fx+Q(5),hy+Q(20.5),1,1,'#5a1420');
  for(const d of [-1,1])elip(x+d*Q(21),hy+Q(13),Q(3),Q(1.6),P.rosa,{base:2.8,contorno:false});}

// ---------- Suspeito: cabelo bagunçado, bigode torto, roupa amarrotada ----------
function suspeito(t,x,y,o={}){const s=o.s??1,Q=n=>n*s,v=voz(t,'suspeito'),tre=Math.sin(t*37)*(o.tremor??.7)*s,X=x+tre,hy=y-Q(v>.2?2:0),fx=X+Q(o.vira??-4),camisa=P.verde;
  caixa(X-Q(34),y+Q(27),Q(68),Q(80),Q(17),camisa);
  forma(X-Q(9),y+Q(28),X+Q(9),y+Q(54),(a,b)=>Math.abs(a-X)<(y+Q(54)-b)*.36?[0,.2]:null,P.branco,{base:2.6});
  sobr(X-Q(16),y+Q(30),X-Q(13),y+Q(44),X-Q(2),y+Q(48),Q(2.6),Q(1),rgb(camisa[4]));sobr(X+Q(12),y+Q(27),X+Q(18),y+Q(36),X+Q(6),y+Q(40),Q(2.2),Q(1),rgb(camisa[4]));
  for(const[a,b,c,d]of[[-27,50,-14,58],[17,46,28,60],[-22,74,-7,70],[9,72,24,82],[-4,60,6,66]])sobr(X+Q(a),y+Q(b),X+Q((a+c)/2+3),y+Q((b+d)/2-3),X+Q(c),y+Q(d),.5,.3,rgb(camisa[1]));
  tubo([[X,y+Q(18)],[X,y+Q(30)]],Q(8),P.pele,{base:2});
  for(const d of [-1,1])elip(fx-Q(o.vira??-4)+d*Q(27),hy+Q(3),Q(6),Q(9),P.pele);
  elip(X,hy,Q(27),Q(30),P.pele);
  // barba por fazer
  for(let i=0;i<90;i++){const a=(i*2.399)%3.1416,r=.62+((i*37)%35)/100,px=X+Math.cos(a)*Q(25)*r,py=hy+Q(5)+Math.sin(a)*Q(23)*r;if(py>hy+Q(12))pt(px,py,'#4a2a26',.8,.8);}
  // cabelo baguncado
  forma(X-Q(29),hy-Q(33),X+Q(29),hy-Q(6),(a,b)=>{const u=(a-X)/Q(28),w=(b-hy)/Q(31);return u*u+w*w<=1&&b<hy-Q(18)+u*u*Q(9)?[u,w]:null;},P.cabelo,{forca:2.8});
  [[-24,-16,-37,-24],[-18,-23,-27,-40],[-8,-28,-9,-45],[2,-29,10,-42],[11,-27,9,-38],[18,-22,33,-35],[23,-15,36,-17],[-2,-28,-17,-38]].forEach(([a,b,c,d],i)=>tubo([[X+Q(a),hy+Q(b)],[X+Q((a+c)/2+(i%2?3:-3)),hy+Q((b+d)/2-2)],[X+Q(c),hy+Q(d+(i%3?0:2))]],[Q(6),Q(3.6),Q(1)],P.cabelo,{forca:2.8}));
  for(const d of [-1,1]){const ex=fx+d*Q(10.5);olho(ex,hy-Q(3),Q(7.4),Q(d<0?8.4:6.8),o.cam?0:pisca(t,1.4),o.lx??-.75,o.ly??0,P.cabelo);
    sobr(ex-d*Q(6),hy-Q(17),ex,hy-Q(15),ex+d*Q(8),hy-Q(11),Q(2),Q(1.2),'#140b10');sobr(ex-Q(5),hy+Q(6.5),ex,hy+Q(9),ex+Q(5),hy+Q(6.5),.4,.4,'#5a2b2a');}
  nariz(fx,hy-Q(2),hy+Q(11),Math.max(1,Q(1.8)),Q(5.6),P.pele);
  if(!bocaF(fx,hy+Q(20),Q(8),v))sobr(fx-Q(7),hy+Q(23),fx,hy+Q(19),fx+Q(7),hy+Q(22),1.1,1.1,'#3a0a16');
  // bigode torto: um lado sobe, o outro cai
  tubo([[fx,hy+Q(15)],[fx-Q(9),hy+Q(17)],[fx-Q(17),hy+Q(23)]],[Q(3.8),Q(2.8),Q(.8)],P.cabelo,{base:2.6});tubo([[fx,hy+Q(15)],[fx+Q(10),hy+Q(13)],[fx+Q(18),hy+Q(6)]],[Q(3.8),Q(2.8),Q(.8)],P.cabelo,{base:2.6});
  const suor=o.suor??1;for(let i=0;i<3*suor;i++){const u=(t*.55+i*.31)%1,sx=X+(i%2?1:-1)*Q(23-i),sy=hy-Q(17)+u*Q(32);pt(sx,sy-2,'#d8f6ff',1,2);elip(sx,sy+1,1.5,2,P.azulc,{base:4,contorno:false});}}

// ---------- sala ----------
function sala(t){tela(0,0,180,320,(x,y,px,py)=>{let v=1.2+Math.max(0,1-Math.hypot((x-90)/105,(y-150)/130))*2.4+ruido(px>>1,py>>1)*.25;if(((x%36)+36)%36<1)v-=.8;return tom(P.parede2,v,px,py);});
  caixa(-10,214,200,5,1,P.preto);tela(0,219,180,320,(x,y,px,py)=>tom(P.preto,1.4+Math.max(0,1-Math.hypot((x-90)/110,(y-265)/60))*2,px,py));
  // detalhes escondidos na parede (so nos planos abertos, para nao brigar com a legenda)
  if(!PERTO){
  caixa(24,66,30,34,2,P.velho,{base:1.8,chato:true});texto(39,73,'PROCURA-SE','#1a0a10',3.4);elip(39,85,8,6,P.ruivo,{base:2});elip(45,81,5,5,P.ruivo,{base:2});pt(46,79,'#0a0408',1.4,1.4);texto(39,96,'CAPIVARA','#1a0a10',3.6);
  elip(141,80,14,14,P.velho,{base:2.4});sobr(141,80,141,75,141,70,.8,.8,'#14080c');sobr(141,80,146,82,150,84,.8,.8,'#14080c');}
  // luminaria
  tubo([[90,-6],[90,66]],1,P.preto,{base:3});forma(70,64,110,84,(a,b)=>Math.abs(a-90)<6+(b-64)*.75?[(a-90)/20,-.2]:null,P.verde,{base:2.8});elip(90,85,8,4,P.ouro,{base:4.8,contorno:false});
  for(let y=86;y<240;y++){const w=10+(y-86)*.48;for(let x=(90-w)|0;x<90+w;x++)if(((x+y)&3)===0&&ruido(x,y)>.45)pt(x,y,'#3a3252',.5,.5);}
  luz(90,90,62,'#806028',.55);}
function cadeira(x){caixa(x-31,150,62,96,9,P.ruivo,{base:1.5});caixa(x-24,158,48,30,5,P.ruivo,{base:.8});}
function mesa(){for(const x of [20,152])caixa(x,250,8,70,2,P.ruivo,{base:1.2});caixa(6,232,168,13,3,P.ruivo,{base:3.2});caixa(12,245,156,9,2,P.ruivo,{base:1.8});luz(90,232,60,'#6a4a18',.5);}
function retrato(x,y,w,o={}){const h=w*1.15;caixa(x-w/2,y-h/2,w,h,1,P.branco,{chato:true,base:4});caixa(x-w/2+w*.08,y-h/2+w*.08,w*.84,h*.72,1,P.farda,{chato:true,base:1.4});
  elip(x+w*.2,y-h*.24,w*.08,w*.08,P.ouro,{base:4.4,contorno:false});caixa(x-w*.22,y-h*.08,w*.34,h*.22,1,P.velho,{chato:true,base:2});forma(x-w*.28,y-h*.24,x+w*.18,y-h*.08,(a,b)=>Math.abs(a-(x-w*.05))<(b-(y-h*.24))*1.4?[0,0]:null,P.vermelho,{base:2});pt(x-w*.1,y,'#ffd35a',w*.08,w*.1);}
function pasta(x,y,aberta){caixa(x-24,y-7,48,14,2,P.mostarda,{base:3});if(aberta){forma(x-24,y-40,x+24,y-6,(a,b)=>Math.abs(a-x)<22+(y-6-b)*.08?[0,-.1]:null,P.mostarda,{base:2.4});}caixa(x-18,y-10,36,5,1,P.branco,{chato:true,base:4});texto(x,y+2,'CASO BOLO','#2a1408',4.4);}
function bolo(x,y,s){elip(x,y+12*s,26*s,7*s,P.branco,{base:3});caixa(x-19*s,y-6*s,38*s,18*s,3*s,P.castanho,{base:3.4});caixa(x-19*s,y+1*s,38*s,4*s,1,P.rosa,{base:3.6,chato:true});elip(x,y-7*s,19*s,6*s,P.rosa,{base:4});for(const d of [-1,0,1])elip(x+d*10*s,y-11*s,3.4*s,3.4*s,P.vermelho,{base:3.6});}
function fotoBolo(t,x,y,s){caixa(x-62*s,y-72*s,124*s,156*s,3,P.branco,{chato:true,base:4});caixa(x-55*s,y-65*s,110*s,124*s,2,P.farda,{chato:true,base:1.8});
  suspeito(-9,x,y-12*s,{s:s*.9,vira:0,lx:0,tremor:0,suor:0,cam:true});bolo(x,y+30*s,s*1.25);for(const d of [-1,1])maoF(x+d*30*s,y+30*s,9*s,d,P.pele);
  for(const[a,b]of[[-9,12],[7,10],[12,15],[-14,17]])elip(x+a*s,y+b*s,2.4*s,2*s,P.castanho,{base:3.6});caixa(x-62*s,y+58*s,124*s,26*s,2,P.branco,{chato:true,base:4});texto(x,y+71*s,'ONTEM  23:52','#2a0a10',7*s);}

const JX=46,SX=134,CY=150;
// plano de conjunto; o = {j,s,jm,sm,foto,pasta,inclina,tapa}
function conjunto(t,o={}){sala(t);cadeira(JX);cadeira(SX);const jx=JX+(o.inclina||0)*22,jy=CY+6+(o.inclina||0)*10;
  suspeito(t,SX+(o.inclina||0)*8,CY-2,o.s||{});jessica(t,jx,jy,o.j||{});mesa();
  // maos apoiadas na mesa
  const s=SX+(o.inclina||0)*8;for(const d of [-1,1]){braco([s+d*30,CY+36],[s+d*37,CY+70],[s+d*15,229],9,P.verde);maoF(s+d*13,232,7,d,P.pele);}
  const a=o.jm||[jx+14,229];braco([jx-23,jy+36],[jx-30,214],[jx-13,229],8,P.roxo);maoF(jx-11,232,6,-1,P.clara);braco([jx+23,jy+36],[(jx+a[0])/2+22,Math.min(jy+70,a[1])],a,8,P.roxo);maoF(a[0]+2,a[1]+2,6.5,1,P.clara);}
const SHOTS=[
(t,k,d)=>{const u=suave((k-.35)/.7),p=[62+30*u,196+34*u];conjunto(t,{jm:[p[0]+4,Math.min(229,p[1])]});retrato(p[0]+10,Math.min(238,p[1]+6),u<1?22:24);return[90,176,1+.06*suave(k/d)];},
(t,k,d)=>{conjunto(t,{s:{lx:k<.4?-.9:.6}});return[132,168,1.85];},
(t,k,d)=>{conjunto(t,{});return[48,174,1.85+.08*suave(k/d)];},
(t,k,d)=>{conjunto(t,{s:{lx:-.3,ly:.4}});return[132,168,2+.1*suave(k/d)];},
(t,k,d)=>{const u=suave(k/.6);conjunto(t,{inclina:u,j:{cerra:true,bravo:true},s:{tremor:1.6,suor:1.4,ly:.2}});return[90,160,1.06+.09*suave(k/d)];},
(t,k,d)=>{const olha=k>d-1.15;conjunto(t,{j:olha?{lx:0,vira:0,cam:true,cerra:true}:{},s:olha?{tremor:.3}:{lx:k>d*.5?0:-.7,ly:k>d*.5?-.5:0}});return olha?[48,170,2.35+.15*suave((k-d+1.15)/1.1)]:[132,168,1.85+.12*suave(k/d)];},
(t,k,d)=>{const ab=k>d*.35;conjunto(t,{jm:[80,226]});pasta(82,230,ab);return[90,160,1.04+.1*suave(k/d)];},
(t,k,d)=>{conjunto(t,{s:{lx:.8,suor:1.4}});return[132,168,2];},
(t,k,d)=>{sala(t);const u=suave(k/.35);fotoBolo(t,90,164+(1-u)*120,1);maoF(38,238+(1-u)*120,11,-1,P.clara);return[90,164,1.06+.16*suave(k/d)];},
(t,k,d)=>{conjunto(t,{s:{lx:0,suor:1.6,tremor:1.2}});return[132,168,1.9+.2*suave(k/d)];},
(t,k,d)=>{const bate=k>.12,sh=bate?Math.sin(k*70)*4*Math.max(0,1-k*1.6):0;conjunto(t,{jm:bate?[86,228]:[92,170],j:{grito:true,lx:.5},s:{tremor:2.6,suor:2,lx:0}});
  if(bate&&k<.75)for(let i=0;i<7;i++){const a=Math.PI+i/6*Math.PI;sobr(88+Math.cos(a)*11,232+Math.sin(a)*9,88+Math.cos(a)*17,232+Math.sin(a)*14,88+Math.cos(a)*23,232+Math.sin(a)*19,1,.6,'#ffe06a');}
  return[90+sh,160+sh*.6,1.09+.06*suave(k/d)];},
(t,k,d)=>{conjunto(t,{s:{suor:1.4}});return[132,168,2.05];},
(t,k,d)=>{conjunto(t,{});return k<d*.45?[48,174,1.9+.1*suave(k/d)]:[90,176,1.08];},
(t,k,d)=>{conjunto(t,{s:{lx:0,vira:0,cam:true,tremor:.2,suor:.5}});return[134,170,2+.45*suave(k/(d-.5))];}];
function acabamento(t){esc();if(window.CINEMA)cinema(t);}
window.init=d=>{T=d.t;BOCA=d.boca;FALAS=d.falas;return d.fim};
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  PERTO=[1,2,3,5,7,9,11,13].includes(i)||(i===12&&k<d*.45);const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);g.putImageData(im,0,0);
  g2.fillStyle='#000';if(i===T.length-1&&k>d-.5){g2.fillRect(0,0,W,H);return c2.toDataURL('image/png');}
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
