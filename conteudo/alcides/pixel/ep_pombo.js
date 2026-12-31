// Episodio: o sindico e um pombo.
let BOCA,FALAS=[];
window.init=d=>{T=d.t;BOCA=d.boca;FALAS=d.falas||[];return d.fim};
Object.assign(P,{pombo:R('#141022','#2c2a44','#4a4a68','#6c7090','#969cb8','#c4cade')});
Object.assign(ELENCO,{cida:{pele:'velho',roupa:'rosa',calca:'rosa',rx:17,ry:18,corpo:20,baixo:6,cab:'coque',cor:'azulc',boca:'bico'},
 jeff:{pele:'pele',roupa:'verde',calca:'jeans',rx:15,ry:20,corpo:15,cab:'lado',cor:'preto',boca:'torta'},
 osvaldo:{pele:'clara',roupa:'farda',calca:'preto',rx:19,ry:22,corpo:20,cab:'careca',cor:'branco',bigode:true,boca:'aberta'}});
function gravata(x,y,s){const Q=v=>v*s;forma(x-Q(8),y,x+Q(8),y+Q(12),(px,py)=>Math.abs(px-x)<Q(7)-(py-y)*.3?[(px-x)/Q(9),0]:null,P.vermelho);
  forma(x-Q(10),y+Q(8),x+Q(10),y+Q(46),(px,py)=>{const v=(py-y-Q(8))/Q(38),w=v<.72?Q(4)+v*Q(6):Q(8.5)*(1-v)/.28;return Math.abs(px-x)<w?[(px-x)/(w+1),0]:null;},P.vermelho);}
// pombo sindico: (x,y) e o centro do corpo
function pombo(t,x,y,s,o={}){const Q=v=>v*s,bic=o.bica?Math.max(0,Math.sin(t*14))*Q(12):0,hy=y-Q(44)+bic,hx=x+(o.vira||0);
  for(const d of [-1,1]){tubo([[x+d*Q(12),y+Q(34)],[x+d*Q(13),y+Q(52)]],Q(3),P.laranja);for(const a of [-7,0,7])tubo([[x+d*Q(13),y+Q(52)],[x+d*Q(13)+Q(a),y+Q(58)]],Q(2),P.laranja);}
  elip(x,y+Q(6),Q(36),Q(38),P.pombo,{rim:hex('#56d8ff')});for(const d of [-1,1]){const bat=o.voa?Math.sin(t*22)*Q(20):0;elip(x+d*Q(32),y+Q(6)-bat,Q(12),Q(o.voa?16:28),P.pombo,{base:1.6});for(let i=0;i<3;i++)pt(x+d*Q(32)-Q(6),y+Q(12+i*7)-bat,'#141022',Math.round(Q(12)),2);}
  tubo([[x,y-Q(16)],[hx,hy+Q(8)]],[Q(21),Q(15)],P.pombo);elip(x,y-Q(14),Q(20),Q(8),P.roxo,{base:3.2,contorno:false});elip(x,y-Q(9),Q(19),Q(6),P.verde,{base:3.2,contorno:false});
  elip(hx,hy,Q(21),Q(20),P.pombo,{rim:hex('#ff5c8a')});olho(hx-Q(10),hy-Q(3),Q(9),Q(9),o.blink||0,0,0,P.laranja);olho(hx+Q(10),hy-Q(3),Q(6),Q(6),o.blink||0,0,0,P.laranja);
  forma(hx-Q(9),hy+Q(3),hx+Q(9),hy+Q(22),(px,py)=>{const v=(py-hy-Q(3))/Q(19),w=Q(8)*(1-v);return Math.abs(px-hx)<w?[(px-hx)/(w+1),v*.3]:null;},P.preto,{base:3.4});elip(hx,hy+Q(5),Q(7),Q(3),P.branco,{base:3.6});
  gravata(x,y-Q(14),s);if(o.cracha){caixa(x+Q(10),y+Q(2),Q(20),Q(14),2,P.branco,{base:4,chato:true});texto(x+Q(20),y+Q(9),'67','#2a0a10',Math.max(7,Math.round(Q(10))));}
  if(o.suor)for(let i=0;i<5;i++){const u=(t*.9+i*.2)%1,sx=hx+(i%2?1:-1)*Q(24+i*2),sy=hy-Q(16)+u*Q(36);pt(sx-1,sy,'#7fd4f4',3,3);pt(sx,sy,'#ffffff');}}
function porta(x,y,abre,t){caixa(x-24,y-64,48,66,3,P.ruivo,{base:1.6});caixa(x-19,y-59,38,59,1,P.preto,{chato:true,base:1});
  if(abre<1)caixa(x-19,y-59,38*(1-abre),59,1,P.ruivo,{base:2.4});if(abre>.3){luz(x,y-30,40,'#902020',.7);for(let i=0;i<4;i++){const s=Math.sin(t*4+i)*3,fy=y-50+i*13;tubo([[x+18,fy],[x+2,fy+2+s],[x-14-abre*8,fy+10+s]],[3.4,2.6,1.4],P.velho,{base:1.8});}}}
function foto(x,y,quem,s=.45){caixa(x-26,y-32,52,68,3,P.ouro);caixa(x-21,y-27,42,58,1,P.azulc,{chato:true,base:2});
  if(quem==='alc'){alcides(0,0,x,y-9,.3,{blink:0,lx:0,ly:0,medo:1,baixa:0,boca:.6});gravata(x,y+8,.45);}else{figurante(x,y-6,'osvaldo',{s:.38});gravata(x,y+2,.45);}}
const al=(t,x,y,s,o={})=>alcides(t,t,x,y,s,Object.assign({blink:(t%2.3)<.14?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0},o));
const bk=t=>(t%3)<.13?1:0;
// ---- objetos detalhados (as referencias ficam dentro deles) ----
function mural(x,y){caixa(x-30,y-24,60,48,3,P.ruivo,{base:2.8});caixa(x-27,y-21,54,42,1,P.laranja,{chato:true,base:1.4});for(let i=0;i<60;i++)pt(x-26+(i*17)%52,y-20+(i*11)%40,'#6e260a',.5,.5);
  for(const[a,b,w,h,cor]of[[-25,-19,30,18,'#eeecf2'],[7,-17,18,22,'#ffe06a'],[-24,2,20,17,'#a0e4ff'],[0,7,24,13,'#ffb0d8']]){pt(x+a,y+b,cor,w,h);pt(x+a+w-3,y+b+h-3,'#8a7a68',3,3);pt(x+a+w/2-1,y+b,'#c42a26',2,2);for(let l=10;l<h-1;l+=3)pt(x+a+2,y+b+l,'#6c6a8c',w-5,.5);}
  texto(x-10,y-14,'FIM DA 6x1?','#2a0a10',5);texto(x-10,y-8,'REUNIAO 301','#2a0a10',4.5);}
function urna(x,y){sombra(x,y+15,18,4);caixa(x-13,y-8,26,23,3,P.parede,{base:3.4});pt(x-9,y-8,'#030208',18,2);caixa(x-6,y-17,12,11,1,P.branco,{base:4,chato:true});pt(x-3,y-14,'#c42a26',6,.5);pt(x-3,y-11,'#6c6a8c',6,.5);texto(x,y+4,'47','#fff2a8',9);}
function pao(x,y,s=1){elip(x,y,11*s,5.5*s,P.ouro,{base:2.6});for(const a of [-5,0,5])tubo([[x+(a-1.5)*s,y-3*s],[x+(a+1.5)*s,y+1.5*s]],.9*s,P.ruivo,{base:2,contorno:false});}
function tenis(x,y,s=1){elip(x,y,10*s,5*s,P.branco,{base:3.4});elip(x-4*s,y-4*s,5*s,4*s,P.branco,{base:3});pt(x-9*s,y+2*s,'#c42a26',18*s,1.2*s);for(let i=0;i<3;i++)pt(x-4*s+i*3*s,y-3*s+i,'#3a3658',2*s,.6);}
function placaSapato(x,y){tubo([[x-26,y-44],[x-32,y-30]],.8,P.ouro);tubo([[x+26,y-44],[x+32,y-30]],.8,P.ouro);caixa(x-42,y-31,84,56,5,P.ruivo,{base:2.6});caixa(x-37,y-26,74,46,3,P.velho,{base:3.6,forca:.8});
  elip(x,y-6,17,17,P.vermelho,{base:3});elip(x,y-6,13,13,P.branco,{base:4,forca:.6,contorno:false});tenis(x+1,y-5,.95);tubo([[x-11,y-17],[x+11,y+5]],2.2,P.vermelho,{base:3,contorno:false});texto(x,y+15,'APOS 22H','#5a0e14',7);for(const d of [-1,1]){pt(x+d*33,y-23,'#6a3c0c',2,2);pt(x+d*33,y+15,'#6a3c0c',2,2);}}
function vitrine(x,y){caixa(x-62,y-36,124,70,3,P.ruivo,{base:2.4});caixa(x-56,y-22,112,52,2,P.ouro,{chato:true,base:2.2});luz(x,y,70,'#805010',.35);
  for(let i=0;i<9;i++)caixa(x-62+i*14,y-36,14,14,5,i%2?P.branco:P.vermelho,{base:3.2});for(const h of [2,26]){caixa(x-56,y+h,112,4,1,P.ruivo,{base:1.6});for(let i=0;i<6;i++)if(!(h===26&&i===5))pao(x-44+i*18,y+h-4,.72);}
  caixa(x+38,y+8,11,19,3,P.azulc,{base:3.4});pt(x+40,y+14,'#ffd04a',7,8);texto(x+43,y+18,'67','#2a0a10',5);texto(x,y-13,'PAO SABOR ENERGETICO','#2a0a10',5);}
function calendario(x,y){caixa(x-17,y-21,34,44,2,P.branco,{base:3.8,forca:.8});pt(x-17,y-21,'#c42a26',34,10);texto(x,y-16,'DEZ','#ffffff',6);texto(x,y+1,'67','#2a0a10',14);for(let i=0;i<14;i++)pt(x-13+(i%7)*4,y+12+Math.floor(i/7)*4,'#a4a2bc',2.5,2.5);for(const d of [-1,1])elip(x+d*9,y-21,1.6,3,P.preto);}
function jogo(x,y){sombra(x,y+22,18,4);caixa(x-15,y-20,30,40,2,P.roxo,{base:3});pt(x-12,y-16,'#ff7b92',24,13);pt(x-12,y-3,'#ffb050',24,7);elip(x+4,y-7,5,5,P.ouro,{base:4.2,contorno:false});for(const[a,h]of[[-10,11],[-5,15],[7,9]])pt(x+a,y+4-h,'#12080c',3,h);tubo([[x-6,y+4],[x-7,y-8]],.8,P.preto);for(const a of [-4,0,4])tubo([[x-7,y-8],[x-7+a,y-12]],.7,P.verde);
  texto(x,y+9,'GTA VI','#ffffff',7);pt(x-15,y+14,'#d2d0de',30,1);texto(x,y+17,'LACRADO','#fff2a8',4);pt(x-11,y-20,'#ffffff',2,40);}
function camisa(x,y){tubo([[x,y-26],[x+4,y-31],[x+7,y-27]],.7,P.branco);forma(x-24,y-24,x+24,y+28,(px,py)=>{const u=px-x,v=py-y;const manga=v>-22&&v<-4&&Math.abs(u)<24-(v+22)*.2,corpo=Math.abs(u)<14&&v>=-22&&v<26;return (manga||corpo)&&!(Math.hypot(u,v+23)<6)?[u/30,v/50]:null;},P.ouro,{base:3});
  sobr(x-7,y-21,x,y-12,x+7,y-21,1.4,1.4,'#18452c');for(const d of [-1,1])pt(x+d*17-4,y-7,'#18452c',8,2);texto(x,y+3,'10','#18452c',12);
  pt(x+3,y+13,'#fff2a8',20,14);pt(x+12,y+12,'#c42a26',2,2);texto(x+13,y+18,'NAO FALE','#2a0a10',3.6);texto(x+13,y+23,'HAALAND','#2a0a10',3.6);}
function diploma(x,y){caixa(x-24,y-16,48,32,2,P.velho,{base:4,forca:.7});texto(x,y-8,'PARABENS,','#5a0e14',6);texto(x,y,'SINDICO.','#5a0e14',7);elip(x+14,y+9,4,4,P.vermelho,{base:3.4});pt(x-18,y+8,'#6a3a2c',20,.6);}
function balao(){} // baloes retirados a pedido
const onda=(t,v=9,a=4)=>Math.sin(t*v)*a;
const CENAS=[
(t,k)=>{parede(P.parede,P.ruivo);const z=Math.max(0,1-k/2);
  if(z<.35){figurante(30,108,'vovo',{s:.8,empe:true,olhar:1,vira:3,blink:bk(t),maos:[[18,176+onda(t)],[48,166-onda(t,7)]]});figurante(152,104,'careca',{s:.78,empe:true,vira:-3,maos:[[136,160+onda(t,11)],[160,168-onda(t,11)]]});}
  pombo(t,90,188-z*10,1.05+z*1.8,{cracha:true});
  if(z<.35){caixa(10,226,160,13,3,P.ruivo,{base:2.8});for(const x of [20,152])caixa(x,237,9,60,2,P.ruivo,{base:1.6});urna(36,214);pao(132,221);pao(148,222,.8);
    figurante(30,232,'cacheada',{s:.82,olhar:-1,vira:2,maos:[[24,262],[52,218+onda(t,6,5)]]});figurante(150,236,'jovem',{s:.82,olhar:-1,vira:-2,maos:[[126,222+onda(t,8,5)],[154,268]]});
    if(k>3.5)balao(46,146,'?!');}},
(t,k)=>{parede(P.teto,P.parede);foto(30,112,'osv');porta(150,240,.12,t);mural(112,92);
  figurante(40,162,'careca',{s:.76,empe:true,olhar:1,vira:-2,maos:[[20,214],[60,240]]});figurante(136,156,'cacheada',{s:.8,empe:true,olhar:1,vira:2,maos:[[116,240],[156,216]]});
  al(t,90,168,.6,{empe:true,medo:.7,lx:Math.sin(k*1.8),maos:k>4?[[52,244],[124,180+onda(t)]]:undefined});if(k>5)balao(116,142,'?');},
(t,k)=>{parede(P.parede,P.ruivo);placaSapato(90,96);pombo(t,90,206,.88,{bica:k<2.2,blink:bk(t),vira:k>2.2?Math.round(onda(t,3,6)):0});
  const susto=k>1.2?Math.round(Math.max(0,1-(k-1.2)*2)*8):0;
  figurante(28,150-susto,'cida',{s:.82,empe:true,olhar:1,vira:3,maos:[[12,196+susto],[44,192]]});figurante(154,146-susto,'executivo',{s:.8,empe:true,vira:-3,maos:[[138,190],[168,200]]});
  al(t,40,232,.55,{medo:1,lx:1,ly:-1,maos:[[14,292],[64,250]]});figurante(148,240,'jovem',{s:.72,empe:true,vira:-2,olhar:-1,maos:[[128,262+onda(t)],[162,296]]});if(susto||k>2){balao(46,136,'!');balao(136,132,'!?');}},
(t,k)=>{parede(P.roxo,P.ruivo);vitrine(90,92);const anda=Math.min(1,k/3),jx=34+anda*26,cx=146-anda*20,passo=Math.round(Math.abs(Math.sin(t*6))*3*(anda<1?1:0));
  pombo(t,93,222,.58,{vira:k>3?Math.round(onda(t,5,5)):0,blink:bk(t)});
  figurante(jx,150-passo,'jeff',{s:.85,empe:true,olhar:1,vira:3,maos:[[jx-18,222],[jx+22,214]]});pao(jx+24,212);
  figurante(cx,152-passo,'careca',{s:.82,empe:true,olhar:1,vira:-3,maos:[[cx-24,214],[cx+18,226]]});pao(cx-26,212);
  figurante(24,224,'vovo',{s:.75,olhar:-1,maos:[[14,276],[40,262+onda(t)]]});cartaz(93,278,['MULTA'],{tam:7,papel:P.velho});pao(81,292,.9);pao(105,292,.9);
  if(k>3.5)balao(jx+4,132,'...');},
(t,k)=>{parede(P.parede,P.teto);const olha=k>5,cy=olha?118:146+Math.round(Math.max(0,Math.sin(t*5))*18);
  figurante(34,146,'jovem',{s:.78,empe:true,olhar:1,vira:3,maos:[[16,204],[56,190-(k>2?14:0)]]});figurante(150,150,'cacheada',{s:.78,empe:true,vira:-3,olhar:1,maos:[[138,180],[158,180]]});
  figurante(92,cy,'cida',{s:1.2,olhar:olha?0:1,maos:olha?[[70,212],[114,212]]:[[72,246],[112,246]]});texto(92,cy+74,'SE TOCA,','#fff2a8',6);texto(92,cy+82,'BABU','#fff2a8',8);
  for(let i=0;i<26;i++)pt(40+(i*29)%104,262+(i*13)%30,i%3?'#f2c230':'#dc9678',2,1.5);al(t,34,234,.52,{medo:1,lx:1,ly:-.5,maos:k>6?[[14,280],[52,250]]:undefined});
  if(olha){balao(130+tremida(t,1),104,'PRU');balao(34,126,'!');}},
(t,k)=>{parede(P.roxo,P.preto,226);calendario(30,82);caixa(130,58,40,24,3,P.preto);texto(150,70,'22:00','#ff5c5c',10);caixa(8,212,164,32,8,P.banco,{base:2.4});for(let i=0;i<50;i++)pt(14+(i*31)%150,214+(i*7)%16,'#ffd04a',1.5,1.5);
  pombo(t,150,126,.45,{blink:bk(t),vira:Math.round(onda(t,2,3))});caixa(128,150,46,5,2,P.ruivo);
  figurante(30,152,'cida',{s:.8,empe:true,olhar:1,vira:3,maos:[[16,200+onda(t,13,6)],[52,186-onda(t,13,6)]]});
  al(t,96,132,.82,{empe:true,medo:.2,ly:k>5?1:0,tx:tremida(t,1),maos:[[54+onda(t,5),196],[136,184-onda(t,4,8)]]});tenis(136,176-onda(t,4,8),1.2);jogo(152,268);balao(52,142,k>4?'NAO!':'PRU');if(k>2)luz(96,130,90,'#701010',.4);},
(t,k)=>{parede(P.parede,P.ruivo);camisa(26,72);const pula=Math.round(Math.abs(Math.sin(t*11))*14),x=72+Math.round(Math.sin(t*3)*14);
  figurante(150,88,'careca',{s:.55,olhar:1,vira:-3,maos:[[140,116],[160,116]]});caixa(126,146,48,8,2,P.ruivo);figurante(108,92,'vovo',{s:.55,olhar:1,maos:[[94,108-pula*.5],[122,108-pula*.5]]});caixa(88,148,42,6,2,P.ruivo);
  al(t,x,148-pula,.72,{empe:true,boca:.5,maos:[[x-40,176+pula],[x+38,158+pula]]});for(const d of [-1,1]){const r=(t*3)%1*22+6;for(let i=0;i<9;i++){const a=i/8*Math.PI;pt(x+d*18+Math.cos(a)*r,304-Math.sin(a)*r*.4,'#fff2a8',2,2);}}
  if(k>2){pombo(t,144,226,.6,{suor:true,voa:(k%1.4)<.5,vira:Math.round(onda(t,13,7))});figurante(26,226,'cida',{s:.72,empe:true,olhar:1,vira:3,maos:[[8,230+onda(t,12)],[46,226-onda(t,12)]]});balao(140+tremida(t,2),172,'NAO!');balao(30,212,'!!');}},
(t,k)=>{parede(P.teto,P.preto,230);const abre=Math.max(0,Math.min(1,(k-2.6)/2)),treme=k<2.2&&(k%.6)<.12?3:0,foge=Math.max(0,k-4);
  porta(132+tremida(t,treme),234,abre,t);caixa(100,140,64,18,3,P.preto);texto(132,149,abre>0?'ELEVADOR -1':'ELEVADOR T','#ff5c5c',7);
  figurante(34-foge*14,118+tremida(t,treme),'jovem',{s:.7,empe:true,vira:3,olhar:1,maos:[[18-foge*14,132],[52-foge*14,130]]});figurante(72-foge*16,128+tremida(t,treme),'cida',{s:.7,empe:true,vira:3,olhar:1,maos:[[56-foge*16,150],[92-foge*16,148]]});
  al(t,54,166+tremida(t,treme),.72,{empe:true,medo:1,lx:1,suor:true,tx:tremida(t,abre?2:1),maos:abre?[[22,230+onda(t,15)],[86,214-onda(t,15)]]:undefined});
  pombo(t,154,278,.45,{suor:true,blink:abre>.5?1:0});if(abre>.2){balao(34,100,'!!');balao(82,112,'!');}},
(t,k)=>{ceuNoite(t);caixa(108,44,64,96,3,P.ouro);caixa(113,49,54,86,1,P.teto,{chato:true,base:1});elip(152,66,9,9,P.ouro,{base:4});
  const voa=Math.max(0,k-3.5),px=40+Math.min(100,voa*40),py=186-Math.min(100,voa*44);
  figurante(148,160,'executivo',{s:.75,empe:true,vira:-3,olhar:k>4?-1:1,maos:[[128,196+onda(t,14)],[150,196-onda(t,14)]]});figurante(24,212,'cacheada',{s:.75,empe:true,vira:3,olhar:-1,maos:[[10,196+onda(t,8,8)],[46,262]]});
  al(t,88,206,.62,{empe:true,medo:1,lx:-1,ly:-1,maos:k>2?[[66,262],[112,262]]:undefined});if(k>2){gravata(88,238,.85);diploma(89,276);}
  pombo(t,px,py,.66-Math.min(.3,voa*.12),{voa:voa>0});for(let i=0;i<6;i++){if(voa>0)elip(px-12+(i*17)%30,py+20+((t*30+i*19)%60),3,1.5,P.pombo,{base:3.4});}texto(150,303,'LINHA 67','#ffd04a',6);},
(t,k)=>{parede(P.roxo,P.ruivo);foto(90,110,'alc');
  for(const d of [-1,1]){const h=onda(t,6,14)*d;tubo([[90+d*52,214],[90+d*40,176],[90+d*38,150+h]],[8,6,5],P.velho,{base:1.8});for(const a of [-8,-2,4,10])tubo([[90+d*38,150+h],[90+d*38+a,134+h+Math.abs(a)*.4]],[2.6,1.2],P.velho,{base:1.8});}
  figurante(28,188,'careca',{s:.8,empe:true,olhar:-1,vira:3,maos:[[12,252],[58,172+onda(t,5)]]});figurante(152,184,'cida',{s:.8,empe:true,olhar:-1,vira:-3,maos:[[124,170-onda(t,5)],[168,250]]});figurante(68,222,'vovo',{s:.7,maos:[[52,262],[78,232+onda(t,7)]]});figurante(116,226,'jovem',{s:.68,maos:[[104,236-onda(t,7)],[130,268]]});
  if(k>1.5){caixa(30,52,120,18,4,P.mostarda,{base:3.4});texto(90,61,'VOCE TIRA O SEU?','#2a0a10',9);}}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0];const fa=FALAS.find(([a,z])=>t>=a&&t<z);window.FALA=fa?{quem:fa[2],v:Math.max(.15,BOCA[Math.min(BOCA.length-1,Math.round(t*15))]||0)}:null;const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  CENAS[i](t,k);acabamento(t);esc();if(k<.14)for(let p=0;p<buf.length;p+=4){buf[p]*=.35;buf[p+1]*=.35;buf[p+2]*=.45;}
  g.putImageData(im,0,0);return c.toDataURL('image/png');};
