// usa: bichos.js efeitos.js
// CEO de nada: o Alcides vira coach.
let BOCA,FALAS;
window.init=d=>{T=d.t;BOCA=d.boca;FALAS=d.falas;return d.fim};
Object.assign(ELENCO,{
 padeiro:{pele:'pele',roupa:'branco',calca:'jeans',rx:19,ry:20,corpo:23,cab:'careca',cor:'preto',bigode:true,boca:'reta'},
 mae:{pele:'clara',roupa:'rosa',calca:'roxo',rx:17,ry:19,corpo:19,cab:'coque',cor:'preto',brinco:true,boca:'reta'},
 serasa:{pele:'clara',roupa:'roxo',calca:'preto',rx:15,ry:19,corpo:15,cab:'lado',cor:'ruivo',fone:true,brinco:true,boca:'torta'},
 velha:{pele:'velho',roupa:'rosa',calca:'roxo',rx:17,ry:18,corpo:19,baixo:10,cab:'coque',cor:'branco',oculos:true,brinco:true,boca:'reta'},
 primo:{pele:'pele',roupa:'azulc',calca:'jeans',rx:18,ry:19,corpo:20,cab:'bone',cor:'vermelho',boca:'torta'},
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
  caixa(40,56,100,26,5,P.ouro,{base:3});caixa(43,59,94,20,3,P.verde,{base:2.6});texto(90,69.5,'LOTÉRICA','#ffffff',12);
  if(semCartaz)return;caixa(130,90,42,30,2,P.branco,{base:3.8,chato:true});texto(151,99,'HEXA','#12080c',7);texto(151,111,'2030','#90181c',7);}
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
  for(const[x,y,w]of[[16,112,24],[120,98,28],[66,128,18]]){const xx=(x+t*3)%220-20;for(const[a,b,r]of[[0,0,.34],[.28,-.08,.4],[.56,0,.3]])elip(xx+a*w,y+b*w,r*w,r*w*.62,P.branco,{base:4,forca:.8,contorno:false});}
  for(let i=0;i<7;i++)predio(i*29-10,25,30+(i*41)%52,214,P.roxo,2.6,i*3);
  for(let i=0;i<5;i++)predio(i*44-16,36,18+(i*29)%34,236,P.teto,2.4,i*7+2);
  tela(0,236,180,320,(x,y,px,py)=>{const d=y-236;return tom(d<20?P.velho:P.preto,(d<20?3.2-(((x-90)/(1+d/55)%22+22)%22<.8?1.2:0):2.6-d/200)+ruido(px>>2,py>>2)*.25,px,py);});
  caixa(-4,254,188,4,1,P.branco,{base:3,chato:true});for(let i=0;i<5;i++)caixa(i*44-((t*10)%44),288,24,5,1,P.ouro,{base:3.8,chato:true});
  palmeira(8,240,96,t);palmeira(172,240,112,t);desfoca(S);molhado(t,258,.42);fundoPronto(false);COR=['#6a48a8','#ffc088',.2];}
function comprovante(x,y,s){caixa(x-11*s,y-22*s,22*s,36*s,1,P.branco,{base:4,chato:true});texto(x,y-16*s,'PAGO','#1c6a30',6*s);for(let i=0;i<5;i++)pt(x-8*s,y+(-9+i*4.4)*s,'#6c6a8c',16*s,1.2*s);}
function balcao(x0,x1){caixa(x0,232,x1-x0,8,2,P.velho,{base:3.8});caixa(x0+3,238,x1-x0-6,90,3,P.ruivo,{base:2.4});for(let x=x0+12;x<x1-14;x+=24)caixa(x,248,18,56,2,P.ruivo,{base:2});}
function oc(x,hy,s){const ax=ELENCO.ex.rx*s*.42;for(const d of [-1,1])elip(x+d*ax,hy-2*s,6*s,5*s,P.preto,{base:2.2});sobr(x-ax+6*s,hy-3*s,x,hy-4*s,x+ax-6*s,hy-3*s,.8*s,.8*s,'#0a0408');}
function coracao(x,y,s){for(const d of [-1,1])elip(x+d*5*s,y-3*s,6*s,6*s,P.vermelho,{base:3.4});forma(x-11*s,y-2*s,x+11*s,y+11*s,(a,b)=>Math.abs(a-x)<(y+11*s-b)*.86?[(a-x)/(14*s),.1]:null,P.vermelho,{base:3.2,contorno:false});}
function loterica2(t){festa(t,150,true);}

// ---------- Alcides com boca que abre ----------
function alc(t,x,y,s,o={}){const v=o.mudo?0:voz(t,'alcides');y-=v>.2?2*s:0;
  alcides(t,t,x,y,s,Object.assign({empe:true,blink:((t+.8)%3.1)<.13?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0,semBoca:v>.1||o.feliz,fala:v},o));
  if(v>.1){const a=(2+v*6)*s;elip(x,y+31*s+a*.3,9*s,a,P.boca);pt(x-5*s,y+31*s+a*.3-a+1,'#f4ecd8',10*s,1.6*s);if(v>.35)elip(x,y+31*s+a*.75,5*s,a*.34,P.lingua,{contorno:false,base:3});}
  else if(o.feliz)sorriso(x,y+30*s,10*s,3*s,s);
}
function sofa(x,y,s,o={}){const Q=n=>n*s;sombra(x,y+Q(64),Q(64),Q(8));for(const d of [-1,1])caixa(x+d*Q(46)-Q(5),y+Q(54),Q(10),Q(12),2,P.ruivo,{base:2});caixa(x-Q(56),y-Q(16),Q(112),Q(62),Q(14),P.verde,{base:2.8});caixa(x-Q(50),y+Q(20),Q(100),Q(22),Q(7),P.verde,{base:3.8});caixa(x-Q(52),y+Q(36),Q(104),Q(22),Q(5),P.verde,{base:2.2});for(const d of [-1,1])caixa(x+d*Q(54)-Q(11),y+Q(6),Q(22),Q(50),Q(9),P.verde,{base:3.2});
  if(o.almofada!==false){caixa(x-Q(18),y-Q(8),Q(36),Q(30),Q(6),P.ouro,{base:3.8});capi(x,y+Q(7),Q(1)*.72);}}

const GAR=R('#0b0d18','#1b2136','#2f3852','#4a5674','#6a7a9a','#98a8c4');
// ---------- aluno: oculos redondos, cabelo de cuia, mochila; y = centro da cabeca ----------
function aluno(t,x,y,s,o={}){const Q=n=>n*s,v=o.mudo?0:voz(t,'aluno'),X=x+Math.sin(t*36)*(o.treme||0)*s,hy=y-Q(v>.2?2.5:0),fx=X+Q(o.vira||0),m=o.maos||[[X-Q(36),y+Q(96)],[X+Q(36),y+Q(96)]];
  const p=o.corre?Math.sin(t*15)*10:0;sombra(X,y+Q(168),Q(38),Q(6));
  for(const d of [-1,1]){const px=X+d*Q(13)+Q(d*p);tubo([[X+d*Q(12),y+Q(94)],[X+d*Q(14),y+Q(126)],[px,y+Q(158)]],[Q(12),Q(10),Q(8)],P.ruivo,{base:1.6});elip(px+d*Q(4),y+Q(163),Q(14),Q(7),P.branco,{base:3.4});}
  caixa(X-Q(33),y+Q(36),Q(66),Q(50),Q(12),P.vermelho,{base:2});
  tubo([[X,y+Q(18)],[X,y+Q(33)]],Q(8),P.clara,{base:2});
  caixa(X-Q(28),y+Q(29),Q(56),Q(70),Q(14),P.azulc,{base:2.8});for(const d of [-1,1]){tubo([[X+d*Q(16),y+Q(30)],[X+d*Q(20),y+Q(60)],[X+d*Q(25),y+Q(80)]],Q(3),P.vermelho,{base:3});forma(X-Q(12),y+Q(28),X+Q(12),y+Q(40),(a,b)=>(a-X)*d>0&&Math.abs(a-X)<Q(12)-(b-y-Q(28))*.9?[d*.4,-.2]:null,P.branco,{base:3.6});}
  for(let i=0;i<2;i++)pt(X-.8,y+Q(46+i*9),'#ffffff',1.6,1.6);
  for(const d of [-1,1])elip(X+d*Q(26),hy+Q(4),Q(6),Q(9),P.clara);elip(X,hy,Q(25),Q(30),P.clara);
  forma(X-Q(30),hy-Q(38),X+Q(30),hy+Q(4),(a,b)=>{const u=(a-X)/Q(28.5),w=(b-hy+Q(6))/Q(31);if(u*u+w*w>1)return null;return b<hy-Q(15)+Math.pow(Math.abs(u),5)*Q(15)?[u*.9,w*.9]:null;},P.ruivo,{base:1.9,forca:2.2});
  for(let i=-3;i<=3;i++)sobr(X+Q(i*6),hy-Q(33-Math.abs(i)*2),X+Q(i*7),hy-Q(25),X+Q(i*7.4),hy-Q(17),.5*s,.4*s,rgb(P.ruivo[1]));
  for(const d of [-1,1]){const ex=fx+d*Q(11);olho(ex,hy-Q(1),Q(8.6),Q(o.desconfia?5:8.6),((t+.9)%3.3)<.12?1:0,o.lx||0,o.ly||0,P.verde);
    const q=[];for(let i=0;i<=18;i++){const a=i/18*6.283;q.push([ex+Math.cos(a)*Q(10.6),hy-Q(1)+Math.sin(a)*Q(10.6)]);}for(let i=0;i<18;i++)sobr(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2,q[i+1][0],q[i+1][1],1.1*s,1.1*s,'#1c1426');
    sobr(ex-Q(6),hy-Q(6),ex-Q(4),hy-Q(8),ex-Q(1),hy-Q(8.6),.7*s,.7*s,'#ffffff');}
  sobr(fx-Q(1.5),hy-Q(2),fx,hy-Q(3.4),fx+Q(1.5),hy-Q(2),s,s,'#1c1426');
  for(const d of [-1,1])sobrancelha(fx+d*Q(11.6),hy-Q(13.6),s,d,{l:14,e:1.7,bravo:o.bravo?.8:0,triste:o.triste?.9:0,sobe:v*1.2+(o.desconfia&&d>0?2:0)});
  nariz(fx,hy+Q(1),hy+Q(11),Math.max(1,Q(1.5)),Q(4.6),P.clara);
  if(v>.1){const a=Q(2+v*8);elip(fx,hy+Q(20),Q(8),a,P.boca);pt(fx-Q(3.6),hy+Q(20)-a+1,'#fff6dc',Q(3.2),Q(3));pt(fx+Q(.4),hy+Q(20)-a+1,'#fff6dc',Q(3.2),Q(3));if(v>.3)elip(fx,hy+Q(20)+a*.5,Q(4.4),a*.35,P.lingua,{contorno:false,base:3});}
  else if(o.triste||o.bravo)sobr(fx-Q(7),hy+Q(22),fx,hy+Q(17),fx+Q(7),hy+Q(22),Q(1.1),Q(1.1),'#3a0a16');
  else if(o.desconfia)sobr(fx-Q(6),hy+Q(21),fx,hy+Q(20),fx+Q(6),hy+Q(18),Q(1.1),Q(1.1),'#3a0a16');
  else{sobr(fx-Q(8),hy+Q(17),fx,hy+Q(23),fx+Q(8),hy+Q(17),Q(1.2),Q(1.2),'#3a0a16');for(const d of [0,1])pt(fx-Q(3.4)+d*Q(3.5),hy+Q(20),'#fff6dc',Q(3),Q(3.4));}
  if(o.lagrima)for(const d of [-1,1])lagrima(fx+d*Q(11),hy+Q(9),((t*.9+(d>0?.5:0))%1)*.45,Q(2.8));
  [0,1].forEach(i=>{const d=i?1:-1,h=m[i],om=[X+d*Q(25),y+Q(42)],c_=cotovelo(om,h,Q(27.5),d);tubo([om,c_,h],[Q(9),Q(7),Q(5.5)],P.clara,{base:2.8});tubo([om,[(om[0]*1.1+c_[0]*.9)/2,(om[1]*1.1+c_[1]*.9)/2]],[Q(10.5),Q(10)],P.azulc,{base:2.8});elip(h[0],h[1],Q(7),Q(7),P.clara,{base:3.2});});}
function caderno(x,y,s,l=[]){caixa(x-15*s,y-19*s,30*s,38*s,2*s,P.vermelho,{base:3});caixa(x-12*s,y-16*s,24*s,32*s,s,P.branco,{base:4.4,chato:true});for(let i=0;i<6;i++)pt(x-16.5*s,y+(-15+i*6)*s,'#d2d0de',3*s,1.6*s);l.forEach((a,i)=>texto(x,y+(-9+i*8)*s,a,'#1c2660',5*s));if(!l.length)for(let i=0;i<4;i++)pt(x-9*s,y+(-10+i*6)*s,'#6c6a8c',18*s,1.2*s);}
// ---------- oculos escuros ----------
function escuros(x,y,s){for(const d of [-1,1]){forma(x+d*15*s-14*s,y-13*s,x+d*15*s+14*s,y+10*s,(a,b)=>{const u=(a-x-d*15*s)/(13*s),w=(b-y+1*s)/(10*s);return w>-.9&&Math.pow(Math.abs(u),2.6)+Math.pow(Math.max(0,w),2.2)*1.05<=1?[u*.6,w*.7]:null;},P.preto,{base:2.2});sobr(x+d*15*s-8*s,y-5*s,x+d*15*s-5*s,y-6.5*s,x+d*15*s-1*s,y-6.5*s,1.1*s,.8*s,'#9fb8e8');sobr(x+d*28*s,y-6*s,x+d*33*s,y-5*s,x+d*37*s,y-2*s,1.4*s,1.2*s,'#08060f');}
  sobr(x-4*s,y-7*s,x,y-9*s,x+4*s,y-7*s,1.6*s,1.6*s,'#08060f');}
function rico(t,x,y,s,o={}){alc(t,x,y,s,Object.assign({lx:0},o));const v=voz(t,'alcides');escuros(x+(o.tx||0),y+((o.baixa||0)*9-2+(o.desce||0))*s-(v>.2?2*s:0),s);}
// ---------- lhama ----------
function lhama(t,x,y,s,o={}){const Q=n=>n*s;tubo([[x+Q(4),y+Q(74)],[x+Q(3),y+Q(44)],[x,y+Q(14)]],[Q(22),Q(16),Q(14)],P.velho,{base:3.8});for(let i=0;i<6;i++)for(const d of [-1,1])elip(x+d*Q(14+i*1.2),y+Q(20+i*9),Q(6),Q(6),P.velho,{base:4,contorno:false});
  for(const d of [-1,1])tubo([[x+d*Q(11),y-Q(16)],[x+d*Q(17),y-Q(30)],[x+d*Q(13),y-Q(42)]],[Q(5),Q(5),Q(2)],P.velho,{base:3.4});elip(x,y,Q(20),Q(23),P.velho,{base:3.8});for(const[a,b,r]of[[-9,-21,8],[0,-25,9.5],[9,-21,8]])elip(x+Q(a),y+Q(b),Q(r),Q(r),P.velho,{base:4.4});
  elip(x,y+Q(12),Q(13),Q(10),P.velho,{base:4.6});for(const d of [-1,1])elip(x+d*Q(4),y+Q(8),Q(1.6),Q(1.3),P.preto,{base:1,contorno:false});sobr(x-Q(7),y+Q(15),x+Q(1),y+Q(19),x+Q(9),y+Q(13),Q(1.1),Q(1.1),'#3a0a16');escuros(x,y-Q(3),s*.62);
  if(o.corrente){for(let i=0;i<=10;i++){const a=i/10*3.14;elip(x+Q(3)-Math.cos(a)*Q(19),y+Q(44)+Math.sin(a)*Q(14),Q(2.6),Q(2.6),P.ouro,{base:3.6});}elip(x+Q(3),y+Q(62),Q(7),Q(7),P.ouro,{base:3.8});texto(x+Q(3),y+Q(62.5),'$','#6a3c0c',Q(9));}}
// ---------- quadros e easter eggs ----------
function quadro(x,y,w,h,fundo,b=2.8){caixa(x-w/2,y-h/2,w,h,2,P.ouro,{base:3});caixa(x-w/2+3,y-h/2+3,w-6,h-6,1,fundo,{base:b,chato:true});}
function pLhama(x,y){quadro(x,y,40,54,P.rosa,2.6);recorta(x-17,y-24,x+17,y+24,()=>lhama(0,x,y-5,.38));caixa(x-17,y+14,34,10,1,P.preto,{base:2.4,chato:true});texto(x,y+19.3,'COACH LHAMA','#ffe070',4.5);}
function pGato(x,y){quadro(x,y,36,38,P.roxo,2.4);const c_=P.branco;for(const d of [-1,1])forma(x+d*8-5,y-14,x+d*8+5,y-2,(a,b)=>Math.abs(a-x-d*8)<(b-y+14)*.45?[d*.3,-.3]:null,c_,{base:2.4});elip(x,y+2,13,11,c_,{base:2.8});for(const d of [-1,1]){elip(x+d*5,y,3.6,2.4,P.ouro,{base:4});pt(x+d*5-.6,y-2,'#12080c',1.3,4);sobr(x+d*1.4,y-1.4,x+d*5,y-3.6,x+d*9,y-3.4,1.3,1,'#4a425a');for(const q of [0,3])sobr(x+d*9,y+5+q*.6,x+d*13,y+4+q,x+d*16,y+4+q*1.3,.3,.3,'#ffffff');}elip(x,y+4.4,1.6,1.1,P.rosa,{base:3.4,contorno:false});sobr(x-4,y+9,x,y+6.6,x+4,y+9,.6,.6,'#2a0a10');}
function pBranquelas(x,y){quadro(x,y,42,54,P.azulc,3.2);elip(x,y-3,13,15,P.ouro,{base:3.4});for(const d of [-1,1])tubo([[x+d*10,y-6],[x+d*13,y+6],[x+d*11,y+15]],[4,4.4,2],P.ouro,{base:3.6});caixa(x-13,y+9,26,9,4,P.rosa,{base:3.4});elip(x,y-2,8.4,10.4,P.clara,{base:3.2});forma(x-10,y-15,x+10,y-6,(a,b)=>b<y-9+Math.abs(a-x)*.35&&Math.hypot((a-x)/10,(b-y+3)/12)<1?[(a-x)/10,-.3]:null,P.ouro,{base:3.8});
  for(const d of [-1,1]){elip(x+d*3.6,y-2.4,1.9,1.6,P.branco,{base:4});pt(x+d*3.6-.6,y-3,'#1c68a0',1.3,1.3);}sobr(x-3,y+4,x,y+6,x+3,y+4,1,1,'#e8486c');caixa(x-11,y-19,22,4,2,P.rosa,{base:4});texto(x,y+13.6,'HAALAND','#ffffff',4.8);caixa(x-18,y+17,36,7,1,P.preto,{base:2.4,chato:true});texto(x,y+20.6,'AS BRANQUELAS','#ffb0d8',4);}
function pChapolin(x,y){quadro(x,y,36,46,P.ouro,3.4);for(const d of [-1,1]){sobr(x+d*5,y-11,x+d*7,y-15,x+d*9,y-17,.8,.8,'#a86a10');elip(x+d*9,y-17,2.2,2.2,P.ouro,{base:4.4});}elip(x,y-3,11,12,P.vermelho,{base:3});elip(x,y-1,7,8,P.clara,{base:3.2});for(const d of [-1,1]){elip(x+d*3,y-2,1.8,1.9,P.branco,{base:4});pt(x+d*3-.5,y-2.4,'#12080c',1.2,1.2);}sobr(x-2.4,y+3.4,x,y+4.6,x+2.4,y+3.4,.6,.6,'#3a0a16');caixa(x-12,y+9,24,11,3,P.vermelho,{base:3});elip(x-1.8,y+13.4,3,2.8,P.ouro,{base:4});elip(x+1.8,y+13.4,3,2.8,P.ouro,{base:4});texto(x,y+14,'CH','#c42a26',4.2);}
function pNazare(t,x,y){quadro(x,y,46,44,P.azulc,2);elip(x,y+1,12,14,P.ouro,{base:2.8});elip(x,y+2,8,10,P.clara,{base:3.2});forma(x-9,y-11,x+9,y-3,(a,b)=>b<y-4-Math.abs(a-x-3)*.3&&Math.hypot((a-x)/9,(b-y)/12)<1?[(a-x)/9,-.3]:null,P.ouro,{base:3.4});for(const d of [-1,1]){elip(x+d*3.4,y+1,1.8,1.5,P.branco,{base:4});pt(x+d*3.4-.3,y+.4,'#3a1408',1.1,1.1);sobr(x+d*1.6,y-2,x+d*3.6,y-3-d,x+d*5.6,y-2-d,.5,.4,'#6a3c0c');}sobr(x-2,y+7,x,y+6.4,x+2.4,y+7.4,.6,.6,'#9a2c3c');caixa(x-11,y+12,22,7,3,P.rosa,{base:2.8});[['x²',-16,-12],['π',16,-12],['?',-16,4],['√9',15,5]].forEach(([a,b,c_],i)=>texto(x+b,y+c_+Math.sin(t*3+i),a,'#ffffff',6));}
// par de maos do six seven
function maos67(t,x,y,s){for(const d of [-1,1]){const yy=y+Math.sin(t*6)*d*7*s;elip(x+d*11*s,yy,6.4*s,3.6*s,P.pele,{base:3.4});for(let i=0;i<4;i++)tubo([[x+d*(7+i*3)*s,yy-1*s],[x+d*(7.6+i*3.1)*s,yy-5.4*s]],1.3*s,P.pele,{base:3.6});tubo([[x+d*14*s,yy+3*s],[x+d*19*s,yy+11*s]],[3*s,4*s],P.mostarda,{base:2.6});}}
function tv(x,y,w,h){caixa(x-w/2,y-h/2,w,h,4,P.preto,{base:3.2});caixa(x-w/2+4,y-h/2+4,w-8,h-10,2,P.azulc,{base:2.2,chato:true});for(const d of [-1,1]){sobr(x,y-h/2,x+d*6,y-h/2-6,x+d*10,y-h/2-11,.8,.8,'#4a426a');pt(x+w/2-10+d*3,y+h/2-4.6,'#dca022',2.4,2.4);}}
function tvFrutas(t,x,y){tv(x,y,48,44);luz(x,y,30,'#a05080',.35);const b=Math.sin(t*5);elip(x-9,y+2+b*.6,7,8,P.verde,{base:3.6});elip(x-9,y-6+b*.6,4.6,5,P.verde,{base:3.6});forma(x+1,y-9-b*.6,x+17,y+10-b*.6,(a,c_)=>{const w=(c_-y+9+b*.6)/19;return Math.abs(a-x-9)<7.6*Math.sqrt(Math.max(0,1-w*w))?[(a-x-9)/8,w-.5]:null;},P.vermelho,{base:3.4});elip(x+9,y-9-b*.6,5,1.8,P.verde,{base:3.4});
  for(const q of [-9,9])for(const d of [-1,1]){const yy=y-(q<0?1:3)+(q<0?b:-b)*.6;elip(x+q+d*2.6,yy,1.7,2,P.branco,{base:4.2});pt(x+q+d*2.6-.5-Math.sign(q)*.4,yy-.5,'#12080c',1.3,1.3);}lagrima(x+6.4,y-.4-b*.6,(t*.8)%1*.5,1.1);texto(x,y+13,'FRUTAS DA PAIXÃO','#ffffff',3.9);}
function sapo(t,x,y,s){const r=1+Math.sin(t*3)*.04;elip(x,y-6*s,11*s*r,7*s,P.verde,{base:3.4});elip(x,y-4*s,7*s,4.6*s,P.verde,{base:4.4,contorno:false});for(const d of [-1,1]){elip(x+d*9*s,y-1*s,5*s,3*s,P.verde,{base:2.8});elip(x+d*5*s,y-13*s,3.6*s,3.6*s,P.verde,{base:3.6});elip(x+d*5*s,y-13*s,2.4*s,(t%2.7)<.12?.4:2.4*s,P.branco,{base:4.2,contorno:false});pt(x+d*5*s-.8*s,y-13.6*s,'#12080c',1.5*s,1.5*s);}sobr(x-5*s,y-8*s,x,y-6.4*s,x+5*s,y-8*s,.6*s,.6*s,'#0e2a1c');}
function doge(x,y,s){for(const d of [-1,1])forma(x+d*7*s-4*s,y-13*s,x+d*7*s+4*s,y-3*s,(a,b)=>Math.abs(a-x-d*7*s)<(b-y+13*s)*.4?[d*.3,-.3]:null,P.ouro,{base:2.8});elip(x,y,12*s,11*s,P.ouro,{base:3.2});elip(x,y+4*s,8*s,6.4*s,P.velho,{base:4.4,contorno:false});for(const d of [-1,1]){elip(x+d*4.6*s,y-2*s,2*s,1.7*s,P.preto,{base:1.6});pt(x+d*4.6*s-1.2*s,y-3*s,'#ffffff',s,s);}elip(x,y+2.4*s,2*s,1.5*s,P.preto,{base:1.6});sobr(x-3*s,y+6*s,x,y+7.4*s,x+3.6*s,y+5.6*s,.6*s,.6*s,'#3a1408');}
function caneca(x,y,s){caixa(x-13*s,y-13*s,26*s,26*s,4*s,P.branco,{base:3.8});elip(x,y-13*s,13*s,3.6*s,P.ruivo,{base:1.4});for(const d of [0])sobr(x+14*s,y-7*s,x+24*s,y,x+14*s,y+7*s,2*s,2*s,'#d2d0de');texto(x,y-3*s,'CALMA,','#c42a26',5.4*s);texto(x,y+4*s,'CALABRESO','#c42a26',4.2*s);}
// ---------- cenarios ----------
function salaA(t,tele){paredeListrada(232,P.parede,2.9);caixa(-4,192,188,40,1,P.parede,{base:1.7,chato:true});caixa(-4,190,188,4,1,P.velho,{base:2.6,chato:true});piso(232,P.ruivo);luz(150,110,100,'#805020',.35);desfoca(1);fundoPronto(true);COR=['#2850a0','#ffc890',.15];
  quadro(31,80,52,38,P.preto,2.4);['TRABALHE','ENQUANTO ELES','DORMEM'].forEach((l,i)=>texto(31,71+i*9,l,'#ffe070',5.3));
  // calendario eterno
  caixa(128,60,38,42,2,P.branco,{base:4.4,chato:true});caixa(128,60,38,11,2,P.vermelho,{base:3.2});texto(147,66,'SEGUNDA','#ffffff',5.8);const q=Math.floor(t*1.4);texto(147,86,String(1+(q%2)*6),'#1c1426',20);
  if(tele){caixa(134,206,46,28,2,P.ruivo,{base:2.4});tv(157,186,44,38);maos67(t,157,182,.72);}}
function garagem(t,itens){tela(0,0,180,232,(x,y,px,py)=>{const r=Math.floor(y/10),xx=x+(r&1)*11,e=((y%10)+10)%10<.8||((xx%22)+22)%22<.8;return tom(GAR,2.5+ruido(Math.floor(xx/22),r)*.7-(e?1:0)-Math.hypot((x-90)/150,(y-110)/210)*1.2,px,py);});
  tela(0,232,180,320,(x,y,px,py)=>tom(GAR,2.9+ruido(px>>2,py>>2)*.35-(y-232)/130+Math.max(0,1-Math.hypot((x-90)/80,(y-270)/40))*.9,px,py));caixa(-4,229,188,5,1,GAR,{base:1.3,chato:true});
  for(const[x,y,r]of[[24,290,13],[150,300,9]])elip(x,y,r,r*.3,P.preto,{base:2.6,forca:.4,contorno:false});
  luz(90,90,130,'#a06828',.42);desfoca(1);fundoPronto(true);COR=['#3a48a0','#ffc078',.16];if(itens)itens();}
function mesa(x0,x1,y){caixa(x0,y,x1-x0,7,2,P.ruivo,{base:3.8});for(const x of [x0+5,x1-11])caixa(x,y+7,6,310-y,1,P.ruivo,{base:2.4});}
function notebook(x,y,s){caixa(x-20*s,y-27*s,40*s,26*s,2*s,P.branco,{base:2.6});elip(x,y-14*s,3*s,3*s,P.branco,{base:4,contorno:false});caixa(x-23*s,y-2*s,46*s,4*s,s,P.branco,{base:3.4});}
function cadeiraPl(x,y,s,o={}){const Q=n=>n*s;for(const d of [-1,1])tubo([[x+d*Q(14),y-Q(30)],[x+d*Q(18),y]],Q(3),P.branco,{base:3});caixa(x-Q(19),y-Q(36),Q(38),Q(8),Q(3),P.branco,{base:4});for(const d of [-1,1])tubo([[x+d*Q(17),y-Q(34)],[x+d*Q(19),y-Q(76)]],Q(3),P.branco,{base:3.2});for(let i=0;i<3;i++)caixa(x-Q(18),y-Q(76-i*12),Q(36),Q(7),Q(2),P.branco,{base:3.6});}
// notebook aberto de frente: (x,y) = canto da tela; conteudo desenhado por f
function telaNote(t,f){caixa(12,158,156,112,5,P.preto,{base:3});caixa(18,164,144,98,2,P.branco,{base:4.4,chato:true});luz(90,214,110,'#405878',.3);f();caixa(4,270,172,14,4,P.branco,{base:3});for(let i=0;i<15;i++)caixa(14+i*10.2,273,8,5,1,P.preto,{base:3.4,contorno:false});caixa(-6,284,192,40,1,P.ruivo,{base:3});}
function celG(x,y,s,f){caixa(x-22*s/2-1.4*s,y-20*s-1.4*s,24.8*s,42.8*s,3.4*s,P.preto,{base:2.6});caixa(x-10.4*s,y-18*s,20.8*s,36*s,1.4*s,P.branco,{base:4.4,chato:true});luz(x,y,26*s,'#405070',.22);f();}
function raios(t,cx,cy,cor,f){const c_=hex(cor);tela(0,0,180,320,(x,y,px,py)=>{const a=Math.atan2(y-cy,x-cx)+t*.35,r=Math.hypot(x-cx,y-cy),q=Math.sin(a*9)>0?1:.25,v=Math.floor(Math.max(0,1-r/230)*q*f*6+B[py&3][px&3]/16)/6,i=(py*W+px)*4;return[0,1,2].map(j=>Math.round(Math.min(255,buf[i+j]+(c_[j]-buf[i+j])*v)));});}
function etiqueta(x,y,txt,k,cor){if(k<0)return;const e=suave(k/.15);mole(x,y,mola(k-.1,16,7)*.25,0,()=>{caixa(x-46,y-10,92,20,4,P.preto,{base:2.6});texto(x,y+.5,txt,'#ffffff',11);});if(k>.35){const q=1+Math.max(0,.5-(k-.35)*4);sobr(x-30*q,y-9*q,x,y,x+30*q,y+9*q,2.4,2.4,'#ff3838');sobr(x+30*q,y-9*q,x,y,x-30*q,y+9*q,2.4,2.4,'#ff3838');}}
function carimbo(x,y,txt,k,w,tam=10){if(k<0)return;mole(x,y,-Math.max(0,.6-k*4),-.06,()=>{caixa(x-w/2,y-9,w,18,2,P.vermelho,{base:3});caixa(x-w/2+2,y-7,w-4,14,1,P.branco,{base:4.6,chato:true});});texto(x,y+.5,txt,'#c42a26',tam);}
function dinheiro(t,n,o={}){for(let i=0;i<n;i++){const u=(t*.35+ruido(i,3))%1,x=ruido(i,8)*180+Math.sin(t*2+i)*6,y=u*340-10;mole(x,y,0,Math.sin(t*3+i)*.5,()=>{caixa(x-9,y-5,18,10,1,P.verde,{base:3.6});elip(x,y,3,3,P.verde,{base:4.6,contorno:false});});}}
function seta(x0,y0,x1,y1,u,cor,e=3){const x=x0+(x1-x0)*u,y=y0+(y1-y0)*u,n=Math.hypot(x1-x0,y1-y0),a=(x1-x0)/n,b=(y1-y0)/n;sobr(x0,y0,(x0+x)/2,(y0+y)/2,x,y,e,e,cor);if(u>.3)for(const d of [-1,1])sobr(x,y,x-a*6-b*d*6,y-b*6+a*d*6,x-a*11-b*d*10,y-b*11+a*d*10,e,e*.8,cor);}
// quadro branco; u1 e u2 = quanto de cada seta ja foi desenhado
function lousa(t,u1,u2,o={}){caixa(12,54,156,104,3,P.ruivo,{base:3});caixa(16,58,148,96,1,P.branco,{base:4.6,chato:true});caixa(50,157,80,4,1,P.velho,{base:3});
  if(u1>0){seta(34,124,70,86,u1,'#26843c');if(u1>.9)texto(54,136,'DINHEIRO','#26643c',9);}
  if(u2>0){seta(110,86,146,124,u2,'#c42a26');if(u2>.9)texto(128,136,'POBREZA','#c42a26',9);}
  texto(90,147,'CONFIA NO PROCESSO','#8a86a8',4.4);
  sobr(22,76,34,74,40,68,.6,.6,'#2c94cc');sobr(40,68,50,70,60,62.5,.6,.6,'#2c94cc');texto(84,66,'TO THE MOON','#2c94cc',4.8);elip(156,67,4,4,P.ouro,{base:4});}
function dancarino(t,x,y,s){const q=Math.sin(t*6)*7;for(const d of [-1,1])tubo([[x+d*3*s,y-14*s],[x+d*5*s,y-1]],2.4*s,P.jeans);caixa(x-6*s,y-30*s,12*s,18*s,4*s,P.vermelho,{base:3});elip(x,y-37*s,6.4*s,7*s,P.pele,{base:3.2});forma(x-7*s,y-46*s,x+7*s,y-37*s,(a,b)=>b<y-39*s&&Math.hypot((a-x)/(7*s),(b-y+37*s)/(8*s))<1?[0,-.3]:null,P.cabelo);for(const d of [-1,1]){pt(x+d*2.4*s-.5,y-37*s,'#12080c',1.1*s,1.1*s);tubo([[x+d*6*s,y-27*s],[x+d*13*s,y-22*s],[x+d*14*s,y-(26+q*d)*s]],2*s,P.pele,{base:3.2});}}
// Alcides so da cabeca, para fotos
function foto(x,y,s,o={}){alcides(0,0,x,y,s,{empe:true,blink:0,lx:0,ly:0,medo:0,baixa:0,boca:.5,semBoca:false,maos:[[x-26*s,y+96*s],[x+26*s,y+96*s]]});if(o.esc!==false)escuros(x,y-2*s,s);}
function recorta(x0,y0,x1,y1,f){const a=buf.slice(),b=ids.slice();f();for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(x>=x0*S&&x<x1*S&&y>=y0*S&&y<y1*S)continue;const i=y*W+x;buf[i*4]=a[i*4];buf[i*4+1]=a[i*4+1];buf[i*4+2]=a[i*4+2];ids[i]=b[i];}}
const gB=t=>garagem(t,()=>{pGato(28,86);cartaz(90,72,['NÃO ACEITAMOS','PIX PARCELADO'],{tam:5.6});pBranquelas(152,90);});
const gD=(t,limpo)=>garagem(t,()=>{tvFrutas(t,34,92);if(!limpo)cartaz(90,68,['É VERDADE','ESSE BILETE'],{tam:5.4});pChapolin(150,86);});
const gV=t=>garagem(t,()=>{cartaz(30,78,['2026 É O','NOVO 2016'],{tam:5.6,papel:P.rosa,cor:'#ffffff',base:2.8});pLhama(152,88);});

const SHOTS=[
// 0 esse e o Alcides
(t,k,d)=>{salaA(t,false);sofa(90,206,1.24,{almofada:false});alc(t,90,146,.84,{empe:false,mudo:true,ly:.9,medo:.9,maos:[[74,226],[106,226]]});celG(90,216,.9,()=>{});return[90,170,1+.08*suave(k/d)];},
// 1 saldo
(t,k,d)=>{salaA(t,false);alc(t,90,104,.74,{mudo:true,ly:.9,medo:1,maos:[[44,236],[136,236]]});const a=k-d*.62,tr=a>0&&a<.5?Math.sin(k*70)*1.5:0;celG(90+tr,232,3.7,()=>{caixa(52+tr,166,76,18,2,P.roxo,{base:2.8,chato:true});texto(90+tr,175.5,'BANCO','#ffffff',11);texto(90+tr,198,'SEU SALDO','#6c6a8c',8);texto(90+tr,218,'R$ 2,37','#c42a26',17);for(let i=0;i<3;i++)caixa(56+i*24+tr,236,20,16,3,P.roxo,{base:4,chato:true});});
  if(a>0)mole(90,262,mola(a-.05,15,6)*.2,0,()=>{caixa(36,240,108,50,5,P.preto,{base:2.8});caixa(39,243,102,44,3,P.branco,{base:4.6,chato:true});texto(90,254,'TÁ TUDO BEM?','#1c1426',11);caixa(50,264,36,17,4,P.verde,{base:3.4});texto(68,273,'NÃO','#ffffff',10);caixa(94,264,36,17,4,P.vermelho,{base:3.4});texto(112,273,'AJUDA','#ffffff',9);});return[90,172,1+.05*suave(k/d)];},
// 2 confianca
(t,k,d)=>{salaA(t,false);const u=suave((k-d*.35)/(d*.3));alc(t,90,150,1.02,{mudo:true,ly:.8*(1-u),feliz:u>.6,maos:[[56,232],[124,232]]});if(k>d*.7)for(let i=0;i<5;i++){const a=k*3+i*1.26;pt(90+Math.cos(a)*56,128+Math.sin(a)*34,'#fff2a8',2,2);}return[90,160,1.08+.34*suave(k/d)];},
// 3 nao tinha
(t,k,d)=>{salaA(t,false);alc(t,90,116,.86,{mudo:true,medo:.6,lx:Math.sin(k*2)*.5,maos:[[28,166],[152,166]]});etiqueta(90,206,'DINHEIRO',k-d*.04,0);etiqueta(90,232,'EMPREGO',k-d*.34,0);etiqueta(90,258,'PATRIMÔNIO',k-d*.64,0);return[90,166,1.03];},
// 4 vontade absurda
(t,k,d)=>{salaA(t,false);raios(t,90,150,'#ffc840',.85*suave(k/.5));dinheiro(t,9);alc(t,90,150,1,{mudo:true,feliz:true,maos:[[54,222],[126,222]]});return[90,160,1.08+.28*suave(k/d)];},
// 5 vou virar coach
(t,k,d)=>{salaA(t,true);sofa(90,222,1.1,{almofada:false});const j=Math.max(0,Math.sin(Math.min(1,k/.5)*Math.PI))*26;raios(t,90,150,'#ffc840',.5);mole(90,308,mola(k-.5,14,5)*.1,0,()=>alc(t,90,150-j,.72,{feliz:true,maos:[[38,128-j],[142,128-j]]}));poeira(90,300,k-.5,46);return[90,170,1];},
// 6 garagem
(t,k,d)=>{garagem(t,()=>{caixa(44,56,92,42,3,P.ouro,{base:3.2});caixa(47,59,86,36,2,P.preto,{base:2.4,chato:true});texto(90,66,'MENTORIA','#ffe070',9);texto(90,76.5,'MILIONÁRIA','#ffe070',9);texto(90,88,'R$ 997','#70ff90',11);cartaz(22,128,['2026 É O','NOVO 2016'],{tam:5,w:36,papel:P.rosa,cor:'#ffffff',base:2.8});pLhama(156,134);});
  cadeiraPl(28,290,.8);tubo([[14,290],[6,298]],2.4,P.branco,{base:2.6});alc(t,90,154,.66,{mudo:true,feliz:true,empe:true,maos:[[72,222],[108+Math.sin(t*16)*2,222]]});mesa(42,164,232);notebook(84,232,1);caneca(136,219,.94);sapo(t,134,304,1);return[90,176,1+.05*suave(k/d)];},
// 7 do zero ao milhao
(t,k,d)=>{gV(t);alc(t,90,104,.72,{mudo:true,feliz:true,ly:.8,maos:[[30,262],[150,262]]});telaNote(t,()=>{caixa(18,164,144,20,1,P.preto,{base:2.6,chato:true});texto(90,174.5,'DO ZERO AO MILHÃO','#ffe070',12);caixa(24,190,54,66,2,P.ouro,{base:3.6,chato:true});recorta(25,191,77,255,()=>foto(51,218,.5));['MÓDULO 1','MÓDULO 2','MÓDULO 3'].forEach((l,i)=>{texto(118,196+i*11,l,'#1c1426',8);});const q=Math.sin(t*6)*.04;mole(118,244,q,0,()=>caixa(88,234,62,20,4,P.verde,{base:3.4}));texto(119,244.5,'R$ 997','#ffffff',13);});return[90,172,1+.06*suave(k/d)];},
// 8 sair do zero
(t,k,d)=>{gV(t);alc(t,90,112,.8,{mudo:true,medo:.7,ly:.9,maos:[[50,214],[130,214]]});caixa(34,186,112,84,6,P.preto,{base:2.8});caixa(40,192,100,72,3,P.verde,{base:1.4,chato:true});texto(90,202,'MEU SALDO','#70ff90',10);const q=(k*1.15)%1,y=q>.45&&q<.8?-Math.sin((q-.45)/.35*Math.PI)*15:0;texto(90,234,'0','#70ff90',44);if(y)texto(122,246+y,'1?','#ffe070',14);if(q>.8)texto(90,258,'ERRO','#ff5050',8);return[90,170,1.03+.05*suave(k/d)];},
// 9 foto de terno
(t,k,d)=>{const u=k/d;garagem(t,()=>{});
  // por do sol de papel preso com fita
  caixa(18,58,144,132,2,P.branco,{base:4.4,chato:true});degradeEm(22,62,158,186,['#3a2a8c','#a04a98','#f08060','#ffd080']);elip(130,150,15,15,P.ouro,{base:4.6,contorno:false});caixa(22,164,136,22,1,P.azulc,{base:2,chato:true});for(const[x,y]of[[20,60],[160,60]])mole(x,y,0,x<90?-.7:.7,()=>caixa(x-9,y-3,18,6,1,P.velho,{base:4,chato:true}));
  const o=u>.45&&u<.72?{lx:.9,ly:-.5}:{};alc(t,84,134,.84,Object.assign({mudo:true,feliz:u<.45,tx:0},o));
  // terno de papelao
  forma(36,176,132,312,(a,b)=>{const v=(b-176)/136,w=32+12*Math.min(1,v*5);if(Math.abs(a-84)>w||v<0)return null;return Math.abs(a-84)<13*(1-v*2.2)?null:[(a-84)/60,0];},P.farda,{base:2.2});
  forma(66,174,102,246,(a,b)=>Math.abs(a-84)<14*(1-(b-176)/62)&&b>176?[0,0]:null,P.branco,{base:4.4});forma(78,178,90,236,(a,b)=>{const v=(b-178)/56;return Math.abs(a-84)<(v<.12?3.4:2+v*3.6)*(v>.9?(1-v)*10:1)?[(a-84)/8,0]:null;},P.vermelho,{base:3});for(const q of [250,268])elip(84,q,2,2,P.ouro,{base:4});caixa(104,206,13,7,1,P.branco,{base:4});
  for(const d2 of [-1,1]){elip(84+d2*45,232,6,7,P.pele,{base:3});for(let i=0;i<3;i++)tubo([[84+d2*44,228+i*4],[84+d2*37,228+i*4]],1.9,P.pele,{base:3.4});}
  const f=[.06,.2,.34].map(a=>u-a).find(a=>a>0&&a<.03);if(f)for(let i=0;i<buf.length;i+=4)for(let q=0;q<3;q++)buf[i+q]+=(255-buf[i+q])*.6;
  [['MINDSET',42,92,.7],['SINERGIA',134,86,.76],['DISRUPTIVO',46,116,.82]].forEach(([w,x,y,a],i)=>{const e=suave((u-a)/.04);if(e>0){caixa(x-25*e,y-8,50*e,15,4,P.preto,{base:2.8});if(e>.8)texto(x,y,w,'#ffe070',7.4);}});return[90,172,1+.06*suave(u)];},
// 10 mentalidade
(t,k,d)=>{garagem(t,()=>{});raios(t,90,150,'#b060ff',.5*suave((k-.3)/.3));const e=Math.min(1,k/.3);alc(t,90,146,.94,{maos:[[122,214],[58,214]]});escuros(90,144-90*(1-e*e)-(voz(t,'alcides')>.2?1.9:0),.94);if(k>.3){const q=k-.3;faiscas(90,140,q,14,'#e0c0ff');texto(90,92-Math.min(16,q*14),'+1000 AURA','#ffe070',13);}return[90,162,1.06+.16*suave(k/d)];},
// 11 apareceu um aluno
(t,k,d)=>{gB(t);const u=suave(k/(d*.6)),x=216-74*u;cadeiraPl(22,284,.72);alc(t,72,156,.64,{mudo:true,lx:k<d*.4?.9:-.6,feliz:true,maos:[[48,222],[92,224]]});aluno(t,x,164,.72,{mudo:true,lx:-.8,corre:u<1,maos:[[x-20,218],[x+24,232]]});caderno(x-24,212,.62);return[90,176,1+.06*suave(k/d)];},
// 12 tres meses
(t,k,d)=>{gB(t);alc(t,56,150,.76,{mudo:true,feliz:true,lx:.9,ly:.5,maos:[[60+Math.sin(t*12)*2,222],[72-Math.sin(t*12)*2,224]]});aluno(t,138,166,.76,{mudo:true,triste:true,ly:.6,maos:[[122,234],[154,234]]});
  const Y=226;elip(138,Y,19,14,P.rosa,{base:3.6});elip(122,Y-3,8,8,P.rosa,{base:3.8});elip(116,Y-2,3.4,4,P.rosa,{base:4.4});pt(121,Y-6,'#12080c',1.8,1.8);caixa(134,Y-15,10,2.4,1,P.preto,{base:1.6});for(const a of [-9,9])caixa(135+a,Y+10,5,7,1,P.rosa,{base:2.8});
  for(let i=0;i<7;i++){const u=(t*.8+i/7)%1,x=138-72*u,y=212-4*26*u*(1-u)+14*u;elip(x,y,4.4,4.4,P.ouro,{base:3.6});texto(x,y+.4,'$','#6a3c0c',5.6);}return[90,178,1+.03*suave(k/d)];},
// 13 emocionado
(t,k,d)=>{gB(t);raios(t,90,150,'#ffd890',.4);alc(t,90,148,1,{mudo:true,feliz:true,medo:.9,ly:-.2,maos:[[78,222],[104,226]]});if(k>.5)for(const a of [-1,1])lagrima(90+a*15,148+9,((t*.6+(a>0?.5:0))%1)*.5,3.2);return[90,160,1.08+.26*suave(k/d)];},
// 14 milagre da economia
(t,k,d)=>{garagem(t,()=>{});raios(t,90,120,'#ffe890',.75);seta(14,214,164,70,suave(k/(d*.5)),'#ff8a20',5);texto(44,76,'STONKS','#ffffff',13);alc(t,90,150,.82,{mudo:true,blink:k>d*.5?1:0,feliz:true,maos:[[82,222],[98,222]]});const hy=100+Math.sin(t*3)*2,q=[];for(let i=0;i<=20;i++){const a=i/20*6.283;q.push([90+Math.cos(a)*25,hy+Math.sin(a)*6]);}tubo(q,2.4,P.ouro,{base:4.2});luz(90,hy,40,'#c09840',.5);return[90,166,1+.1*suave(k/d)];},
// 15 pergunta
(t,k,d)=>{gB(t);rico(t,48,154,.68,{mudo:true,lx:.6,maos:[[70,214],[28,214]]});aluno(t,132,164,.78,{lx:-.6,ly:-.2,maos:[[114,232],[150,214+Math.sin(t*8)*3]]});caderno(111,226,.66);return[90,172,1+.06*suave(k/d)];},
// 16 pare de ser pobre
(t,k,d)=>{gB(t);rico(t,90,150,1.06,{maos:[[40,262],[140,262]]});return[90,160,1.2+.42*suave(k/d)];},
// 17 aluno anota
(t,k,d)=>{gB(t);rico(t,56,138,.72,{mudo:true,feliz:true,baixa:.5+.5*Math.sin(k*5),maos:[[34,206],[80,206]]});aluno(t,134,150,.72,{mudo:true,triste:k>d*.55,ly:.8,maos:[[108,222],[146+Math.sin(t*18)*3,226]]});caixa(26,222,128,76,3,P.vermelho,{base:2.8});caixa(31,226,118,68,1,P.branco,{base:4.5,chato:true});for(let i=0;i<4;i++)pt(33,242+i*14,'#a0c8e8',114,.7);texto(90,236,'AULA 1:','#1c2660',10);const s_='PARAR DE SER POBRE';texto(90,252,s_.slice(0,Math.ceil(s_.length*Math.min(1,k/(d*.4)))),'#1c2660',9.4);if(k>d*.55)texto(90,278,'REEMBOLSO?','#c42a26',12);return[90,176,1+.06*suave(k/d)];},
// 18 seta do dinheiro
(t,k,d)=>{garagem(t,()=>lousa(t,suave((k-d*.3)/(d*.4)),0));const u=suave((k-d*.3)/(d*.4));rico(t,104,198,.58,{mudo:true,feliz:true,maos:[[60+14*u,176-20*u],[136,246]]});return[90,160,1+.06*suave(k/d)];},
// 19 seta da pobreza
(t,k,d)=>{const u=suave((k-d*.35)/(d*.35));garagem(t,()=>lousa(t,1,u));rico(t,78,198,.58,{mudo:true,feliz:true,maos:[[46,246],[112+16*u,168-4*u]]});return[90,160,1.06];},
// 20 na cabeca dele
(t,k,d)=>{garagem(t,()=>{pNazare(t,148,84);cartaz(34,80,['DIPLOMA','(FALTA PAGAR)'],{tam:5.2});});rico(t,90,178,.86,{mudo:true,feliz:k<d*.6,ly:-.5,maos:[[52,256],[114,226]]});maoDir([114,226],[138,246],8.4,-1,P.pele);['E=mc²','2+2=5','R$ x 0','π = 997','∞','√$'].forEach((f,i)=>{const a=-Math.PI*((t*.07+i/6)%1);texto(90+Math.cos(a)*64,176+Math.sin(a)*68,f,'#e8f4ff',9);});return[90,166,1];},
// 21 se subir
(t,k,d)=>{garagem(t,()=>lousa(t,1,1));dancarino(t,156,300,.9);const a=k<d*.48;rico(t,90,198,.58,{lx:0,maos:a?[[58,168],[122,246]]:[[56,246],[122,168]]});return[90,162,1+.05*suave(k/d)];},
// 22 perdesse tudo
(t,k,d)=>{garagem(t,()=>{caixa(12,56,156,92,3,P.ruivo,{base:3});caixa(16,60,148,84,1,P.branco,{base:4.6,chato:true});const u=suave(k/(d*.7)),Z=[[24,74],[48,80],[66,72],[88,98],[106,92],[128,122],[156,140]];const n=u*6;for(let i=0;i<6;i++){const q=lim(n-i);if(q>0){const[a,b]=Z[i],[e,f]=Z[i+1];sobr(a,b,a+(e-a)*q/2,b+(f-b)*q/2,a+(e-a)*q,b+(f-b)*q,1.8,1.8,'#c42a26');}}texto(60,130,'R$ 0,00','#c42a26',11);});
  rico(t,62,186,.62,{mudo:true,maos:[[36,240],[88,240]]});aluno(t,134,192,.6,{mudo:true,triste:true,lx:-.6,maos:[[112,246],[160,178+Math.sin(t*9)*2]]});return[90,166,1+.06*suave(k/d)];},
// 23 socio do prejuizo
(t,k,d)=>{garagem(t,()=>lousa(t,1,1));rico(t,90,187,.9,{maos:[[56,263],[124,263]]});return[90,190,1.08+.22*suave(k/d)];},
// 24 desconfia
(t,k,d)=>{gD(t);rico(t,48,154,.64,{mudo:true,feliz:true,maos:[[28,218],[66,220]]});aluno(t,134,170,.76,{mudo:true,desconfia:true,ly:.7,lx:k>d*.6?-.7:0,maos:[[120,234],[150,236]]});celular_(134,232,.9);return[90,174,1+.05*suave(k/d)];},
// 25 pesquisa
(t,k,d)=>{gD(t,true);rico(t,90,92,.62,{mudo:true,medo:1,desce:3,maos:[[43,196],[137,196]]});const r=suave((k-d*.12)/(d*.18))*60;celG(90,214,4.4,()=>{caixa(44,135,92,14,2,P.azulc,{base:2.4,chato:true});texto(90,142.5,'alcides milionário','#ffffff',7.4);recorta(44.6,149.5,135.4,292,()=>{const y=-r;caixa(48,152+y,84,68,2,P.ouro,{base:3.6,chato:true});recorta(48,Math.max(149.5,152+y),132,220+y,()=>{foto(90,178+y,.5);});caixa(54,204+y,72,14,2,P.preto,{base:2.6,chato:true});texto(90,211.5+y,'CURSO DE MILIONÁRIO','#ffe070',5.6);
    caixa(48,226+y,84,48,2,P.branco,{base:3.2,chato:true});texto(74,234+y,'@alcides','#2c68a0',7);texto(90,246+y,'alguém me','#1c1426',8.4);texto(90,256+y,'empresta 50?','#1c1426',8.4);texto(90,268+y,'0 curtidas','#6c6a8c',6);});});
  carimbo(90,226,'DÍVIDA R$ 3.000',k-d*.34,108,10.4);carimbo(90,248,'NEGATIVADO',k-d*.56,88,12);carimbo(90,270,'DESPEJADO',k-d*.76,82,12);return[90,174,1+.05*suave(k/d)];},
// 26 curriculo
(t,k,d)=>{gD(t,true);rico(t,90,104,.7,{mudo:true,medo:.8,desce:3,maos:[[46,160],[134,160]]});const h=150*suave(k/(d*.5));caixa(38,156,104,h+4,1,P.velho,{base:4.6,chato:true});const L_=['CURRÍCULO','FALIU 3 VEZES','DEVE O PADEIRO','FOI DESPEJADO','PERDEU PRO POMBO','VENDEU O SOFÁ','QUER SER COACH'];L_.forEach((l,i)=>{const y=170+i*19;if(y<152+h)texto(90,y,l,i?'#3a1c30':'#c42a26',i?9:12);});caixa(34,151,112,8,4,P.ruivo,{base:3.2});if(h>10)caixa(34,154+h,112,8,4,P.ruivo,{base:3.2});return[90,176,1+.04*suave(k/d)];},
// 27 voce e milionario mesmo
(t,k,d)=>{gD(t);rico(t,48,154,.68,{mudo:true,medo:1,suor:1,lx:.5,maos:[[28,222],[70,222]]});aluno(t,130,164,.78,{desconfia:true,lx:-.7,vira:-2,maos:[[108,234],[152,234]]});return[90,172,1+.06*suave(k/d)];},
// 28 financeiramente
(t,k,d)=>{gD(t);const u=suave(k/.35);rico(t,90,150,1.02,{desce:4*(1-u),feliz:k>d*.75,maos:[[56,236],[150-12*u,190-32*u]]});maoDir([150-12*u,190-32*u],[158,206],10,-1,P.pele);return[90,160,1.14+.26*suave(k/d)];},
// 29 certificado
(t,k,d)=>{garagem(t,()=>pNazare(t,30,82));rico(t,74,116,.72,{mudo:true,feliz:true,maos:[[40,188],[108,188]]});aluno(t,142,140,.64,{mudo:true,triste:true,lagrima:true,lx:-.4,ly:.8,maos:[[126,196],[160,196]]});mole(90,240,mola(k-.1,13,5)*.1,0,()=>{caixa(18,190,144,96,3,P.ouro,{base:3.4});caixa(24,196,132,84,1,P.velho,{base:4.7,chato:true});texto(90,208,'CERTIFICADO','#6a3c0c',13);texto(90,223,'DE','#6a3c0c',7);texto(90,239,'POBRE','#c42a26',20);texto(90,256,'COM HONRAS','#6a3c0c',9);elip(138,268,8,8,P.vermelho,{base:3});texto(60,270,'PAGO: R$ 997','#26643c',8);});return[90,174,1+.06*suave(k/d)];},
// 30 indignado
(t,k,d)=>{gD(t);const q=Math.sin(k*9)*3;rico(t,58,150,.76,{mudo:true,bravo:k>d*.5,medo:k<d*.5?1:0,lx:.7,maos:[[40,222],[106+q,198]]});aluno(t,138+q,162,.8,{mudo:true,bravo:true,vira:3,lx:.6,corre:true,maos:[[110+q,200],[164+q,224]]});return[94,174,1.02+.08*suave(k/d)];},
// 31 sete reais
(t,k,d)=>{garagem(t,()=>{caixa(10,54,160,104,3,P.preto,{base:3});caixa(14,58,152,96,1,P.farda,{base:1.8,chato:true});for(let i=1;i<6;i++){pt(14,58+i*16,'#2c3f8c',152,.5);pt(14+i*25,58,'#2c3f8c',.5,96);}const u=suave((k-d*.45)/(d*.4)),Z=[[22,76],[46,74],[66,80],[84,96],[108,112],[132,134],[156,146]];for(let i=0;i<6;i++){const q=lim(u*6-i);if(q>0){const[a,b]=Z[i],[e,f]=Z[i+1];sobr(a,b,a+(e-a)*q/2,b+(f-b)*q/2,a+(e-a)*q,b+(f-b)*q,2,2,'#ff5050');}}elip(22,76,3,3,P.verde,{base:4});if(k>d*.5)texto(38,67,'R$ 7','#70ff90',11);if(u>.9)texto(104,142,'-R$ 3.000','#ff7070',13);});
  rico(t,90,200,.58,{mudo:true,bravo:true,maos:[[58,262],[122,262]]});return[90,164,1+.05*suave(k/d)];},
// 32 golpista
(t,k,d)=>{gD(t);rico(t,46,158,.66,{mudo:true,medo:1,lx:.5,maos:[[24,206],[68,212]]});aluno(t,130,162,.82,{bravo:true,lx:-.8,vira:-3,maos:[[88,190+Math.sin(t*14)*2],[156,236]]});if(voz(t,'aluno')>.2)gotas(t,126,178,8,{vx:60,vy:45,larg:14,r:1.3,vida:.5,centro:true});return[90+Math.sin(k*50)*1.2*Math.max(0,1-k),172,1.01+.06*suave(k/d)];},
// 33 empreendedor
(t,k,d)=>{gD(t);raios(t,90,150,'#ff5040',.45);rico(t,90,150,1,{bravo:true,maos:[[84,224],[146,176+Math.sin(t*10)*3]]});return[90+Math.sin(k*44)*1.4*Math.max(0,1-k),160,1.1+.24*suave(k/d)];},
// 34 ideia e curso novo
(t,k,d)=>{const V=d-3.1;if(k<V){garagem(t,()=>{});const on=k>V*.5;if(on)raios(t,90,84,'#ffe070',.7);rico(t,90,166,.9,{mudo:true,desce:3,ly:-.9,feliz:on,maos:on?[[56,242],[132,140]]:[[56,242],[112,216]]});caixa(84,92,12,9,2,P.branco,{base:2.8});elip(90,80,13,14,on?P.ouro:P.branco,{base:on?4.6:2.4});if(on)luz(90,80,50,'#e0b040',.7);return[90,164,1.02+.08*suave(k/V)];}
  const q=k-V,tx=['COMO RECUPERAR','SEU DINHEIRO','DE COACHES'],n=Math.floor(q*19);gV(t);rico(t,90,104,.72,{mudo:true,feliz:true,ly:.8,maos:[[40+Math.sin(t*30)*3,268],[140-Math.sin(t*27)*3,268]]});telaNote(t,()=>{caixa(18,164,144,14,1,P.verde,{base:2.6,chato:true});texto(66,171.5,'NOVO CURSO','#ffffff',9);doge(150,171,.5);let r=n;tx.forEach((l,i)=>{const s_=l.slice(0,Math.max(0,r));r-=l.length;if(s_)texto(90,196+i*19,s_,'#1c1426',15);});if(n>36)texto(90,254,'R$ 997','#26643c',11);});return[90,172,1.02];},
// 35 primeiro cliente
(t,k,d)=>{gV(t);const v=k>d*.5;rico(t,90,104,.72,{mudo:true,feliz:!v,medo:v?1:0,desce:v?3:0,ly:.8,maos:v?[[30,262],[150,262]]:[[30,120],[150,120]]});telaNote(t,()=>{caixa(18,164,144,18,1,P.verde,{base:3.2,chato:true});texto(90,173.5,'1 VENDA!','#ffffff',13);texto(90,196,'CLIENTE:','#6c6a8c',10);if(v){const e=Math.max(0,.4-(k-d*.5))*20;texto(90,218,'ALCIDES','#c42a26',22+e);texto(90,242,'(VOCÊ MESMO)','#1c1426',10);}else texto(90,218,'...','#1c1426',20);});return[90,172,1+.07*suave(k/d)];},
// 36 mentoria de mentoria
(t,k,d)=>{gV(t);rico(t,90,112,.8,{mudo:true,medo:.9,desce:4,ly:.9,maos:[[42,206],[138,206]]});caixa(34,182,112,108,1,P.branco,{base:4.6,chato:true});for(let i=0;i<14;i++)pt(34+i*8,289,'#8a86a8',4,2);texto(90,194,'COMPROVANTE','#1c1426',11);texto(90,212,'CURSO:','#6c6a8c',8);texto(90,224,'COMO VENDER','#1c1426',12);texto(90,237,'MENTORIA','#1c1426',12);texto(90,253,'R$ 997','#c42a26',14);texto(90,272,'COACH: ???','#6c6a8c',10);return[90,174,1+.07*suave(k/d)];},
// 37 a lhama
(t,k,d)=>{degrade(0,210,['#3a2a8c','#a04a98','#f08060','#ffd080']);elip(44,150,20,20,P.ouro,{base:4.6,contorno:false});tela(0,196,180,320,(x,y,px,py)=>tom(P.azulc,2.6+Math.sin(x*.12+y*.5+t*2)*.5-(y-196)/130,px,py));desfoca(1);fundoPronto(false);COR=['#6a48a8','#ffc088',.18];
  dinheiro(t,9);lhama(t,122,150,1,{corrente:true});caixa(60,216,130,110,8,P.ouro,{base:3});for(let i=0;i<16;i++)caixa(64+(i%5)*22+(i>4?-6:0),212-Math.floor(i/5)*-16,20,13,1,P.verde,{base:3.4});
  // Alcides, aluno do mes
  const e=suave((k-d*.3)/.4);mole(50,230,mola(k-d*.3-.3,13,5)*.12,0,()=>{const y=-180*(1-e);caixa(8,170+y,84,112,3,P.ouro,{base:3.4});caixa(13,175+y,74,80,1,P.rosa,{base:2.6,chato:true});});if(e>.98){recorta(13,175,87,255,()=>foto(50,208,.62,{esc:false}));texto(50,263,'ALUNO','#3a1408',10);texto(50,273,'DO MÊS','#3a1408',10);}return[90,172,1+.06*suave(k/d)];},
// 38 arrasta pra cima e congela
(t,k,d)=>{const F=d-3.4,c_=k>F;const tt=c_?t-(k-F):t,kk=Math.min(k,F);garagem(tt,()=>{pLhama(28,90);cartaz(148,78,['CONFIA NO','PROCESSO'],{tam:5.6});});alc(tt,90,148,1,{medo:.5,mudo:c_,maos:[[56,232],[124,232]]});escuros(90,118,1);
  if(c_){const q=k-F;for(let i=0;i<buf.length;i+=4){const l=(buf[i]*.3+buf[i+1]*.59+buf[i+2]*.11)*.8;buf[i]=l*1.05;buf[i+1]=l;buf[i+2]=l*1.1;}COR=null;if(q<.12)for(let i=0;i<buf.length;i+=4)for(let j=0;j<3;j++)buf[i+j]=230;
    if(q>.35)mole(90,236,mola(q-.4,15,6)*.2,-.02,()=>{caixa(10,206,160,62,4,P.vermelho,{base:3});caixa(14,210,152,54,2,P.preto,{base:2.2,chato:true});});if(q>.4){texto(90,226,'ALCIDES','#ffffff',20);texto(90,248,'CEO DE NADA LTDA.','#ffe070',13);}}
  return[90,c_?172:160,c_?1:1.08+.12*suave(kk/F)];}];
function degradeEm(x0,y0,x1,y1,cores){const c_=cores.map(hex);tela(x0,y0,x1,y1,(x,y,px,py)=>{const v=(y-y0)/(y1-y0)*(c_.length-1)+(B[py&3][px&3]/16-.5)*.35,i=Math.max(0,Math.min(c_.length-2,Math.floor(v)));return mix(c_[i],c_[i+1],lim(v-i));});}
function celular_(x,y,s){caixa(x-9*s,y-16*s,18*s,32*s,3*s,P.preto,{base:2.6});elip(x-4*s,y-11*s,2*s,2*s,P.branco,{base:3});}
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;COR=null;NA_PAREDE=false;
  let[cx,cy,z]=SHOTS[i](t,k,d);if(i!==37)cy=Math.min(cy,54+108/z);acabamento(t);g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
