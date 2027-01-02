// Bichos reaproveitados (copiados dos episodios anteriores). Carregado so por quem pede com "// usa:".
function lagrima(x,y,u,r){const yy=y+u*r*9;tubo([[x,y],[x,yy]],r*.25,P.azulc,{base:4,contorno:false});elip(x,yy,r*.7,r,P.azulc,{base:4.2,forca:1.4,contorno:false});}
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
const PELO=P.ruivo;
function capivara(t,x,y,s,o={}){const Q=v=>v*s,v=voz(t,'capivara');// y = chao
  sombra(x,y,Q(38),Q(7));
  for(const d of [-1,1]){tubo([[x+d*Q(15),y-Q(34)],[x+d*Q(17),y-Q(6)]],Q(9),PELO,{base:2.2});elip(x+d*Q(19),y-Q(4),Q(12),Q(6),PELO,{base:1.8});}
  elip(x,y-Q(66),Q(36),Q(44),PELO,{base:2.8});
  caixa(x-Q(23),y-Q(84),Q(46),Q(56),Q(10),o.policia?P.farda:P.branco,{base:3.4});for(const d of [-1,1])tubo([[x+d*Q(18),y-Q(82)],[x+d*Q(8),y-Q(104)]],Q(2),P.branco,{base:3});
  const hy=y-Q(132);
  for(const d of [-1,1]){elip(x+d*Q(25),hy-Q(20),Q(8),Q(9),PELO,{base:2.4});elip(x+d*Q(25),hy-Q(20),Q(3.6),Q(4.4),P.banco,{base:2.4});}
  caixa(x-Q(30),hy-Q(26),Q(60),Q(58),Q(24),PELO,{base:3});caixa(x-Q(22),hy+Q(2),Q(44),Q(34),Q(15),PELO,{base:3.6});
  for(const d of [-1,1]){const ex=x+d*Q(17),ey=hy-Q(9);olho(ex,ey,Q(6.4),Q(6.4),(t%3.4)<.14?1:0,0,0,P.preto);if(!o.arregala){caixa(ex-Q(8),ey-Q(8),Q(16),Q(7),Q(3),PELO,{base:2.4});}
    elip(x+d*Q(8),hy+Q(8),Q(3),Q(2.2),P.preto,{base:2});}
  if(v>0)elip(x,hy+Q(24),Q(9),Q(2+v*7),P.boca);else sobr(x-Q(9),hy+Q(23),x,hy+Q(25),x+Q(9),hy+Q(23),Q(1.4),Q(1.4),'#2a0a10');
  pt(x-Q(1),hy+Q(11),'#5a1e0a',Q(2),Q(8));
  if(o.coroa){forma(x-Q(22),hy-Q(52),x+Q(22),hy-Q(24),(a,b)=>{const u=Math.abs(((a-x)/Q(14.7))%1);return b>hy-Q(36)-Math.abs(u-.5)*2*Q(15)?[(a-x)/Q(30),-.2]:null;},P.ouro,{base:3.6});for(const a of [-12,0,12])elip(x+Q(a),hy-Q(30),Q(3),Q(3),a?P.azulc:P.vermelho,{base:3.6});}else if(o.policia){caixa(x-Q(24),hy-Q(40),Q(48),Q(15),Q(6),P.farda,{base:3.4});caixa(x-Q(28),hy-Q(27),Q(56),Q(5),Q(2),P.preto);elip(x,hy-Q(33),Q(5),Q(5),P.ouro,{base:4});}else{// touca de cozinheiro
  for(const[a,b,r]of[[-12,-40,12],[0,-46,14],[12,-40,12]])elip(x+Q(a),hy+Q(b),Q(r),Q(r),P.branco,{base:3.8});caixa(x-Q(18),hy-Q(36),Q(36),Q(13),Q(4),P.branco,{base:3.4});}
  const m=o.maos||[[x-Q(40),y-Q(44)],[x+Q(40),y-Q(44)]];
  m.forEach((h,i)=>{const d=i?1:-1;tubo([[x+d*Q(28),y-Q(88)],[(x+d*Q(46)+h[0])/2,(y-Q(72)+h[1])/2+Q(6)],h],[Q(11),Q(8),Q(6)],PELO,{base:2.8});elip(h[0],h[1],Q(7.5),Q(7),PELO,{base:2.2});});}
function bodeG(t,x,y,s,o={}){const Q=v=>v*s,v=voz(t,'seguranca');sombra(x,y,Q(28),Q(6));
  for(const d of [-1,1]){tubo([[x+d*Q(10),y-Q(38)],[x+d*Q(12),y-Q(4)]],Q(6),P.preto,{base:2.8});elip(x+d*Q(13),y-Q(2),Q(7),Q(4),P.cabelo,{base:2});}
  caixa(x-Q(24),y-Q(88),Q(48),Q(56),Q(14),o.civil?P.laranja:P.farda,{base:3});if(!o.civil)caixa(x+Q(6),y-Q(76),Q(9),Q(9),2,P.ouro,{base:4});
  const hy=y-Q(112);for(const d of [-1,1]){tubo([[x+d*Q(9),hy-Q(18)],[x+d*Q(22),hy-Q(38)],[x+d*Q(32),hy-Q(34)]],[Q(6),Q(4),Q(1.5)],P.ouro,{base:2});tubo([[x+d*Q(16),hy-Q(8)],[x+d*Q(34),hy+Q(2)]],[Q(7),Q(3)],P.velho,{base:2});}
  elip(x,hy,Q(20),Q(24),P.velho,{base:2.8});elip(x,hy+Q(15),Q(12),Q(11),P.velho,{base:3.6});
  if(o.civil)elip(x,hy-Q(22),Q(9),Q(6),P.branco,{base:3.4});else{caixa(x-Q(17),hy-Q(32),Q(34),Q(14),Q(5),P.farda,{base:3.4});caixa(x-Q(20),hy-Q(20),Q(40),Q(4),1,P.preto);elip(x,hy-Q(26),Q(3),Q(3),P.ouro,{base:4});}
  for(const d of [-1,1]){const ex=x+d*Q(9),ey=hy-Q(8);elip(ex,ey,Q(5.6),Q((t%3)<.12?1:5),P.ouro,{base:4.2});if((t%3)>=.12)pt(ex-Q(4),ey-Q(1.2),'#0a0408',Q(8),Q(2.4));pt(x+d*Q(4)-Q(1),hy+Q(13),'#1a0e14',Q(2.4),Q(2.4));}
  tubo([[x,hy+Q(31)],[x+Q(1),hy+Q(45)]],[Q(4),Q(1)],P.branco,{base:3});if(v)elip(x,hy+Q(19),Q(6),Q(1.5+v*4),P.boca);else sobr(x-Q(5),hy+Q(19),x,hy+Q(21),x+Q(5),hy+Q(19),Q(1.1),Q(1.1),'#2a0a10');
  const h=o.maos||[[x-Q(36),y-Q(44)],[x+Q(36),y-Q(48)]];h.forEach((m,i)=>{const d=i?1:-1;tubo([[x+d*Q(20),y-Q(78)],[(x+d*Q(38)+m[0])/2,(y-Q(62)+m[1])/2+Q(6)],m],[Q(8),Q(7),Q(5)],o.civil?P.laranja:P.farda,{base:3});elip(m[0],m[1],Q(6),Q(6.4),P.velho,{base:2.4});});
  if(o.lanterna){const[mx,my]=h[0],[ax,ay]=o.lanterna,dx=ax-mx,dy=ay-my,n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n;tubo([[mx-ux*4,my-uy*4],[mx+ux*16,my+uy*16]],[4,6],P.preto,{base:3.4});luz(mx+ux*22,my+uy*22,15,'#ffe8a0',.8);luz(ax,ay,34,'#c0a860',.55);polegar([mx,my],1,P.velho);}}
