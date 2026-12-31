// Comedia: o velorio.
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
function chapeu(x,y,s){caixa(x-24*s,y-62*s,48*s,30*s,9*s,P.preto,{base:3});caixa(x-24*s,y-40*s,48*s,7*s,1,P.vermelho,{base:2.6});elip(x,y-32*s,41*s,8*s,P.preto,{base:3.4});}
function disfarce(x,y,s){chapeu(x,y,s);for(const d of [-1,1]){elip(x+d*15*s,y+7*s,12*s,9*s,P.preto,{base:2});pt(x+d*15*s-7*s,y+3*s,'#d2d0de',5*s,2*s);}tubo([[x-4*s,y+5*s],[x+4*s,y+5*s]],1.6*s,P.preto);
  for(const d of [-1,1])tubo([[x,y+27*s],[x+d*17*s,y+31*s],[x+d*31*s,y+22*s]],[7*s,6*s,2*s],P.ouro,{base:3.2});}
function caixao(y){caixa(14,y,152,90,10,P.ruivo,{base:2.6});caixa(14,y,152,8,4,P.ouro,{base:3.4});for(const x of [34,90,146])elip(x,y+26,5,5,P.ouro,{base:4});}
function retrato(t,x,y){caixa(x-25,y-30,50,66,4,P.ouro,{base:3});caixa(x-21,y-26,42,58,2,P.branco,{chato:true,base:3});al(t,x,y-15,.21,{blink:0,semBoca:false});caixa(x-25,y+22,50,14,2,P.ouro,{base:3});tubo([[x+8,y-28],[x+23,y-13]],3,P.preto,{base:2});}
function vela(t,x,y){caixa(x-3,y-18,6,18,1,P.branco,{base:4});elip(x,y-24+Math.sin(t*13+x),2.5,6,P.laranja,{base:4.6,contorno:false});luz(x,y-24,24,'#a05010',.5);}
const SHOTS=[
(t,k,d)=>{festa(P.verde);const tr=tremida(t,1.2),h=[[72,268],[108,268]];al(t,90,164,1.05,{medo:1,semBoca:k<d*.55,boca:BOCA[Math.round(t*15)]||0,tx:tr,maos:h});if(k<d*.55)sorriso(90,164+31,11,0,1);
  caixa(74,238,32,50,6,P.preto,{base:3});caixa(78,244,24,36,2,P.azulc,{chato:true,base:3.4});dedo([104,268],1);tubo([[76,273],[84,269],[91,267]],[5,4,3],P.pele);return[90,186,1+.22*suave((k-d*.5)/(d*.4))];},
(t,k,d)=>{fundoLiso(P.preto,2.4);caixa(20,54,140,248,14,P.preto,{base:3});caixa(27,64,126,228,6,P.branco,{chato:true,base:3.6});texto(90,76,'LUTO','#12080c',14);caixa(46,88,88,104,3,P.preto,{chato:true,base:4});al(t,90,128,.55,{blink:0});caixa(27,192,126,100,2,P.branco,{chato:true,base:3.6});
  texto(90,206,'ALCIDES','#12080c',13);texto(90,224,'DESCANSE EM PAZ,','#3a3658',9);texto(90,236,'GUERREIRO','#3a3658',9);const n=Math.floor(Math.max(0,k-1)*9);texto(90,262,'curtidas: '+Math.min(n,3),'#90181c',9);if(k>2.6)texto(90,276,'Jefferson viu','#90181c',8);return[90,166,1.02+.05*suave(k/d)];},
(t,k,d)=>{festa(P.roxo);const m=[[44,226],[66,226]];gente(t,'avo',146,160,.95,{triste:1,vira:-5,maos:[[128,228],[160,228]]});gente(t,'mae',34,148,.95,{triste:1,vira:5,maos:[[16,224],[56,224]]});
  mesa(52,232,76);retrato(t,90,196);vela(t,58,232);vela(t,122,232);choraFig(t,'avo',146,160,.95,-5);choraFig(t,'mae',34,148,.95,5);return[90,180,1+.12*suave(k/d)];},
(t,k,d)=>{festa(P.parede);gente(t,'tio',146,150,.8,{triste:1,maos:[[132,200],[160,200]]});const sobe=Math.round(Math.abs(Math.sin(t*4))*6),h=[96,238-sobe];al(t,62,170,1,{semBoca:true,lx:Math.sin(t*1.5),maos:[null,h]});disfarce(62,170,1);
  coxinha(h[0]-8,h[1]-13,1.15);dedo(h,1.1);mesa(110,262,62);bandeja(141,256);return[88,188,1+.14*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.verde,2.8);const a=[54,206],b=[128,192+Math.round(Math.sin(t*9)*5)];gente(t,'mae',90,128,1.5,{maos:[a,b]},[11,6]);
  caixa(a[0]-24,a[1]-16,44,22,8,P.preto,{base:3});for(const[x,c]of[[a[0]-14,P.azulc],[a[0]+8,P.vermelho]])elip(x,a[1]-6,4,4,c,{base:4});dedo(a,1.3);
  for(let i=0;i<3;i++){caixa(b[0]-14+i*4,b[1]-24+i*3,34,17,2,P.verde,{base:3+i*.3});}texto(b[0]+11,b[1]-10,'$','#d2f0d0',11);dedo(b,1.3);
  if(k>2.6){mesa(48,290,84);caixa(56,262,68,28,4,P.branco,{base:4});texto(90,271,'QUARTO','#90181c',9);texto(90,282,'ALUGADO','#90181c',9);}return[90,176,1+.1*suave(k/d)];},
(t,k,d)=>{festa(P.roxo);gente(t,'tio',124,150,1.2,{triste:1,maos:[[96,206+Math.round(Math.sin(t*5)*3)],[152,232]]});choraFig(t,'tio',124,150,1.2);const v=k>2.6;al(t,46,182,.8,{semBoca:true,lx:v?0:1,maos:[[28,270],[66,270]]});disfarce(46,182,.8);return[90,182,1.02+.14*suave((k-2.2)/1.5)];},
(t,k,d)=>{fundoLiso(P.teto,2.4);const ab=suave((k-.3)/.6);caixa(28,36,124,286,4,P.ruivo,{base:1.8});caixa(38,46,104,276,2,P.ouro,{chato:true,base:4});if(ab>.3){gente(t,'jeff',90,142,1.3,{triste:1,maos:[[66,232],[114,232]]});choraFig(t,'jeff',90,142,1.3);}caixa(38,46,104*(1-ab),276,2,P.ruivo,{base:2.4});return[90,170,1+.24*suave((k-.8)/1.6)];},
(t,k,d)=>{festa(P.verde);const h=[104,206],sobe=suave((k-2.6)/.5);gente(t,'jeff',128,136,1.4,{triste:1,maos:[h,[158,232]]});choraFig(t,'jeff',128,136,1.4);
  caixa(h[0]-42,h[1]-34,54,34,3,P.ouro,{base:4});texto(h[0]-15,h[1]-23,'RIFA','#12080c',11);texto(h[0]-15,h[1]-10,'R$10 MIL','#90181c',9);dedo(h,1.3,P.clara);
  if(sobe>0){al(t,50,282-(sobe*36),.55,{semBoca:true,lx:1,medo:1});disfarce(50,282-(sobe*36),.55);}return[90,188,1.02+.12*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.vermelho,2.8);const z=suave(k/.3),pulo=Math.round(Math.abs(Math.sin(t*8))*8),grita=k>1.2,h=[[38,150+(grita?0:60)],[142,196]];al(t,90,160-pulo,1.25,{semBoca:true,medo:1,maos:[[34,126-pulo],h[1]]});
  chapeu(90,160-pulo,1.25);elip(90,160-pulo+44,14,grita?12+Math.abs(Math.sin(t*11))*5:3,P.boca);if(grita){tubo([[140,206],[166,214]],[7,2],P.ouro,{base:3.2});tubo([[140,206],[118,218]],[7,2],P.ouro,{base:3.2});dedo(h[1],1.4);}return[90+Math.sin(t*60)*(grita?2:0),170,1+.1*z];},
(t,k,d)=>{festa(P.parede);const cai=suave((k-.2)/.5),lev=suave((k-3)/.4);gente(t,'avo',36+0,168+cai*46,.85,{blink:cai>.5?1:0,maos:[[16,238+cai*46],[56,238+cai*46]]});
  const h=[150,196-lev*64];gente(t,'mae',112,152,1.2,{brava:true,maos:[[90,232],h]});if(k>2.6){elip(h[0]-3,h[1]-20,11,23,P.rosa,{base:3.4});tubo([[h[0]-12,h[1]-24],[h[0]-3,h[1]-34],[h[0]+6,h[1]-24]],2,P.preto);dedo(h,1.1);}return[90,180,1+.12*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.roxo,3);const h=[52,226];gente(t,'jeff',92,142,1.5,{maos:[h,[138,244]]},[9,k>2?7:3]);if(k>3){for(let i=0;i<2;i++)caixa(h[0]-28+i*5,h[1]-20+i*4,34,17,2,P.verde,{base:3+i*.3});texto(h[0]-6,h[1]-7,'50','#e4ffe0',10);dedo(h,1.4,P.clara);}return[90,172,1+.2*suave(k/d)];},
(t,k,d)=>{festa(P.preto);const desce=suave((k-.8)/1.6),fecha=k>3.2;al(t,90,148+desce*46,1,{blink:fecha?1:0,semBoca:true,maos:[[72,258+desce*16],[108,258+desce*16]]});sorriso(90,148+desce*46+31,11,fecha?3:0,1);
  caixao(250);for(const x of [30,150]){vela(t,x,250);}if(k>4){const u=(t*.5)%1;texto(132,190-u*30,'z','#d2d0de',12);}return[90,196,1+.16*suave((k-3)/(d-3))];}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();if(i===T.length-1)escurece(suave((k-d+.6)/.55));if(k<.1)escurece(.45);g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
