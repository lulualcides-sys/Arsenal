// Releitura em pixel art de um video gravado no celular (sorveteria). Som: o original, fora do repositorio.
let BOCA,FIM;
window.init=d=>{T=d.t;BOCA=d.boca;FIM=d.fim;return d.fim};
Object.assign(P,{vinho:R('#1a0610','#3e0c1e','#661830','#8c2844','#b0405a','#d86c78'),cerca:R('#0a1818','#1c3a38','#33605a','#52847a','#78a89a','#a8ccbc'),
 rua:R('#1c1620','#3a3038','#6a5c5c','#948480','#bcaca0','#e0d2c0'),creme:R('#3a2410','#8a6a30','#c8a450','#e8cc7c','#f8e8a8','#fffadc'),choco:R('#0e0604','#24100a','#3e1e10','#5a2e18','#7a4424','#a06838')});
Object.assign(ELENCO,{
 ela:{pele:'clara',roupa:'preto',calca:'jeans',rx:16,ry:20,corpo:18,cab:'lado',cor:'cabelo',brinco:true,boca:'nada'},
 menina:{pele:'clara',roupa:'preto',calca:'jeans',rx:15,ry:18,corpo:14,cab:'lado',cor:'cabelo',boca:'nada'},
 garcom:{pele:'escura',roupa:'roxo',calca:'preto',rx:15,ry:18,corpo:16,cab:'bone',cor:'preto',boca:'reta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const lim=u=>Math.max(0,Math.min(1,u)),suave=u=>{u=lim(u);return u*u*(3-2*u);};
const voz=t=>BOCA[Math.round(t*15)]||0;
// interpolacao entre posicoes-chave [t,x,y]
function chave(t,ks){if(t<=ks[0][0])return ks[0].slice(1);for(let i=1;i<ks.length;i++)if(t<ks[i][0]){const a=ks[i-1],b=ks[i],u=suave((t-a[0])/(b[0]-a[0]));return[a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];}return ks[ks.length-1].slice(1);}
// ---- cenario ----
function rua(t,o={}){const pan=o.pan||0;
  tela(0,0,180,190,(x,y,px,py)=>{const junta=((x+pan)%11<.6)||(y%8<.6);return tom(P.rua,(junta?2.6:4.1)-Math.hypot((x-100)/220,(y-40)/240)+ruido(px>>2,py>>2)*.2,px,py);});
  tela(0,182,180,320,(x,y,px,py)=>{const d=y-182,xx=x+(x-90)*d/140+pan,lin=Math.floor(Math.pow(d,.8)/4);return tom(P.rua,(Math.floor(Math.pow(d+1,.8)/4)!==lin||((xx%26)+26)%26<.8?1.6:2.7)+ruido(px>>3,py>>3)*.3,px,py);});
  // palmeiras
  for(const[bx,by,e]of[[150+pan,88,1],[118+pan,92,.8],[20+pan,94,.65]]){caixa(bx-9*e,by,18*e,22*e,3,P.cerca,{base:1.6});for(let i=0;i<13;i++){const a=-3.14+i*.26,l=(30+(i*13)%18)*e,ex=bx+Math.cos(a)*l,ey=by+Math.sin(a)*l*1.1+14*e+Math.sin(t*1.3+i)*.6;sobr(bx,by,bx+Math.cos(a)*l*.5,by+Math.sin(a)*l*1.5-6,ex,ey,2.6*e,.4,rgb(P.verde[2+(i%3)]));}}
  // moto estacionada
  if(!o.semMoto){for(const x of [12,44]){elip(x+pan,108,9,9,P.preto,{base:2});elip(x+pan,108,4,4,P.branco,{base:2});}caixa(14+pan,88,28,16,5,P.vermelho,{base:2.4});tubo([[40+pan,96],[46+pan,80],[40+pan,78]],1.8,P.preto,{base:3});}
  // poste
  caixa(o.poste??96+pan,-4,9,150,2,P.preto,{base:2.4});
  if(o.garcom)garcom(t,o.garcom[0],o.garcom[1]);
  // cerca
  for(let i=-1;i<17;i++){const x=i*12+pan,h=(i*7%5);caixa(x,96+h,6,90,2,P.cerca,{base:2.2+(i%3)*.3});pt(x+1,112+h,rgb(P.cerca[5]),2,5);}
  caixa(-6,112,192,5,2,P.cerca,{base:1.8});caixa(-6,158,192,5,2,P.cerca,{base:1.8});}
function garcom(t,x,y){figurante(x,y,'garcom',{s:.52,empe:true,tempo:t,semSombra:true});caixa(x-6.5,y+10,13,22,4,P.verde,{base:3.8});}
function faixa(x){caixa(x,44,30,104,3,P.rosa,{base:3.2});texto(x+15,60,'FIXO','#ffffff',8);texto(x+15,76,'R$','#ffffff',7);texto(x+15,88,'10,00','#fff2a8',8);texto(x+15,102,'MAKE','#ffd0e8',5);caixa(x+13,148,4,40,1,P.preto,{base:3});}
// tampo da mesa em perspectiva: poligono com veios
function mesa(q){const ys=q.map(p=>p[1]),xs=q.map(p=>p[0]);const dentro=(x,y)=>{let s=0;for(let i=0;i<q.length;i++){const[a,b]=q[i],[c,d]=q[(i+1)%q.length];const v=(c-a)*(y-b)-(d-b)*(x-a);if(v===0)continue;if(s&&Math.sign(v)!==s)return false;s=Math.sign(v);}return true;};
  tela(Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),(x,y,px,py)=>{if(!dentro(x,y))return null;const veio=Math.sin((y+x*.22)*.9+Math.sin(x*.07)*3);return tom(P.ruivo,2.7+(veio>.8?-.7:veio<-.9?.5:0)+ruido(px>>3,py)*.3+(!dentro(x,y-2)?1.4:0),px,py);});}
function prato(x,y,rx){sombra(x+2,y+3,rx+3,rx*.55);elip(x,y,rx,rx*.48,P.branco,{base:3.4});elip(x,y-1,rx*.72,rx*.32,P.branco,{base:3,contorno:false});}
function colher(x,y,ang,s){const c=Math.cos(ang),n=Math.sin(ang);tubo([[x,y],[x+c*26*s,y+n*26*s]],[1.4*s,2.4*s],P.branco,{base:2.4});elip(x-c*6*s,y-n*6*s,6*s,4.4*s,P.branco,{base:2.8,forca:3});elip(x-c*6*s-1,y-n*6*s-1,3*s,2*s,P.branco,{base:4,contorno:false});}
const CONF=['#e8372c','#2c94cc','#ffd04a','#3c8650','#ff9a20'];
function canudo(x0,y0,x1,y1,s){tubo([[x0,y0],[x1,y1]],3*s,P.creme,{base:2.2});for(let i=1;i<6;i++){const u=i/6,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u;sobr(x-3*s,y+1.4*s,x,y,x+3*s,y-1.4*s,.5*s,.5*s,rgb(P.choco[3]));}}
// tigela com banana, leite condensado, confete e canudinho
function tigela(x,y,r){prato(x,y+r*.72,r*(r>50?1.05:1.45));
  forma(x-r,y,x+r,y+r*.8,(a,b)=>{const u=(a-x)/r,v=(b-y)/(r*.78);return u*u+v*v<=1?[u*.8,v*.6]:null;},P.branco,{base:3});
  for(let i=0;i<26;i++){const a=(i*2.4)%3.1,k=.55+ruido(i,3)*.4;elip(x+Math.cos(a)*r*k*1.05,y+Math.sin(a)*r*k*.62+r*.05,r*.075,r*.065,P.branco,{base:3,contorno:false});pt(x+Math.cos(a)*r*k*1.05-r*.05,y+Math.sin(a)*r*k*.62+r*.01,CONF[i%5],r*.11,r*.09);}
  elip(x,y,r,r*.42,P.creme,{base:3.2,forca:1.6});
  for(let i=0;i<9;i++){const u=i/8,bx=x-r*.55+u*r*1.15,by=y-r*.28+Math.sin(u*3.1)*r*.1+(i%2)*r*.08;elip(bx,by,r*.19,r*.15,P.creme,{base:3.9});for(let k=0;k<3;k++)pt(bx+Math.cos(k*2.1)*r*.05,by+Math.sin(k*2.1)*r*.04,rgb(P.creme[2]),r*.03,r*.03);}
  sobr(x-r*.8,y+r*.1,x-r*.1,y+r*.34,x+r*.75,y+r*.04,r*.07,r*.05,rgb(P.creme[5]));
  for(const[a,l]of[[-.5,.26],[.15,.4],[.6,.22]])tubo([[x+r*a,y+r*.3],[x+r*a,y+r*(.3+l)]],[r*.05,r*.075],P.creme,{base:3});
  canudo(x+r*.48,y-r*.1,x+r*.8,y-r*1.05,r/26);}
function copoChoco(x,y,s){prato(x,y+22*s,26*s);forma(x-14*s,y-6*s,x+14*s,y+22*s,(a,b)=>{const w=14*s-(b-y+6*s)*.14;return Math.abs(a-x)<w?[(a-x)/w*.9,0]:null;},P.roxo,{base:3});caixa(x-11*s,y+3*s,22*s,8*s,2,P.branco,{base:3.6,chato:true});texto(x,y+7*s,'AÇAÍ','#3e1c5e',5*s);
  elip(x,y-6*s,14*s,6*s,P.creme,{base:3.6});sobr(x-10*s,y-7*s,x-2*s,y-2*s,x+9*s,y-8*s,1.8*s,1*s,rgb(P.choco[2]));sobr(x-6*s,y-10*s,x+3*s,y-6*s,x+11*s,y-5*s,1.2*s,1*s,rgb(P.choco[2]));canudo(x+5*s,y-7*s,x+11*s,y-28*s,s*.8);colher(x+20*s,y+22*s,-.35,s*.55);}
function cafezinho(x,y,s){forma(x-8*s,y,x+8*s,y+12*s,(a,b)=>Math.abs(a-x)<8*s-(b-y)*.18?[(a-x)/(8*s),0]:null,P.preto,{base:3});elip(x,y,8*s,3.6*s,P.branco,{base:3.4});elip(x,y,6*s,2.4*s,P.choco,{base:2,contorno:false});}
function cardapio(x,y,w,h){caixa(x,y,w,h,2,P.roxo,{base:1.8,chato:true});for(let i=0;i<4;i++)for(let j=0;j<Math.floor(h/10);j++){const a=x+3+i*(w-6)/4,b=y+3+j*10;caixa(a,b,(w-6)/4-2,7,1,(i+j)%2?P.verde:(i*j)%3?P.rosa:P.branco,{base:3.4,chato:true});pt(a+2,b+2,'#12080c',(w-6)/4-7,1);}}
function celular(x,y){caixa(x,y,30,50,5,P.preto,{base:2});pt(x+5,y+6,'#6c6a8c',1.5,26);pt(x+12,y+4,'#302a48',7,1.5);}
// ---- pessoas ----
function rabo(x,hy,s,lado){tubo([[x+lado*6*s,hy-18*s],[x+lado*22*s,hy-10*s],[x+lado*21*s,hy+22*s]],[8*s,8*s,2.5*s],P.cabelo,{forca:2.6});}
function mulher(t,x,y,s,o={}){const hy=y;rabo(x,hy,s,-1);figurante(x,y,'ela',{s,tempo:t,blink:(t%3.4)<.13?1:0,olhar:o.olhar||0,vira:o.vira||0,maos:o.maos,semSombra:true});
  sorriso(x+(o.vira||0),hy+12*s,7*s,(o.abre||0)*6*s,s*.75);sobr(x-14*s,hy-9*s,x,hy-24*s,x+14*s,hy-11*s,1,1,rgb(P.cabelo[4]));}
function relogio(x,y,s){caixa(x-6*s,y-7*s,12*s,14*s,3,P.branco,{base:3});caixa(x-4*s,y-5*s,8*s,10*s,2,P.azulc,{base:3.6,chato:true});}
function menina(t,x,y,s,o={}){rabo(x,y,s,1);figurante(x,y,'menina',{s,tempo:t,blink:(t%2.9)<.13?1:0,olhar:o.olhar||0,maos:o.maos,semSombra:true});
  const v=o.fala||0;if(v>.18)elip(x,y+12*s,3.4*s,1+v*4*s,P.boca);else sorriso(x,y+12*s,6*s,0,s*.7);for(const d of [-1,1])pt(x+d*9*s-2,y+6*s,'#d8707c',4,1.5);}
// mao fazendo "ok": argola e tres dedos levantados
function ok(h,s){const[x,y]=h;elip(x,y,7*s,8*s,P.clara,{base:2.8});for(const[a,l]of[[0,17],[5,16],[9,12]])tubo([[x+a*s,y-3*s],[x+(a+3)*s,y-l*s]],[2.4*s,2*s],P.clara,{base:2.8});
  const q=[];for(let i=0;i<=14;i++){const a=i/14*6.283;q.push([x-8*s+Math.cos(a)*5*s,y-3*s+Math.sin(a)*5*s]);}tubo(q,2.2*s,P.clara,{base:2.8});}
// Alcides de polo vinho, corrente e bermuda florida, segurando o celular (a selfie)
function selfie(t,x,y,s,o){const m=P.mostarda,j=P.jeans;P.mostarda=P.vinho;P.jeans=P.azulc;
  const v=voz(t);_alc(t,t,x,y,s,{empe:true,blink:(t%3.1)<.13?1:0,lx:o.lx||0,ly:0,medo:0,baixa:0,tx:o.tx||0,boca:v>.2?v:0,maos:[[x-46*s,y+196*s],o.mao]});
  P.mostarda=m;P.jeans=j;const Q=n=>n*s;
  caixa(x-Q(19),y+Q(54),Q(38),Q(50),Q(8),P.vinho,{base:2.7,contorno:false});caixa(x-Q(30),y+Q(108),Q(60),Q(34),Q(10),P.vinho,{base:2.2,contorno:false});
  for(const d of [-1,1]){forma(x-Q(30),y+Q(40),x+Q(30),y+Q(66),(a,b)=>{const u=(a-x)*d,v_=b-y-Q(44);return v_>0&&v_<Q(18)&&u>v_*.5&&u<Q(26)-v_*.3?[d*.3,-.3]:null;},P.vinho,{base:3.4});sobr(x+d*Q(25),y+Q(46),x+d*Q(17),y+Q(58),x+d*Q(9),y+Q(62),Q(.8),Q(.8),rgb(P.branco[4]));}
  sobr(x-Q(18),y+Q(52),x,y+Q(132),x+Q(18),y+Q(52),Q(1.3),Q(1.3),'#e8e4d8');
  for(const[a,b]of[[-30,168],[-14,182],[-30,190],[20,172],[34,186],[16,192]]){const fx=x+Q(a),fy=y+Q(b);for(const[c,d]of[[-3,0],[3,0],[0,-3],[0,3]])pt(fx+c*s,fy+d*s,'#ffffff',1.6,1.6);pt(fx,fy,'#e8e4ff',1.6,1.6);}}
// ---- cenas ----
function cenaDoce(t,k){tela(0,0,180,320,(x,y,px,py)=>tom(P.ruivo,2.4+(Math.sin((y+x*.6)*.25+Math.sin(x*.05)*3)>.8?-.7:0)+ruido(px>>4,py)*.3-Math.hypot((x-90)/200,(y-160)/250),px,py));
  cardapio(104,2,90,60);cafezinho(126,30,1.5);caixa(-2,-6,44,42,18,P.clara,{base:2.4});
  for(let i=0;i<4;i++)tubo([[16+i*8,18],[34+i*10,44+i*3]],5,P.clara,{base:2.8});
  sombra(94,262,92,44);caixa(8,196,164,106,26,P.cerca,{base:2.6});caixa(16,204,148,90,20,P.cerca,{base:3.2,contorno:false});tigela(90,150,70);colher(146,262,1.9,2.4);return[90,170,1.12+.1*suave(k/1.3)];}
function cenaSelfie(t,o={}){const segundo=t>11;const pan=segundo?-6:0;rua(t,{pan,poste:104+pan,garcom:[segundo?44:150,72]});
  // mesa atras e quem esta sentado nela
  mulher(t,96+pan,86,.92,{maos:[[78,170],[118+Math.sin(t*5)*3,168+Math.cos(t*5)*2]],olhar:.7,vira:2,abre:segundo?.5:.2});
  menina(t,148,68,.78,{maos:[[136,138],[164,140]],olhar:0});
  mesa([[70,141],[190,124],[190,262],[92,226]]);cardapio(118,164,50,40);tigela(110,166,17);tigela(160,150,14);cafezinho(138,188,.9);prato(166,214,22);colher(160,214,.2,.8);
  // pernas: coxa para a direita e canela descendo
  sombra(100,318,80,12);caixa(118,268,64,8,2,P.choco,{base:2.4});caixa(170,272,8,48,2,P.choco,{base:2.4});
  tubo([[62,292],[132,276]],[19,16],P.azulc,{base:2.6});tubo([[132,280],[142,336]],[12,9],P.pele);
  for(const[a,b]of[[84,286],[104,292],[122,278],[96,276]])for(const[c,d]of[[-3,0],[3,0],[0,-3],[0,3]])pt(a+c,b+d,'#ffffff',1.6,1.6);
  const desloc=segundo?[[15.2,150,196],[15.5,12,214],[16,132,236],[16.6,140,240],[17,122,212],[18.6,130,218],[19.2,124,210],[19.6,150,150],[20.4,160,160]]
    :[[1.6,150,190],[2,40,218],[2.5,140,232],[3,120,204],[3.5,126,216],[4,30,226],[4.3,130,206],[4.6,40,230],[5,136,236],[5.7,142,238],[6,124,214],[6.6,112,206],[7,116,212],[7.5,108,204],[8.4,128,214]];
  const mao=chave(t,desloc),vira=segundo?suave((t-19.2)/.4):suave((t-7.25)/.35);
  const bx=Math.sin(t*2.3)*1.5,by=Math.sin(t*3.1)*1.2;
  selfie(t,56+bx,122+by,1,{mao,lx:vira,tx:vira*6});
  // braco que segura o celular sai do quadro
  tubo([[22+bx,196+by],[2,250],[-12,306]],[15,12,10],P.vinho);tubo([[3,244],[-14,300]],[10,9],P.pele);
  return[90+Math.sin(t*1.7)*2,176+Math.sin(t*2.4)*2,1.05+.03*Math.sin(t*.9)];}
function cenaMenina(t){rua(t,{pan:14,poste:74,garcom:[152,72]});
  const sob=Math.sin(t*7)*2;
  menina(t,112,104,1.08,{maos:[[92,214],[148,120+sob]],fala:voz(t)});ok([148,118+sob],1.05);
  mulher(t,12,114,1.05,{maos:[[0,226],[52,196+Math.sin(t*3)]],olhar:1,vira:5,abre:.5});
  mesa([[-10,188],[190,180],[190,330],[-10,330]]);cardapio(70,238,108,60);
  tigela(64,218,24);copoChoco(142,198,1.05);cafezinho(96,240,1.05);colher(44,262,-1.1,1.2);tigela(66,296,30);
  tubo([[28,170],[42,188]],[8,6],P.preto);tubo([[42,188],[56,194+Math.sin(t*3)]],[5,4],P.clara);maoDir([56,194+Math.sin(t*3)],[34,176],6.5,-1,P.clara);cafezinho(62,188+Math.sin(t*3),.7);sobr(66,196,68,206,66,214,.8,.8,rgb(P.creme[5]));
  return[92,190,1.05+.06*suave((t-8.4)/2.8)];}
function cenaEla(t){rua(t,{pan:-22,poste:150,semMoto:true,garcom:[158,72]});faixa(15);
  const olha=t>13.3&&t<14.1,m=Math.sin(t*6)*3;
  mulher(t,100,106,1.3,{maos:[[118,250],[146+m,198]],olhar:olha?0:.8,vira:olha?0:4,abre:olha?.4:t>13.9?1:.6});
  mesa([[-10,222],[104,210],[190,186],[190,330],[-10,330]]);
  prato(170,226,30);tigela(158,204,24);colher(120,278,-.75,1.5);cardapio(138,244,50,50);celular(48,262);tigela(166,300,28);
  maoDir([146+m,198],[112,204],9,1,P.clara);relogio(122,205,1.3);canudo(150+m,196,156+m,176,1);
  tubo([[-14,236],[10,280],[26,330]],[12,16,17],P.vinho);
  return[92+Math.sin(t*1.9)*3,182,1.08+.08*suave((t-11.6)/3)];}
function icone(){const b='#ffffff';for(const[x,y,w,h]of[[78,146,24,2],[78,168,24,2],[76,148,2,20],[102,148,2,20]])pt(x,y,b,w,h);const q=[];for(let i=0;i<=20;i++){const a=i/20*6.283;q.push([90+Math.cos(a)*6,158+Math.sin(a)*6]);}for(let i=0;i<20;i++)sobr(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2,q[i+1][0],q[i+1][1],.9,.9,b);pt(97,150,b,3,3);}
const CORTES=[1.35,8.15,11.4,15.0];
function borrao(px){const src=buf.slice(),n=6;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;let r=0,g_=0,b=0;for(let k=0;k<n;k++){const j=(y*W+Math.max(0,Math.min(W-1,x+Math.round((k/(n-1)-.5)*px))))*4;r+=src[j];g_+=src[j+1];b+=src[j+2];}buf[i]=r/n;buf[i+1]=g_/n;buf[i+2]=b/n;}}
window.render=t=>{const u=Math.min(t,20.45);const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  let cam=u<1.35?cenaDoce(u,u):u<8.15?cenaSelfie(u):u<11.4?cenaMenina(u):u<15?cenaEla(u):cenaSelfie(u);
  acabamento(u);esc();const d=Math.min(...CORTES.map(c=>Math.abs(u-c)));if(d<.2)borrao((1-d/.2)*46*S);
  if(t>20.45){const a=suave((t-20.45)/.35)*.78;for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}icone();}
  g.putImageData(im,0,0);const[cx,cy,z]=cam;const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));
  // o icone final fica no centro do quadro
  g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
