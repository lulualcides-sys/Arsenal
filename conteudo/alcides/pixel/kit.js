// Pecas extras para os episodios: texto em pixel, cenarios e cartazes. Carregado depois de personagens.js.
const _tc=document.createElement('canvas');_tc.width=W;_tc.height=H;const _tg=_tc.getContext('2d',{willReadFrequently:true});
function texto(cx,cy,str,cor,tam=9){cx*=S;cy*=S;tam*=S;_tg.clearRect(0,0,W,H);_tg.font=`bold ${tam}px 'DejaVu Sans Mono',monospace`;_tg.textAlign='center';_tg.textBaseline='middle';_tg.fillStyle='#fff';_tg.fillText(str,cx,cy);
  const w=Math.ceil(_tg.measureText(str).width)+4,x0=Math.max(0,Math.round(cx-w/2)),y0=Math.max(0,Math.round(cy-tam)),ww=Math.min(W-x0,w),hh=Math.min(H-y0,tam*2);if(ww<1||hh<1)return;
  const d=_tg.getImageData(x0,y0,ww,hh).data,col=hex(cor);for(let j=0;j<hh;j++)for(let i=0;i<ww;i++)if(d[(j*ww+i)*4+3]>110)set(window.ESPELHO?x0+ww-1-i:x0+i,y0+j,col);}
// cartaz preso na parede, com uma ou mais linhas
function cartaz(cx,cy,linhas,o={}){const tam=o.tam||7,w=o.w||Math.max(...linhas.map(l=>l.length))*tam*.62+8,h=linhas.length*(tam+2)+7;
  caixa(cx-w/2,cy-h/2,w,h,2,o.papel||P.branco,{chato:true,base:o.base??3.6});linhas.forEach((l,i)=>texto(cx,cy-h/2+4+tam/2+i*(tam+2),l,o.cor||'#2a0a10',tam));
  pt(cx-1,cy-h/2-1.5,'#c42a26',3,3);}
// ---- cenarios detalhados ----
const mix=(a,b,u)=>a.map((v,i)=>Math.max(0,Math.min(255,Math.round(v+(b[i]-v)*u))));
// pinta pixel a pixel em resolucao cheia: f(x,y) em coordenadas logicas devolve [cor] ou null
function tela(x0,y0,x1,y1,f){for(let y=Math.max(0,(y0*S)|0);y<Math.min(H,y1*S);y++)for(let x=Math.max(0,(x0*S)|0);x<Math.min(W,x1*S);x++){const c=f((x+.5)/S,(y+.5)/S,x,y);if(c)set(x,y,c);}}
const ruido=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n);};
const tom=(r,v,x,y)=>r[Math.max(0,Math.min(5,Math.floor(v+(B[y&3][x&3]/16-.5)*.9)))];
function sombra(cx,cy,rx,ry){for(let y=Math.max(0,((cy-ry)*S)|0);y<Math.min(H,(cy+ry)*S);y++)for(let x=Math.max(0,((cx-rx)*S)|0);x<Math.min(W,(cx+rx)*S);x++){const d=Math.hypot((x/S-cx)/rx,(y/S-cy)/ry);if(d<1){const a=Math.floor((1-d)*5+B[y&3][x&3]/16)/5*.55,i=(y*W+x)*4;for(let q=0;q<3;q++)buf[i+q]*=1-a;}}}
function arandela(x,y){caixa(x-3,y,6,12,2,P.ouro,{base:2});forma(x-9,y-13,x+9,y+2,(px,py)=>{const v=(py-y+13)/15,w=4+v*5;return Math.abs(px-x)<w?[(px-x)/w*.8,0]:null;},P.ouro,{base:3.6});luz(x,y-6,46,'#8a5a20',.6);luz(x,y+22,30,'#70481c',.45);}
function planta(x,y){sombra(x,y+2,18,5);caixa(x-10,y-18,20,20,4,P.laranja,{base:2.2});caixa(x-12,y-20,24,5,2,P.laranja,{base:3});
  for(const[a,b]of[[-13,-34],[-7,-48],[2,-56],[10,-45],[15,-31],[0,-36],[-3,-27],[7,-25]]){tubo([[x,y-18],[x+a*.5,y+b*.75],[x+a,y+b]],[1,4.6,1],P.verde,{base:2.4});sobr(x,y-18,x+a*.5,y+b*.75,x+a,y+b,.3,.2,rgb(P.verde[4]));}}
function parede(ramp=P.parede,chao=P.banco,hz=238){
  // papel de parede com losangos e listras, sanca, lambri e rodape
  tela(0,0,180,hz,(x,y,px,py)=>{const fx=((x%24)+24)%24-12,fy=((y%30)+30)%30-15,d=Math.abs(fx)/7+Math.abs(fy)/11;
    let v=2.35-Math.hypot((x-90)/150,(y-105)/190)*1.1+ruido(px>>1,py>>1)*.3;if(d<1&&d>.72)v+=.9;else if(d<.22)v+=1.1;if(Math.abs(fx)>11)v-=.8;return tom(ramp,v,px,py);});
  for(let x=12;x<180;x+=24)for(let y=15;y<hz-60;y+=30)pt(x-.5,y-.5,rgb(ramp[4]),1,1);
  tela(0,0,180,12,(x,y,px,py)=>tom(P.preto,y>9?4.2:y>7?1:2.6+Math.sin(x*1.6)*.7,px,py));
  const lh=hz-46;tela(0,lh,180,hz,(x,y,px,py)=>{const u=((x%45)+45)%45,v=y-lh;let l=1.9+ruido(px>>2,py)*.55;
    if(v<3)l=v<1.5?4.4:3;else if(v<5)l=.6;else if(u>5&&u<40&&v>10&&v<40){l+=.3;if(u<6.6||v<11.6)l=1;else if(u>38.4||v>38.4)l=3.6;}return tom(P.ruivo,l*.8,px,py);});
  // piso de tabuas com veios e reflexo
  tela(0,hz,180,320,(x,y,px,py)=>{const d=y-hz,linha=Math.floor(Math.pow(d,.82)/6),xx=x+(x-90)*d/160+linha*37,veio=Math.sin(xx*.35+Math.sin(y*.9+linha*5)*2.2);
    let l=2.3+ruido(Math.floor(xx/52),linha)*.9+(veio>.86?-.8:0)+ruido(px,py>>1)*.35-d/190;if(Math.floor(Math.pow(d+1.1,.82)/6)!==linha||((xx%52)+52)%52<.7)l=.6;
    l+=Math.max(0,1-Math.hypot((x-90)/60,(y-hz-24)/22))*1.1;return tom(chao,l,px,py);});
  caixa(-10,hz-4,200,7,2,P.preto);pt(0,hz-4,rgb(ramp[4]),180,.5);
  arandela(9,132);arandela(171,132);planta(166,hz+14);
  sombra(90,hz+34,70,13);}
function lua(x,y,r){luz(x,y,r*3.4,'#705890',.55);elip(x,y,r,r,P.ouro,{base:4.3,forca:.9,contorno:false});for(const[a,b,c]of[[-4,-3,3],[4,1,2.2],[-1,5,1.6],[3,-6,1.3]])elip(x+a*r/13,y+b*r/13,c*r/13,c*r/13,P.ouro,{base:3,forca:.5,contorno:false});}
function ceuNoite(t){const c2=['#05030f','#0a0720','#120c30','#1c1042','#2a1452','#3d1a5c','#5a2262','#7e2e66','#a84468','#d0626a'].map(hex);
  tela(0,0,180,238,(x,y,px,py)=>{const v=y/26+(B[py&3][px&3]/16),nuv=Math.sin(x*.045+t*.12+Math.sin(y*.11)*2)+Math.sin(x*.11-t*.08+y*.23);let c=c2[Math.max(0,Math.min(9,Math.floor(v)))];if(nuv>1.05&&y<170&&y>30)c=mix(c,[150,110,170],(nuv-1.05)*.35);return c;});
  for(let i=0;i<150;i++){const x=(i*73.7)%180,y=(i*41.3)%160,a=((t*3+i)|0)%7;pt(x,y,i%5?'#8a7aa8':'#fff2a8',.5,.5);if(i%19===0&&a<3){pt(x-1,y,'#cfc4f0',2.5,.5);pt(x,y-1,'#cfc4f0',.5,2.5);}}
  lua(150,62,15);
  for(const[base,alt,larg,cor,janela,passo]of[[222,44,21,'#241446','#6a4a86',23],[238,56,27,'#120a2a','#ffd35a',29]]){
    for(let i=0;i<9;i++){const x=i*passo-8,h=alt+(i*53)%48;pt(x,base-h,cor,larg,h+20);pt(x,base-h,'#57358a',larg,.5);pt(x+larg-1,base-h,'#3a2466',.5,h);
      if(i%2){pt(x+larg/2,base-h-13,cor,.5,13);pt(x+larg/2-.5,base-h-14,'#ff5c5c',1.5,1.5);}else caixa(x+4,base-h-7,10,8,2,P.preto);
      for(let ky=base-h+5;ky<base-6;ky+=8)for(let kx=x+3;kx<x+larg-4;kx+=6){const r=ruido(Math.round(kx),ky+i);if(r>.62){pt(kx,ky,janela,3,4);pt(kx+1.5,ky,cor,.5,4);if(passo===29)pt(kx,ky,'#fff2c0',1.5,1);}else pt(kx,ky,'#1c1036',3,4);}}}
  tela(0,238,180,320,(x,y,px,py)=>{const d=y-238,lin=Math.floor(Math.pow(d,.8)/4),xx=x+(x-90)*d/110+(lin%2)*9;let l=2+ruido(Math.floor(xx/18),lin)*1.1-d/130;if(Math.floor(Math.pow(d+1,.8)/4)!==lin||((xx%18)+18)%18<1)l=.7;l+=Math.max(0,1-Math.hypot((x-22)/55,(y-268)/26))*1.9;return tom(P.teto,l,px,py);});
  caixa(-10,236,200,5,2,P.preto);pt(0,236,'#57358a',180,.5);
  caixa(9,120,4,124,2,P.preto,{base:3});caixa(5,238,12,8,2,P.preto);elip(11,116,9,7,P.ouro,{base:4.4,forca:.8});caixa(2,108,18,4,2,P.preto);luz(11,118,50,'#8a6420',.65);
  sombra(90,286,74,13);}
// detalhes de roupa do Alcides por cima do desenho aprovado
const _alc=alcides;
alcides=function(t,k,x,y,s,o){sombra(x,y+212*s,60*s,11*s);_alc(t,k,x,y,s,o);const Q=v=>v*s,claro=rgb(P.mostarda[4]),escuro=rgb(P.mostarda[1]);
  sobr(x-Q(25),y+Q(116),x,y+Q(110),x+Q(25),y+Q(116),.35,.35,escuro);// costuras da manga so com o braco parado; com a mao em outro lugar elas ficavam soltas no ar
  const cord=d=>{const i=(Math.round((y+Q(93))*S)*W+Math.round((x+d*Q(13))*S))*4;return buf[i]===undefined||buf[i+2]>130;};
  for(const d of [-1,1]){if(!o.maos){sobr(x+d*Q(36),y+Q(84),x+d*Q(30),y+Q(104),x+d*Q(36),y+Q(124),.4,.2,escuro);
    sobr(x+d*Q(47),y+Q(96),x+d*Q(52),y+Q(108),x+d*Q(46),y+Q(118),.5,.3,escuro);sobr(x+d*Q(40),y+Q(60),x+d*Q(49),y+Q(78),x+d*Q(52),y+Q(96),.3,.3,claro);}
    if(!o.maos||cord(d))pt(x+d*Q(13)-1,y+Q(95),'#f2c230',2,4);const sx=x+d*Q(25),sy=y+Q(204);for(let i=0;i<3;i++)sobr(sx-Q(6),sy-Q(6-i*3),sx,sy-Q(4-i*3),sx+Q(6),sy-Q(6-i*3),.35,.35,'#6c6a8c');pt(sx-Q(13),sy+Q(4),'#c42a26',Q(26),Math.max(.5,Q(1.6)));
    sobr(x+d*Q(20),y+Q(166),x+d*Q(17),y+Q(180),x+d*Q(21),y+Q(194),.4,.3,rgb(P.jeans[4]));}};
const _fig=figurante;
figurante=function(x,y,nome,o={}){const s=o.s??1;const f=window.FALA;if(f&&f.quem===nome){o=Object.assign({},o,{fala:f.v});y-=Math.round(f.v*3);}if(!o.semSombra)sombra(x,y+130*s,34*s,8*s);_fig(x,y,nome,o);const c=ELENCO[nome],w=c.corpo*s,oy=y+((c.baixo||0)-(c.alto||0)+c.ry*.98)*s,r=P[c.roupa];
  sobr(x-w*.6,oy+3*s,x,oy+9*s,x+w*.6,oy+3*s,.5,.5,rgb(r[1]));if(!c.gravata)for(let i=0;i<3;i++)pt(x-.8,oy+(16+i*9)*s,rgb(r[5]),1.6,1.6);for(const d of [-1,1])sobr(x+d*w*.7,oy+22*s,x+d*w*.5,oy+34*s,x+d*w*.72,oy+44*s,.4,.3,rgb(r[1]));};
// acabamento: brilho nas luzes, cor e poeira no ar
// acabamento opcional de cinema (CINEMA=1): contraluz nos contornos, clarao suave, cor quente/fria e vinheta
function cinema(t){const W4=W*4,src=buf.slice(),L=new Float32Array(W*H),o=Math.max(1,Math.round(S*.7));
  for(let i=0;i<W*H;i++)L[i]=src[i*4]*.3+src[i*4+1]*.59+src[i*4+2]*.11;
  // clarao: media borrada das partes claras em baixa resolucao
  const q=4*S,bw=Math.ceil(W/q),bh=Math.ceil(H/q),B0=new Float32Array(bw*bh*3),B1=new Float32Array(bw*bh*3);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x,f=Math.max(0,L[k]-150)/105;if(!f)continue;const j=(((y/q)|0)*bw+((x/q)|0))*3;for(let c=0;c<3;c++)B0[j+c]+=src[k*4+c]*f/(q*q);}
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){let n=0,a=[0,0,0];for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++){const X=x+u,Y=y+v;if(X<0||Y<0||X>=bw||Y>=bh)continue;const w=3-Math.max(Math.abs(u),Math.abs(v)),j=(Y*bw+X)*3;n+=w;for(let c=0;c<3;c++)a[c]+=B0[j+c]*w;}for(let c=0;c<3;c++)B1[(y*bw+x)*3+c]=a[c]/n;}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x,i=k*4;
    // contraluz: pixel logo depois de um contorno escuro (luz vindo de cima e da esquerda)
    const beira=(x>=o&&y>=o&&L[k]>45)?Math.max(0,Math.min(1,(L[k]-L[k-o*W-o]-35)/60)):0;
    const sombra=(x<W-o&&y<H-o&&L[k]>45)?Math.max(0,Math.min(1,(L[k]-L[k+o*W+o]-35)/60)):0;
    const vx=(x/W-.5)*2,vy=(y/H-.47)*2,vin=1-Math.max(0,vx*vx*.55+vy*vy*.42-.18)*.55,luzz=1.1-.2*(y/H);
    const fx=x/q-.5,fy=y/q-.5,x0=Math.max(0,Math.min(bw-1,fx|0)),y0=Math.max(0,Math.min(bh-1,fy|0)),x1=Math.min(bw-1,x0+1),y1=Math.min(bh-1,y0+1),ax=Math.max(0,fx-x0),ay=Math.max(0,fy-y0),l=L[k]/255;
    for(let c=0;c<3;c++){const b=(B1[(y0*bw+x0)*3+c]*(1-ax)+B1[(y0*bw+x1)*3+c]*ax)*(1-ay)+(B1[(y1*bw+x0)*3+c]*(1-ax)+B1[(y1*bw+x1)*3+c]*ax)*ay;
      let v=src[i+c]/255;v=v+(v*v*(3-2*v)-v)*.35;v*=255*vin*luzz;v+=[14,4,-10][c]*l+[-6,-3,12][c]*(1-l);
      v+=[75,58,34][c]*beira-sombra*22;v+=b*.55*(1-v/300);buf[i+c]=Math.max(0,Math.min(255,v));}}
  for(let i=0;i<60;i++){const x=(i*59+t*(3+i%4))%180,y=(i*97+t*(2+i%3)+Math.sin(t+i)*4)%320;pt(x,y,i%3?'#c8b0e8':'#fff0c0',i%7?.34:.7,i%7?.34:.7);}}
function acabamento(t){if(window.CINEMA)return cinema(t);const W4=W*4,src=buf.slice();for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){const i=y*W4+x*4;let g2=0,r2=0,b2=0;for(const o of [-12,12,-3*W4,3*W4]){const j=i+o,l=src[j]*.4+src[j+1]*.5+src[j+2]*.1;if(l>185){r2+=src[j];g2+=src[j+1];b2+=src[j+2];}}
    buf[i]=Math.min(255,src[i]*1.04+r2*.05);buf[i+1]=Math.min(255,src[i+1]*1.01+g2*.05);buf[i+2]=Math.min(255,src[i+2]*1.02+b2*.05);}
  for(let i=0;i<46;i++){const x=(i*59+t*(3+i%4))%180,y=(i*97+t*(2+i%3)+Math.sin(t+i)*4)%320;pt(x,y,i%3?'#a890c8':'#ffe8a8',.5,.5);}}
function fogo(cx,cy,u,cor){if(u<=0||u>=1)return;for(let i=0;i<22;i++){const a=i/22*Math.PI*2,r=u*(30+(i%3)*8);pt(cx+Math.cos(a)*r,cy+Math.sin(a)*r+u*u*10,cor,2,2);}}
function tremida(t,f){return f?Math.round(Math.sin(t*47)*f):0;}
