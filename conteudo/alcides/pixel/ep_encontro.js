// Brisa: o encontro que era numa vitrine.
let BOCA,FALAS;
window.init=d=>{T=d.t;BOCA=d.boca;FALAS=d.falas;return d.fim};
Object.assign(ELENCO,{
 mae:{pele:'pele',roupa:'roxo',calca:'roxo',rx:17,ry:19,corpo:18,cab:'coque',cor:'preto',brinco:true,boca:'reta'},
 dona:{pele:'velho',roupa:'verde',calca:'roxo',rx:17,ry:18,corpo:19,baixo:6,cab:'coque',cor:'branco',oculos:true,boca:'reta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function escurece(a){for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}}
const voz=(t,q)=>FALAS.some(f=>f[2]===q&&t>=f[0]&&t<f[1])?Math.max(.15,BOCA[Math.round(t*15)]||0):0;
function al(t,x,y,s,o={}){const v=voz(t,'alcides'),lento=o.acordado?0:.42;
  alcides(t,t,x,y,s,Object.assign({empe:true,blink:(t%2.7)<.16?1:lento,lx:0,ly:0,medo:0,baixa:0,boca:v},o));
  if(!o.acordado)for(const d of [-1,1])sobr(x+d*8*s,y+10*s,x+d*15*s,y+13*s,x+d*23*s,y+10*s,.7*s,.7*s,'#c4485a');}
function polegar(h,s,r=P.pele){const[x,y]=h;tubo([[x+5*s,y+4*s],[x-1*s,y],[x-7*s,y-3*s]],[4*s,3.4*s,2.6*s],r);}
const PL=P.clara;
// manequim: cabeca lisa, olho pintado que nunca pisca, juntas aparentes. (x,y) = centro da cabeca
function manequim(t,x,y,s,o={}){const Q=v=>v*s;
  for(const[a,b,r]of[[-17,2,11],[17,2,11],[-19,20,10],[19,20,10],[-16,36,8],[16,36,8]])elip(x+Q(a),y+Q(b),Q(r),Q(r),P.ouro,{base:2.4});
  caixa(x-Q(7),y+Q(18),Q(14),Q(16),Q(5),PL,{base:3});
  forma(x-Q(30),y+Q(30),x+Q(30),y+Q(118),(px,py)=>{const v=(py-y-Q(30))/Q(88),w=Q(19)+Q(11)*Math.abs(v-.55);return Math.abs(px-x)<w?[(px-x)/w*.9,0]:null;},P.vermelho,{base:2.8});
  sobr(x-Q(18),y+Q(62),x,y+Q(66),x+Q(18),y+Q(62),.6,.6,'#5a0e14');
  const bracos=[[-1,o.esq||[x-Q(30),y+Q(84)]],[1,o.dir||[x+Q(30),y+Q(84)]]];
  for(const[d,h]of bracos){const sx=x+d*Q(22),sy=y+Q(40);elip(sx,sy,Q(8),Q(8),PL,{base:2.4});if(o.semBraco===d){pt(sx-1,sy-1,'#2a1420',2.4,2.4);continue;}
    const cx_=(sx+h[0])/2+d*Q(8),cy_=(sy+h[1])/2+Q(8);tubo([[sx,sy],[cx_,cy_]],[Q(6),Q(5)],PL,{base:3.2});tubo([[cx_,cy_],h],[Q(5),Q(4)],PL,{base:3.2});elip(cx_,cy_,Q(5.5),Q(5.5),PL,{base:2.2});maoDir(h,[cx_,cy_],Q(5.6),-d,PL);}
  elip(x,y,Q(20),Q(24),PL,{base:3.4});
  forma(x-Q(22),y-Q(27),x+Q(22),y-Q(6),(px,py)=>{const u=(px-x)/Q(21),v=(py-y)/Q(26);return u*u+v*v<=1&&v<-.45+u*u*.3?[u,v]:null;},P.ouro,{base:2.8});
  for(const d of [-1,1]){olho(x+d*Q(8),y-Q(2),Q(5),Q(5.4),0,0,0,P.preto);sobr(x+d*Q(3),y-Q(9),x+d*Q(9),y-Q(12),x+d*Q(15),y-Q(8),Q(.9),Q(.6),'#3a1a08');for(const a of [0,1,2])sobr(x+d*Q(7+a*3),y-Q(7),x+d*Q(8+a*3.6),y-Q(9),x+d*Q(9+a*4),y-Q(10),.5,.3,'#1a0a10');pt(x+d*Q(12)-1,y+Q(6),'#e85a6a',Q(4),Q(2));}
  sobr(x-Q(7),y+Q(11),x,y+Q(16),x+Q(7),y+Q(11),Q(2),Q(2),'#c42a26');}
function bodeG(t,x,y,s,o={}){const Q=v=>v*s,v=voz(t,'seguranca');sombra(x,y,Q(28),Q(6));
  for(const d of [-1,1]){tubo([[x+d*Q(10),y-Q(38)],[x+d*Q(12),y-Q(4)]],Q(6),P.preto,{base:2.8});elip(x+d*Q(13),y-Q(2),Q(7),Q(4),P.cabelo,{base:2});}
  caixa(x-Q(24),y-Q(88),Q(48),Q(56),Q(14),P.farda,{base:3});caixa(x+Q(6),y-Q(76),Q(9),Q(9),2,P.ouro,{base:4});
  const hy=y-Q(112);for(const d of [-1,1]){tubo([[x+d*Q(9),hy-Q(18)],[x+d*Q(22),hy-Q(38)],[x+d*Q(32),hy-Q(34)]],[Q(6),Q(4),Q(1.5)],P.ouro,{base:2});tubo([[x+d*Q(16),hy-Q(8)],[x+d*Q(34),hy+Q(2)]],[Q(7),Q(3)],P.velho,{base:2});}
  elip(x,hy,Q(20),Q(24),P.velho,{base:2.8});elip(x,hy+Q(15),Q(12),Q(11),P.velho,{base:3.6});
  caixa(x-Q(17),hy-Q(32),Q(34),Q(14),Q(5),P.farda,{base:3.4});caixa(x-Q(20),hy-Q(20),Q(40),Q(4),1,P.preto);elip(x,hy-Q(26),Q(3),Q(3),P.ouro,{base:4});
  for(const d of [-1,1]){const ex=x+d*Q(9),ey=hy-Q(8);elip(ex,ey,Q(5.6),Q((t%3)<.12?1:5),P.ouro,{base:4.2});if((t%3)>=.12)pt(ex-Q(4),ey-Q(1.2),'#0a0408',Q(8),Q(2.4));pt(x+d*Q(4)-Q(1),hy+Q(13),'#1a0e14',Q(2.4),Q(2.4));}
  tubo([[x,hy+Q(31)],[x+Q(1),hy+Q(45)]],[Q(4),Q(1)],P.branco,{base:3});if(v)elip(x,hy+Q(19),Q(6),Q(1.5+v*4),P.boca);else sobr(x-Q(5),hy+Q(19),x,hy+Q(21),x+Q(5),hy+Q(19),Q(1.1),Q(1.1),'#2a0a10');
  const h=o.maos||[[x-Q(36),y-Q(44)],[x+Q(36),y-Q(48)]];h.forEach((m,i)=>{const d=i?1:-1;tubo([[x+d*Q(20),y-Q(78)],[(x+d*Q(38)+m[0])/2,(y-Q(62)+m[1])/2+Q(6)],m],[Q(8),Q(7),Q(5)],P.farda,{base:3});elip(m[0],m[1],Q(6),Q(6.4),P.velho,{base:2.4});});
  if(o.lanterna){const[mx,my]=h[0],[ax,ay]=o.lanterna,dx=ax-mx,dy=ay-my,n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n;tubo([[mx-ux*4,my-uy*4],[mx+ux*16,my+uy*16]],[4,6],P.preto,{base:3.4});luz(mx+ux*22,my+uy*22,15,'#ffe8a0',.8);luz(ax,ay,34,'#c0a860',.55);polegar([mx,my],1,P.velho);}}
function vela(t,x,y){caixa(x-2,y-4,8,6,2,P.ouro,{base:3});caixa(x-1,y-24,5,21,1,P.branco,{base:4});elip(x+1.5,y-29+Math.sin(t*11+x)*.6,2.4,5,P.laranja,{base:4.6,contorno:false});luz(x+1.5,y-29,26,'#a05818',.55);}
function salao(t){tela(0,0,180,320,(x,y,px,py)=>{const u=((x%20)+20)%20;let l=2.2-Math.hypot((x-90)/170,(y-150)/200)*1.1+Math.sin(x*.5)*.25;if(u<1)l-=.4;return tom(P.banco,l,px,py);});
  for(const d of [0,1]){const x=d?158:-4;caixa(x,10,26,290,10,P.vermelho,{base:2.4});for(let j=6;j<24;j+=7)pt(x+j,16,rgb(P.vermelho[1]),1.5,276);}
  caixa(66,60,48,34,3,P.ouro,{base:3});caixa(70,64,40,26,1,P.branco,{base:3.8,chato:true});texto(90,77,'HEXA 2030','#26643c',5.6);}
function cadeira(x){caixa(x-26,168,52,100,12,P.ruivo,{base:2.4});caixa(x-19,176,38,50,8,P.banco,{base:3});}
function mesaJ(){forma(-4,236,184,322,(px,py)=>{const onda=Math.sin(px*.22)*3;return py>236&&py<320+onda?[Math.sin(px*.22)*.45,py<246?-.5:0]:null;},P.branco,{base:3});pt(0,247,rgb(P.branco[1]),180,.8);
  for(const x of [48,132])elip(x,262,24,7,P.azulc,{base:3.8});}
function lagosta(x,y,s=1){elip(x,y,11*s,6*s,P.vermelho,{base:3.4});for(let i=1;i<4;i++)elip(x+i*5.5*s,y+i*.6*s,(6-i)*s,(5-i*.8)*s,P.vermelho,{base:3-i*.2});
  for(const d of [-1,1]){tubo([[x-8*s,y+d*3*s],[x-16*s,y+d*7*s]],1.6*s,P.vermelho,{base:3});elip(x-19*s,y+d*8*s,5*s,3.4*s,P.vermelho,{base:3.6});pt(x-7*s,y+d*2*s,'#12080c',2,2);}}
function cardapio(x,y){caixa(x-13,y-18,26,32,2,P.verde,{base:2.8});caixa(x-10,y-12,20,15,1,P.branco,{base:3.8,chato:true});texto(x,y-8,'CAPIVARA','#12080c',3.6);texto(x,y-2,'LIDERA','#90181c',3.6);}
function etiqueta(x,y,txt,t){const b=Math.sin(t*3+x)*1.5;sobr(x,y-10,x+b*.5,y-5,x+b,y,.4,.4,'#d2d0de');caixa(x+b-21,y,42,13,2,P.ouro,{base:4,chato:true});texto(x+b,y+7,txt,'#12080c',5.6);}
const AX=48,MX=134,CY=150;
// o jantar: cadeiras, os dois, mesa, coisas da mesa
function jantar(t,o={}){salao(t);cadeira(AX);cadeira(MX);if(o.atras)o.atras();
  manequim(t,MX,CY+(o.my||0),1,Object.assign({},o.m));
  const ao=Object.assign({maos:[[AX-26,226],[AX+30,226]]},o.a);al(t,AX,CY+Math.sin(t*2)*1.2,.7,ao);mesaJ();vela(t,82,246);vela(t,100,250);if(o.frente)o.frente();}
const maoNaMesa=[[AX-26,226],[AX+30,226]];
const SHOTS=[
(t,k,d)=>{jantar(t,{a:{lx:1}});return[90,196,1.16-.12*suave(k/d)];},
(t,k,d)=>{jantar(t,{});return[MX,158,1.9+.35*suave(k/d)];},
(t,k,d)=>{jantar(t,{a:{lx:1,acordado:false,maos:[[AX-26,226],[AX+46,196+Math.sin(t*5)*3]]}});return[72,176,1.5+.08*k];},
(t,k,d)=>{const u=k>d*.55;jantar(t,{a:{blink:u?1:.3,lx:1}});if(u)for(let i=0;i<4;i++){const q=(t*.7+i*.25)%1,x=AX-34+i*22+Math.sin(q*6)*4,y=150-q*60;elip(x-2.6,y,3.2,3.2,P.rosa,{base:4,contorno:false});elip(x+2.6,y,3.2,3.2,P.rosa,{base:4,contorno:false});forma(x-6,y+1,x+6,y+8,(px,py)=>Math.abs(px-x)<(y+8-py)*.8?[0,0]:null,P.rosa,{base:4,contorno:false});}return[AX+8,150,1.75+.1*suave(k/d)];},
(t,k,d)=>{jantar(t,{a:{lx:1,maos:[[AX-26,226],[AX+36,214]]},frente:()=>{lagosta(MX-2,259,1.15);lagosta(AX+4,259,1.15);cardapio(AX+42,214);polegar([AX+36,214],1);}});return[88,212,1.35+.1*suave(k/d)];},
(t,k,d)=>{const morde=Math.abs(Math.sin(t*9))*3;const y=CY+31*.7+morde;jantar(t,{a:{lx:0,boca:.5,maos:[[AX-22,y+6],[AX+22,y+6]]},frente:()=>{lagosta(MX-2,259,1.15);}});lagosta(AX+3,y+2,1);polegar([AX-22,y+6],1);polegar([AX+22,y+6],1);if(k>d*.4&&k<d*.6)luz(AX+14,y,18,'#ffffff',.7);return[AX+6,168,2+.1*k];},
(t,k,d)=>{const e=suave(k/(d*.45));jantar(t,{atras:()=>{caixa(66,104,48,126,6,P.azulc,{base:1.4,chato:true});gente_(t,90,196-e*56);caixa(66,104,48,4,1,P.branco,{base:3.4});for(const x of [66,111])caixa(x,104,3,126,1,P.branco,{base:3.4});sobr(72,130,80,118,90,112,.6,.6,'#d2f0ff');if(((t*1.6)%1)<.12)luz(90,168,34,'#ffffff',.9);},a:{lx:1,ly:-1}});return[90,172,1.25+.35*suave((k-d*.45)/(d*.5))];},
(t,k,d)=>{jantar(t,{a:{acordado:true,medo:0,lx:1,ly:-1,boca:Math.max(.3,voz(t,'alcides')),maos:[[AX-26,226],[AX+44+Math.sin(t*16)*4,166]]}});return[AX+14,166,1.85+tremida(t)];},
(t,k,d)=>{const e=suave(k/(d*.8));jantar(t,{m:{esq:[MX-30-e*26,234-e*14]},a:{lx:1,maos:[[AX-26,226],[AX+30+e*14,220]]}});return[92,214,1.7+.25*e];},
(t,k,d)=>{const e=suave((k-d*.25)/(d*.35));const hx=MX-56-e*8,hy=220-e*44;jantar(t,{m:{semBraco:-1},a:{acordado:k>d*.5,medo:k>d*.5?1:0,lx:1,maos:[[AX-26,226],[AX+36,hy+6]]},frente:()=>bracoSolto(hx,hy,e)});return[92,184,1.3+.1*suave(k/d)];},
(t,k,d)=>{jantar(t,{m:{semBraco:-1},a:{acordado:true,medo:1,suor:true,lx:1,boca:Math.max(.3,voz(t,'alcides')),maos:[[AX-26,226],[AX+40,196+Math.sin(t*18)*4]]},frente:()=>bracoSolto(MX-62,190+Math.sin(t*18)*4,1)});return[84,172,1.4+.1*suave(k/d)];},
(t,k,d)=>{const e=suave(k/(d*.7));salao(t);bodeG(t,240-150*e,306,1.15,{maos:[[240-150*e-28,214],[240-150*e+40,250]],lanterna:[10,230]});return[90,190,1.05+.25*suave((k-d*.5)/(d*.5))];},
(t,k,d)=>{jantar(t,{m:{semBraco:-1},a:{acordado:true,medo:1,lx:1,ly:-1,blink:.5},atras:()=>bodeG(t,90,262,.9,{maos:[[62,176],[126,214]],lanterna:[AX,150]})});return[80,152,1.4+.15*suave(k/d)];},
(t,k,d)=>{jantar(t,{m:{semBraco:-1},a:{acordado:true,lx:.7,ly:-1,medo:.3,boca:voz(t,'alcides'),maos:[[AX-30,218],[AX+34,218]]}});return[AX+4,160,1.9+.15*k];},
(t,k,d)=>{const e=suave((k-d*.3)/(d*.45));if(e<=0){salao(t);bodeG(t,90,306,1.2,{maos:[[48,226+Math.sin(t*10)*4],[140,232]]});return[90,178,1.6];}
  jantar(t,{m:{semBraco:-1},a:{acordado:true,medo:1,lx:1}});vitrine(t);return[90,170,1.5-.5*e];},
(t,k,d)=>{const q=k/d;jantar(t,{m:{semBraco:-1},a:{acordado:true,medo:1,suor:true,lx:Math.sin(t*3)},frente:()=>{if(q>.22)etiqueta(90,270,'R$ 6,7 MIL',t);if(q>.45)etiqueta(AX,282,'R$ 89',t);if(q>.72){etiqueta(MX+2,110,'R$ 1.299',t);}}});return q<.72?[90,200,1.06]:[MX,150,1.7+.2*(q-.72)];},
(t,k,d)=>{jantar(t,{m:{semBraco:-1},a:{acordado:false,blink:.55,lx:1,ly:.6,boca:voz(t,'alcides')}});return[AX+6,156,1.9+.15*suave(k/d)];},
(t,k,d)=>{salao(t);bodeG(t,90,306,1.2,{maos:[[50,218],[134+Math.sin(t*8)*3,214]]});etiqueta(50,222,'12x',t);polegar([50,218],1,P.velho);return[90,180,1.5+.15*suave(k/d)];},
(t,k,d)=>{jantar(t,{m:{semBraco:-1},a:{acordado:true,lx:1,boca:voz(t,'alcides'),maos:[[AX-26,226],[AX+44,190+Math.sin(t*9)*5]]}});return[AX+14,166,1.75+.15*k];},
(t,k,d)=>{casa(t,{});return[90,198,1.14-.1*suave(k/d)];},
(t,k,d)=>{casa(t,{brava:true});return[148,174,2.2+.2*suave(k/d)];},
(t,k,d)=>{casa(t,{});return[38,176,2.1];},
(t,k,d)=>{const e=suave((k-d*.35)/(d*.35));casa(t,{abraca:e,riso:e>.5});return[120,186,1.4+.15*suave(k/d)];}];
// moldura de vitrine, reflexo no vidro, placa e gente olhando da calcada
function vitrine(t){for(const d of [-18,44])for(let i=0;i<120;i++){pt(d+i*.9,300-i*2.3,'#d2f0ff',1.4,1.4);if(i%3===0)pt(d+14+i*.9,300-i*2.3,'#a0e4ff',.7,.7);}
  caixa(-4,0,188,72,2,P.preto,{base:2.6});caixa(38,50,104,17,3,P.ouro,{base:3.6,chato:true});texto(90,59,'LOJA DE MÓVEIS','#2a1408',8);
  for(const x of [0,172])caixa(x,68,8,252,1,P.velho,{base:3.4});caixa(-4,70,188,6,1,P.velho,{base:3.8});caixa(-4,296,188,8,1,P.velho,{base:3.8});caixa(-4,304,188,20,1,P.preto,{base:1.8});
  for(const[x,c]of[[26,P.preto],[90,P.roxo],[152,P.preto]]){elip(x,306+Math.sin(t*4+x),11,11,c,{base:2});caixa(x-17,315,34,14,7,c,{base:1.6});}}
function tremida(t){return Math.sin(t*38)*.012;}
function bracoSolto(x,y,e){const ox=x+40,oy=y+6;if(e<.02){return;}tubo([[x,y],[x+22,y+12],[ox,oy]],[4.5,5,6],PL,{base:3.2});elip(x+22,y+12,5.5,5.5,PL,{base:2.2});maoDir([x,y],[x+22,y+12],5.6,1,PL);elip(ox,oy,6,6,P.cabelo,{base:2.6});tubo([[ox,oy],[ox+7,oy-2]],2.2,P.velho,{base:4});polegar([AX+36,y+6],1);}
function gente_(t,x,y){figurante(x,y,'dona',{s:.72,empe:true,semSombra:true,olhar:0,tempo:t,blink:(t%3)<.14?1:0,maos:[[x-8,y+34],[x+8,y+34]]});caixa(x-9,y+26,18,13,2,P.preto,{base:3});elip(x,y+32,3,3,P.azulc,{base:4});polegar([x-8,y+34],.7,P.velho);polegar([x+8,y+34],.7,P.velho);}
// a sala de casa: sofa, Alcides, manequim e a mae
function casa(t,o){parede();const e=o.abraca||0;
  caixa(2,196,124,60,14,P.verde,{base:2.6});caixa(2,240,124,40,10,P.verde,{base:3.2});for(const x of [10,112])caixa(x,278,8,22,2,P.ruivo,{base:1.8});for(const x of [-4,116])caixa(x,220,16,58,7,P.verde,{base:2.2});
  al(t,38,152,.66,{acordado:false,lx:1,boca:voz(t,'alcides'),maos:[[22,246],[56,246]]});
  manequim(t,90,160,.88,{semBraco:-1,dir:[112,234]});
  tubo([[60,258],[84,252],[110,262]],[4,4.5,5],PL,{base:3.2});elip(84,252,5,5,PL,{base:2.2});maoDir([60,258],[84,252],5,1,PL);
  const mx=152-e*28,v=voz(t,'mae');window.FALA=v?{quem:'mae',v}:null;
  figurante(mx,168,'mae',{s:.98,empe:true,tempo:t,blink:(t%3)<.14?1:0,brava:o.brava,olhar:0,maos:e>0?[[mx-14-e*22,222],[mx-6-e*14,244]]:[[mx-14,240],[mx+14,240]]},o.riso?[10,7]:null);window.FALA=null;}
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();if(i===T.length-1)escurece(suave((k-d+.35)/.3));g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
