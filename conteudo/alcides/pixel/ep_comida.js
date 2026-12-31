// Comedia: tem comida em casa.
let BOCA;
window.init=d=>{T=d.t;BOCA=d.boca;return d.fim};
Object.assign(ELENCO,{jeff:{pele:'clara',roupa:'vermelho',calca:'jeans',rx:15,ry:20,corpo:16,cab:'bone',cor:'azulc',boca:'torta'},mae:{pele:'pele',roupa:'roxo',calca:'roxo',rx:17,ry:19,corpo:18,cab:'coque',cor:'preto',brinco:true,boca:'reta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function escurece(a){for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}}
function fundoLiso(ramp,v=2.8){tela(0,0,180,320,(x,y,px,py)=>tom(ramp,v-Math.hypot((x-90)/130,(y-140)/200)*1.3+(((x%20)+20)%20<1?-.45:0),px,py));}
// cozinha: azulejo claro, piso em xadrez
function cozinha(){tela(0,0,180,250,(x,y,px,py)=>{const fx=((x%22)+22)%22,fy=y%22;let v=3.4-Math.hypot((x-90)/150,(y-110)/210);if(fx<1||fy<1)v-=1.2;return tom(P.parede,v+.6,px,py);});
  tela(0,250,180,320,(x,y,px,py)=>{const d=y-250,xx=(x-90)/(1+d/90),c=(Math.floor(xx/22)+Math.floor(Math.pow(d,.85)/10))&1;return tom(c?P.branco:P.preto,c?2.6-d/120:2.4,px,py);});caixa(-4,247,188,5,1,P.preto);}
function burger(x,y,s){const Q=v=>v*s;elip(x,y+Q(16),Q(30),Q(9),P.ouro,{base:2.4});caixa(x-Q(31),y+Q(4),Q(62),Q(10),Q(5),P.cabelo,{base:3});forma(x-Q(30),y-Q(2),x+Q(30),y+Q(9),(px,py)=>py<y+Q(3)+Math.abs(Math.sin(px/Q(7)))*Q(5)?[0,-.3]:null,P.ouro,{base:4.2});
  tubo([[x-Q(29),y-Q(2)],[x-Q(14),y],[x,y-Q(3)],[x+Q(15),y],[x+Q(29),y-Q(2)]],Q(3.6),P.verde,{base:3.4});caixa(x-Q(24),y-Q(8),Q(48),Q(5),Q(2),P.vermelho,{base:3});
  forma(x-Q(31),y-Q(32),x+Q(31),y-Q(7),(px,py)=>{const u=(px-x)/Q(30),v=(py-y+Q(8))/Q(23);return u*u+v*v<=1&&v<=0?[u*.8,v*.9]:null;},P.ouro,{base:2.9});for(let i=0;i<14;i++)pt(x-Q(20)+ruido(i,4)*Q(40),y-Q(26)+ruido(i,8)*Q(13),'#fff2c0',Math.max(1,Q(2)),Math.max(.8,Q(1.2)));}
function pote(x,y,s,aberto){const Q=v=>v*s;sombra(x,y+Q(30),Q(40),Q(7));forma(x-Q(34),y-Q(14),x+Q(34),y+Q(30),(px,py)=>{const u=(px-x)/(Q(32)-(py-y+Q(14))*.14);return Math.abs(u)<=1?[u*.9,0]:null;},P.branco,{base:3.4});
  caixa(x-Q(29),y-Q(4),Q(58),Q(22),Q(4),P.rosa,{base:3});texto(x,y+Q(2),'SORVETE','#ffffff',Q(9));texto(x,y+Q(12),'NAPOLITANO','#fff2a8',Q(6));
  if(!aberto){caixa(x-Q(37),y-Q(24),Q(74),Q(12),Q(5),P.rosa,{base:3.4});return;}
  elip(x,y-Q(15),Q(33),Q(11),P.branco,{base:3});elip(x,y-Q(15),Q(29),Q(8),P.preto,{base:1.6});for(let i=0;i<46;i++){const a=ruido(i,1)*6.28,r=Math.sqrt(ruido(i,2));elip(x+Math.cos(a)*r*Q(26),y-Q(15)+Math.sin(a)*r*Q(6.5),Q(3),Q(2),P.cabelo,{base:2.6+ruido(i,3)});}}
function fogo2(x,y,s,t){for(let i=0;i<7;i++){const fx=x+(i-3)*9*s,h=(26+Math.sin(t*14+i*2)*9)*s;forma(fx-7*s,y-h,fx+7*s,y,(px,py)=>{const v=(y-py)/h,w=(1-v)*6.5*s;return v>=0&&v<=1&&Math.abs(px-fx-Math.sin(t*11+i+v*4)*2*s)<w?[0,-.2]:null;},i%2?P.laranja:P.vermelho,{base:4,contorno:false});
    elip(fx,y-5*s,3.5*s,7*s,P.ouro,{base:4.6,forca:.5,contorno:false});}luz(x,y-14*s,60*s,'#c05010',.6);}
const mae=(t,x,y,s,o={})=>figurante(x,y,'mae',Object.assign({s,empe:true,blink:(t%2.8)<.13?1:0,tempo:t},o));
const al=(t,x,y,s,o={})=>alcides(t,t,x,y,s,Object.assign({empe:true,blink:(t%2.3)<.13?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0},o));
function lagrima(x,y,u,r){const yy=y+u*r*9;tubo([[x,y],[x,yy]],r*.25,P.azulc,{base:4,contorno:false});elip(x,yy,r*.7,r,P.azulc,{base:4.2,forca:1.4,contorno:false});pt(x-r*.3,yy-r*.5,'#ffffff',r*.35,r*.35);}
function nota(x,y,cor,ramp){caixa(x-15,y-8,30,16,2,ramp,{base:3.6});texto(x,y,cor,'#0e2a1c',8);}
const SHOTS=[
(t,k,d)=>{fundoLiso(P.teto);caixa(68,48,108,124,6,P.ruivo,{base:2.6});caixa(75,55,94,110,3,P.ouro,{chato:true,base:2.4});luz(122,110,70,'#a06010',.5);burger(122,116+Math.sin(t*3)*3,1.25);for(let i=0;i<9;i++){const u=(t*.6+i/9)%1;if(u<.4){const a=i*2.3;pt(122+Math.cos(a)*48,108+Math.sin(a)*44,'#ffffff',1,5);pt(120+Math.cos(a)*48,110+Math.sin(a)*44,'#ffffff',5,1);}}
  al(t,48,182,.9,{lx:1,ly:-1,semBoca:true,maos:[[62,296],[92,190]]});sorriso(48,182+26,11,4,.9);const bb=(t*.8)%1;lagrima(58,214,bb,2.2);mae(t,142,210,.72,{vira:-4,olhar:0});return[90,180,1+.14*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.vermelho,2.2);const z=suave(k/.25);mae(t,90,172,3.1,{brava:true,fala:BOCA[Math.round(t*15)]||0,blink:k>1.6&&k<1.8?1:0,maos:[[62,330],[118,330]]});return[90,160,1+.3*z+(k<.35?Math.sin(t*90)*.02:0)];},
(t,k,d)=>{fundoLiso(P.parede);const v=suave((k-3)/.8);al(t,50,166,.9,{lx:1,ly:v*.6,medo:v,semBoca:k<2,maos:k<3?[[40,250],[90,196]]:undefined});if(k<2)sorriso(50,192,11,3,.9);
  if(k<3){caixa(76,184,40,28,4,P.ruivo,{base:3});caixa(80,180,32,10,2,P.ruivo,{base:2});for(let i=0;i<3;i++){const u=(t*.7+i/3)%1;elip(96+Math.sin(u*9+i)*7,180-u*44,2.5,1.5,P.branco,{base:3.4});}}
  mae(t,138,166,1.05,{brava:k>2,vira:-4,maos:k>2.5?[[108,218],[176,196+Math.round(Math.sin(t*8)*5)]]:undefined});const j=suave((k-4)/.5);if(j>0){const y=96-(1-j)*30;caixa(92,y-34,52,64,3,P.branco,{base:4});caixa(96,y-30,44,44,1,P.azulc,{chato:true,base:2});figurante(118,y-20,'jeff',{s:.27,empe:true,semSombra:true});texto(118,y+23,'R$ 50','#90181c',9);}return[90,180,1+.1*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.roxo);const chora=k<3.6;al(t,90,156+(chora?Math.round(Math.sin(t*14)*2):0),1.8,{blink:chora?1:(t%2)<.13?1:0,medo:1,semBoca:true,maos:chora?[[30,190],[150,190]]:[[52,290],[128,290]]});if(chora){sorriso(90,156+54,0.1,0,1.6);elip(90,215,16,9+Math.abs(Math.sin(t*9))*4,P.boca);for(const x of [63,117])for(let i=0;i<3;i++)lagrima(x+(x<90?-i*2:i*2),170,(t*1.3+i/3)%1,3.4);}
  else{const q=suave((k-3.6)/.4);caixa(150-q*26,212,26,40,3,P.azulc,{base:3.8,forca:1});pt(155-q*26,222,'#54bce8',16,26);tubo([[180,234],[176-q*26,234]],6,P.pele);}return[90,168,1+.18*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.parede);al(t,46,166,.9,{lx:1,medo:k>3?1:0,suor:k>3,semBoca:k<3,maos:[[24,262],[84,214+Math.round(Math.sin(t*7)*2)]]});if(k<3)sorriso(46,192,11,0,.9);caixa(72,188,34,44,2,P.branco,{base:4});for(let i=0;i<4;i++)pt(77,198+i*7,'#6c6a8c',24,1);pt(84,192,'#c42a26',10,3);pt(87.5,188.5,'#c42a26',3,10);
  mae(t,136,164,1.1,{brava:true,vira:-4,fala:0,maos:[[118,222],[152,200]]});caixa(146,186,20,30,2,P.verde,{base:2.8});for(let i=0;i<4;i++)pt(149,192+i*6,'#d2d0de',14,1);tubo([[150,206],[162,182]],1.4,P.ouro);
  const n=Math.min(3,Math.floor(k/1.7));['NOME?','CRM?','MAE DELE?'].slice(0,n).forEach((s,i)=>{const y=62+i*26;caixa(100,y-10,72,21,7,P.branco,{base:4.4,forca:.4});texto(136,y+1,s,'#90181c',10);});return[90,170,1.02+.1*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.teto);const ab=suave((k-1.6)/.7);caixa(20,34,140,232,8,P.branco,{base:3.2});caixa(28,42,124,216,4,P.azulc,{chato:true,base:2.6});for(const y of [112,190])caixa(28,y,124,5,1,P.branco,{base:3.8});for(let i=0;i<60;i++)pt(30+ruido(i,1)*118,44+ruido(i,2)*212,'#e4f6ff',1,1);
  luz(90,162,80,'#d0a040',.6*ab);pote(90,162,1.05,false);caixa(28,42,124*(1-ab),216,4,P.branco,{base:2.8});if(ab>.8)for(let i=0;i<8;i++){const u=(t*.8+i/8)%1,a=i*.8;if(u<.5){pt(90+Math.cos(a)*56,160+Math.sin(a)*46,'#fff2a8',1,6);pt(87.5+Math.cos(a)*56,162.5+Math.sin(a)*46,'#fff2a8',6,1);}}return[90,160,1+.35*suave((k-2.4)/2)];},
(t,k,d)=>{fundoLiso(P.preto,3);luz(90,180,100,'#605040',.35);pote(90,184,2.1,true);const tampa=suave(k/.3);caixa(16+tampa*90,110-tampa*70,148*(1-tampa*.55),22,9,P.rosa,{base:3.4});return[90,170,1.05+(k<.3?.15:0)+.12*suave(k/d)];},
(t,k,d)=>{cozinha();const faz=k>5,q=suave((k-6.6)/.6);
  if(!faz){mae(t,128,150,1.3,{brava:true,vira:-4,fala:BOCA[Math.round(t*15)]||0,maos:[[150,222],[106,226]]});al(t,42,178,.78,{lx:1,medo:k>3?1:0,maos:[[20,268],[62,238]]});pote(64,238,.42,true);return[90,180,1.05+.08*suave(k/5)];}
  // fogao pegando fogo
  caixa(56,214,86,84,4,P.branco,{base:2.8});caixa(62,240,74,46,3,P.preto);for(const x of [70,88,106,124])elip(x,228,4,4,P.preto,{base:3});caixa(68,190,62,26,6,P.preto,{base:3});caixa(128,196,26,6,3,P.preto);
  fogo2(99,192,1+q*.8,t);if(q>0){caixa(146,50,30,150,2,P.vermelho,{base:2.4});for(let i=0;i<4;i++)pt(150+i*7,52,'#5a0e14',1,146);fogo2(160,200,q,t+2);}
  for(let i=0;i<9;i++){const u=(t*.45+i/9)%1;elip(99+Math.sin(u*7+i)*20,160-u*130,6+u*12,5+u*9,P.preto,{base:3.2-u,contorno:false});}
  al(t,34,182,.72,{lx:1,medo:1,suor:true,tx:tremida(t,1),maos:[[10,150+Math.sin(t*19)*8],[58,150-Math.sin(t*19)*8]]});return[90+Math.sin(t*50)*q*1.5,170,1.04];},
(t,k,d)=>{fundoLiso(P.verde,2.6);const dois=k>3;mae(t,90,150,1.7,{semBoca:true,blink:dois?1:0,maos:dois?[[46,228],[134,228]]:[[58,262],[118,196]]});sorriso(90,150+13*1.7,12,dois?6:2,1.1);
  if(!dois){caixa(116,172,18,32,4,P.preto,{base:3});pt(119,176,'#54bce8',12,22);}else{const e=suave((k-3)/.25);burger(46,226-(1-e)*20,.8);if(k>4.6)burger(134,226-(1-suave((k-4.6)/.25))*20,.8);for(let i=0;i<6;i++){const u=(t*.6+i/6)%1;pt((i%2?46:134)+Math.sin(u*8+i)*6,200-u*40,'#d2d0de',1.5,1.5);}}
  return[90,176,1+.2*suave(k/d)];},
(t,k,d)=>{cozinha();const bom=k>2.2;mae(t,132,146,1.15,{semBoca:true,vira:-4,blink:k>5?1:0,maos:[[108,206],[154,206]]});sorriso(132,146+15,9,k>4.5?5+Math.abs(Math.sin(t*9))*2:2,.8);burger(108,204,.42);burger(154,204,.42);
  al(t,48,164,.92,{lx:bom?0:1,blink:bom&&k<5?1:0,semBoca:true,maos:[[34,246],[68,222-Math.round(Math.abs(Math.sin(t*3))*26)]]});sorriso(48,191,11,bom?4:0,.9);
  caixa(-4,246,188,12,3,P.ruivo,{base:3.2});caixa(8,256,10,60,2,P.ruivo,{base:1.8});caixa(162,256,10,60,2,P.ruivo,{base:1.8});pote(52,236,.62,true);tubo([[68,222-Math.round(Math.abs(Math.sin(t*3))*26)],[58,228-Math.round(Math.abs(Math.sin(t*3))*20)]],1.4,P.branco,{base:4});
  return[90,180,1+.14*suave(k/d)];}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();if(i===T.length-1)escurece(suave((k-d+.7)/.6));if(k<.1)escurece(.45);g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
