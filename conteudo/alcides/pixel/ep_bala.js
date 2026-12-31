// Episodio: troco em bala. Cada cena mostra exatamente o que o narrador diz.
let BOCA;
window.init=d=>{T=d.t;BOCA=d.boca;return d.fim};
Object.assign(ELENCO,{ze:{pele:'velho',roupa:'verde',calca:'preto',rx:20,ry:21,corpo:25,cab:'careca',cor:'branco',bigode:true,boca:'reta'},
 mae:{pele:'pele',roupa:'roxo',calca:'roxo',rx:17,ry:19,corpo:18,cab:'coque',cor:'preto',brinco:true,boca:'reta'},
 jeff:{pele:'clara',roupa:'vermelho',calca:'jeans',rx:15,ry:20,corpo:16,cab:'bone',cor:'azulc',boca:'torta'}});
const CORES=['#ff5c8a','#56d8ff','#ffd04a','#66e080','#c48aff','#ff9a30'];
function bala(x,y,cor,s=1){for(const d of [-1,1])for(let i=0;i<5;i++)pt(x+d*(6+i)*s-(d<0?s:0),y-i*.8*s,cor,s,1.6*i*s+1);elip(x,y,6.5*s,5*s,P.branco,{base:3.6,forca:.6});elip(x,y,5.2*s,3.8*s,cor==='#56d8ff'?P.azulc:cor==='#66e080'?P.verde:cor==='#c48aff'?P.roxo:cor==='#ffd04a'?P.ouro:cor==='#ff9a30'?P.laranja:P.rosa,{base:3.2,contorno:false});pt(x-3*s,y-2.4*s,'#ffffff',2.4*s,1.2*s);}
// lembrancas: desenhos pequenos dentro de uma foto
const DES={ex:(x,y)=>{figurante(x,y-20,'cacheada',{s:.38});},tombo:(x,y)=>{elip(x-6,y+2,9,9,P.pele);tubo([[x,y+6],[x+16,y+2]],[7,5],P.mostarda);tubo([[x+14,y],[x+22,y-14]],[4,3],P.jeans);elip(x+23,y-16,4,3,P.branco);texto(x-4,y-16,'*','#ffd04a',12);},
 divida:(x,y)=>{caixa(x-20,y-10,40,22,2,P.verde,{base:3.4});texto(x,y+1,'R$ 50','#fff2a8',10);},
 mae:(x,y)=>{figurante(x,y-22,'mae',{s:.36});},casa:(x,y)=>{caixa(x-14,y-4,28,20,1,P.laranja,{base:3});forma(x-19,y-20,x+19,y-3,(px,py)=>Math.abs(px-x)<(py-y+20)*1.1?[(px-x)/22,0]:null,P.vermelho);caixa(x-4,y+4,8,12,1,P.ruivo,{base:1.6});pt(x+6,y+1,'#ffe06a',5,5);}};
function foto(x,y,qual,u=0){ // u de 0 a 1: a foto se desmancha
  if(u>=1)return;const antes=u>0?buf.slice():null;caixa(x-28,y-30,56,64,2,P.branco,{base:4,forca:.6});caixa(x-24,y-26,48,48,1,P.azulc,{chato:true,base:2});DES[qual](x,y);
  if(u>0){for(let py=Math.round((y-32)*S);py<(y+36)*S;py++)for(let px=Math.round((x-30)*S);px<(x+30)*S;px++){if(px<0||py<0||px>=W||py>=H)continue;if(ruido(px>>2,py>>2)<u){const i=(py*W+px)*4;for(let q=0;q<3;q++)buf[i+q]=antes[i+q];}}
    for(let i=0;i<26;i++)pt(x-28+ruido(i,3)*56+Math.sin(u*6+i)*6,y+20-ruido(i,5)*50-u*40,CORES[i%6],2,2);}}
// ---- composicao em grade: legenda no alto; lembranca acima do Alcides; Alcides a esquerda; outra pessoa e balcao a direita ----
function sala(ramp,chao){tela(0,0,180,252,(x,y,px,py)=>{let v=2.5-Math.hypot((x-90)/150,(y-140)/200)*1.3;if(((x%20)+20)%20<1)v-=.45;return tom(ramp,v,px,py);});
  tela(0,252,180,320,(x,y,px,py)=>{const d=y-252,l=Math.floor(d/14),xx=x+l*29;let v=2.2-d/160;if(d%14<1||((xx%60)+60)%60<1)v=.8;return tom(chao,v,px,py);});caixa(-4,249,188,5,1,P.preto);}
function prateleiras(){for(const y of [92,126]){const cores=[P.vermelho,P.azulc,P.ouro,P.verde,P.roxo];for(let i=0;i<5;i++){const x=98+i*16;caixa(x,y-20,11,20,2,cores[(i+(y>100?2:0))%5],{base:1.9});pt(x+2,y-13,'#d2d0de',7,5);}caixa(94,y,86,4,1,P.ruivo,{base:2.4});}
  texto(119.5,81.5,'67','#2a0a10',5);}
function loja(){sala(P.parede,P.ruivo);prateleiras();}
function balcao(){caixa(90,226,96,10,3,P.ruivo,{base:3.4});caixa(94,234,90,62,2,P.ruivo,{base:1.9});for(const x of [100,140])caixa(x,244,34,42,3,P.ruivo,{base:2.4});sombra(135,300,52,6);}
function baleiro(x,y,s=1){caixa(x-16*s,y-28*s,32*s,30*s,9*s,P.azulc,{base:3.6,forca:1});caixa(x-12*s,y-34*s,24*s,7*s,3*s,P.vermelho,{base:3});for(let i=0;i<9;i++)bala(x-9*s+(i%3)*9*s,y-6*s-Math.floor(i/3)*7*s,CORES[i%6],.36*s);}
const al=(t,x,y,s,o={})=>alcides(t,t,x,y,s,Object.assign({empe:true,blink:(t%2.6)<.14?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0},o));
const chupa=t=>.14+.1*Math.abs(Math.sin(t*5));
const atendente=(t,o={})=>figurante(136,156,'ze',Object.assign({s:.95,empe:true,vira:-3,olhar:0,blink:(t%3)<.12?1:0,maos:[[112,226],[160,226]]},o));
const cliente=(t,o={})=>al(t,46,166,.62,Object.assign({lx:.8},o));
function lembranca(t,k,qual){loja();atendente(t);balcao();baleiro(158,226,.8);cliente(t,{boca:chupa(t),ly:-.6});bala(46,193,'#ff5c8a',.7);
  foto(46,92+Math.round(Math.sin(t*3)*2),qual,Math.max(0,Math.min(1,(k-2.4)/2)));}
const CENAS=[
(t,k)=>{loja();const u=Math.min(1,Math.max(0,(k-1)/1.2)),bx=114-u*40,by=214-u*14;atendente(t,{maos:[[bx+4,by+4],[160,226]]});balcao();baleiro(158,226,.8);
  cliente(t,{maos:[[24,246],[72,204]]});bala(bx,by,'#ff5c8a',1.1);},
(t,k)=>lembranca(t,k,'ex'),
(t,k)=>lembranca(t,k,'tombo'),
(t,k)=>{sala(P.roxo,P.ruivo);figurante(134,158,'jeff',{s:.95,empe:true,olhar:-1,vira:-4,maos:[[100,218+Math.round(Math.sin(t*9)*3)],[160,236]]});
  cliente(t,{boca:chupa(t),lx:1,maos:[[18,208],[74,208]]});bala(46,193,'#ff5c8a',.7);foto(46,92,'divida',Math.max(0,Math.min(1,(k-2.4)/2)));},
(t,k)=>{loja();atendente(t,{maos:[[112,222],[164,222]]});balcao();cliente(t,{boca:chupa(t),maos:[[24,246],[76,226]]});
  const n=Math.min(12,Math.floor(k*2));for(let i=0;i<n;i++){const x=97+i*3.4;tubo([[x,214],[x,226]],.8,P.branco,{base:3});elip(x,214,2.2,1.4,P.branco,{base:2.6});}
  // balas num monte organizado em cima do balcao
  const m=Math.min(15,Math.floor(k*2));for(let i=0;i<m;i++){const l=i<6?0:i<11?1:i<14?2:3,c=i-[0,6,11,14][l],tot=[6,5,3,1][l];bala(160+(c-(tot-1)/2)*8.5,222-l*6,CORES[i%6],.5);}},
(t,k)=>{sala(P.roxo,P.ruivo);caixa(94,108,80,146,3,P.ruivo,{base:1.6});caixa(101,115,66,139,2,P.preto,{chato:true,base:2});luz(134,180,70,'#806020',.5);
  figurante(134,150,'mae',{s:1,empe:true,olhar:-1,vira:-4,maos:[[118,206],[150,206]]});elip(134,212,23,7,P.branco,{base:3.8});elip(134,208,14,4,P.ouro,{base:2.6});
  for(let i=0;i<3;i++){const v=(t*.7+i/3)%1;pt(126+i*8,202-v*18,'#d2d0de',1.5,1.5);}const lg=(t*1.3)%1;pt(127,172+lg*14,'#7fd4f4',1.5,2.5);cliente(t,{ly:-.3});},
(t,k)=>{sala(P.roxo,P.ruivo);const cai=Math.max(0,Math.min(1,(k-4)/.5));
  figurante(134,146,'mae',{s:1.05,empe:true,olhar:-1,vira:-4,blink:cai>=1?1:0,maos:cai>0?[[118,188],[160,238]]:[[116,206],[152,206]]});
  if(cai<1){const py=212+cai*78;elip(134,py,23,7,P.branco,{base:3.8});elip(134,py-4,14,4,P.ouro,{base:2.6});}else{for(const[a,r]of[[-22,9],[0,11],[22,8]])elip(134+a,296,r,3.5,P.branco,{base:3.6});for(let i=0;i<14;i++)pt(122+i*2,302+(i%3),'#f4b526',2,2);}
  cliente(t,{boca:k<4?(BOCA[Math.round(t*15)]||0):0,medo:cai});},
(t,k)=>{loja();const s=Math.min(1,k/1.4);atendente(t,{y:0,maos:[[108,224-s*20],[164,224-s*20]]});balcao();
  const jy=228+Math.round((1-s)*30);luz(136,200,58,'#806080',.45*s);caixa(110,jy-58,52,58,12,P.azulc,{base:3.2,forca:1});caixa(118,jy-66,36,10,4,P.vermelho,{base:3});
  [[123,-40],[149,-40],[123,-18],[149,-18]].forEach(([x,y],i)=>bala(x,jy+y+Math.sin(t*3+i),CORES[i],1.05));
  cliente(t,{medo:1,suor:true});const q=['ex','tombo','divida','casa'][Math.floor(k/1.3)%4];if(k>2)foto(46,92,q);},
(t,k)=>{loja();atendente(t,{olhar:-1});balcao();const mae=k<2.5||Math.sin((k-2.5)*1.8)>0;
  cliente(t,{lx:k>2.5?(mae?-.8:.8):0,ly:-1,medo:.8,maos:[[34,230],[58,230]]});caixa(33,224,26,14,1,P.verde,{base:3.6});texto(46,231,'R$','#fff2a8',7);
  for(const[x,q,cor,ativo]of[[46,'mae','#c48aff',mae],[136,'casa','#ff9a30',!mae]]){if(ativo||k<2.5)luz(x,76,46,cor,.6);foto(x,76,q);bala(x,119,cor,1.2);}},
(t,k)=>{ceuNoite(t);tubo([[90,238],[24,320]],1.2,P.ouro);tubo([[90,238],[156,320]],1.2,P.ouro);
  al(t,70,158,.7,{medo:.8,lx:k>3?Math.sin(k*1.4):1,maos:[[46,258],[116,222]]});foto(134,208,'mae');
  if(k>6){caixa(22,88,136,32,4,P.mostarda,{base:3.4});texto(90,98,'QUAL VOCE','#2a0a10',9);texto(90,110,'COMPRARIA DE VOLTA?','#2a0a10',8.5);}}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  CENAS[i](t,k);acabamento(t);esc();if(k<.14)for(let p=0;p<buf.length;p+=4){buf[p]*=.35;buf[p+1]*=.35;buf[p+2]*=.45;}
  g.putImageData(im,0,0);return c.toDataURL('image/png');};
