// Episodio: 2026 nao quer acabar.
let BOCA;
window.init=d=>{T=d.t;BOCA=d.boca;return d.fim};
Object.assign(ELENCO,{haaland:{pele:'clara',roupa:'vermelho',calca:'branco',rx:19,ry:23,corpo:24,alto:4,cab:'coque',cor:'ouro',boca:'torta'},
 tia:{pele:'pele',roupa:'azulc',calca:'roxo',rx:19,ry:19,corpo:21,cab:'cachos',cor:'ruivo',brinco:true,boca:'aberta'}});
const al=(t,x,y,s,o={})=>alcides(t,t,x,y,s,Object.assign({blink:(t%2.3)<.14?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0},o));
function mesa(y){caixa(8,y,164,12,3,P.ruivo,{base:2.4});for(const x of [18,154])caixa(x,y+10,9,60,2,P.ruivo,{base:1.6});}
function relogio(cx,cy,h,cor){elip(cx,cy,56,56,P.ouro,{base:2.6});elip(cx,cy,49,49,P.branco,{base:3.8,forca:1});for(let i=0;i<12;i++){const a=i/12*Math.PI*2;pt(cx+Math.cos(a)*43-1,cy+Math.sin(a)*43-1,'#2a1420',3,3);}
  texto(cx,cy,h,cor,22);}
function bracos(x,y,fase,ramp,pele){for(const d of [-1,1]){const h=Math.sin(fase+(d>0?Math.PI:0))*16;tubo([[x+d*18,y+38],[x+d*34,y+56],[x+d*38,y+40+h]],6,ramp,{base:2.6});elip(x+d*39,y+36+h,7,6,pele);}}
function cesta(x,y){elip(x,y,14,9,P.ruivo);}
const CENAS=[
(t,k)=>{parede(P.roxo,P.ruivo);const travado=k>3.2;relogio(90+tremida(t,travado?2:0),140,travado?'23:67':k>1.6?'23:59':'23:58',travado?'#c42a26':'#2a1420');
  cartaz(40,215,['FELIZ','2027?'],{cor:'#90181c'});cartaz(142,68,['67'],{tam:12,papel:P.mostarda});mesa(262);for(let i=0;i<4;i++){caixa(30+i*36,244,10,18,3,P.azulc,{base:3});}},
(t,k)=>{parede(P.parede,P.ruivo);cartaz(90,66,['SIX SEVEN'],{tam:13,papel:P.mostarda});const f=t*7;
  figurante(32,126,'careca',{s:.9,olhar:0});figurante(146,132,'vovo',{s:.95});bracos(32,126,f,P.verde,P.clara);bracos(146,132,f,P.roxo,P.velho);
  al(t,90,176,.8,{medo:1,lx:Math.sin(k*3),boca:0,tx:tremida(t,1)});caixa(112,262,12,22,3,P.ouro,{base:4});},
(t,k)=>{parede(P.parede,P.teto);caixa(34,56,112,200,8,P.branco,{base:3,forca:1.4});caixa(42,66,96,182,4,P.azulc,{base:2,forca:1,chato:true});pt(42,176,'#a0e4ff',96,3);
  const y=130+Math.round(Math.sin(t*2)*2);forma(58,y-30,122,y+46,(x,py)=>{const v=(py-y)/44,w=v<0?32*Math.sqrt(Math.max(0,1-v*v*2.2)):32*(1-v*.8),u=(x-90)/(w||1);return Math.abs(u)<=1&&v>-.68&&v<1?[u*.9,v*.6]:null;},P.vermelho);
  for(const d of [-2,-1,0,1,2])elip(90+d*11,y-30+Math.abs(d)*3,8,5,P.verde);olho(90,y-4,13,13,(t%2.6)<.15?1:0,Math.sin(t),.4,P.ouro);
  for(let i=0;i<16;i++){const px=66+(i*23)%48,py=y+8+(i*11)%26;pt(px,py,((t*6+i)|0)%4?'#a0e4ff':'#ffffff',3,3);}
  cartaz(90,212,['R$ 2 RINS'],{tam:11});al(t,26,226,.55,{medo:1,lx:1,boca:0});cartaz(150,268,['SABOR','ENERGETICO'],{papel:P.mostarda,tam:6});},
(t,k)=>{parede(P.roxo,P.ruivo);const v=Math.round(Math.min(1,k/1.2)*9),s=1.5+Math.min(.4,k*.08);
  figurante(90+tremida(t,k>1.5?1:0),118,'tia',{s,vira:v,olhar:0,blink:0});cartaz(36,62,['REUNIAO','DE TIA'],{tam:6});
  if(k>2){cartaz(90+tremida(t,2),270,['SE TOCA, BABU!'],{tam:11,papel:P.mostarda,cor:'#90181c'});for(let i=0;i<3;i++){const r=((t*1.5+i/3)%1)*70+20;for(let j=0;j<24;j++){const a=j/24*Math.PI*2;pt(90+Math.cos(a)*r,160+Math.sin(a)*r*.8,'#ffd04a');}}}},
(t,k)=>{parede(P.parede,P.teto);caixa(14,62,152,128,8,P.preto);caixa(20,68,140,116,3,P.verde,{chato:true,base:3});for(let x=20;x<160;x+=28)pt(x,68,'#3c8650',14,116);
  const chute=Math.min(1,Math.max(0,(k-2)/.8)),sai=k>4?Math.min(1,(k-4)/.6):0;
  caixa(122,88,34,3,1,P.branco,{chato:true,base:4});for(const x of [122,153])caixa(x,88,3,44,1,P.branco,{chato:true,base:4});
  figurante(58,88+Math.round(Math.sin(t*9)*2),'haaland',{s:.66+sai*.15,olhar:0});texto(58,150,'9','#ffffff',10);
  elip(82+chute*56,160-chute*54,6,6,P.branco,{base:3.6});pt(80+chute*56,158-chute*54,'#110e1c',4,4);
  if(chute>=1)cartaz(96,170,['GOL... DE NOVO'],{tam:8,papel:P.mostarda});
  caixa(80,190,20,14,2,P.preto);al(t,90,224,.6,{medo:1,lx:0,ly:-1,boca:0,tx:tremida(t,k>3?1:0)});cartaz(148,214,['OITAVAS'],{tam:7});},
(t,k)=>{ceuNoite(t);const u=1-((t*.55)%1);fogo(46,92,u,'#ffd04a');fogo(132,74,(u+.4)%1,'#ff7b92');fogo(94,120,(u+.7)%1,'#54bce8');
  cartaz(90,60,['ERRO: ANO OCUPADO'],{tam:8,cor:'#90181c'});caixa(128,214,26,28,3,P.vermelho);texto(141,228,'2027','#fff2a8',8);
  figurante(34,156,'cacheada',{s:.85,olhar:-1});figurante(92,148,'executivo',{s:.85,olhar:-1});figurante(146,150,'jovem',{s:.8,olhar:-1});cartaz(46,292,['LINHA 67'],{tam:8,papel:P.mostarda});},
(t,k)=>{ceuNoite(t);const ab=Math.min(1,k/1.4);caixa(34,52,112,190,10,P.ouro);caixa(42,60,96,176,6,P.boca,{chato:true,base:1});if(ab>.3){luz(90,150,80,'#c42a26',.5);
  figurante(90,122+Math.round(Math.sin(t*2)*4),'vovo',{s:1.35,olhar:0,blink:(t%3)<.15?1:0});forma(72,160,108,214,(x,y)=>Math.abs(x-90)<(214-y)*.34?[(x-90)/20,0]:null,P.branco);
  caixa(46,192,88,18,3,P.mostarda);texto(90,201,'2026','#2a1418',14);}
  cartaz(90,262,['ACADEMIA: 0 DIAS'],{tam:9,cor:'#90181c'});},
(t,k)=>{parede(P.teto,P.ruivo);const n=Math.min(6,1+Math.floor(k*1.2));caixa(100,70,70,170,3,P.branco,{base:3.6,forca:1});
  ['METAS','ACADEMIA','INGLES','PAGAR O','JEFFERSON','DORMIR'].slice(0,n).forEach((s,i)=>{texto(135,84+i*24,s,i?'#2a1420':'#90181c',i?9:11);if(i)pt(108,95+i*24,'#c42a26',54,1);});
  al(t,48,150,.95,{medo:1,lx:1,ly:.3,suor:true,tx:tremida(t,1),boca:0});cartaz(40,66,['GTA 6','LACRADO'],{tam:7,papel:P.azulc});},
(t,k)=>{const fim=k>3.5;parede(P.roxo,P.ruivo);relogio(90,112,fim?'00:00':'23:67',fim?'#18452c':'#c42a26');
  if(fim){fogo(34,90,(t*.8)%1,'#ffd04a');fogo(148,80,(t*.8+.5)%1,'#ff7b92');cartaz(90,176,['FELIZ 2027'],{tam:12,papel:P.mostarda});}
  al(t,90,212,.55,{medo:fim?0:1,boca:0});figurante(32,206,'careca',{s:.62});figurante(150,208,'tia',{s:.62});},
(t,k)=>{ceuNoite(t);const z=Math.min(1,k/2);al(t,58,150,.9,{medo:1,lx:1,boca:0,tx:tremida(t,k>3?1:0)});
  const bx=136,by=196-Math.round(z*10);elip(bx,by+52,24,30,P.branco);elip(bx,by,28,28,P.clara);tubo([[bx,by-27],[bx+5,by-36],[bx-2,by-38]],2,P.ruivo);
  for(const d of [-1,1]){olho(bx+d*11,by-3,7,6,0,-1,0,P.vermelho);sobr(bx+d*3,by-9,bx+d*11,by-14,bx+d*20,by-17,1.6,1,'#2a0a10');}elip(bx,by+9,5,4,P.lingua);
  caixa(150,by+34,22,36,2,P.branco,{base:3.8});for(let i=0;i<6;i++)pt(154,by+40+i*5,'#2a1420',14,1);texto(bx,by+66,'2027','#2a1420',12);
  if(k>4)cartaz(90,66,['QUAL PROMESSA','VOCE NAO CUMPRIU?'],{tam:10,papel:P.mostarda});}];
window.render=t=>{let i=T.findIndex(([a,z])=>t>=a&&t<z);if(i<0)i=t<T[0][1]?0:T.length-1;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;
  const k=t-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  CENAS[i](t,k);acabamento(t);esc();if(k<.14)for(let p=0;p<buf.length;p+=4){buf[p]*=.35;buf[p+1]*=.35;buf[p+2]*=.45;}
  g.putImageData(im,0,0);return c.toDataURL('image/png');};
