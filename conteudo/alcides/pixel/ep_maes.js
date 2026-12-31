// Episodio completo: tres maes na porta.
let BOCA;
window.init=d=>{T=d.t;BOCA=d.boca;return d.fim};
Object.assign(ELENCO,{mae:{pele:'pele',roupa:'roxo',calca:'roxo',rx:17,ry:19,corpo:18,cab:'coque',cor:'preto',brinco:true,boca:'reta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function escurece(a){for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}}
function parede2(ramp){tela(0,0,180,320,(x,y,px,py)=>tom(ramp,2.6-Math.hypot((x-90)/120,(y-140)/180)*1.5+(((x%20)+20)%20<1?-.5:0),px,py));}
function chao(y){tela(0,y,180,320,(x,py2,px,py)=>{const d=py2-y,l=Math.floor(d/12),xx=x+l*31;let v=2.4-d/150;if(d%12<1||((xx%56)+56)%56<1)v=.8;return tom(P.ruivo,v,px,py);});caixa(-4,y-3,188,5,1,P.preto);}
// visao pelo olho magico: tudo fora do circulo fica preto, com aro de metal
function magico(cy=176,r=89){for(let py=0;py<H;py++)for(let px=0;px<W;px++){const d=Math.hypot(px/S-90,py/S-cy);if(d>r){const i=(py*W+px)*4,a=d<r+4?1:0;const col=a?P.ouro[d<r+1.5?4:2]:P.preto[1];buf[i]=col[0];buf[i+1]=col[1];buf[i+2]=col[2];}}}
function rua(){parede2(P.teto);luz(90,120,100,'#7a6030',.45);chao(250);}
function mae(t,x,y,s,o={}){figurante(x,y,'mae',Object.assign({s,empe:true,blink:((t+x*.07)%2.8)<.13?1:0,tempo:t},o));}
function maeSorri(t,x,y,s,larg,abre,o={}){mae(t,x,y,s,Object.assign({semBoca:true},o));sorriso(x,y+13*s,larg*s,abre*s,s*.62);}
function chinelo(x,y,a,s=1){const c_=Math.cos(a),n_=Math.sin(a),p=(u,v)=>[x+(u*c_-v*n_)*s,y+(u*n_+v*c_)*s];tubo([p(-10,0),p(10,0)],[6*s,7.5*s],P.azulc,{base:2.6});tubo([p(-7,0),p(8,0)],[3.6*s,4.6*s],P.azulc,{base:3.6,contorno:false});for(const d of [-1,1])tubo([p(2,0),p(-5,d*6)],1.2*s,P.branco,{base:3.6});}
const al=(t,x,y,s,o={})=>alcides(t,t,x,y,s,Object.assign({empe:true,blink:(t%2.3)<.13?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0},o));
function lagrima(x,y,u,r){const yy=y+u*r*7;tubo([[x,y],[x,yy]],r*.22,P.azulc,{base:4,contorno:false});elip(x,yy,r*.7,r,P.azulc,{base:4.2,forca:1.4,contorno:false});pt(x-r*.3,yy-r*.5,'#ffffff',r*.35,r*.35);}
const SHOTS=[
(t,k,d)=>{parede2(P.roxo);caixa(30,40,120,282,4,P.ruivo,{base:2});for(const y of [56,190])caixa(46,y,88,108,3,P.ruivo,{base:1.5});elip(132,188,5,5,P.ouro,{base:3.6});
  const ac=suave((k-2.2)/.5);elip(90,120,8,8,P.ouro,{base:3});elip(90,120,5,5,P.preto);if(ac>0){elip(90,120,5*ac,5*ac,P.ouro,{base:4.6,contorno:false});luz(90,120,34*ac,'#c09030',.9);}
  luz(90,322,70,'#806020',.5);const bate=(k%.55)<.1&&k<1.7?Math.sin(t*90)*3:0;return[90+bate,160-ac*36,1+.25*suave(k/d)+ac*.5];},
(t,k,d)=>{parede2(P.roxo);al(t,90,150+tremida(t,.8),2.05,{medo:1,lx:Math.sin(k*2.6),suor:true,maos:[[52,300],[128,300]],semBoca:false});return[90,160,1+.14*suave(k/d)];},
(t,k,d)=>{rua();const fala=k>3.4;for(const[i,x]of[32,90,148].entries())maeSorri(t,x,154,.78,6,fala?1+(BOCA[Math.round(t*15)]||0)*6:0,{semSombra:i>0,maos:undefined});magico();return[90,170,1+.12*suave(k/d)];},
(t,k,d)=>{const seg=k>d*.56;rua();if(!seg){mae(t,90,168,1.75,{brava:false,triste:.35,maos:[[62,268],[118,268]]});/* casaco */caixa(108,238,40,52,10,P.verde,{base:2.8});tubo([[128,240],[128,286]],1.2,P.preto);magico();return[90,180,1.05+.1*suave(k/d)];}
  mae(t,90,168,1.75,{semSombra:true,olhar:0,vira:8,maos:[[58,262],[152,208]]});magico();return[90,180,1.12];},
(t,k,d)=>{rua();const cresce=suave((k-.6)/2);maeSorri(t,90,172,2,8+cresce*5,cresce*9,{semSombra:true,blink:0});magico();const x=suave((k-3.6)/.35);if(x>0){for(const s of [-1,1])tubo([[90-s*52,120],[90-s*52+s*104*x,120+112*x]],6,P.vermelho,{base:3.2});}return[90+(x>0&&x<1?Math.sin(t*80)*4:0),176,1.05+.25*suave(k/d)];},
(t,k,d)=>{parede2(P.roxo);const resp=suave((k-1)/1);al(t,90,152-resp*6,1.9,{medo:1-resp*.8,lx:0,ly:-.1,suor:true,blink:(k>.4&&k<1.2)?1:0,boca:k>2.4?(BOCA[Math.round(t*15)]||0):0});return[90,158,1+.2*suave(k/d)];},
(t,k,d)=>{rua();luz(90,160,90,'#a06070',.4);maeSorri(t,90,170,1.9,9,2+Math.sin(t*3),{semSombra:true,blink:((k%1.1)<.3)?1:0,maos:[[74,268],[106,268]]});for(let i=0;i<7;i++){const u=(t*.4+i/7)%1;pt(34+i*19,250-u*150,i%2?'#ff7b92':'#ffd04a',2.5,2.5);}magico();return[90,180,1+.14*suave(k/d)];},
(t,k,d)=>{rua();const br=suave((k-1.2)/1.2),desce=suave((k-3.4)/1),sobe=suave((k-5)/.5);escurece(.25*br);luz(90,150,90,'#901818',.6*br);
  const y=168+desce*(1-sobe)*34;mae(t,90,y,1.75,{brava:br>.3,blink:0,maos:sobe>0?[[62,268],[136,268-sobe*132]]:desce>0?[[62,268],[118,268+desce*30]]:[[78,268],[102,268]]});if(sobe>0)chinelo(136+Math.sin(t*25)*sobe*3,264-sobe*146,-1.2,1.5);magico();return[90+(sobe>=1?Math.sin(t*70)*2.5:0),170,1.05+.4*suave(k/d)];},
(t,k,d)=>{const bate=k>1.3&&k<1.8;parede2(P.roxo);caixa(72,46,106,240,4,P.ruivo,{base:1.5});caixa(80,54,90,232,2,P.teto,{chato:true,base:2.4});luz(124,140,90,'#8a6420',.5);chao(262);
  const voa=suave((k-.3)/1);mae(t,128,158,1.15,{brava:k<3.2,triste:k>=3.2?.0:0,olhar:0,vira:-5,maos:k<.3?[[104,196],[168,96]]:[[102,200],[150,220]]});
  al(t,50,166+(bate?Math.round(Math.sin(t*60)*4):0),.95,{lx:1,medo:0,boca:0,blink:k>1.4?1:0,semBoca:true,maos:k>2.2?[[30,150+Math.sin(t*9)*6],[74,150-Math.sin(t*9)*6]]:undefined});sorriso(50,166+29*.95,13,k>1.6?6:0,1);
  if(k>1.8){lagrima(36,166+10,(t*.9)%1,2.4);lagrima(64,166+10,(t*.9+.5)%1,2.4);}
  if(voa<1&&k>.3)chinelo(160-voa*100,100+voa*50,voa*14,1.6);else if(bate){for(let i=0;i<10;i++){const a=i/10*Math.PI*2,r=14+(k-1.3)*50;tubo([[60+Math.cos(a)*r,150+Math.sin(a)*r],[60+Math.cos(a)*(r+9),150+Math.sin(a)*(r+9)]],1.4,P.ouro,{base:4.4,contorno:false});}chinelo(60,150,.5,1.6);}
  return[bate?90+Math.sin(t*75)*5:90,180,bate?1.12:1.02];},
(t,k,d)=>{parede2(P.parede);chao(250);caixa(94,42,72,66,3,P.preto,{base:3});caixa(98,46,64,58,1,P.teto,{chato:true,base:1});elip(146,62,8,8,P.ouro,{base:4.4});
  // ao fundo, a falsa lavando louca, sem sombra
  mae(t,130,140,.8,{semSombra:true,olhar:k>6?0:1,vira:k>6?0:4,maos:[[116+Math.sin(t*8)*4,188],[144-Math.sin(t*8)*4,188]]});caixa(98,184,82,8,2,P.branco,{base:3.6});caixa(102,192,78,64,3,P.ruivo,{base:1.8});elip(130,185,20,4,P.parede,{base:3});for(let i=0;i<9;i++){const u=(t*.5+i/9)%1;elip(112+(i*13)%38,184-u*40,2.5-u*1.5,2.5-u*1.5,P.branco,{base:4.4,forca:.5});}
  al(t,46,166,.8,{lx:k>6?1:0,ly:k>6?-.3:.6,medo:k>7?.8:0,maos:[[34,240],[64,226-Math.round(Math.abs(Math.sin(t*4))*(k<6?22:0))]]});
  mae(t,86,196,.72,{olhar:-1,vira:-3,maos:[[72,236],[100,236]]});caixa(-4,250,120,10,3,P.ruivo,{base:3.2});caixa(4,260,8,56,2,P.ruivo,{base:1.8});caixa(98,260,8,56,2,P.ruivo,{base:1.8});for(const x of [38,86]){elip(x,247,17,5,P.branco,{base:3.8});elip(x,244,10,3.5,P.ouro,{base:2.8});}
  const z=suave((k-6.5)/2);return[90+z*14,168-z*6,1+z*.2];}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();if(i===T.length-1)escurece(suave((k-d+1)/.9));if(k<.14)escurece(.6);g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
