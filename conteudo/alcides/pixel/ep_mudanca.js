// usa: bichos.js efeitos.js
// A mudanca: o Alcides acha que o ladrao e o cara da mudanca.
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
  alcides(t,t,x,y,s,Object.assign({empe:true,blink:((t+.8)%3.1)<.13?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0,semBoca:v>.1||o.feliz},o));
  if(v>.1){const a=(2+v*6)*s;elip(x,y+31*s+a*.3,9*s,a,P.boca);pt(x-5*s,y+31*s+a*.3-a+1,'#f4ecd8',10*s,1.6*s);if(v>.35)elip(x,y+31*s+a*.75,5*s,a*.34,P.lingua,{contorno:false,base:3});}
  else if(o.feliz)sorriso(x,y+30*s,10*s,3*s,s);
  if(o.bravo)for(const d of [-1,1])sobr(x+d*5*s,y-12*s,x+d*15*s,y-17*s,x+d*29*s,y-25*s,3.8*s,2*s,'#1a0e14');}
// ---------- ladrao: touca, mascara, camisa listrada; y = centro da cabeca ----------
function ladrao(t,x,y,s,o={}){const Q=n=>n*s,v=o.mudo?0:voz(t,'ladrao'),tre=Math.sin(t*36)*(o.treme||0)*s,X=x+tre,hy=y-Q(v>.2?3:0),fx=X+Q(o.vira||0);
  const m=o.maos||[[X-Q(38),y+Q(96)],[X+Q(38),y+Q(96)]];
  if(o.sentado){for(const d of [-1,1]){tubo([[X+d*Q(14),y+Q(98)],[X+d*Q(44),y+Q(104)],[X+d*Q(10),y+Q(118)]],[Q(12),Q(11),Q(9)],P.jeans);elip(X+d*Q(4),y+Q(120),Q(13),Q(7),P.preto,{base:3});}}
  else{const c_=o.agacha||0,p=o.corre?Math.sin(t*16)*12:0;for(const d of [-1,1]){const px=X+d*Q(14+c_*12)+Q(d*p);tubo([[X+d*Q(13),y+Q(94)],[X+d*Q(16+c_*22),y+Q(126)],[px,y+Q(160-Math.max(0,d*p)*.7)]],[Q(12),Q(10),Q(8)],P.jeans);elip(px+d*Q(4),y+Q(164-Math.max(0,d*p)*.7),Q(14),Q(7),P.preto,{base:3});}sombra(X,y+Q(168),Q(40),Q(6));}
  const braco=i=>{const d=i?1:-1,h=m[i];const om=[X+d*Q(27),y+Q(42)];tubo([om,cotovelo(om,h,Q(27.5),d),h],[Q(10),Q(8),Q(6)],P.preto,{base:3});elip(h[0],h[1],Q(8),Q(8),P.preto,{base:3.6});};
  if(o.atras)[0,1].forEach(braco);
  tubo([[X,y+Q(18)],[X,y+Q(32)]],Q(8),P.clara,{base:2});
  caixa(X-Q(30),y+Q(28),Q(60),Q(72),Q(14),P.branco,{base:3.6});for(let i=0;i<4;i++)caixa(X-Q(29.5),y+Q(40+i*15),Q(59),Q(7),Q(1),P.preto,{base:3,contorno:false});
  for(const d of [-1,1])elip(X+d*Q(27),hy+Q(4),Q(5),Q(8),P.clara);elip(X,hy,Q(26),Q(30),P.clara);
  for(let i=0;i<70;i++){const a=(i*2.399)%3.1416,r=.66+((i*37)%30)/100;const px=X+Math.cos(a)*Q(24)*r,py=hy+Q(6)+Math.sin(a)*Q(22)*r;if(py>hy+Q(13))pt(px,py,'#8a5040',.8,.8);}
  // mascara e touca
  caixa(X-Q(25.5),hy-Q(12),Q(51),Q(18),Q(7),P.preto,{base:2.2});
  for(const d of [-1,1]){const ex=fx+d*Q(10.5);olho(ex,hy-Q(3),Q(8),Q(o.arregala?9.4:7.6),((t+1.7)%2.9)<.12?1:0,o.lx||0,o.ly||0,P.azulc);}
  forma(X-Q(30),hy-Q(40),X+Q(30),hy-Q(10),(a,c)=>{const u=(a-X)/Q(28),w=(c-hy+Q(10))/Q(27);return u*u+w*w<=1&&c<hy-Q(12)?[u,w]:null;},P.vermelho,{base:2.4});caixa(X-Q(29),hy-Q(20),Q(58),Q(9),Q(4),P.vermelho,{base:3.2});elip(X,hy-Q(39),Q(6),Q(6),P.branco,{base:3.6});
  for(const d of [-1,1]){const ex=fx+d*Q(10.5);if(o.triste)sobr(ex-d*Q(7),hy-Q(17),ex,hy-Q(14),ex+d*Q(9),hy-Q(9),Q(2),Q(1.2),'#5a1e0a');else if(o.bravo)sobr(ex-d*Q(7),hy-Q(9),ex,hy-Q(13),ex+d*Q(9),hy-Q(16),Q(2),Q(1.2),'#5a1e0a');}
  nariz(fx,hy+Q(1),hy+Q(13),Math.max(1,Q(1.7)),Q(5),P.clara);
  if(v>.1){const a=Q(2+v*8);elip(fx,hy+Q(21),Q(8),a,P.boca);pt(fx-Q(4.5),hy+Q(21)-a+1,'#f4ecd8',Q(9),Q(1.6));if(v>.3)elip(fx,hy+Q(21)+a*.5,Q(4.4),a*.35,P.lingua,{contorno:false,base:3});}
  else if(o.triste)sobr(fx-Q(7),hy+Q(23),fx,hy+Q(17),fx+Q(7),hy+Q(23),Q(1.1),Q(1.1),'#3a0a16');else sobr(fx-Q(6),hy+Q(21),fx,hy+Q(20),fx+Q(6),hy+Q(21),Q(1.1),Q(1.1),'#3a0a16');
  if(o.lagrima)for(const d of [-1,1])lagrima(fx+d*Q(11),hy+Q(6),((t*.9+(d>0?.5:0))%1)*.5,Q(3));
  if(o.suor)for(let i=0;i<4;i++){const u=(t*.7+i*.25)%1,sx=X+(i%2?1:-1)*Q(22-i);elip(sx,hy-Q(6)+u*Q(26),Q(1.6),Q(2.4),P.azulc,{base:4.2,contorno:false});}
  if(!o.atras)[0,1].forEach(braco);return m;}
function lanterna(h,d,s){tubo([[h[0]-d*6*s,h[1]+2*s],[h[0]+d*14*s,h[1]-3*s]],[4*s,6*s],P.azulc,{base:2.6});elip(h[0]+d*17*s,h[1]-3.6*s,3*s,7*s,P.ouro,{base:4.8});luz(h[0]+d*20*s,h[1]-4*s,34*s,'#c09840',.7);}
function xicara(x,y,s,r){caixa(x-7*s,y-7*s,14*s,13*s,3*s,r||P.branco,{base:3.6});elip(x,y-7*s,7*s,2.4*s,r||P.branco,{base:4.4});for(const d of [-1,1])sobr(x+8*s,y-4*s,x+13*s,y-1*s,x+8*s,y+3*s,1*s,1*s,'#d2d0de');}
// geladeira comum, da dona da casa
function gelo(x,pe,s){const Q=n=>n*s,y=pe-Q(150),w=Q(70);caixa(x-w/2,y,w,Q(148),Q(9),P.azulc,{base:3.8});sobr(x-w/2+Q(2),y+Q(50),x,y+Q(51),x+w/2-Q(2),y+Q(50),Q(1.4),Q(1.4),'#12406a');for(const a of [30,58])caixa(x+w/2-Q(11),y+Q(a>40?a:22),Q(4.6),Q(a>40?30:20),Q(2),P.branco,{base:3.6});
  caixa(x-Q(27),y+Q(64),Q(42),Q(13),1,P.ouro,{base:4,chato:true});texto(x-Q(6),y+Q(70.5),'HEXA 2030','#14502c',Q(6.4));
  caixa(x-Q(24),y+Q(84),Q(32),Q(32),1,P.branco,{base:4,chato:true});capi(x-Q(8),y+Q(99),Q(1)*.8);}
// rostinho de capivara para os retratos; extra = enfeite
function capi(x,y,s,extra){for(const d of [-1,1])elip(x+d*11*s,y-11*s,4.4*s,4.6*s,P.ruivo,{base:2});caixa(x-14*s,y-12*s,28*s,28*s,10*s,P.ruivo,{base:3});caixa(x-9*s,y+1*s,18*s,14*s,6*s,P.ruivo,{base:3.7});
  for(const d of [-1,1]){elip(x+d*8*s,y-4*s,2.6*s,2.8*s,P.preto,{base:1.4});pt(x+d*8*s-1*s,y-5.4*s,'#ffffff',1.2*s,1.2*s);elip(x+d*3.6*s,y+4*s,1.3*s,1*s,P.preto,{base:1,contorno:false});}sobr(x-4*s,y+10*s,x,y+12*s,x+4*s,y+10*s,.7*s,.7*s,'#2a0a10');
  if(extra==='quepe'){caixa(x-13*s,y-21*s,26*s,8*s,3*s,P.farda,{base:3.4});caixa(x-15*s,y-14*s,30*s,3*s,1*s,P.preto);elip(x,y-17*s,2.4*s,2.4*s,P.ouro,{base:4});}
  if(extra==='formatura'){forma(x-20*s,y-24*s,x+20*s,y-12*s,(a,b)=>Math.abs(a-x)/(19*s)+Math.abs(b-y+18*s)/(6*s)<=1?[0,-.2]:null,P.preto,{base:3.2});sobr(x+10*s,y-18*s,x+17*s,y-14*s,x+17*s,y-6*s,.8*s,.8*s,'#ffd04a');}
  if(extra==='praia'){for(const d of [-1,1])elip(x+d*7.6*s,y-4*s,6*s,4.6*s,P.preto,{base:2});sobr(x-3*s,y-5*s,x,y-6*s,x+3*s,y-5*s,.8*s,.8*s,'#0a0408');}
  if(extra==='bebe'){caixa(x-14*s,y-18*s,28*s,8*s,4*s,P.rosa,{base:3.8});elip(x,y+8*s,4*s,3.4*s,P.azulc,{base:3.8});}}
function retrato(x,y,w,h,extra,fundo){caixa(x-w/2,y-h/2,w,h,2,P.ouro,{base:3.2});const b=w*.09;caixa(x-w/2+b,y-h/2+b,w-2*b,h-2*b,1,fundo||P.verde,{base:2.6,chato:true});caixa(x-w*.3,y+h*.28,w*.6,h*.5-b-h*.28,1,P.farda,{base:2.6,chato:true});capi(x,y+h*.06,w/46,extra);}
// ---------- cenarios ----------
function casa(t,perto){paredeListrada(232,P.vinho,2.6);caixa(-4,192,188,40,1,P.vinho,{base:1.5,chato:true});caixa(-4,190,188,4,1,P.velho,{base:2.6,chato:true});
  if(!perto){retrato(30,80,36,42,'quepe');retrato(76,76,30,36,'praia',P.azulc);retrato(118,80,34,40,'formatura',P.roxo);
    // cabideiro com o quepe da policia
    caixa(157,76,3,158,1,P.ruivo,{base:3});for(const d of [-1,1])tubo([[158.5,92],[158.5+d*11,84]],1.6,P.ruivo,{base:3});caixa(145,66,26,9,4,P.farda,{base:3.6});caixa(143,74,30,4,1,P.preto,{base:2.6});elip(158,71,3,3,P.ouro,{base:4.4});}
  piso(232,P.ruivo);luz(40,120,110,'#704018',.35);desfoca(1);fundoPronto(true);COR=['#3a50a8','#ffc890',.16];}
P.vinho=R('#1a0814','#34122a','#54203e','#743052','#964668','#c06c88');
function sofa(x,y,s,o={}){const Q=n=>n*s;sombra(x,y+Q(64),Q(64),Q(8));for(const d of [-1,1])caixa(x+d*Q(46)-Q(5),y+Q(54),Q(10),Q(12),2,P.ruivo,{base:2});caixa(x-Q(56),y-Q(16),Q(112),Q(62),Q(14),P.verde,{base:2.8});caixa(x-Q(50),y+Q(20),Q(100),Q(22),Q(7),P.verde,{base:3.8});caixa(x-Q(52),y+Q(36),Q(104),Q(22),Q(5),P.verde,{base:2.2});for(const d of [-1,1])caixa(x+d*Q(54)-Q(11),y+Q(6),Q(22),Q(50),Q(9),P.verde,{base:3.2});
  if(o.almofada!==false){caixa(x-Q(18),y-Q(8),Q(36),Q(30),Q(6),P.ouro,{base:3.8});capi(x,y+Q(7),Q(1)*.72);}}
function escada(){tela(0,0,180,320,(x,y,px,py)=>tom(P.vinho,2.3-Math.hypot((x-90)/190,(y-120)/240)*1.4+((((x%18)+18)%18)<9?.25:-.1),px,py));retrato(140,86,34,40,'bebe',P.rosa);
  for(let i=0;i<9;i++){const x=i*24-10,y=212+i*13;caixa(x,y,220,200,1,P.ruivo,{base:2.2-i*.05});caixa(x,y,220,5,1,P.ruivo,{base:4});}
  for(let i=0;i<8;i++){const x=i*24+2;tubo([[x,172+i*13],[x,214+i*13]],1.6,P.velho,{base:2.4});}tubo([[-10,165],[186,271]],4,P.velho,{base:3.2});fundoPronto(true);COR=['#3a50a8','#ffc890',.16];}
function portaCasa(ab){caixa(44,58,92,178,3,P.ruivo,{base:1.6});tela(50,64,130,232,(x,y,px,py)=>tom(P.farda,2.1+(y-64)/130,px,py));elip(112,88,9,9,P.ouro,{base:4.4,contorno:false});luz(112,88,26,'#605030',.4);const w=80*(1-ab);if(w>3){caixa(50,64,w,168,2,P.ruivo,{base:2.8});if(w>40){for(const y of [76,154])caixa(50+w*.14,y,w*.72,64,3,P.ruivo,{base:2});elip(50+w-9,150,4,4,P.ouro,{base:4.2});}}}
function caminhao(x,y,s){const Q=n=>n*s;sombra(x,y,Q(86),Q(8));
  gelo(x-Q(4),y-Q(26),s*.62);sofa(x-Q(50),y-Q(64),s*.5);caixa(x+Q(20),y-Q(92),Q(32),Q(66),2,P.ruivo,{base:3});sobr(x+Q(36),y-Q(88),x+Q(36),y-Q(60),x+Q(36),y-Q(30),.8,.8,'#3a1408');for(const d of [-1,1])elip(x+Q(36)+d*Q(4),y-Q(58),Q(2),Q(2),P.ouro,{base:4});
  for(let i=0;i<4;i++)xicara(x-Q(76)+Q(i*10),y-Q(70),s*.5);
  caixa(x-Q(86),y-Q(34),Q(142),Q(22),2,P.azulc,{base:2});caixa(x-Q(84),y-Q(31),Q(138),Q(4),1,P.azulc,{base:3.8,chato:true});caixa(x-Q(50),y-Q(25),Q(46),Q(12),1,P.branco,{base:4,chato:true});texto(x-Q(27),y-Q(19),'CAP 0067','#12080c',Q(7.4));
  caixa(x+Q(56),y-Q(74),Q(34),Q(62),Q(8),P.vermelho,{base:3});caixa(x+Q(62),y-Q(68),Q(24),Q(24),3,P.azulc,{base:4.4});for(const a of [-60,0,68]){elip(x+Q(a),y-Q(8),Q(12),Q(12),P.preto,{base:2.4});elip(x+Q(a),y-Q(8),Q(5),Q(5),P.branco,{base:3});}}
function viatura(t,x,y,s){const Q=n=>n*s,p=((t*6)|0)%2;sombra(x,y,Q(48),Q(6));caixa(x-Q(24),y-Q(50),Q(48),Q(28),Q(10),P.branco,{base:3.6});for(const d of [-1,1])caixa(x+d*Q(11)-Q(9),y-Q(46),Q(18),Q(16),2,P.azulc,{base:2.4});caixa(x-Q(46),y-Q(30),Q(92),Q(24),Q(7),P.farda,{base:3.4});caixa(x-Q(46),y-Q(22),Q(92),Q(8),1,P.branco,{base:4,chato:true});texto(x,y-Q(18),'POLICIA','#12080c',Q(7.4));
  for(const d of [-1,1]){elip(x+d*Q(28),y-Q(5),Q(9),Q(9),P.preto,{base:2.4});elip(x+d*Q(28),y-Q(5),Q(4),Q(4),P.branco,{base:3});caixa(x+d*Q(7)-Q(6),y-Q(57),Q(12),Q(7),2,(d>0)===!!p?P.vermelho:P.azulc,{base:4});}luz(x,y-Q(56),Q(48),p?'#a01818':'#1838a0',.7);}
function capiv(t,x,y,s,o={}){capivara(t,x,y,s,Object.assign({policia:true},o));const hy=y-132*s;if(o.brava)for(const d of [-1,1])sobr(x+d*7*s,hy-9*s,x+d*17*s,hy-16*s,x+d*28*s,hy-21*s,3*s,2*s,'#2a0a04');
  const v=voz(t,'capivara');if(v>.1){elip(x,hy+23*s,11*s,(3+v*(o.brava?13:8))*s,P.boca);pt(x-5*s,hy+(21-v*6)*s,'#fff6dc',10*s,4*s);if(v>.3)elip(x,hy+(25+v*5)*s,6*s,3*s,P.lingua,{contorno:false,base:3});}}
function prancheta(x,y,s,conta){caixa(x-15*s,y-20*s,30*s,40*s,2,P.ruivo,{base:2.6});caixa(x-12*s,y-15*s,24*s,33*s,1,P.branco,{base:4.4,chato:true});caixa(x-6*s,y-22*s,12*s,5*s,1,P.preto,{base:4});
  if(conta){texto(x,y-8*s,'FRETE','#2a0a10',6.4*s);texto(x,y+3*s,'R$ 670','#c42a26',6*s);texto(x,y+12*s,'+ cama','#2a0a10',4.6*s);}else for(let i=0;i<4;i++){pt(x-9*s,y+(-10+i*6.5)*s,i<3?'#26643c':'#c42a26',4*s,4*s);pt(x-3*s,y+(-9+i*6.5)*s,'#6c6a8c',12*s,1.4*s);}}
function jornal(x,y,s){caixa(x-22*s,y-14*s,44*s,28*s,1,P.velho,{base:4.2,chato:true});texto(x,y-8*s,'CAPIVARA LIDERA','#2a0a10',4.2*s);pt(x-18*s,y-3*s,'#6c6a8c',16*s,13*s);for(let i=0;i<5;i++)pt(x+2*s,y+(-3+i*3)*s,'#6c6a8c',16*s,1*s);}
function relogio(x,y,r,h){elip(x,y,r,r,P.branco,{base:4});const a=(h/12)*6.283-1.571;sobr(x,y,x+Math.cos(a)*r*.25,y+Math.sin(a)*r*.25,x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5,1.1,1.1,'#12080c');sobr(x,y,x,y-r*.4,x,y-r*.78,.8,.8,'#12080c');for(let i=0;i<12;i+=3)pt(x+Math.cos(i*.5236)*r*.84-.5,y+Math.sin(i*.5236)*r*.84-.5,'#12080c',1.4,1.4);}

const SHOTS=[
// 0 acorda com o ladrao
(t,k,d)=>{const e=suave((k-.4)/(d*.45)),ac=k>d*.62;casa(t);sofa(56,196,1,{almofada:false});alc(t,54,150,.7,{empe:false,mudo:true,blink:ac?0:1,lx:ac?1:0,feliz:ac,maos:[[30,232],ac?[86,222]:[76,234]]});
  const x=206-66*e;ladrao(t,x,158,.76,{mudo:true,lx:-.9,arregala:ac,corre:e>0&&e<1,maos:[[x-30,206],[x+28,222]]});lanterna([x-30,206],-1,.8);if(e>.9)feixe(t,x-46,203,-1,90,46);if(!ac)for(let i=0;i<3;i++){const u=(t*.5+i*.33)%1;texto(90+u*12,134-u*24,'z','#c8d8ff',7+u*6);}return[90,172,1+.06*suave(k/d)];},
// 1 ate que enfim
(t,k,d)=>{casa(t,true);const h=[122,204],m=[104+Math.sin(t*16)*3,190];alc(t,90,146,1,{bravo:true,maos:[m,h]});caixa(116,208,13,8,2,P.preto);elip(122,211,6,6,P.ouro,{base:3.8});elip(122,211,4,4,P.branco,{base:4.4});return[90,166,1.16+.16*suave(k/d)];},
// 2 perdeu
(t,k,d)=>{const u=suave(k/.25),m=mola(k-.12,16,6)*.1;casa(t,true);const h=[62,214-10*u];mole(92,330,m,0,()=>{ladrao(t,92,146,1.15,{bravo:true,maos:[h,[146,186+Math.sin(t*12)*4]]});lanterna(h,-1,1.5);});feixe(t,32,199,-1,60,40);return[88+Math.sin(k*46)*1.4*(1-suave(k)),166,1.1+.16*suave(k/d)];},
// 3 assalto e o preco
(t,k,d)=>{casa(t,true);alc(t,90,146,1.05,{bravo:k<d*.3,lx:k>d*.5?-.8:0,maos:[[40,218],[140,218]]});return[90,164,1.16+.2*suave(k/d)];},
// 4 so quero o celular
(t,k,d)=>{casa(t,true);ladrao(t,90,146,1.15,{triste:k>d*.4,arregala:true,maos:[[34,196],[146,196]]});return[90,166,1.12+.14*suave(k/d)];},
// 5 e a geladeira
(t,k,d)=>{casa(t,true);gelo(132,286,1.2);const h=[92,178+Math.sin(t*9)*3];alc(t,44,150,.7,{lx:k<d*.4?0:1,maos:[[22,232],h]});tubo([h,[104,h[1]-3]],2.6,P.pele);return[90,174,1+.08*suave(k/d)];},
// 6 descendo a escada
(t,k,d)=>{escada();const u=k/d,p=Math.abs(Math.sin(k*5)),x=52+46*u,y=112+25*u-p*3;const f=(k*5/Math.PI)%1,am=Math.max(0,1-f*3)*.11,g_=Math.sin(k*5)*.07;mole(x-4,y+76,am,g_,()=>gelo(x-4,y+76,.84));mole(x+4,y+136,am*.9,0,()=>ladrao(t,x+4,y+26,.66,{triste:true,treme:1.2,suor:true,agacha:1,ly:.5,maos:[[x-26,y+50],[x+34,y+50]]}));poeira(x+4,y+136,f*.63,26);gotas(t,x+4,y+24,8,{vx:55,vy:55,larg:40});return[90,176,1+.06*u];},
// 7 dobra o joelho
(t,k,d)=>{escada();const b_=Math.sin(t*9)*.018;mole(130,250,b_,Math.sin(t*4)*.05,()=>gelo(130,250,.66));mole(134,294,b_*2,0,()=>ladrao(t,134,204,.54,{mudo:true,triste:true,treme:1.6,suor:true,agacha:1,lx:-.8,ly:-.6,maos:[[108,224],[160,224]]}));gotas(t,134,203,6,{vx:40,vy:42,larg:33});const h=[72,176+Math.sin(t*3)*2],q=[96,148+Math.sin(t*10)*4];alc(t,46,110,.62,{bravo:true,lx:.9,ly:.8,maos:[[22,170],q]});xicara(18,164,.9,P.vermelho);return[86,160,1.02+.08*suave(k/d)];},
// 8 tenta fugir, voce tranca
(t,k,d)=>{if(k<d*.5){casa(t,true);portaCasa(.0);const u=k/(d*.5);const x=20+50*u;ladrao(t,x,140,.8,{mudo:true,arregala:true,corre:true,suor:true,lx:.9,vira:4,maos:[[x-34,196],[x+40,176]]});return[90,170,1.02];}
  const q=(k-d*.5)/(d*.5),g_=suave((q-.35)/.3);tela(0,0,180,320,(x,y,px,py)=>tom(P.ruivo,2.6+Math.sin(x*.22+Math.sin(y*.03)*3)*.35,px,py));caixa(54,92,72,130,10,P.ouro,{base:3});elip(90,140,15,15,P.preto,{base:1.4});caixa(83,146,14,40,3,P.preto,{base:1.2});
  const w=5+22*Math.abs(1-g_*.9);elip(90,150+0,9,9,P.branco,{base:3});tubo([[90,150],[90,196]],5,P.branco,{base:3});elip(90,214,w*.8,18,P.branco,{base:3});elip(90,214,w*.4,10,P.ouro,{base:2,contorno:false});tubo([[130,330],[112,244]],[26,20],P.mostarda);elip(104,230,17,15,P.pele,{base:3});for(let i=0;i<3;i++)tubo([[100+i*6,224],[88+i*3,210+i*7]],[6,5],P.pele,{base:3.2});
  if(g_>.9)for(let i=0;i<6;i++){const a=-2.9+i*.5;sobr(90+Math.cos(a)*50,120+Math.sin(a)*34,90+Math.cos(a)*58,120+Math.sin(a)*42,90+Math.cos(a)*68,120+Math.sin(a)*52,1.6,.8,'#fff2a8');}const z8=(q-.64)*d*.5;faiscas(90,140,z8,22);return[90+mola(z8,40,9)*2.4*(z8>0),168,1.1+.15*q];},
// 9 embrulhar os copos
(t,k,d)=>{tela(0,0,180,320,(x,y,px,py)=>tom(P.preto,1.4+Math.max(0,1-Math.hypot((x-90)/90,(y-180)/130))*2.2,px,py));const h=[90,236];alc(t,90,140,1.05,{bravo:true,baixa:0,blink:.35,maos:[[60,246],[116,232]]});xicara(112,218,1.7);polegar([116,226],1.1);luz(90,262,100,'#b07018',.75);return[90,160,1.14+.34*suave(k/d)];},
// 10 quatro da manha
(t,k,d)=>{casa(t,true);relogio(146,86,16,4);ladrao(t,90,158,.9,{mudo:true,triste:true,lagrima:true,sentado:true,ly:.7,treme:.5,maos:[[70,236],[110,236+Math.sin(t*8)*2]]});jornal(90,286,1.05);xicara(90,232+Math.sin(t*8)*2,1.1);
  const C=[P.branco,P.vermelho,P.azulc,P.ouro,P.rosa];for(const[bx,n]of[[33,5],[143,5]])for(let l=0;l<n;l++)for(let i=0;i<n-l;i++)xicara(bx+(i-(n-l-1)/2)*(n>4?10.5:11),300-l*13,.72,C[(i*3+l*2)%5]);return[90,178,1+.1*suave(k/d)];},
// 11 eu tenho familia
(t,k,d)=>{casa(t,true);ladrao(t,90,148,1.2,{triste:true,lagrima:true,treme:.6,maos:[[70,236],[110,236]]});xicara(90,232,1.5);return[90,164,1.2+.2*suave(k/d)];},
// 12 chama eles
(t,k,d)=>{casa(t);sofa(90,200,1.2,{almofada:false});const q=[132,196];alc(t,90,146,.8,{empe:false,feliz:k>d*.5,maos:[[48,226],q]});xicara(137,188,1,P.vermelho);vaporzinho(t,136,178,5);return[90,172,1+.05*suave(k/d)];},
// 13 a familia chega
(t,k,d)=>{casa(t,true);caixa(14,58,152,178,3,P.ruivo,{base:1.6});tela(20,64,160,234,(x,y,px,py)=>tom(P.farda,1.9+(y-64)/130,px,py));elip(90,80,9,9,P.ouro,{base:4.4,contorno:false});const e_=i=>k-d*(.12+i*.2),s=i=>e_(i)>0?1:0,cai=(i,x,y,f)=>{const q=Math.min(1,e_(i)/.2);mole(x,y,e_(i)>.2?mola(e_(i)-.2,15,6)*.13:-.06,0,()=>f(y-26*(1-q*q)));poeira(x,y,e_(i)-.2,22);};
  if(s(0)>0)cai(0,43,284,y=>gente(t,'mae',43,y,.98,{brava:true,maos:[[22,y-62],[62,y-62]]}));if(s(1)>0)cai(1,92,290,y=>gente(t,'primo',92,y,.96,{maos:[[72,y-62],[112,y-62]]}));if(s(2)>0)cai(2,139,294,y=>bodeG(t,139,y,.86,{civil:true}));return[90,178,1+.03*suave(k/d)];},
// 14 foi pra isso que eu te criei
(t,k,d)=>{casa(t,true);if(k<d*.5){const y=306-130*1.32;gente(t,'mae',90,306,1.32,{brava:true,maos:[[46,y+92],[138,y+42+Math.sin(t*12)*5]]});return[90,172,1.06+.08*suave(k/d)];}
  ladrao(t,138,166,.74,{mudo:true,triste:true,treme:1.4,suor:true,lx:-.9,maos:[[116,226],[158,232]],atras:true});const ks=k-d*.5-.22,q_=Math.min(1,(k-d*.5)/.22);mole(106,274,ks>0?mola(ks,15,6)*.16:-.08,0,()=>sofa(106,222-40*(1-q_*q_),.84));poeira(106,274,ks,46);gotas(t,138,164,6,{vx:40,vy:42,larg:45});gente(t,'mae',38,290,1.02,{brava:true,maos:[[18,226],[66,186+Math.sin(t*12)*4]]});return[90,178,1.03];},
// 15 seis da manha
(t,k,d)=>{rua(t*.0);const tr=Math.sin(t*34)*.006;mole(84,252,tr+mola(k,9,2.5)*.03,0,()=>caminhao(84,252,.86));for(let i=0;i<6;i++){const u=(t*.8+i/6)%1;nevoa(8-u*10,240-u*26,4+u*9,'#a8a0b8',.5*(1-u));}const u=suave((k-d*.5)/(d*.35));const kv=k-d*.85;mole(-50+92*u,308,0,kv>0?mola(kv,13,5)*.05:0,()=>viatura(t,-50+92*u,308,.76));return[90,184,1+.05*suave(k/d)];},
// 16 me prende
(t,k,d)=>{rua(0);const u=suave(k/.35);capiv(t,126,292,.9,{});const x=20+44*u;mole(x,310,mola(k-.33,13,4)*.12,0,()=>ladrao(t,x,182,.78,{triste:true,lagrima:true,arregala:true,lx:.9,ly:-.4,vira:3,maos:[[x-6,228],[x+7,228]]}));return[90,182,1.03+.1*suave(k/d)];},
// 17 prende depois
(t,k,d)=>{rua(0);alc(t,90,146,1,{lx:k>d*.45?-.6:0,ly:k>d*.45?.6:0,maos:[[56,238],[126,212+Math.sin(t*7)*3]]});prancheta(52,228,1.1);tubo([[126,212],[120,196]],1.6,P.ouro,{base:3.4});return[90,166,1.14+.14*suave(k/d)];},
// 18 essa geladeira
(t,k,d)=>{rua(0);gelo(130,284,1.08);capiv(t,48,292,1,{});return[90,182,1+.05*suave(k/d)];},
// 19 esse sofa tambem
(t,k,d)=>{rua(0);if(k<d*.45){sofa(90,206,1.35);return[90,206,1.12+.15*suave(k/d)];}capiv(t,90,330,1.5,{arregala:k>d*.7});return[90,150,1.1+.24*suave((k-d*.45)/(d*.5))];},
// 20 porta-retratos
(t,k,d)=>{paredeListrada(320,P.vinho,3);fundoPronto(true);COR=['#3a50a8','#ffc890',.16];retrato(50,104,66,78,'quepe');retrato(130,104,66,78,'praia',P.azulc);retrato(50,200,66,78,'formatura',P.roxo);retrato(130,200,66,78,'bebe',P.rosa);const u=suave(k/d);return k<d*.45?[90,166,1]:k<d*.72?[50,110,1.9]:[130,196,1.9];},
// 21 essa casa e da senhora
(t,k,d)=>{rua(0);alc(t,90,150,1.05,{medo:1,lx:.3,maos:[[58,226],[122,226]]});return[90,160,1.18+.36*suave(k/d)];},
// 22 e, caralho
(t,k,d)=>{const sh=Math.sin(k*62)*4*Math.max(0,1-k*.9);rua(0);COR=['#801828','#ffb080',.3];mole(90,352,-mola(k,15,4)*.09,0,()=>capiv(t,90,352,1.6,{brava:true,arregala:true,maos:[[30,232],[150,232]]}));if(voz(t,'capivara')>.15)gotas(t,90,182,12,{vx:110,vy:50,larg:20,r:1.7,vida:.6,centro:true});return[90+sh,154,1.16+.2*suave(k/.4)];},
// 23 frete
(t,k,d)=>{rua(0);const u=suave((k-d*.35)/.35);capiv(t,142,294,.82,{brava:true,arregala:true});const h=[72+16*u,212];alc(t,46,150,.72,{lx:.9,feliz:k>d*.55,maos:[[22,236],h]});mole(h[0]+4,h[1]+10,-mola(k-d*.7,16,5)*(k>d*.7)*.14,0,()=>prancheta(h[0]+4,h[1]-14,1.25,true));return[90,176,1+.04*suave(k/(d-.5))];}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);g.putImageData(im,0,0);
  if(i===T.length-1&&k>d-.5){g2.fillStyle='#000';g2.fillRect(0,0,W,H);return c2.toDataURL('image/png');}
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
