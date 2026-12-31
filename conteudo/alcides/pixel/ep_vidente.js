// Comedia: o vidente.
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
function toalha(x,y,s){elip(x,y-36*s,38*s,17*s,P.branco,{base:3.4});elip(x+3*s,y-49*s,23*s,14*s,P.branco,{base:3.8});tubo([[x-34*s,y-32*s],[x,y-26*s],[x+34*s,y-34*s]],3*s,P.azulc,{base:3});elip(x,y-31*s,5*s,6*s,P.vermelho,{base:4});}
function bola(t,x,y){caixa(x-20,y+16,40,9,3,P.roxo,{base:3});elip(x,y,23,21,P.azulc,{base:3.4,forca:1.2});elip(x-8,y-8,5,7,P.branco,{base:4.6,contorno:false});for(let i=0;i<4;i++){const a=t*1.6+i*1.57;pt(x+Math.cos(a)*11,y+Math.sin(a*1.3)*9,'#ffffff',1.5,1.5);}luz(x,y,40,'#2080c0',.45);}
function toalhaMesa(y){caixa(6,y,168,100,4,P.vermelho,{base:2.2});caixa(6,y,168,9,3,P.ouro,{base:3.2});for(let x=20;x<170;x+=22)elip(x,y+22,3,3,P.ouro,{base:4});}
function nota2(x,y){for(let i=0;i<2;i++)caixa(x-17+i*4,y-9+i*3,32,16,2,P.verde,{base:3+i*.4});texto(x+2,y+2,'$','#e4ffe0',10);}
const vidente=(t,x,y,s,o={})=>{al(t,x,y,s,Object.assign({semBoca:false,boca:BOCA[Math.round(t*15)]||0},o));toalha(x,y,s);};
const SHOTS=[
(t,k,d)=>{fundoLiso(P.parede);const ideia=k>d*.62,h=[[58,250],[122,250]];al(t,90,162,1.15,{medo:ideia?0:1,semBoca:ideia,lx:0,ly:ideia?-1:1,maos:h});if(ideia){sorriso(90,162+36,12,5,1.1);elip(140,104,12,14,P.ouro,{base:4.4});caixa(134,116,12,8,2,P.preto,{base:3});luz(140,104,34,'#c08010',.7);}
  caixa(61,232,28,38,4,P.cabelo,{base:3});caixa(91,232,28,38,4,P.cabelo,{base:3.3});caixa(66,238,19,9,1,P.preto,{base:1.6});caixa(95,238,19,9,1,P.preto,{base:1.6});for(let y=236;y<268;y+=5){pt(89.5,y,'#e8c070',1,2.5);}{const mx=152+Math.sin(t*4)*8,my=240-((t*14)%40);elip(mx,my,1.5,3,P.preto,{base:3});for(const d_ of [-1,1])elip(mx+d_*4,my-1,3.5,2.5+Math.sin(t*30),P.branco,{base:3});}dedo(h[0],1.2);dedo(h[1],1.2);return[90,176,1+.14*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.roxo);const po=suave((k-.6)/.7);vidente(t,90,150,1.05,{semBoca:true,blink:k<2?1:0,maos:[[46,240],[134,240]]});sorriso(90,150+33,11,4,1);if(k<1.2)toalha(90,150-(1-po)*40,1.05);
  toalhaMesa(262);bola(t,90,238);return[90,176,1+.14*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.roxo);gente(t,'tia',132,138,1.1,{vira:-4,maos:[[106,222],[158,222]]},k>d*.6?[10,8]:undefined);vidente(t,50,162,.9,{maos:[[20,226+Math.round(Math.sin(t*5)*6)],[82,226-Math.round(Math.sin(t*5)*6)]],lx:1});
  toalhaMesa(262);bola(t,52,238);return[90,178,1+.1*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.vermelho,2.6);const h=[62,218];gente(t,'tio',56,132,1.2,{brava:true,maos:[[30,232],h]});gente(t,'tia',140,150,.9,{maos:[[118,104+Math.round(Math.sin(t*9)*5)],[162,104-Math.round(Math.sin(t*9)*5)]]},[9,8]);
  caixa(h[0]-2,h[1]-34,32,40,8,P.azulc,{base:3.6,forca:1});caixa(h[0],h[1]-40,28,8,3,P.preto,{base:3});for(let i=0;i<3;i++)caixa(h[0]+3+i*5,h[1]-26+i*7,18,9,1,P.verde,{base:3.6});dedo(h,1.3,P.clara);return[90,172,1+.12*suave(k/d)];},
(t,k,d)=>{festa(P.parede);const n=Math.min(4,1+Math.floor(k/.7));[['avo',30,166,.9],['tio',70,150,.82],['tia',118,152,.84],['guri',154,188,.7]].slice(0,n).forEach(([nm,x,y,s])=>gente(t,nm,x,y,s,{},[8,4]));return[90,180,1+.1*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.roxo);const panico=k>d*.45;gente(t,'jeff',136,134,1.1,{vira:-4,maos:[[110,222],[160,222]]},[9,k<d*.45?7:2]);vidente(t,50,162,.9,{medo:panico?1:0,lx:panico?-1:1,maos:[[20,228],[82,228]],tx:panico?tremida(t,1.2):undefined});
  toalhaMesa(262);bola(t,52,238);return[90,176,1+.12*suave(k/d)];},
(t,k,d)=>{festa(P.verde);const h=[[46,126+Math.round(Math.sin(t*10)*6)],[134,126-Math.round(Math.sin(t*10)*6)]];gente(t,'jeff',90,148,1.35,{maos:h},[10,10]);for(let i=0;i<22;i++){const u=(t*.75+ruido(i,2))%1,x=10+ruido(i,1)*160;caixa(x-8,50+u*260,16,8,1,P.verde,{base:3.4+(i%2)*.6});}return[90,170,1.12-.1*suave(k/1.2)];},
(t,k,d)=>{fundoLiso(P.ouro,2.2);const h=[[44,230+Math.round(Math.sin(t*6)*4)],[136,230-Math.round(Math.sin(t*6)*4)]];vidente(t,90,156,1.15,{semBoca:true,boca:0,maos:h});sorriso(90,156+36,13,6,1.1);for(const d_ of [0,1]){nota2(h[d_][0],h[d_][1]-12);dedo(h[d_],1.3);}
  toalhaMesa(272);caixa(62,254,56,20,4,P.branco,{base:4.4});texto(90,265,'US$ 100','#0e2a1c',10);return[90,166,1+.1*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.roxo,2.4);const vem=suave(k/.5),sobe=suave((k-d*.45)/.4),h=[150,214-sobe*60];gente(t,'mae',118+(1-vem)*20,140,1.25,{brava:true,vira:-4,maos:[[96+(1-vem)*20,226],[h[0]+(1-vem)*20,h[1]]]});
  vidente(t,40,186,.72,{medo:1,boca:0,lx:1,maos:[[18,240],[62,240]],tx:tremida(t,1.4)});toalhaMesa(262);bola(t,40,238);
  if(sobe>.1){const x=h[0]+(1-vem)*20;elip(x-3,h[1]-20,11,23,P.rosa,{base:3.4});tubo([[x-12,h[1]-24],[x-3,h[1]-34],[x+6,h[1]-24]],2,P.preto);dedo([x,h[1]],1.1);}return[90,178,1+.1*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.preto,2.8);vidente(t,90,142,1.35,{medo:1,boca:0,ly:1,maos:[[34,236],[146,236]]});toalhaMesa(272);bola(t,90,248);
  if(k>1.6){const a=suave((k-1.6)/1.2),x=90+Math.sin(t*3)*2;elip(x,248,5+a*3,9+a*5,P.rosa,{base:3.8});tubo([[x-6,244],[x,238],[x+6,244]],1.4,P.preto);}return[90,166-6*suave(k/d),1+.14*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.vermelho,2.6);vidente(t,90,160,1.6,{medo:1,boca:0,blink:k>1.4&&k<1.6?1:0,maos:[[54,318],[126,318]]});elip(90+40,160+38,9,13,P.vermelho,{base:4,contorno:false});tubo([[123,195],[130,188],[137,195]],1.6,P.vermelho,{base:1.6});choraAl(90,160,1.6,(t*.8)%1);return[90,156,1.03+.14*suave(k/d)];}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();if(i===T.length-1)escurece(suave((k-d+.6)/.55));if(k<.1)escurece(.45);g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
