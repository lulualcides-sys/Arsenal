// Releitura em pixel art de um video gravado no celular (sorveteria). Som: o original, fora do repositorio.
let BOCA,FIM;
window.init=d=>{T=d.t;BOCA=d.boca;FIM=d.fim;return d.fim};
Object.assign(P,{vinho:R('#1a0610','#3e0c1e','#661830','#8c2844','#b0405a','#d86c78'),cerca:R('#0a1818','#1c3a38','#33605a','#52847a','#78a89a','#a8ccbc'),
 rua:R('#1c1620','#3a3038','#6a5c5c','#948480','#bcaca0','#e0d2c0'),creme:R('#3a2410','#8a6a30','#c8a450','#e8cc7c','#f8e8a8','#fffadc'),choco:R('#0e0604','#24100a','#3e1e10','#5a2e18','#7a4424','#a06838')});
Object.assign(ELENCO,{
 ela:{pele:'clara',roupa:'preto',calca:'jeans',rx:16,ry:20,corpo:18,cab:'lado',cor:'cabelo',brinco:true,boca:'nada'},
 menina:{pele:'clara',roupa:'roxo',calca:'jeans',rx:15,ry:18,corpo:14,cab:'lado',cor:'cabelo',boca:'nada'},
 garcom:{pele:'escura',roupa:'roxo',calca:'preto',rx:15,ry:18,corpo:16,cab:'bone',cor:'preto',boca:'reta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const lim=u=>Math.max(0,Math.min(1,u)),suave=u=>{u=lim(u);return u*u*(3-2*u);};
const voz=t=>BOCA[Math.round(t*15)]||0;
// interpolacao entre posicoes-chave [t,x,y]
function chave(t,ks){if(t<=ks[0][0])return ks[0].slice(1);for(let i=1;i<ks.length;i++)if(t<ks[i][0]){const a=ks[i-1],b=ks[i],u=suave((t-a[0])/(b[0]-a[0]));return[a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];}return ks[ks.length-1].slice(1);}
// ---- cenario limpo: parede quente desfocada, varal de luzes e uma planta em cada canto ----
function desfoca(r){for(const[dx,dy]of[[1,0],[0,1]]){const src=buf.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){let a=0,b=0,c_=0;for(let k=-r;k<=r;k++){const j=(Math.max(0,Math.min(H-1,y+dy*k))*W+Math.max(0,Math.min(W-1,x+dx*k)))*4;a+=src[j];b+=src[j+1];c_+=src[j+2];}const i=(y*W+x)*4,n=2*r+1;buf[i]=a/n;buf[i+1]=b/n;buf[i+2]=c_/n;}}}
function planta(x,y){caixa(x-11,y,22,22,4,P.laranja,{base:1.8});for(let i=0;i<9;i++){const a=-3.0+i*.36,l=30+(i%3)*8;sobr(x,y+2,x+Math.cos(a)*l*.55,y+Math.sin(a)*l*1.3,x+Math.cos(a)*l,y+Math.sin(a)*l*.9,3,.5,rgb(P.verde[2+i%3]));}}
function fundo2(t,o={}){
  tela(0,0,180,320,(x,y,px,py)=>tom(P.rua,3.3-Math.hypot((x-90)/190,(y-90)/230)*1.4,px,py));
  if(o.plantas)for(const[x,y]of o.plantas)planta(x,y);
  sobr(-5,12,90,34,185,12,.6,.6,rgb(P.preto[2]));for(let i=0;i<9;i++){const x=10+i*20,u=(x+5)/190,y=12+88*u*(1-u)+3;elip(x,y,2.6,3.4,P.ouro,{base:4.4,contorno:false});luz(x,y,13,'#9a7020',.45+.05*Math.sin(t*2+i));}
  desfoca(S);}
// tampo de mesa: faixa reta, sem nada cortando ninguem
function mesa2(y){tela(0,y,180,320,(x,yy,px,py)=>{const d=yy-y,veio=Math.sin(d*.55+Math.sin(x*.05)*2.5);return tom(P.ruivo,(d<2?4.4:2.8)+(veio>.85?-.5:0)-d/260+ruido(px>>4,py)*.2,px,py);});caixa(-4,y-1,188,3,1,P.ruivo,{base:4});}
function prato(x,y,rx){sombra(x+2,y+3,rx+3,rx*.55);elip(x,y,rx,rx*.48,P.branco,{base:3.4});elip(x,y-1,rx*.72,rx*.32,P.branco,{base:3,contorno:false});}
function colher(x,y,ang,s){const c=Math.cos(ang),n=Math.sin(ang);tubo([[x,y],[x+c*26*s,y+n*26*s]],[1.4*s,2.4*s],P.branco,{base:2.4});elip(x-c*6*s,y-n*6*s,6*s,4.4*s,P.branco,{base:2.8,forca:3});elip(x-c*6*s-1,y-n*6*s-1,3*s,2*s,P.branco,{base:4,contorno:false});}
function celular(x,y){caixa(x,y,30,50,5,P.preto,{base:2});pt(x+5,y+6,'#6c6a8c',1.5,26);pt(x+12,y+4,'#302a48',7,1.5);}
const CONF=['#e8372c','#2c94cc','#ffd04a','#3c8650','#ff9a20'];
function canudo(x0,y0,x1,y1,s){tubo([[x0,y0],[x1,y1]],3*s,P.creme,{base:2.2});for(let i=1;i<6;i++){const u=i/6,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u;sobr(x-3*s,y+1.4*s,x,y,x+3*s,y-1.4*s,.5*s,.5*s,rgb(P.choco[3]));}}
// tigela com banana, leite condensado, confete e canudinho
function tigela(x,y,r){prato(x,y+r*.72,r*(r>50?1.05:1.45));
  forma(x-r,y,x+r,y+r*.8,(a,b)=>{const u=(a-x)/r,v=(b-y)/(r*.78);return u*u+v*v<=1?[u*.8,v*.6]:null;},P.branco,{base:3});
  for(let i=0;i<26;i++){const a=(i*2.4)%3.1,k=.55+ruido(i,3)*.4;elip(x+Math.cos(a)*r*k*1.05,y+Math.sin(a)*r*k*.62+r*.05,r*.075,r*.065,P.branco,{base:3,contorno:false});pt(x+Math.cos(a)*r*k*1.05-r*.05,y+Math.sin(a)*r*k*.62+r*.01,CONF[i%5],r*.11,r*.09);}
  elip(x,y,r,r*.42,P.creme,{base:3.2,forca:1.6});
  for(let i=0;i<9;i++){const u=i/8,bx=x-r*.55+u*r*1.15,by=y-r*.28+Math.sin(u*3.1)*r*.1+(i%2)*r*.08;elip(bx,by,r*.19,r*.15,P.creme,{base:3.9});for(let k=0;k<3;k++)pt(bx+Math.cos(k*2.1)*r*.05,by+Math.sin(k*2.1)*r*.04,rgb(P.creme[2]),r*.03,r*.03);}
  sobr(x-r*.8,y+r*.1,x-r*.1,y+r*.34,x+r*.75,y+r*.04,r*.07,r*.05,rgb(P.creme[5]));
  
  canudo(x+r*.48,y-r*.1,x+r*.8,y-r*1.05,r/26);}
function copoChoco(x,y,s){prato(x,y+22*s,26*s);forma(x-14*s,y-6*s,x+14*s,y+22*s,(a,b)=>{const w=14*s-(b-y+6*s)*.14;return Math.abs(a-x)<w?[(a-x)/w*.9,0]:null;},P.roxo,{base:3});caixa(x-11*s,y+3*s,22*s,8*s,2,P.branco,{base:3.6,chato:true});texto(x,y+7*s,'AÇAÍ','#3e1c5e',5*s);
  elip(x,y-6*s,14*s,6*s,P.creme,{base:3.6});sobr(x-10*s,y-7*s,x-2*s,y-2*s,x+9*s,y-8*s,1.8*s,1*s,rgb(P.choco[2]));sobr(x-6*s,y-10*s,x+3*s,y-6*s,x+11*s,y-5*s,1.2*s,1*s,rgb(P.choco[2]));canudo(x+5*s,y-7*s,x+11*s,y-28*s,s*.8);colher(x+20*s,y+22*s,-.35,s*.55);}
// ---- pessoas ----
function rabo(x,y,s,d){tubo([[x+d*9*s,y-17*s],[x+d*21*s,y-8*s],[x+d*20*s,y+16*s]],[6*s,6*s,2*s],P.cabelo,{forca:2.4});}
function pessoa(t,nome,x,y,s,o={}){rabo(x,y,s,nome==='ela'?-1:1);figurante(x,y,nome,{s,tempo:t,empe:true,semSombra:true,blink:(t%(nome==='ela'?3.4:2.9))<.13?1:0,olhar:o.olhar||0,vira:o.vira||0,maos:o.maos});
  const v=o.fala||0,bx=x+(o.vira||0);if(v>.2)elip(bx,y+13*s,3.6*s,1+v*3.6*s,P.boca);else sorriso(bx,y+12*s,6.5*s,(o.abre||0)*6*s,s*.75);}
// mao fazendo "ok": argola e tres dedos levantados
function ok(h,s){const[x,y]=h;elip(x,y,7*s,8*s,P.clara,{base:2.8});for(const[a,l]of[[0,17],[5,16],[9,12]])tubo([[x+a*s,y-3*s],[x+(a+3)*s,y-l*s]],[2.4*s,2*s],P.clara,{base:2.8});
  const q=[];for(let i=0;i<=14;i++){const a=i/14*6.283;q.push([x-8*s+Math.cos(a)*5*s,y-3*s+Math.sin(a)*5*s]);}tubo(q,2.2*s,P.clara,{base:2.8});}
// Alcides de polo vinho e corrente fina, segurando o celular
function selfie(t,x,y,s,o){const v=voz(t),Q=n=>n*s,falando=v>.2;
  const m=P.mostarda,j=P.jeans;P.mostarda=P.vinho;P.jeans=P.vinho;
  _alc(t,t,x,y,s,{empe:true,blink:(t%3.1)<.13?1:.22,lx:o.lx||0,ly:0,medo:0,baixa:0,tx:o.tx||0,boca:falando?v:0,semBoca:true,maos:[[x-6*s,y+100*s],[x+6*s,y+100*s]]});P.mostarda=m;P.jeans=j;
  // corpo desenhado por cima do moletom: polo limpa
  for(const d of [-1,1])elip(x+d*Q(38),y+Q(68),Q(15),Q(17),P.vinho);
  caixa(x-Q(47),y+Q(49),Q(94),Q(130),Q(30),P.vinho);
  for(const d of [-1,1])forma(x-Q(30),y+Q(44),x+Q(30),y+Q(70),(a,b)=>{const u=(a-x)*d,w=b-y-Q(49);return w>0&&w<Q(17)&&u>w*.45&&u<Q(25)-w*.35?[d*.3,-.3]:null;},P.vinho,{base:3.6});
  tubo([[x,y+Q(60)],[x,y+Q(92)]],Q(1),P.vinho,{base:1.4,contorno:false});for(const a of [66,78])elip(x,y+Q(a),Q(2),Q(2),P.branco,{base:4});
  sobr(x-Q(20),y+Q(54),x,y+Q(112),x+Q(20),y+Q(54),Q(.7),Q(.7),rgb(P.ouro[4]));
  if(!falando)sobr(x+(o.tx||0)-Q(8),y+Q(28),x+(o.tx||0),y+Q(33),x+(o.tx||0)+Q(8),y+Q(28),Q(1),Q(1),rgb(P.boca[3]));
  // braco do gesto, sempre ao lado do corpo
  const h=o.mao,cot=[x+Q(60),y+Q(122)];tubo([[x+Q(41),y+Q(68)],cot,h],[Q(13),Q(10),Q(6.5)],P.vinho,{rim:hex('#56d8ff')});maoDir(h,cot,Q(9),-1,P.pele);
  // braco que segura o celular
  tubo([[x-Q(41),y+Q(70)],[x-Q(58),y+Q(108)],[-16,y+Q(132)]],[Q(13),Q(11),Q(9)],P.vinho);}
// ---- cenas: um assunto por cena ----
function cenaDoce(t,k){fundo2(t);mesa2(70);colher(164,250,-1.65,2);tigela(82,182,56);return[90,170,1+.05*suave(k/1.3)];}
function cenaSelfie(t){const segundo=t>11;fundo2(t,{plantas:[[3,104],[177,104]]});
  pessoa(t,'ela',44,66,.84,{olhar:.5,vira:1.5,abre:segundo?.7:.25});pessoa(t,'menina',138,68,.76,{olhar:-.5,vira:-1});
  mesa2(130);tigela(30,152,12);tigela(152,152,12);
  const pos=segundo?[[15.2,150,262],[15.5,136,244],[16,156,272],[17,150,238],[18.6,156,246],[19.2,148,240],[19.6,158,212],[20.4,160,214]]
    :[[1.6,152,262],[2.5,154,272],[3,144,238],[3.5,150,244],[4,138,258],[4.3,156,240],[4.6,140,262],[5,156,272],[6,148,238],[6.6,140,234],[7.5,138,230],[8.2,150,250]];
  const mao=chave(t,pos),vira=segundo?suave((t-19.2)/.4):suave((t-7.25)/.35);
  selfie(t,88+Math.sin(t*2.3),194+Math.sin(t*3.1),.9,{mao,lx:vira,tx:vira*5});
  return[90,160,1];}
function cenaMenina(t){fundo2(t,{plantas:[[3,196],[177,196]]});const sobe=Math.sin(t*6)*2;
  pessoa(t,'menina',80,108,1.4,{maos:[[40,214],[140,142+sobe]],fala:voz(t)});ok([140,140+sobe],1.15);
  mesa2(222);tigela(46,262,24);copoChoco(134,250,1.15);
  return[90,160,1+.03*suave((t-8.4)/2.8)];}
function cenaEla(t){fundo2(t,{plantas:[[3,196],[177,196]]});
  caixa(6,48,34,54,3,P.rosa,{base:3});texto(23,62,'FIXO','#ffffff',8);texto(23,76,'R$','#ffffff',7);texto(23,90,'10,00','#fff2a8',8);
  const olha=t>13.3&&t<14.1,m=Math.sin(t*6)*2;
  pessoa(t,'ela',92,108,1.45,{maos:[[62,216],[128+m,214]],olhar:olha?0:.5,vira:olha?0:2,abre:olha?.3:t>13.9?1:.7});
  mesa2(228);tigela(142,262,22);celular(34,250);
  return[90,160,1+.03*suave((t-11.6)/3)];}
function icone(cy){const b='#ffffff';for(const[x,y,w,h]of[[78,cy-12,24,2],[78,cy+10,24,2],[76,cy-10,2,20],[102,cy-10,2,20]])pt(x,y,b,w,h);const q=[];for(let i=0;i<=20;i++){const a=i/20*6.283;q.push([90+Math.cos(a)*6,cy+Math.sin(a)*6]);}for(let i=0;i<20;i++)sobr(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2,q[i+1][0],q[i+1][1],.9,.9,b);pt(97,cy-8,b,3,3);}
window.render=t=>{const u=Math.min(t,20.45);const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const cam=u<1.35?cenaDoce(u,u):u<8.15?cenaSelfie(u):u<11.4?cenaMenina(u):u<15?cenaEla(u):cenaSelfie(u);
  acabamento(u);
  if(t>20.45){const a=suave((t-20.45)/.35)*.75;for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}icone(62);}
  g.putImageData(im,0,0);const[cx,cy,z]=cam;const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));
  g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
