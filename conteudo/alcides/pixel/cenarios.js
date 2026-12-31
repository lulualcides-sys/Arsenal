// Cenarios detalhados em pixel art (cozinha, tribunal, banheiro). Carregado depois de kit.js.
function azulejos(y0,y1,ramp,lado=15){tela(0,y0,180,y1,(x,y,px,py)=>{const lin=Math.floor((y-y0)/(lado*.66)),xx=x+(lin%2)*lado/2,u=((xx%lado)+lado)%lado,v=(y-y0)%(lado*.66);
  let l=3+ruido(Math.floor(xx/lado),lin)*.8-Math.hypot((x-90)/190,(y-150)/230);if(u<.8||v<.8)l-=1.6;else if(u<2.2&&v<3)l+=1.3;return tom(ramp,l,px,py);});}
function janela(x,y,w,h,noite){luz(x+w/2,y+h/2,w*1.5,noite?'#283060':'#805838',.45);caixa(x-4,y-4,w+8,h+8,3,P.branco,{base:3.6});
  const c=(noite?['#070a24','#0c1236','#141d4a','#202c60','#2e3a72']:['#453a80','#8a4e8c','#d0647a','#f8905a','#ffc468']).map(hex);
  tela(x,y,x+w,y+h,(px,py,ix,iy)=>c[Math.max(0,Math.min(4,Math.floor((py-y)/h*5+B[iy&3][ix&3]/16-.5)))]);
  elip(x+w*.72,y+h*(noite?.25:.62),noite?5:7,noite?5:7,P.ouro,{base:4.6,contorno:false});
  for(let i=0;i<w;i+=9){const a=8+ruido(i,5)*14;pt(x+i,y+h-a,'#1c1236',Math.min(9,w-i),a);if(ruido(i,7)>.4)pt(x+i+3,y+h-a+4,'#ffd35a',2,2);}
  if(noite)for(let i=0;i<14;i++)pt(x+ruido(i,11)*w,y+ruido(i,12)*h*.5,'#ffffff',.7,.7);
  pt(x+w/2-1,y,'#d2d0de',2.5,h);pt(x,y+h/2-1,'#d2d0de',w,2.5);caixa(x-7,y+h+3,w+14,6,2,P.ruivo,{base:3.2});
  for(const d of [0,1]){const cx=d?x+w+2:x-14;caixa(cx,y-7,13,h+12,4,P.vermelho,{base:2.6});for(let j=3;j<12;j+=4)pt(cx+j,y-4,rgb(P.vermelho[1]),.8,h+6);}caixa(x-18,y-12,w+36,5,2,P.ouro,{base:3});}
function prateleira(x,y,w){caixa(x,y,w,5,2,P.ruivo,{base:3});for(const d of [6,w-9])caixa(x+d,y+4,3,8,1,P.ruivo,{base:1.8});
  const c=[P.azulc,P.ouro,P.verde,P.vermelho];for(let i=0,px=x+4;px<x+w-11;i++,px+=13){const h=11+(i*7)%9;caixa(px,y-h,10,h,3,c[i%4],{base:3});caixa(px+1,y-h-3,8,4,1,P.ruivo,{base:2.6});pt(px+2.5,y-h+4,'#f4f0e0',5,4);}}
function paneleiro(x,y,w){caixa(x,y,w,2.4,1,P.velho,{base:4});for(let i=0,px=x+9;px<x+w-6;i++,px+=17){tubo([[px,y+2],[px,y+9]],1,P.velho,{base:3.6});
  if(i%3===1)elip(px,y+19,7,10,P.preto,{base:2.8});else if(i%3===0){caixa(px-6,y+9,12,9,3,P.vermelho,{base:3});pt(px-4,y+10,'#ff9a80',2,5);}else{elip(px,y+13,4,4,P.ouro,{base:3});tubo([[px,y+16],[px,y+29]],1.6,P.ruivo,{base:2.6});}}}
function relogio(t,x,y){elip(x,y,11,11,P.ouro,{base:2.6});elip(x,y,8.5,8.5,P.branco,{base:4,contorno:false});sobr(x,y,x,y-3,x,y-6,.5,.4,'#1a1020');const a=t*2;sobr(x,y,x+Math.cos(a)*2.5,y+Math.sin(a)*2.5,x+Math.cos(a)*5,y+Math.sin(a)*5,.4,.3,'#c42a26');}
function bancada(y,ramp){caixa(-6,y,192,8,2,P.velho,{base:3.8});tela(0,y+8,180,320,(x,yy,px,py)=>{const u=((x%36)+36)%36,v=yy-y-8;let l=2.2+ruido(px>>2,py)*.4;
  if(v<2)l=.8;else if(u<1||u>35)l=.8;else if(u>4&&u<32&&v>6&&v<52){l+=.35;if(u<5.4||v<7.4)l=1.2;else if(u>30.6||v>50.6)l=3.6;}return tom(ramp,l,px,py);});
  for(let x=18;x<180;x+=36)elip(x+(x%72===18?9:-9),y+30,1.8,1.8,P.ouro,{base:4.2});}
function vaporzinho(t,x,y,n=4){for(let i=0;i<n;i++){const u=(t*.45+i/n)%1;luz(x+Math.sin(u*7+i)*5,y-u*30,4+u*8,'#8a8898',.55*(1-u));}}
function fogao(t,x,y){caixa(x-24,y-2,48,6,2,P.preto,{base:2.4});for(const d of [-1,1])for(let i=0;i<3;i++){const h=3+Math.abs(Math.sin(t*9+i*2+d))*4;elip(x+d*9+i*3-3,y-3-h/2,1.4,h,i===1?P.ouro:P.laranja,{base:4.4,contorno:false});}
  caixa(x-15,y-28,30,22,5,P.vermelho,{base:2.8});caixa(x-18,y-30,36,5,2,P.ouro,{base:3.2});elip(x,y-32,3,3,P.preto);luz(x,y-3,26,'#a04818',.6);vaporzinho(t,x,y-34);}
function cozinha(t,o={}){const par=o.par||P.parede;
  tela(0,0,180,150,(x,y,px,py)=>tom(par,2.5-Math.hypot((x-90)/160,(y-90)/150)*.9+(((x%14)+14)%14<1?-.35:0)+ruido(px>>1,py>>1)*.25,px,py));
  azulejos(150,222,o.azul||P.azulc);caixa(-6,146,192,5,2,P.branco,{base:3.4});
  const jx=o.jx??112,outro=jx<90?94:8;janela(jx,46,48,56,o.noite);prateleira(outro,70,74);paneleiro(outro-2,112,82);relogio(t,93,44);
  bancada(222,P.ruivo);fogao(t,o.fx??152,222);
  for(const[x,r]of[[16,P.azulc],[30,P.verde]]){caixa(x,204,11,18,4,r,{base:3});caixa(x+1,200,9,5,2,P.ruivo,{base:3});}
  tela(0,296,180,320,(x,y,px,py)=>{const v=y-296,xx=(x-90)/(1+v/40),i=(Math.floor(xx/20)+Math.floor(v/9))&1;return tom(i?P.branco:P.preto,i?3:2.2,px,py);});caixa(-6,293,192,4,1,P.preto);
  luz(o.lx??90,0,120,o.noite?'#283870':'#70502c',.5);}
function balanca(x,y,s){const Q=v=>v*s;tubo([[x,y-Q(14)],[x,y+Q(16)]],Q(2.4),P.ouro,{base:3});tubo([[x-Q(18),y-Q(12)],[x+Q(18),y-Q(12)]],Q(2),P.ouro,{base:3.4});caixa(x-Q(9),y+Q(15),Q(18),Q(5),2,P.ouro,{base:3});
  for(const d of [-1,1]){const px=x+d*Q(18);for(const e of [-1,1])sobr(px,y-Q(12),px+e*Q(4),y-Q(4),px+e*Q(8),y+Q(2),.5,.5,rgb(P.ouro[2]));elip(px,y+Q(4),Q(9),Q(3.4),P.ouro,{base:3.6});}}
function tribunal(t){tela(0,0,180,320,(x,y,px,py)=>{const u=((x%30)+30)%30;let l=2.1-Math.hypot((x-90)/170,(y-90)/190)+Math.sin(x*.7+Math.sin(y*.06)*3)*.2;if(u<1.2)l-=.9;else if(u<2.6)l+=.8;return tom(P.ruivo,l,px,py);});
  for(const x of [18,162]){caixa(x-9,16,18,250,6,P.branco,{base:2.8});for(let j=-5;j<=5;j+=5)pt(x+j,24,rgb(P.branco[1]),1,232);caixa(x-13,10,26,10,3,P.branco,{base:3.6});caixa(x-13,260,26,10,3,P.branco,{base:3});}
  elip(90,44,30,30,P.ouro,{base:2});elip(90,44,26,26,P.vermelho,{base:1.8});balanca(90,42,.95);
  for(const x of [48,132]){caixa(x-9,78,18,40,3,P.vermelho,{base:2.6});caixa(x-11,76,22,4,1,P.ouro,{base:3});forma(x-9,117,x+9,128,(px,py)=>Math.abs(px-x)>(py-117)*.8?[0,0]:null,P.vermelho,{base:2.2});}
  luz(90,0,130,'#70502c',.55);}
function quadro(x,y,w,h,r){caixa(x,y,w,h,2,P.ouro,{base:3});caixa(x+3,y+3,w-6,h-6,1,P.branco,{base:3.8,chato:true});elip(x+w/2,y+h*.42,w*.16,h*.18,r,{base:3});caixa(x+w*.26,y+h*.58,w*.48,h*.24,3,r,{base:2.4});}
function quarto(t){tela(0,0,180,262,(x,y,px,py)=>{const fx=((x%22)+22)%22-11,fy=((y%26)+26)%26-13;let l=2.3-Math.hypot((x-90)/160,(y-110)/190)*1.1+(Math.abs(fx)/6+Math.abs(fy)/8<1?.6:0);return tom(P.azulc,l,px,py);});
  janela(18,48,48,56,true);quadro(96,56,28,34,P.rosa);quadro(132,66,24,30,P.verde);
  tubo([[90,0],[90,20]],1,P.velho,{base:3});forma(76,19,104,34,(px,py)=>Math.abs(px-90)<6+(py-19)*.55?[(px-90)/14,0]:null,P.ouro,{base:3.4});luz(90,38,70,'#8a6828',.6);
  tela(0,262,180,320,(x,y,px,py)=>{const d=y-262,l=Math.floor(d/11),xx=x+l*29;let v=2.5-d/140;if(d%11<1||((xx%50)+50)%50<1)v=.9;return tom(P.ruivo,v,px,py);});caixa(-4,259,188,5,1,P.preto);}
function espaco(t){const c=['#03020c','#0a0622','#170c3c','#261052','#3c1a6c'].map(hex);
  tela(0,0,180,320,(x,y,px,py)=>{const n=Math.sin(x*.035+Math.sin(y*.021)*3+t*.05)+Math.sin((x+y)*.028-t*.04)+ruido(px>>2,py>>2)*.25;let cor=c[Math.max(0,Math.min(4,Math.floor(y/90+1+(B[py&3][px&3]/16-.5))))];
    if(n>.7)cor=mix(cor,[150,60,150],Math.min(.55,(n-.7)*.5));if(n<-1)cor=mix(cor,[30,110,140],Math.min(.45,(-1-n)*.6));return cor;});
  for(let i=0;i<110;i++){const x=ruido(i,1)*180,y=ruido(i,2)*290,b=((t*3+i)|0)%9;pt(x,y,i%6?'#b8a8e0':'#fff2a8',.7,.7);if(i%13===0&&b<4){pt(x-1.4,y,'#e8e0ff',3.4,.5);pt(x,y-1.4,'#e8e0ff',.5,3.4);}}
  elip(26,40,15,15,P.azulc,{base:3,forca:1.5});for(const[a,b,r]of[[-5,-4,5],[4,3,6],[-2,7,3]])elip(26+a,40+b,r,r*.65,P.verde,{base:2.8,contorno:false});
  const cx=(t*55)%320-60,cy=30+cx*.25;for(let i=0;i<14;i++)pt(cx-i*3,cy-i*.75,i<4?'#ffffff':'#8878c0',2.4-i*.14,1);}
function banheiro(t){azulejos(0,320,P.azulc,22);janela(62,48,56,46,false);
  caixa(6,110,40,3,1,P.velho,{base:4});caixa(10,112,32,48,4,P.rosa,{base:3});for(let j=138;j<156;j+=6)pt(10,j,rgb(P.branco[4]),32,2);
  prateleira(126,120,48);for(let i=0;i<13;i++){const u=(t*.18+ruido(i,3))%1,x=8+ruido(i,5)*164+Math.sin(t*2+i)*4,y=250-u*200,r=1.5+ruido(i,7)*3;elip(x,y,r,r,P.azulc,{base:4.4,contorno:false});pt(x-r*.4,y-r*.4,'#ffffff',r*.4,r*.4);}
  luz(90,20,110,'#605848',.45);}
