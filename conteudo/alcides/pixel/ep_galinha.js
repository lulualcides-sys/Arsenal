// Comedia: a galinha tem advogado.
let BOCA;
window.init=d=>{T=d.t;BOCA=d.boca;return d.fim};
Object.assign(ELENCO,{mae:{pele:'pele',roupa:'roxo',calca:'roxo',rx:17,ry:19,corpo:18,cab:'coque',cor:'preto',brinco:true,boca:'reta'},jeff:{pele:'clara',roupa:'vermelho',calca:'jeans',rx:15,ry:20,corpo:16,cab:'bone',cor:'azulc',boca:'torta'},tia:{pele:'clara',roupa:'rosa',calca:'roxo',rx:18,ry:20,corpo:22,cab:'cachos',cor:'ruivo',brinco:true,boca:'reta'},
 avo:{pele:'velho',roupa:'azulc',calca:'roxo',rx:17,ry:18,corpo:19,baixo:6,cab:'coque',cor:'branco',oculos:true,boca:'reta'},
 tio:{pele:'clara',roupa:'verde',calca:'preto',rx:21,ry:21,corpo:27,cab:'careca',cor:'ruivo',bigode:true,boca:'reta'},
 guri:{pele:'pele',roupa:'ouro',calca:'jeans',rx:16,ry:17,corpo:13,cab:'bone',cor:'vermelho',boca:'reta'},
 primo:{pele:'pele',roupa:'preto',calca:'jeans',rx:16,ry:21,corpo:16,alto:4,cab:'lado',cor:'preto',boca:'reta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function escurece(a){for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}}
function fundoLiso(ramp,v=2.8){tela(0,0,180,320,(x,y,px,py)=>tom(ramp,v-Math.hypot((x-90)/130,(y-140)/200)*1.3+(((x%20)+20)%20<1?-.45:0),px,py));}
function lagrima(x,y,u,r){const yy=y+u*r*9;tubo([[x,y],[x,yy]],r*.25,P.azulc,{base:4,contorno:false});elip(x,yy,r*.7,r,P.azulc,{base:4.2,forca:1.4,contorno:false});pt(x-r*.3,yy-r*.5,'#ffffff',r*.35,r*.35);}
// salao de festa: parede, bandeirinhas e baloes nos cantos
function choraFig(t,nome,x,y,s,vira=0){x+=vira;const c=ELENCO[nome],hy=y+((c.baixo||0)-(c.alto||0))*s;for(const d of [-1,1])lagrima(x+d*c.rx*.42*s,hy+(c.oculos?2:2.6)*s,(t*.9+(d>0?.5:0))%1,1.5*s);}
function choraAl(x,y,s,u){for(const d of [-1,1])lagrima(x+d*15*s,y+7*s,u,2*s);}
// coxinha presa na mao direita: desenha a coxinha e depois os dedos por cima
function segura(h,s,cs){const[hx,hy]=h;coxinha(hx-7*s,hy-7*s,cs);tubo([[hx+5*s,hy+5*s],[hx-2*s,hy+1*s],[hx-9*s,hy-1*s]],[5*s,4*s,3*s],P.pele);}
function mesa(x,y,w){for(const lx of [x+6,x+w-10])caixa(lx,y+8,5,320-y,1,P.ruivo,{base:1.8});caixa(x,y,w,11,3,P.ruivo,{base:3.2});}
function festa(ramp=P.parede){fundoLiso(ramp,3);tela(0,262,180,320,(x,y,px,py)=>{const d=y-262,l=Math.floor(d/12),xx=x+l*31;let v=2.4-d/150;if(d%12<1||((xx%56)+56)%56<1)v=.8;return tom(P.ruivo,v,px,py);});caixa(-4,259,188,5,1,P.preto);
  const cs=[P.vermelho,P.ouro,P.azulc,P.verde,P.rosa];sobr(0,44,90,62,180,44,.5,.5,'#d2d0de');for(let i=0;i<9;i++){const x=8+i*20,y=45+18*(x/180)*(1-x/180)*2+2;forma(x-7,y,x+7,y+13,(px,py)=>Math.abs(px-x)<(y+13-py)*.55?[(px-x)/9,0]:null,cs[i%5],{base:3.2});}
  for(const[x,y,c]of[[14,82,P.vermelho],[28,66,P.ouro],[166,82,P.azulc],[152,66,P.rosa]]){sobr(x,y+12,x+3,y+30,x-2,y+46,.35,.35,'#a4a2bc');elip(x,y,9,12,c,{base:3.2});elip(x-3,y-5,2,3,P.branco,{base:4.6,contorno:false});}}
function coxinha(x,y,s=1){forma(x-11*s,y-17*s,x+11*s,y+10*s,(px,py)=>{const v=(py-y)/(10*s);const w=v<0?11*s*(1+v*.58):11*s*Math.sqrt(Math.max(0,1-v*v));return v>=-1.7&&v<=1&&Math.abs(px-x)<w?[(px-x)/(w+1),v*.5]:null;},P.ouro,{base:2.6});for(let i=0;i<14;i++)pt(x-7*s+ruido(i,6)*14*s,y-6*s+ruido(i,7)*13*s,'#6a3c0c',.8*s,.8*s);}
function bandeja(x,y){caixa(x-34,y,68,6,3,P.branco,{base:3.4});for(const[a,b]of[[-20,-8],[0,-8],[20,-8],[-10,-22],[10,-22]])coxinha(x+a,y+b,.8);}
const al=(t,x,y,s,o={})=>alcides(t,t,x,y,s,Object.assign({empe:true,blink:(t%2.3)<.13?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0},o));
function gente(t,nome,x,y,s,o={},riso){figurante(x,y,nome,Object.assign({s,empe:true,blink:((t+x*.09)%2.8)<.13?1:0,tempo:t,semBoca:!!riso},o));if(riso){const c=ELENCO[nome];sorriso(x,y+((c.baixo||0)-(c.alto||0)+14)*s,riso[0]*s,riso[1]*s,s*.62);}}
const pula=(t,f,a=6)=>Math.round(Math.abs(Math.sin(t*f))*a);

// polegar por cima do que esta na mao
function dedo(h,s,pele=P.pele){const[x,y]=h;tubo([[x+5*s,y+5*s],[x-2*s,y+1*s],[x-9*s,y-1*s]],[5*s,4*s,3*s],pele);}

// ---- bichos e ETs ----
function penas(cx,cy,rx,ry,p){let lin=0;for(let y=cy-ry+p*.8;y<cy+ry-p*.4;y+=p*.75,lin++){const w=rx*Math.sqrt(Math.max(0,1-((y-cy)/ry)**2))*.86;for(let x=cx-w+(lin%2)*p*.5;x<cx+w-p*.4;x+=p)sobr(x,y,x+p*.5,y+p*.62,x+p,y,p*.13,p*.07,'#b4b2cc');}}
function galinha(t,x,y,s,o={}){const Q=v=>v*s,dv=o.d||1;sombra(x,y,Q(24),Q(5));
  for(const d of [-1,1]){tubo([[x+d*Q(7),y-Q(12)],[x+d*Q(8),y-Q(2)]],Q(2),P.laranja,{base:3.4});for(const a of [-1,0,1])tubo([[x+d*Q(8),y-Q(2)],[x+d*Q(8)+a*Q(5),y+Q(1)]],Q(1.2),P.laranja,{base:3.4});}
  for(let i=0;i<3;i++)elip(x-dv*Q(22+i*2),y-Q(34+i*6),Q(10),Q(5),P.branco,{base:3+i*.3});
  elip(x,y-Q(26),Q(24),Q(19),P.branco,{base:3.8});
  penas(x,y-Q(26),Q(22),Q(17),Q(6));
  const hx=x+dv*Q(13),hy=y-Q(56);tubo([[x+dv*Q(7),y-Q(34)],[hx,hy+Q(6)]],Q(10),P.branco,{base:3.8});
  for(let i=0;i<3;i++)elip(hx-Q(6)+i*Q(6),hy-Q(14)-(i===1?Q(2):0),Q(4),Q(6),P.vermelho,{base:3.4});
  elip(hx,hy,Q(13),Q(13),P.branco,{base:4});
  for(const d of [-1,1])olho(hx+d*Q(5.5),hy-Q(2),Q(4.4),Q(4.8),o.blink??((t%3)<.12?1:0),0,0,P.preto);
  const ab=o.fala?Math.abs(Math.sin(t*13))*Q(4):0;forma(hx-Q(5),hy+Q(2),hx+Q(5),hy+Q(8),(px,py)=>Math.abs(px-hx)<(hy+Q(8)-py)*.8?[0,-.3]:null,P.ouro,{base:3.8});
  if(ab>.5)forma(hx-Q(3),hy+Q(7)+ab*.3,hx+Q(3),hy+Q(8)+ab,(px,py)=>Math.abs(px-hx)<(hy+Q(8)+ab-py)*.6?[0,.4]:null,P.laranja,{base:3});
  elip(hx,hy+Q(12)+ab,Q(2.4),Q(4),P.vermelho,{base:3});
  if(o.asa){tubo([[x-dv*Q(2),y-Q(30)],[x-dv*Q(24),y-Q(48)],[x-dv*Q(28),y-Q(66)]],[Q(9),Q(8),Q(3)],P.branco,{base:3.2});}
  else if(o.aponta){tubo([[x,y-Q(30)],[x+o.aponta*Q(26),y-Q(34)],[x+o.aponta*Q(42),y-Q(36)]],[Q(9),Q(6),Q(2.5)],P.branco,{base:3.2});}
  else{elip(x-dv*Q(4),y-Q(25),Q(13),Q(9),P.branco,{base:3.1});for(let i=0;i<3;i++)sobr(x-dv*Q(15),y-Q(27-i*4),x-dv*Q(8),y-Q(20-i*4),x+dv*Q(3),y-Q(24-i*4),Q(.9),Q(.4),'#9c9ab8');}
  if(o.chora)for(const d of [-1,1])lagrima(hx+d*Q(5.5),hy+Q(2),(t*.9+(d>0?.5:0))%1,Q(2.2));}
function bode(t,x,y,s,o={}){const Q=v=>v*s;sombra(x,y,Q(28),Q(6));
  for(const d of [-1,1]){tubo([[x+d*Q(10),y-Q(38)],[x+d*Q(12),y-Q(4)]],Q(6),P.preto,{base:2.8});elip(x+d*Q(13),y-Q(2),Q(7),Q(4),P.cabelo,{base:2});}
  caixa(x-Q(24),y-Q(88),Q(48),Q(56),Q(14),P.preto,{base:3});forma(x-Q(11),y-Q(88),x+Q(11),y-Q(64),(px,py)=>Math.abs(px-x)<(y-Q(64)-py)*.46?[0,0]:null,P.branco,{base:4.2});
  forma(x-Q(4),y-Q(86),x+Q(4),y-Q(58),(px,py)=>Math.abs(px-x)<(py<y-Q(66)?Q(3.6):Math.max(0,y-Q(58)-py)*.45)?[0,0]:null,P.vermelho,{base:3.4});
  const hy=y-Q(112);for(const d of [-1,1]){tubo([[x+d*Q(9),hy-Q(18)],[x+d*Q(20),hy-Q(38)],[x+d*Q(32),hy-Q(36)]],[Q(6),Q(4),Q(1.5)],P.ouro,{base:2});tubo([[x+d*Q(16),hy-Q(8)],[x+d*Q(34),hy+Q(2)]],[Q(7),Q(3)],P.velho,{base:2});}
  elip(x,hy,Q(20),Q(24),P.velho,{base:2.8});elip(x,hy+Q(15),Q(12),Q(11),P.velho,{base:3.6});
  for(const d of [-1,1]){const ex=x+d*Q(9),ey=hy-Q(6);elip(ex,ey,Q(6),Q((t%3)<.12?1:6),P.ouro,{base:4.2});if((t%3)>=.12)pt(ex-Q(4),ey-Q(1.2),'#0a0408',Q(8),Q(2.6));sobr(ex-d*Q(5),ey-Q(9),ex,ey-Q(11),ex+d*Q(7),ey-Q(8),Q(2),Q(1),'#1a0e14');pt(x+d*Q(4)-Q(1),hy+Q(13),'#1a0e14',Q(2.4),Q(2.4));}
  tubo([[x,hy+Q(31)],[x+Q(1),hy+Q(45)]],[Q(4),Q(1)],P.branco,{base:3});const ab_=o.fala?Math.abs(Math.sin(t*12)):0;if(ab_>.15)elip(x,hy+Q(19),Q(5),Q(1.5+ab_*4),P.boca);else tubo([[x-Q(5),hy+Q(18)],[x,hy+Q(20)],[x+Q(5),hy+Q(18)]],Q(1.2),P.preto);
  const h=[[x-Q(36),y-Q(44)],[x+Q(36),y-Q(52)]];for(const d of [-1,1]){const m=h[d<0?0:1];tubo([[x+d*Q(20),y-Q(78)],[x+d*Q(34),y-Q(66)],m],[Q(8),Q(7),Q(5)],P.preto,{base:3});elip(m[0],m[1],Q(6),Q(7),P.velho,{base:2.4});}
  if(o.maleta){const[mx,my]=h[0];caixa(mx-Q(16),my+Q(5),Q(32),Q(22),Q(4),P.cabelo,{base:3});tubo([[mx-Q(6),my+Q(6)],[mx,my-Q(1)],[mx+Q(6),my+Q(6)]],Q(1.8),P.cabelo,{base:2});caixa(mx-Q(3),my+Q(13),Q(6),Q(5),1,P.ouro,{base:4});}}
function pombo(t,x,y,s,i){const Q=v=>v*s,v=Math.sin(t*1.7+i*2.1)>0?1:-1,bic=((t+i*.7)%2.6)<.25?Q(7):0;
  for(const d of [-1,1])tubo([[x+d*Q(5),y-Q(8)],[x+d*Q(6),y]],Q(1.6),P.laranja,{base:3});
  elip(x,y-Q(17),Q(15),Q(12),P.velho,{base:2.6});elip(x-v*Q(14),y-Q(14),Q(8),Q(4),P.preto,{base:3});const hx=x+v*Q(8),hy=y-Q(33)+bic;tubo([[x+v*Q(5),y-Q(22)],[hx,hy]],Q(6),P.roxo,{base:3});
  elip(hx,hy,Q(8),Q(8),P.velho,{base:3});pt(hx+v*Q(2)-Q(1.5),hy-Q(3),'#f8b030',Q(3.4),Q(3.4));pt(hx+v*Q(2)-Q(.6),hy-Q(2.2),'#0a0408',Q(1.8),Q(1.8));tubo([[hx+v*Q(7),hy+Q(1)],[hx+v*Q(14),hy+Q(3)]],[Q(2.6),Q(.8)],P.ouro,{base:2.6});}
function et(t,x,y,s,o={}){const Q=v=>v*s;sombra(x,y,Q(22),Q(5));
  for(const d of [-1,1]){tubo([[x+d*Q(7),y-Q(26)],[x+d*Q(9),y-Q(3)]],Q(4),P.verde,{base:3.6});elip(x+d*Q(10),y-Q(2),Q(7),Q(3.6),P.verde,{base:3});}
  caixa(x-Q(14),y-Q(58),Q(28),Q(36),Q(11),o.mae?P.rosa:P.azulc,{base:3});
  if(o.mae){caixa(x-Q(10),y-Q(46),Q(20),Q(22),Q(4),P.branco,{base:3.8});
    for(const d of [-1,1]){tubo([[x+d*Q(12),y-Q(52)],[x+d*Q(26),y-Q(44)],[x-d*Q(9),y-Q(46)]],[Q(5),Q(4.4),Q(3.4)],P.verde,{base:3.6});elip(x-d*Q(10),y-Q(46),Q(4.6),Q(4),P.verde,{base:4});
      tubo([[x+d*Q(12),y-Q(40)],[x+d*Q(24),y-Q(28)],[x-d*Q(9),y-Q(33)]],[Q(5),Q(4.4),Q(3.4)],P.verde,{base:3.2});elip(x-d*Q(10),y-Q(33),Q(4.6),Q(4),P.verde,{base:3.6});}}
  else for(const d of [-1,1]){const m=o.maos?o.maos[d<0?0:1]:[x+d*Q(24),y-Q(30)];tubo([[x+d*Q(12),y-Q(52)],[x+d*Q(22),y-Q(40)],m],[Q(5),Q(4),Q(3)],P.verde,{base:3.6});elip(m[0],m[1],Q(4.4),Q(5),P.verde,{base:4});}
  const hy=y-Q(84);forma(x-Q(30),hy-Q(28),x+Q(30),hy+Q(28),(px,py)=>{const v=(py-hy)/Q(27),w=Q(29)*Math.sqrt(Math.max(0,1-v*v))*(v>0?1-v*.5:1);return Math.abs(v)<=1&&Math.abs(px-x)<w?[(px-x)/(w+1)*.9,v*.8]:null;},P.verde,{base:3.8});
  for(const d of [-1,1]){const ex=x+d*Q(11),ey=hy+Q(2);elip(ex,ey,Q(8.5),Q((t%2.9)<.12?1.2:11),P.preto,{base:1.6});if((t%2.9)>=.12)pt(ex-Q(4),ey-Q(6),'#ffffff',Q(3.4),Q(3.4));
    if(o.brava)sobr(ex-d*Q(9),ey-Q(10),ex,ey-Q(14),ex+d*Q(9),ey-Q(17),Q(2.6),Q(1.4),'#0a2a10');
    tubo([[x+d*Q(10),hy-Q(24)],[x+d*Q(17),hy-Q(40)]],Q(1.4),P.verde,{base:3});elip(x+d*Q(17),hy-Q(41),Q(3.6),Q(3.6),P.rosa,{base:4});if(o.mae)for(const a of [0,1])elip(x+d*Q(20-a*9),hy-Q(19+a*6),Q(6),Q(4),P.rosa,{base:3.6});}
  const ab=o.fala?Math.abs(Math.sin(t*12))*Q(4):0;if(ab>.5)elip(x,hy+Q(19),Q(4),ab,P.preto,{base:1});else tubo([[x-Q(5),hy+Q(19)],[x+Q(5),hy+Q(19)]],Q(1),P.preto,{base:1});}
function disco(t,x,y,s){const Q=v=>v*s;elip(x,y-Q(12),Q(26),Q(18),P.azulc,{base:4,forca:1.2});elip(x,y,Q(62),Q(15),P.velho,{base:3.4,forca:1.3});elip(x,y+Q(7),Q(34),Q(7),P.preto,{base:3.4});for(let i=-3;i<=3;i++){const on=(Math.floor(t*6)+i+9)%3===0;elip(x+i*Q(16),y+Q(1),Q(3.4),Q(3.4),on?P.ouro:P.vermelho,{base:on?4.8:3});}luz(x,y+Q(10),Q(60),'#30a060',.6);}
function raio(x,y0,y1,w0,w1){forma(x-w1,y0,x+w1,y1,(px,py)=>Math.abs(px-x)<w0+(w1-w0)*(py-y0)/(y1-y0)?[0,0]:null,P.verde,{contorno:false,base:4.6,forca:0});}
function mesaT(y,x0=6,w=168){caixa(x0,y,w,11,3,P.ruivo,{base:3.2});for(const lx of [x0+8,x0+w-14])caixa(lx,y+10,6,320-y,1,P.ruivo,{base:1.8});}
function ceu(ramp=P.preto){tela(0,0,180,320,(x,y,px,py)=>tom(ramp,1.6+y/240,px,py));for(let i=0;i<50;i++){const s=ruido(i,3)<.2?2:1;pt(ruido(i,1)*180,ruido(i,2)*240,'#ffffff',s,s);}}
const SHOTS=[
(t,k,d)=>{cozinha(t);const susto=k>d*.62,h=[34,232];al(t,54,160,.9,{medo:susto?1:0,lx:1,maos:[h,[72,240]]});
  caixa(29,228,44,30,8,P.velho,{base:2.6});caixa(25,226,52,7,3,P.velho,{base:3.6});tubo([[72,236],[96,234]],3,P.preto,{base:3});dedo(h,1);dedo([72,240],1);mesaT(268,82,92);galinha(t,130,267,1.15,{d:-1});return[90,196,1+.14*suave(k/d)];},
(t,k,d)=>{cozinha(t,{par:P.vermelho,fx:30,jx:122});mesaT(262);const asa=k>1.7;galinha(t,90,261,2.2,{asa,fala:k>2.8,blink:k>1.2&&k<1.5?1:0});return[90,170,1+.22*suave(k/d)];},
(t,k,d)=>{cozinha(t,{jx:30,fx:150});const chega=suave(k/.9);galinha(t,42,308,.9,{d:1});bode(t,125+(1-chega)*110,308,1.1,{maleta:true,fala:k>d*.6});return[90,188,1+.05*suave((k-1)/d*1.4)];},
(t,k,d)=>{tribunal(t);const bate=k<1.4?Math.abs(Math.sin(t*9))*10:0;gente(t,'avo',90,96,1.25,{brava:true,maos:[[60,168],[134,162-bate]]},[9,3]);
  tubo([[134,164-bate],[146,148-bate]],2.4,P.ruivo,{base:2.6});caixa(138,140-bate,20,11,3,P.ruivo,{base:3});dedo([134,162-bate],1.1);
  caixa(20,176,140,100,4,P.ruivo,{base:2.4});caixa(14,172,152,10,3,P.ouro,{base:3});texto(90,201,'JUÍZA','#fff2a8',13);
  for(let i=0;i<4;i++)pombo(t,30+i*40,272,.95,i);caixa(8,272,164,9,3,P.ruivo,{base:3});caixa(8,281,164,40,2,P.ruivo,{base:1.8});return[90,180,1+.14*suave((k-d*.4)/(d*.6))];},
(t,k,d)=>{cozinha(t,{noite:true,par:P.roxo,azul:P.roxo});const jf=suave((k-d*.55)/.5);mesaT(262,0,112);galinha(t,56,261,1.35,{chora:true,fala:true,d:1});if(jf>0){const x=142+(1-jf)*50;gente(t,'jeff',x,152,1.1,{triste:1,vira:-4,maos:[[x-24,226],[x+22,226]]});choraFig(t,'jeff',x,152,1.1,-4);}return[90,186,1+.1*suave(k/d)];},
(t,k,d)=>{quarto(t);const serve=suave((k-d*.5)/.5);caixa(6,196,14,124,3,P.ruivo,{base:2.4});caixa(14,236,112,26,8,P.azulc,{base:3});caixa(14,258,112,14,3,P.ruivo,{base:3});for(const x of [20,112])caixa(x,270,8,50,1,P.ruivo,{base:1.8});caixa(20,222,34,18,8,P.branco,{base:4});
  galinha(t,74,240,1.05,{d:1,blink:(t%1.6)<.3?1:0});caixa(92,214,30,17,7,P.preto,{base:3});for(const[x,c]of[[99,P.azulc],[115,P.vermelho]])elip(x,222,3,3,c,{base:4});tubo([[76,212],[94,224]],[7,3],P.branco,{base:3.2});
  const x=146;gente(t,'mae',x,142,1.05,{vira:-5,maos:[[x-26,212],[x+14,226]]},[9,5]);elip(x-28,212,15,6,P.velho,{base:3.4});for(let i=0;i<12;i++)elip(x-37+ruido(i,4)*18,207+ruido(i,6)*5,2,2,P.ouro,{base:4});dedo([x-26,212],1);return[90,190,1+.1*suave(k/d)];},
(t,k,d)=>{espaco(t);const desce=suave(k/(d*.8)),y=40+desce*86;raio(90,y+8,300,18,46*desce+18);disco(t,90+Math.sin(t*3)*6*(1-desce),y,1.1);
  al(t,44,206,.66,{medo:1,ly:-1,lx:1,tx:tremida(t,1),maos:[[22,282],[66,282]]});galinha(t,138,300,.9,{d:-1,blink:0});return[90,180,1.12-.1*suave(k/d)];},
(t,k,d)=>{espaco(t);disco(t,90,76,.9);const ap=k>d*.42;const ets=[[30,206,.82],[92,192,.9],[150,206,.82]];ets.forEach(([x,y,s],i)=>et(t,x,y,s,{maos:[[x-18,y-26],[x+18,y-26]],fala:!ap&&i===1}));
  mesaT(284,0,92);galinha(t,42,283,1,{aponta:ap?1:0,fala:ap,d:1});al(t,134,230,.6,{medo:ap?1:0,lx:-1,tx:ap?tremida(t,1.3):undefined,maos:[[114,300],[154,300]]});return[90,190,1+.12*suave((k-d*.4)/(d*.6))];},
(t,k,d)=>{espaco(t);const u=suave(k/d),y=208-u*92;disco(t,90,62,1.2);raio(90,74,320,30,70);al(t,90+Math.sin(t*4)*3,y,.72,{medo:1,ly:1,maos:[[50+Math.sin(t*9)*6,y+10],[130-Math.sin(t*9)*6,y+10]]});galinha(t,34,308,.8,{asa:(t%1)<.5,d:1});return[90,170,1.06];},
(t,k,d)=>{espaco(t);elip(146,54,26,26,P.laranja,{base:3.4,forca:1.4});tubo([[112,64],[146,58],[180,44]],2.4,P.ouro,{base:3});elip(30,34,9,9,P.azulc,{base:3.6});
  tela(0,252,180,320,(x,y,px,py)=>tom(P.rosa,2.2-(y-252)/90,px,py));for(const[x,y,r]of[[28,272,13],[150,290,17],[118,262,7]])elip(x,y,r,r*.45,P.roxo,{base:2.2});
  const ronca=(t*2.2)%1<.4&&k>1.5;al(t,90,160,1.05,{medo:1,lx:Math.sin(t*1.4),maos:[[68,256+(ronca?2:0)],[112,256+(ronca?2:0)]]});return[90,188,1+.14*suave(k/d)];},
(t,k,d)=>{espaco(t);tela(0,270,180,320,(x,y,px,py)=>tom(P.rosa,2.2-(y-270)/90,px,py));const cruza=suave(k/.4),fala=k>d*.6;et(t,90,296,1.85,{mae:true,brava:true,fala});
  if(k>d*.82){const z=suave((k-d*.82)/.3);al(t,34,286-z*26,.5,{medo:1,ly:-1,lx:1,maos:[[18,330],[50,330]]});}return[90,172,1+.12*suave(k/d)];},
(t,k,d)=>{espaco(t);tela(0,270,180,320,(x,y,px,py)=>tom(P.rosa,2.2-(y-270)/90,px,py));et(t,126,286,1.35,{mae:true,brava:true,fala:true});
  al(t,46,172,.55,{medo:1,lx:1,ly:1,maos:[[30,238],[66,238]]});mesaT(262,10,86);bandeja(52,256);return[90,190,1+.22*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.roxo,2.2);for(let i=0;i<8;i++){const a=t*1.5+i*.785;forma(0,0,180,320,(px,py)=>{let v=Math.atan2(py-170,px-90)-a;v=Math.atan2(Math.sin(v),Math.cos(v));return Math.abs(v)<.13?[0,0]:null;},[P.rosa,P.azulc,P.ouro,P.verde][i%4],{contorno:false,base:2.2,forca:0});}
  const z=suave((k-d*.5)/.35);dj(t,90,226,1.5);return[90,150+z*20,1+.12*suave(k/d)+.3*z];},
(t,k,d)=>baile(t,k,d)];
// ---- DJ e baile ----
function dj(t,x,y,s){const Q=v=>v*s,gx=x-Q(10),gy=y+Q(4),b=t*Math.PI/.4615,cab=Math.sin(b*2)*Q(2);
  galinha(t,gx,gy+cab,s,{d:1,fala:true});const hx=gx+Q(13),hy=gy+cab-Q(56);
  tubo([[hx-Q(16),hy],[hx-Q(12),hy-Q(17)],[hx,hy-Q(21)],[hx+Q(12),hy-Q(17)],[hx+Q(16),hy]],Q(2.6),P.preto,{base:2.4});for(const d of [-1,1])elip(hx+d*Q(16),hy+Q(1),Q(5.5),Q(8),P.vermelho,{base:3.4});
  caixa(x-Q(40),y-Q(14),Q(80),Q(58),Q(5),P.preto,{base:2.8});caixa(x-Q(40),y-Q(14),Q(80),Q(7),Q(3),P.velho,{base:3.4});
  for(const d of [-1,1]){const dx=x+d*Q(22);elip(dx,y-Q(13),Q(15),Q(5),P.preto,{base:1.8});elip(dx,y-Q(13),Q(4),Q(1.8),P.vermelho,{base:4});pt(dx+Math.cos(t*9)*Q(10),y-Q(13)+Math.sin(t*9)*Q(3),'#ffffff',Q(2.4),Q(1.4));
    tubo([[x+d*Q(6),y-Q(28)],[dx+Math.sin(t*14+d)*Q(5),y-Q(15)]],[Q(6),Q(3)],P.branco,{base:3.4});}
  const c=['#ff5c8a','#ffd04a','#56d8ff','#8fd090'];for(let i=0;i<9;i++){const h=Q(4+Math.abs(Math.sin(b+i*1.3))*20);pt(x-Q(34)+i*Q(8),y+Q(32)-h,c[i%4],Q(5),h);}}
function baile(t,k,d){const bt=k/.4615,fase=bt%1,batida=Math.floor(bt),b=k*Math.PI/.4615,cores=[P.rosa,P.azulc,P.ouro,P.verde,P.vermelho];
  fundoLiso(cores[Math.floor(batida/2)%5],1.9);for(let i=0;i<6;i++){const a=t*2.4+i*1.047;forma(0,30,180,212,(px,py)=>{let v=Math.atan2(py-56,px-90)-a;v=Math.atan2(Math.sin(v),Math.cos(v));return Math.abs(v)<.09?[0,0]:null;},cores[(i+batida)%5],{contorno:false,base:3,forca:0});}
  tela(0,212,180,320,(x,y,px,py)=>{const v=y-212,xx=(x-90)/(1+v/120),cx=Math.floor(xx/24),cy=Math.floor(Math.pow(v,.9)/13),i=((cx+cy+batida)%5+5)%5;return tom(cores[i],((cx+cy+batida)&1)?3.6:1.6,px,py);});
  tubo([[90,0],[90,30]],1,P.velho,{base:3});elip(90,44,15,15,P.velho,{base:3.6,forca:1.5});for(let y=34;y<56;y+=5)for(let x=78;x<104;x+=5)if(Math.hypot(x-90,y-44)<13)pt(x,y,(batida+x+y)%3?'#d2d0de':'#ffffff',2.4,2.4);luz(90,44,55,'#8080c0',.5);
  const pulo=(f,a=9)=>Math.round(Math.abs(Math.sin((b+f)/2))*a),ginga=(f,a=6)=>Math.sin((b+f)/2)*a,sobe=f=>Math.sin((b+f)/2)>0;
  const fig=(nm,x,y,s,f)=>{const X=x+ginga(f),Y=y-pulo(f),u=sobe(f);gente(t,nm,X,Y,s,{maos:[[X-30*s,Y+(u?-4:66)*s],[X+30*s,Y+(u?66:-4)*s]]},[10,7]);};
  const ORDEM=[0,0,1,2,0,3,4,0,5,6],solo=(k>d-2.4||batida<2)?0:ORDEM[Math.floor(batida/2)%ORDEM.length];
  if(solo){const u=sobe(0),X=90+ginga(0,8),Y=-pulo(0,10);
    if(solo===1){al(t,X,150+Y,1.3,{semBoca:true,maos:[[X-52,150+Y+(u?-10:120)],[X+52,150+Y+(u?120:-10)]]});sorriso(X,150+Y+44,16,11,1.3);}
    if(solo===2)dj(t,90,224+Y/2,1.4);
    if(solo===3)bode(t,X,290+Y,1.7,{fala:true});
    if(solo===4)et(t,X,292+Y,1.75,{mae:true,fala:true});
    if(solo===5){gente(t,'mae',52+ginga(0,5),130+Y,1.1,{maos:[[24,u?130:214],[80,u?214:130]]},[10,7]);gente(t,'avo',130-ginga(0,5),140+Y,1.1,{maos:[[104,u?220:136],[158,u?136:220]]},[10,7]);}
    if(solo===6)for(const[x,i]of[[52,1],[128,2]])pombo(t,x+ginga(i*2,6),260-pulo(i*2,22),2.3,i);
  }else{
  dj(t,90,152,.66);
  fig('avo',56,136,.62,2.5);fig('mae',124,134,.64,4);fig('jeff',153,142,.62,5.5);bode(t,27+ginga(1,5),208-pulo(1),.62,{fala:true});
  for(const[x,f]of[[36,0],[144,3.14]]){const X=x+ginga(f,9),Y=264-pulo(f,13),u=sobe(f);et(t,X,Y,.66,{maos:[[X-19,Y-(u?72:28)],[X+19,Y-(u?28:72)]],fala:true});}
  const X=90+ginga(0,12),Y=184-pulo(0,15),u=sobe(0);al(t,X,Y,.66,{blink:batida%4===3?1:0,semBoca:true,maos:[[X-38,Y+(u?-6:84)],[X+38,Y+(u?84:-6)]]});sorriso(X,Y+22,10,7,.8);
  et(t,34+ginga(4,7),312-pulo(4,14),.6,{mae:true,fala:true});for(const[x,i]of[[124,1],[154,2]])pombo(t,x+ginga(i*2,5),306-pulo(i*2,16),.85,i);}
  for(let i=0;i<34;i++){const v=(t*.45+ruido(i,9))%1;pt(ruido(i,8)*180,v*310,['#ff5c8a','#ffd04a','#56d8ff','#8fd090'][i%4],2,3);}
  if(batida%8===0&&fase<.18)for(let i=0;i<buf.length;i+=4){buf[i]=Math.min(255,buf[i]+90);buf[i+1]=Math.min(255,buf[i+1]+90);buf[i+2]=Math.min(255,buf[i+2]+90);}
  // um corte a cada duas batidas, com soco de zoom em cada batida
  const soco=Math.exp(-fase*7);return[90,solo?176:180,1+(solo?.12:.07)*soco];}
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();if(i===T.length-1)escurece(suave((k-d+.6)/.55));if(k<.1)escurece(.45);g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
