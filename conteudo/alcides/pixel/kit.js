// Pecas extras para os episodios: texto em pixel, cenarios e cartazes. Carregado depois de personagens.js.
const _tc=document.createElement('canvas');_tc.width=W;_tc.height=H;const _tg=_tc.getContext('2d',{willReadFrequently:true});
function texto(cx,cy,str,cor,tam=9){_tg.clearRect(0,0,W,H);_tg.font=`bold ${tam}px 'DejaVu Sans Mono',monospace`;_tg.textAlign='center';_tg.textBaseline='middle';_tg.fillStyle='#fff';_tg.fillText(str,cx,cy);
  const w=Math.ceil(_tg.measureText(str).width)+4,x0=Math.max(0,Math.round(cx-w/2)),y0=Math.max(0,Math.round(cy-tam)),ww=Math.min(W-x0,w),hh=Math.min(H-y0,tam*2);if(ww<1||hh<1)return;
  const d=_tg.getImageData(x0,y0,ww,hh).data,col=hex(cor);for(let j=0;j<hh;j++)for(let i=0;i<ww;i++)if(d[(j*ww+i)*4+3]>110)set(x0+i,y0+j,col);}
// cartaz preso na parede, com uma ou mais linhas
function cartaz(cx,cy,linhas,o={}){const tam=o.tam||7,w=o.w||Math.max(...linhas.map(l=>l.length))*tam*.62+8,h=linhas.length*(tam+2)+7;
  caixa(cx-w/2,cy-h/2,w,h,2,o.papel||P.branco,{chato:true,base:o.base??3.6});linhas.forEach((l,i)=>texto(cx,cy-h/2+4+tam/2+i*(tam+2),l,o.cor||'#2a0a10',tam));
  pt(cx-1,cy-h/2+1,'#c42a26',3,3);}
function parede(ramp=P.parede,chao=P.banco,hz=238){caixa(-10,-10,200,hz+20,2,ramp,{chato:true,base:2.2});for(let x=6;x<180;x+=22)pt(x,0,rgb(ramp[1]),2,hz);
  caixa(-10,hz,200,100,2,chao,{chato:true,base:1.8});for(let y=hz+8;y<320;y+=14)pt(0,y,rgb(chao[1]),180,1);caixa(-10,hz-3,200,6,2,P.preto);}
function ceuNoite(t){const c2=['#070518','#0b0824','#140d34','#211248','#2c1650','#3a1a5a','#4a205e','#5e2462'].map(hex);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)set(x,y,c2[Math.max(0,Math.min(7,Math.floor(y/36+B[y&3][x&3]/16)))]);
  for(let i=0;i<60;i++)if(((t*2+i)|0)%5)pt((i*73)%180,(i*41)%170,i%3?'#8a7aa8':'#fff2a8');
  for(let i=0;i<7;i++){const h=50+(i*37)%50,x=i*28-6;pt(x,238-h,'#150c30',27,h);for(let k=0;k<12;k++)if((i*5+k)%3===0)pt(x+4+(k%3)*8,238-h+6+Math.floor(k/3)*10,'#ffd35a',3,4);}
  caixa(-10,238,200,92,2,P.teto,{chato:true});}
function fogo(cx,cy,u,cor){if(u<=0||u>=1)return;for(let i=0;i<22;i++){const a=i/22*Math.PI*2,r=u*(30+(i%3)*8);pt(cx+Math.cos(a)*r,cy+Math.sin(a)*r+u*u*10,cor,2,2);}}
function tremida(t,f){return f?Math.round(Math.sin(t*47)*f):0;}
