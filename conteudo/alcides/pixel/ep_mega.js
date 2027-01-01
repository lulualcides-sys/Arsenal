// usa: bichos.js
// Brisa: a Mega da Virada. Layout limpo: fundo desfocado e cada personagem no seu espaco.
let BOCA,FALAS;
window.init=d=>{T=d.t;BOCA=d.boca;FALAS=d.falas;return d.fim};
Object.assign(ELENCO,{
 velha:{pele:'velho',roupa:'rosa',calca:'roxo',rx:17,ry:18,corpo:19,baixo:10,cab:'coque',cor:'branco',oculos:true,brinco:true,boca:'reta'},
 primo:{pele:'pele',roupa:'verde',calca:'jeans',rx:18,ry:19,corpo:20,cab:'bone',cor:'vermelho',boca:'torta'},
 ex:{pele:'clara',roupa:'vermelho',calca:'preto',rx:15,ry:19,corpo:14,cab:'cachos',cor:'preto',brinco:true,boca:'fina'},
 gerente:{pele:'clara',roupa:'farda',calca:'farda',rx:15,ry:22,corpo:16,cab:'lado',cor:'ruivo',gravata:true,oculos:true,boca:'torta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function escurece(a){for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}}
const voz=(t,q)=>FALAS.some(f=>(f[2]===q||f[2]==='todos')&&t>=f[0]&&t<f[1])?Math.max(.15,BOCA[Math.round(t*15)]||0):0;
function al(t,x,y,s,o={}){const v=voz(t,'alcides'),lento=o.acordado?0:.42;
  alcides(t,t,x,y,s,Object.assign({empe:true,blink:(t%2.7)<.16?1:lento,lx:0,ly:0,medo:0,baixa:0,boca:v},o));
  if(!o.acordado)for(const d of [-1,1])sobr(x+d*8*s,y+10*s,x+d*15*s,y+13*s,x+d*23*s,y+10*s,.7*s,.7*s,'#c4485a');}
function polegar(h,s,r=P.pele){const[x,y]=h;tubo([[x+5*s,y+4*s],[x-1*s,y],[x-7*s,y-3*s]],[4*s,3.4*s,2.6*s],r);}
// ---- gente com acessorios; (x,pe) = onde pisa ----
function gente(t,nome,x,pe,s,o={}){const c=ELENCO[nome],y=pe-130*s,v=voz(t,nome),pulo=v?Math.round(v*3):0;
  const hy=y+((c.baixo||0)-(c.alto||0))*s-pulo,Q=n=>n*s,rx=Q(c.rx),ry=Q(c.ry);
  if(nome==='surfista'){const px=x+Q(34);forma(px-Q(13),pe-Q(190),px+Q(13),pe,(a,b)=>{const u=(a-px)/Q(12),w=(b-(pe-Q(95)))/Q(95);return u*u+w*w<=1?[u,w*.3]:null;},P.laranja,{base:3});sobr(px,pe-Q(180),px,pe-Q(95),px,pe-Q(10),Q(1.4),Q(1.4),'#fff2a8');}
  if(nome==='noiva')forma(x-Q(28),hy-Q(24),x+Q(28),hy+Q(62),(a,b)=>{const w=Q(16)+(b-hy+Q(24))*.16;return Math.abs(a-x)<w?[(a-x)/w*.9,0]:null;},P.branco,{base:3.6});
  const maos=o.maos||[[x-Q(c.corpo+6),y+Q(62)],[x+Q(c.corpo+6),y+Q(62)]];
  window.FALA=v?{quem:nome,v}:null;figurante(x,y,nome,Object.assign({s,empe:true,tempo:t,blink:((t+x*.07)%3)<.13?1:0},o,{maos}));window.FALA=null;
  if(nome==='noiva'){forma(x-Q(36),y+Q(76),x+Q(36),pe,(a,b)=>{const w=Q(15)+(b-y-Q(76))*.38;return Math.abs(a-x)<w?[(a-x)/w*.9,0]:null;},P.branco,{base:3.2});for(const a of [-7,0,7])elip(x+Q(a),y+Q(60)-pulo,Q(5),Q(5),a?P.rosa:P.vermelho,{base:3.6});polegar([x-Q(6),y+Q(62)-pulo],s*.9);polegar([x+Q(6),y+Q(62)-pulo],s*.9);
    elip(x,hy-ry-Q(2),Q(13),Q(4),P.branco,{base:4.2});}
  if(nome==='motoboy'){forma(x-rx-Q(6),hy-ry-Q(10),x+rx+Q(6),hy-Q(6),(a,b)=>{const u=(a-x)/(rx+Q(5)),w=(b-(hy-Q(6)))/(ry+Q(3));return u*u+w*w<=1?[u,w]:null;},P.vermelho,{base:3});caixa(x-rx-Q(2),hy-Q(14),(rx+Q(2))*2,Q(6),Q(3),P.preto,{base:3});pt(x-Q(10),hy-ry-Q(2),'#ffffff',Q(5),Q(3));for(const d of [-1,1])caixa(x+d*(rx+Q(2))-Q(3),hy-Q(10),Q(6),Q(20),Q(3),P.vermelho,{base:2.4});}
  if(nome==='palhaco'){for(const d of [-1,1])for(const[a,b,r]of[[19,-8,9],[22,6,8],[13,-19,8]])elip(x+d*Q(a),hy+Q(b),Q(r),Q(r),b<-10?P.azulc:d<0?P.verde:P.rosa,{base:3.2});elip(x,hy+Q(5),Q(6.4),Q(6.4),P.vermelho,{base:3.6});pt(x-Q(3),hy+Q(2),'#ffc0c8',Q(2),Q(2));for(const d of [-1,1])elip(x+d*Q(5),y+Q(40),Q(5),Q(5),P.azulc,{base:3.6});}
  if(nome==='pirata'){sobr(x-rx,hy-Q(12),x,hy-Q(8),x+rx*.9,hy+Q(3),Q(1.2),Q(1.2),'#0a0408');elip(x+rx*.42,hy-Q(2),Q(7),Q(6.4),P.preto,{base:2});caixa(x-rx*1.15,hy-ry-Q(2),rx*2.3,Q(9),Q(3),P.preto,{base:3});elip(x,hy-ry-Q(5),rx*.8,Q(9),P.preto,{base:3});elip(x,hy-ry-Q(5),Q(3.6),Q(3.6),P.branco,{base:4});}
  if(nome==='velha'&&o.bengala){const m=maos[1];tubo([[m[0],m[1]-pulo],[m[0]+Q(3),pe]],Q(2.4),P.ruivo,{base:3});polegar([m[0],m[1]-pulo],s,P.velho);}
  return{hy,maos};}
function coruja(t,x,y,s,o={}){const Q=v=>v*s,v=voz(t,'coruja');
  elip(x,y,Q(34),Q(40),P.ruivo,{base:2.4});elip(x,y+Q(10),Q(22),Q(27),P.velho,{base:3.4});for(let i=0;i<3;i++)for(let j=-1;j<=1;j++)sobr(x+j*Q(11)-Q(4),y+Q(6+i*9),x+j*Q(11),y+Q(10+i*9),x+j*Q(11)+Q(4),y+Q(6+i*9),.6,.6,'#866570');
  for(const d of [-1,1]){forma(x+d*Q(24)-Q(9),y-Q(52),x+d*Q(24)+Q(9),y-Q(28),(a,b)=>Math.abs(a-x-d*Q(26))<(b-y+Q(52))*.45?[d*.4,-.3]:null,P.ruivo,{base:3});
    const ex=x+d*Q(13),ey=y-Q(17);elip(ex,ey,Q(13),Q(13),P.branco,{base:3.4});olho(ex,ey,Q(9),Q((t%3.2)<.13?1:9),0,0,0,P.preto);
    const q=[];for(let i=0;i<=16;i++){const a=i/16*6.283;q.push([ex+Math.cos(a)*Q(14),ey+Math.sin(a)*Q(14)]);}for(let i=0;i<16;i++)sobr(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2,q[i+1][0],q[i+1][1],.8,.8,'#f2c230');
    sobr(ex-d*Q(10),ey-Q(13),ex,ey-Q(17),ex+d*Q(11),ey-Q(19),Q(2),Q(1),'#2a1408');
    tubo([[x+d*Q(30),y-Q(4)],[x+d*Q(40),y+Q(16)],o.mao&&d>0?o.mao:[x+d*Q(26),y+Q(30)]],[Q(9),Q(7),Q(4)],P.ruivo,{base:2.6});}
  sobr(x-Q(2),y-Q(17),x,y-Q(20),x+Q(2),y-Q(17),.8,.8,'#f2c230');const ab=v*Q(7);forma(x-Q(6),y-Q(6),x+Q(6),y+Q(4),(a,b)=>Math.abs(a-x)<(y+Q(4)-b)*.6?[0,-.3]:null,P.ouro,{base:3.6});
  if(ab>.4)forma(x-Q(4),y+Q(3),x+Q(4),y+Q(5)+ab,(a,b)=>Math.abs(a-x)<(y+Q(5)+ab-b)*.6?[0,.4]:null,P.laranja,{base:2.6});
  if(o.mao){const[mx,my]=o.mao;caixa(mx-Q(5),my-Q(12),Q(10),Q(9),2,P.ruivo,{base:2.4});caixa(mx-Q(9),my-Q(4),Q(18),Q(8),2,P.preto,{base:3});polegar(o.mao,s,P.velho);}}
function desfoca(r){for(const[dx,dy]of[[1,0],[0,1]]){const src=buf.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){let a=0,b=0,c_=0;for(let k=-r;k<=r;k++){const j=(Math.max(0,Math.min(H-1,y+dy*k))*W+Math.max(0,Math.min(W-1,x+dx*k)))*4;a+=src[j];b+=src[j+1];c_+=src[j+2];}const i=(y*W+x)*4,n=2*r+1;buf[i]=a/n;buf[i+1]=b/n;buf[i+2]=c_/n;}}}
// ---- cenarios em camadas: detalhe nas bordas e no alto, centro limpo, fundo levemente desfocado ----
function luzes(t){sobr(-5,44,90,62,185,44,.6,.6,rgb(P.preto[2]));for(let i=0;i<9;i++){const x=10+i*20,u=(x+5)/190,y=44+72*u*(1-u)+3;elip(x,y,2.6,3.4,P.ouro,{base:4.4,contorno:false});luz(x,y,13,'#9a7020',.45+.05*Math.sin(t*2+i));}}
function degrade(y0,y1,cores){const c_=cores.map(hex);tela(0,y0,180,y1,(x,y,px,py)=>{const v=(y-y0)/(y1-y0)*(c_.length-1)+(B[py&3][px&3]/16-.5)*.35,i=Math.max(0,Math.min(c_.length-2,Math.floor(v)));return mix(c_[i],c_[i+1],lim(v-i));});}
const lim=u=>Math.max(0,Math.min(1,u));
// piso de tabuas (ou ladrilho) em perspectiva
function piso(hz,ramp,o={}){tela(0,hz,180,320,(x,y,px,py)=>{const d=y-hz,lin=Math.floor(Math.pow(d,.78)/4.5),xx=(x-90)/(1+d/55);
  const junta=Math.floor(Math.pow(d+1,.78)/4.5)!==lin,col=Math.floor((xx+(o.xadrez?0:lin*23))/(o.xadrez?13:34));
  let v=o.xadrez?((col+lin)&1?3.5:2.2):2.9+ruido(col,lin)*.9-(junta||Math.abs(((xx+lin*23)%34+34)%34)<.5?1.4:0);
  v+=Math.max(0,1-Math.hypot((x-90)/80,(y-hz-60)/50))*.8-d/300;return tom(ramp,v,px,py);});caixa(-4,hz-3,188,5,1,ramp,{base:1.6,chato:true});}
function paredeListrada(hz,ramp,v){tela(0,0,180,hz,(x,y,px,py)=>{const f_=((x%18)+18)%18;return tom(ramp,v+(f_<9?.25:-.15)+(f_<.8?.6:0)-Math.hypot((x-90)/200,(y-110)/230)*1.5,px,py);});}
function quadroP(x,y,w,h,ceuC,morro){caixa(x,y,w,h,2,P.ouro,{base:3});caixa(x+3,y+3,w-6,h-6,1,P.azulc,{base:ceuC,chato:true});elip(x+w*.68,y+h*.34,3,3,P.ouro,{base:4.6,contorno:false});forma(x+3,y+h*.5,x+w-3,y+h-3,(a,b)=>b>y+h*.62+Math.sin((a-x)/w*6)*h*.1?[(a-x-w/2)/w,-.3]:null,P.verde,{base:morro,contorno:false});}
function vaso(x,y,s){for(let i=0;i<11;i++){const a=-3.1+i*.3,l=(24+(i*7)%13)*s;sobr(x,y,x+Math.cos(a)*l*.5,y+Math.sin(a)*l*1.4,x+Math.cos(a)*l,y+Math.sin(a)*l*.8,2.6*s,.4,rgb(P.verde[2+i%3]));}forma(x-10*s,y-2,x+10*s,y+20*s,(a,b)=>Math.abs(a-x)<10*s-(b-y)*.18?[(a-x)/(10*s),0]:null,P.laranja,{base:2.6});}
function sala(t,hz=236){paredeListrada(hz,P.parede,3.3);caixa(-4,hz-40,188,40,1,P.parede,{base:1.9,chato:true});caixa(-4,hz-42,188,4,1,P.velho,{base:2.8,chato:true});
  quadroP(10,64,44,34,3.6,3);quadroP(130,72,38,30,2.4,2);
  // luminaria de piso
  caixa(163,hz-96,3,96,1,P.preto,{base:3});forma(150,hz-118,180,hz-96,(a,b)=>Math.abs(a-165)<7+(b-hz+118)*.38?[(a-165)/16,-.2]:null,P.ouro,{base:3.8});luz(165,hz-92,44,'#a87828',.55);
  vaso(12,hz-14,1.1);piso(hz,P.ruivo);
  desfoca(S);}
function predio(x,w,h,base,ramp,v,semente){caixa(x,base-h,w,h+4,2,ramp,{base:v,chato:true});for(let ky=base-h+7;ky<base-8;ky+=11)for(let kx=x+4;kx<x+w-5;kx+=9){const r=ruido(Math.round(kx)+semente,Math.round(ky));pt(kx,ky,r>.55?'#ffd878':'#2a1848',4,5);}}
function festa(t,hz=236,semBaloes){degrade(0,hz,['#140a32','#2a1458','#52206e','#8c3478','#d0607a']);
  for(let i=0;i<40;i++){const x=(i*73.7)%180,y=(i*29.3)%(hz*.5);if((((t*2)|0)+i)%5)pt(x,y,'#fff6d0',.7,.7);}
  lua(150,66,11);
  for(let i=0;i<6;i++)predio(i*33-8,28,34+(i*37)%46,hz,P.teto,2.2+(i%2)*.5,i);
  piso(hz,P.roxo);desfoca(S);
  // varal de bandeirinhas e baloes nas bordas
  luzes(t);for(let i=0;i<13;i++){const x=i*15,u=(x+5)/190,y=22+64*u*(1-u),c_=[P.vermelho,P.ouro,P.azulc,P.verde,P.rosa][i%5];forma(x,y,x+12,y+13,(a,b)=>Math.abs(a-x-6)<(y+13-b)*.46?[0,-.2]:null,c_,{base:3.4});}
  if(!semBaloes)for(const[x,y,c_,f_]of[[9,120,P.vermelho,0],[20,146,P.azulc,2],[171,126,P.ouro,1],[160,152,P.rosa,3]]){const yy=y+Math.sin(t*1.6+f_)*3;sobr(x,yy+13,x+3,yy+34,x-1,yy+58,.35,.35,rgb(P.branco[2]));elip(x,yy,9,12,c_,{base:3,forca:2.6});pt(x-4,yy-6,'#ffffff',2,3);}}
function confete(t){for(let i=0;i<26;i++){const v=(t*.35+ruido(i,9))%1;pt(ruido(i,8)*180,45+v*270,['#ff5c8a','#ffd04a','#56d8ff','#8fd090'][i%4],1.6,2.4);}}
function loterica(t,semCartaz,hz=240){tela(0,0,180,hz,(x,y,px,py)=>{const junta=((x%20)+20)%20<.8||y%14<.8;return tom(P.azulc,(junta?2.4:3.5)-Math.hypot((x-90)/210,(y-100)/240)*1.6,px,py);});
  caixa(-4,34,188,20,1,P.verde,{base:2,chato:true});for(let i=0;i<8;i++)caixa(-4+i*25,54,23,9,4,i%2?P.branco:P.verde,{base:3.4});
  // prateleira com cofrinho e trofeu nas laterais
  for(const x of [4,140]){caixa(x,150,36,4,1,P.ruivo,{base:3});}elip(22,140,11,9,P.rosa,{base:3});elip(31,140,3,3.4,P.rosa,{base:3.6});pt(20,130,'#12080c',5,1.5);for(const d of [-1,1])caixa(22+d*6-2,147,4,4,1,P.rosa,{base:2});
  forma(150,130,166,144,(a,b)=>Math.abs(a-158)<8-(b-130)*.35?[(a-158)/9,0]:null,P.ouro,{base:3.6});caixa(156,143,4,5,0,P.ouro,{base:2.6});caixa(151,147,14,3,1,P.ouro,{base:3});
  piso(hz,P.velho,{xadrez:true});desfoca(S);
  caixa(40,30,100,26,5,P.ouro,{base:3});caixa(43,33,94,20,3,P.verde,{base:2.6});texto(90,43.5,'LOTÉRICA','#ffffff',12);
  if(semCartaz)return;caixa(130,80,42,30,2,P.branco,{base:3.8,chato:true});texto(151,89,'HEXA','#12080c',7);texto(151,101,'2030','#90181c',7);}
function volante(x,y,s){caixa(x-15*s,y-20*s,30*s,40*s,2,P.branco,{base:4,chato:true});caixa(x-15*s,y-20*s,30*s,8*s,2,P.verde,{base:3.4,chato:true});for(let i=0;i<4;i++)for(let j=0;j<5;j++){const marcado=[0,6,11,13,18,19].includes(j*4+i);pt(x+(-12+i*7)*s,y+(-8+j*5.4)*s,marcado?'#12080c':'#c9b99a',4*s,3*s);}}
function bola(x,y,r,n){elip(x,y,r,r,P.verde,{base:3,forca:2.6});elip(x,y,r*.62,r*.62,P.branco,{base:4,contorno:false});texto(x,y+.5,n,'#12080c',r*.78);}
const NUMS=['05','15','35','49','54','59'];
// Alcides de pe, com o volante na mao
function comVolante(t,x,y,s,o={}){const h=[x+44*s,y+92*s];al(t,x,y,s,Object.assign({acordado:true,maos:[[x-34*s,y+130*s],h]},o));volante(h[0],h[1]-16*s,s);polegar(h,s);}
// um personagem sozinho, em pe, no centro
function so(t,nome,o={}){const y=305-130*1.22;const r=gente(t,nome,90,305,1.22,o.extra?o.extra(t,y):{});
  if(nome==='ex'){const hy=r.hy,ax=ELENCO.ex.rx*1.22*.42;for(const d of [-1,1])elip(90+d*ax,hy-2.4,7.4,6,P.preto,{base:2.2});sobr(90-ax+7,hy-3,90,hy-5,90+ax-7,hy-3,.9,.9,'#0a0408');for(const d of [-1,1])pt(90+d*ax-4,hy-5,'#ffffff',2,1.5);}
  return r;}
const corpo=(nome,bg,perto,o)=>(t,k,d)=>{bg(t);const r=so(t,nome,o);return perto?[90,r.hy+30,1.6+.12*suave(k/d)]:[90,176,1.08+.08*suave(k/d)];};
const ajoelhado=(t,y)=>({empe:false,maos:[[66,y+74],[118,y+56]]});
const velhaO={extra:(t,y)=>({bengala:true,maos:[[50,y+76],[132,y+68+Math.sin(t*5)*2]]})};
// seis em duas fileiras, sem ninguem encostando
const GRADE=[[34,178],[90,178],[146,178],[34,300],[90,300],[146,300]];
function turma(t,modo){const pula=i=>modo==='festa'?Math.round(Math.abs(Math.sin(t*7+i*1.7))*6):0;
  ['primo','ex','gerente','velha'].forEach((n,i)=>{const[x,pe]=GRADE[[0,1,2,3][i]],s=.6,y=pe-130*s-pula(i),br=modo==='festa'?{maos:[[x-22,y+8],[x+22,y+8]]}:{brava:true};gente(t,n,x,y+130*s,s,br);
    if(n==='ex'){const hy=y-0,ax=ELENCO.ex.rx*s*.42;for(const d of [-1,1])elip(x+d*ax,hy-1.2,3.8,3,P.preto,{base:2.2});}});
  {const[x,pe]=GRADE[4];bodeG(t,x,pe-pula(4),.66,{});if(modo==='serio'){caixa(x+12,pe-62,18,24,3,P.preto,{base:3});pt(x+15,pe-59,'#a0e4ff',12,6);for(let i=0;i<3;i++)for(let j=0;j<3;j++)pt(x+15+i*4.4,pe-50+j*4,'#d2d0de',2.6,2.4);}}
  {const[x,pe]=GRADE[5];et(t,x,pe-pula(5),.8,{brava:modo==='serio'});}}
function limusine(x,y,t){caixa(x-86,y-34,172,34,12,P.ouro,{base:2.8});caixa(x-70,y-56,128,26,10,P.ouro,{base:3.2});for(let i=0;i<4;i++)caixa(x-62+i*30,y-52,22,18,4,P.azulc,{base:2.4});
  for(const d of [-1,1]){elip(x+d*58,y,13,13,P.preto,{base:2});elip(x+d*58,y,6,6,P.branco,{base:3});}caixa(x-34,y-20,68,14,2,P.branco,{base:4,chato:true});texto(x,y-13,'CAPIVARA LIDERA','#12080c',5.4);}
function palmeira(x,base,h,t){tubo([[x,base],[x-3,base-h*.5],[x+1,base-h]],[4,3,2.4],P.ruivo,{base:2});for(let i=0;i<7;i++){const a=-3.3+i*.55,l=24,y=base-h;sobr(x+1,y,x+1+Math.cos(a)*l*.6,y+Math.sin(a)*l-6,x+1+Math.cos(a)*l+Math.sin(t+i),y+Math.sin(a)*l*.5+6,3,.5,rgb(P.verde[2+i%3]));}}
function rua(t){degrade(0,236,['#2a3a8c','#5a5cb0','#b478b0','#f29a86','#ffd690']);
  elip(44,152,20,20,P.ouro,{base:4.6,forca:.6,contorno:false});
  for(const[x,y,w]of[[20,76,26],[116,58,32],[70,104,20]]){const xx=(x+t*3)%220-20;for(const[a,b,r]of[[0,0,.34],[.28,-.08,.4],[.56,0,.3]])elip(xx+a*w,y+b*w,r*w,r*w*.62,P.branco,{base:4,forca:.8,contorno:false});}
  for(let i=0;i<7;i++)predio(i*29-10,25,30+(i*41)%52,214,P.roxo,2.6,i*3);
  for(let i=0;i<5;i++)predio(i*44-16,36,18+(i*29)%34,236,P.teto,2.4,i*7+2);
  tela(0,236,180,320,(x,y,px,py)=>{const d=y-236;return tom(d<20?P.velho:P.preto,(d<20?3.2-(((x-90)/(1+d/55)%22+22)%22<.8?1.2:0):2.6-d/200)+ruido(px>>2,py>>2)*.25,px,py);});
  caixa(-4,254,188,4,1,P.branco,{base:3,chato:true});for(let i=0;i<5;i++)caixa(i*44-((t*10)%44),288,24,5,1,P.ouro,{base:3.8,chato:true});
  palmeira(8,240,96,t);palmeira(172,240,112,t);desfoca(S);}
function comprovante(x,y,s){caixa(x-11*s,y-22*s,22*s,36*s,1,P.branco,{base:4,chato:true});texto(x,y-16*s,'PAGO','#1c6a30',6*s);for(let i=0;i<5;i++)pt(x-8*s,y+(-9+i*4.4)*s,'#6c6a8c',16*s,1.2*s);}
function balcao(x0,x1){caixa(x0,232,x1-x0,8,2,P.velho,{base:3.8});caixa(x0+3,238,x1-x0-6,90,3,P.ruivo,{base:2.4});for(let x=x0+12;x<x1-14;x+=24)caixa(x,248,18,56,2,P.ruivo,{base:2});}
const SHOTS=[
(t,k,d)=>{sala(t);comVolante(t,82,152,.78,{ly:k>d*.5?1:0,lx:k>d*.5?1:0});return[90,180,1.05+.12*suave(k/d)];},
(t,k,d)=>{festa(t);NUMS.forEach((n,i)=>{const q=(k-i*d*.12)/(d*.09);if(q>0){const r=22*(q<1?.4+.75*q:Math.max(1,1.15-(q-1)*.3));bola(48+(i%2)*84,104+Math.floor(i/2)*60,r,n);}});return[90,160,1];},
(t,k,d)=>{festa(t);confete(t);al(t,90,158,.9,{acordado:true,boca:Math.max(.6,voz(t,'alcides')),maos:[[34,150],[146,150]]});return[90,168,1.15+.2*suave(k/d)];},
(t,k,d)=>{sala(t);caixa(52,88,76,218,4,P.ruivo,{base:2});caixa(58,94,64,212,2,P.preto,{base:2});const y=305-130*1.1;gente(t,'primo',90,305,1.1,{maos:[[48,y+70],[136,y+30+Math.sin(t*9)*5]]});return[90,178,1+.1*suave(k/d)];},
corpo('primo',sala,true,{extra:(t,y)=>({maos:[[58,y+84],[122,y+84]]})}),
corpo('ex',festa,false),
corpo('ex',festa,true),
(t,k,d)=>{sala(t);al(t,90,140,.95,{acordado:true,lx:1,medo:.2});return[90,158,1.4+.15*suave(k/d)];},
corpo('ex',festa,true),
(t,k,d)=>{sala(t);const y=305-130*1.15+22;gente(t,'gerente',90,305+22,1.15,ajoelhado(t,y));caixa(108,y+30,16,15,3,P.branco,{base:3.6});elip(116,y+31,6.4,2.4,P.choco||P.cabelo,{base:2,contorno:false});polegar([116,y+50],1.15);return[90,182,1.1+.1*suave(k/d)];},
corpo('gerente',sala,true),
(t,k,d)=>{festa(t,150,true);const e=i=>suave((k-i*d*.16)/(d*.14)),vem=(i,x,lado)=>x+lado*(1-e(i))*110;
  gente(t,'velha',vem(0,46,-1),180,.64,{bengala:true});bodeG(t,vem(1,134,1),180,.72,{});galinha(t,vem(2,48,-1),292,1.05,{d:1});et(t,vem(3,134,1),294,1,{});return[90,170,1];},
corpo('velha',festa,false,velhaO),
(t,k,d)=>{festa(t);al(t,90,140,.95,{acordado:true,lx:-1});return[90,158,1.45+.15*suave(k/d)];},
corpo('velha',festa,true,velhaO),
(t,k,d)=>{festa(t);et(t,90,296,1.6,{fala:voz(t,'et')>0,maos:[[52,236],[140,222+Math.sin(t*6)*3]]});return[92,196,1.25+.15*suave(k/d)];},
(t,k,d)=>{festa(t);confete(t);caixa(38,262,104,10,2,P.ruivo,{base:3.4});for(const x of [46,128])caixa(x,270,6,40,1,P.ruivo,{base:2});al(t,90,98,.78,{acordado:true,boca:Math.max(.5,voz(t,'alcides')),maos:[[42,84+Math.sin(t*9)*5],[138,84-Math.sin(t*9)*5]]});return[90,170,1+.08*suave(k/d)];},
(t,k,d)=>{festa(t,150,true);confete(t);turma(t,'festa');return[90,178,1+.03*Math.exp(-((t*2.2)%1)*6)];},
(t,k,d)=>{const q=Math.min(2,Math.floor(k/d*3));rua(t);
  if(q===0){caixa(36,214,108,36,14,P.vermelho,{base:3});caixa(56,188,66,30,12,P.vermelho,{base:3.4});caixa(62,193,25,20,5,P.azulc,{base:3.6});caixa(92,193,25,20,5,P.azulc,{base:3.6});for(const x of [62,118]){elip(x,250,14,14,P.preto,{base:2});elip(x,250,6,6,P.branco,{base:3});}texto(90,130,'CARRO','#ffffff',20);}
  else if(q===1){caixa(46,182,88,72,3,P.creme||P.velho,{base:3.2});forma(34,132,146,184,(a,b)=>Math.abs(a-90)<(b-132)*1.12?[(a-90)/80,-.4]:null,P.vermelho);caixa(78,214,24,40,3,P.ruivo,{base:2.4});for(const x of [54,110])caixa(x,198,18,18,2,P.azulc,{base:3.6});texto(90,106,'CASA','#ffffff',20);}
  else{caixa(28,204,124,48,22,P.azulc,{base:3.2});caixa(36,198,108,16,8,P.azulc,{base:4});for(let x=44;x<140;x+=20)elip(x,232,5,5,P.ouro,{base:4});texto(90,130,'PISCINA','#ffffff',20);}
  caixa(68,266,44,22,3,P.branco,{base:4,chato:true});texto(90,277,'67x','#90181c',12);return[90,180,1+.06*((k/d*3)%1)];},
(t,k,d)=>{loterica(t);const e=suave(k/(d*.5));coruja(t,124,194,.95,{});balcao(72,176);comVolante(t,2+32*e,158,.62,{lx:1});return[90,180,1+.04*suave(k/d)];},
(t,k,d)=>{loterica(t,true);coruja(t,90,190,1.15,{});balcao(30,150);volante(132,214+Math.sin(t*2),.85);polegar([126,226],.9,P.velho);return[90,180,1.35+.2*suave(k/d)];},
(t,k,d)=>{loterica(t,true);al(t,90,140,.95,{acordado:true,medo:.5});return[90,160,1.4+.15*suave(k/d)];},
(t,k,d)=>{loterica(t,true);coruja(t,90,190,1.15,{});balcao(30,150);return[90,170,1.75+.2*suave(k/d)];},
(t,k,d)=>{loterica(t,true,150);turma(t,'serio');return[90,176,1+.05*suave(k/d)];},
(t,k,d)=>{rua(t);const x=-80+170*suave(k/(d*.75));capivara(t,x+4,226,.6,{coroa:true,maos:[[x-14,198],[x+22,198]]});limusine(x,252,t);return[90,190,1];},
(t,k,d)=>{rua(t);capivara(t,90,306,1.08,{coroa:true,maos:[[58,262],[130,232]]});comprovante(130,218,1.1);elip(130,232,8,7,P.ruivo,{base:2.4});return[92,190,1.15+.2*suave(k/d)];},
(t,k,d)=>{rua(t);const h=[122,112+Math.sin(t*10)*4];al(t,90,152,.9,{acordado:true,blink:.35,maos:[[46,274],h]});return[90,168,1.3+.15*suave(k/d)];},
(t,k,d)=>{if(k<d*.65){rua(t);capivara(t,90,306,1.08,{coroa:true});return[90,190,1.15];}
  loterica(t,true,150);turma(t,'serio');escurece(suave((k-d+.5)/.4));return[90,176,1.04+.06*suave((k-d*.65)/(d*.35))];}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
