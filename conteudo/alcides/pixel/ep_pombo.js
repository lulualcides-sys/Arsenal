// Episodio: o sindico e um pombo.
let BOCA;
window.init=d=>{T=d.t;BOCA=d.boca;return d.fim};
Object.assign(P,{pombo:R('#141022','#2c2a44','#4a4a68','#6c7090','#969cb8','#c4cade')});
Object.assign(ELENCO,{cida:{pele:'velho',roupa:'rosa',calca:'rosa',rx:17,ry:18,corpo:20,baixo:6,cab:'coque',cor:'azulc',boca:'bico'},
 jeff:{pele:'pele',roupa:'verde',calca:'jeans',rx:15,ry:20,corpo:15,cab:'lado',cor:'preto',boca:'torta'},
 osvaldo:{pele:'clara',roupa:'farda',calca:'preto',rx:19,ry:22,corpo:20,cab:'careca',cor:'branco',bigode:true,boca:'aberta'}});
function gravata(x,y,s){const Q=v=>v*s;forma(x-Q(8),y,x+Q(8),y+Q(12),(px,py)=>Math.abs(px-x)<Q(7)-(py-y)*.3?[(px-x)/Q(9),0]:null,P.vermelho);
  forma(x-Q(10),y+Q(8),x+Q(10),y+Q(46),(px,py)=>{const v=(py-y-Q(8))/Q(38),w=v<.72?Q(4)+v*Q(6):Q(8.5)*(1-v)/.28;return Math.abs(px-x)<w?[(px-x)/(w+1),0]:null;},P.vermelho);}
// pombo sindico: (x,y) e o centro do corpo
function pombo(t,x,y,s,o={}){const Q=v=>v*s,bic=o.bica?Math.max(0,Math.sin(t*14))*Q(12):0,hy=y-Q(44)+bic,hx=x+(o.vira||0);
  for(const d of [-1,1]){tubo([[x+d*Q(12),y+Q(34)],[x+d*Q(13),y+Q(52)]],Q(3),P.laranja);for(const a of [-7,0,7])tubo([[x+d*Q(13),y+Q(52)],[x+d*Q(13)+Q(a),y+Q(58)]],Q(2),P.laranja);}
  elip(x,y+Q(6),Q(36),Q(38),P.pombo,{rim:hex('#56d8ff')});for(const d of [-1,1]){const bat=o.voa?Math.sin(t*22)*Q(20):0;elip(x+d*Q(32),y+Q(6)-bat,Q(12),Q(o.voa?16:28),P.pombo,{base:1.6});for(let i=0;i<3;i++)pt(x+d*Q(32)-Q(6),y+Q(12+i*7)-bat,'#141022',Math.round(Q(12)),2);}
  tubo([[x,y-Q(16)],[hx,hy+Q(8)]],[Q(21),Q(15)],P.pombo);elip(x,y-Q(14),Q(20),Q(8),P.roxo,{base:3.2,contorno:false});elip(x,y-Q(9),Q(19),Q(6),P.verde,{base:3.2,contorno:false});
  elip(hx,hy,Q(21),Q(20),P.pombo,{rim:hex('#ff5c8a')});olho(hx-Q(10),hy-Q(3),Q(9),Q(9),o.blink||0,0,0,P.laranja);olho(hx+Q(10),hy-Q(3),Q(6),Q(6),o.blink||0,0,0,P.laranja);
  forma(hx-Q(9),hy+Q(3),hx+Q(9),hy+Q(22),(px,py)=>{const v=(py-hy-Q(3))/Q(19),w=Q(8)*(1-v);return Math.abs(px-hx)<w?[(px-hx)/(w+1),v*.3]:null;},P.preto,{base:3.4});elip(hx,hy+Q(5),Q(7),Q(3),P.branco,{base:3.6});
  gravata(x,y-Q(14),s);if(o.cracha){caixa(x+Q(10),y+Q(2),Q(20),Q(14),2,P.branco,{base:4,chato:true});texto(x+Q(20),y+Q(9),'67','#2a0a10',Math.max(7,Math.round(Q(10))));}
  if(o.suor)for(let i=0;i<5;i++){const u=(t*.9+i*.2)%1,sx=hx+(i%2?1:-1)*Q(24+i*2),sy=hy-Q(16)+u*Q(36);pt(sx-1,sy,'#7fd4f4',3,3);pt(sx,sy,'#ffffff');}}
function porta(x,y,abre,t){caixa(x-24,y-64,48,66,3,P.ruivo,{base:1.6});caixa(x-19,y-59,38,59,1,P.preto,{chato:true,base:1});
  if(abre<1)caixa(x-19,y-59,38*(1-abre),59,1,P.ruivo,{base:2.4});if(abre>.3){luz(x,y-30,40,'#902020',.7);for(let i=0;i<4;i++){const s=Math.sin(t*4+i)*3,fy=y-50+i*13;tubo([[x+18,fy],[x+2,fy+2+s],[x-14-abre*8,fy+10+s]],[3.4,2.6,1.4],P.velho,{base:1.8});}}}
function foto(x,y,quem,s=.45){caixa(x-26,y-32,52,68,3,P.ouro);caixa(x-21,y-27,42,58,1,P.azulc,{chato:true,base:2});
  if(quem==='alc'){alcides(0,0,x,y-9,.3,{blink:0,lx:0,ly:0,medo:1,baixa:0,boca:.6});gravata(x,y+8,.45);}else{figurante(x,y-6,'osvaldo',{s:.38});gravata(x,y+2,.45);}}
const al=(t,x,y,s,o={})=>alcides(t,t,x,y,s,Object.assign({blink:(t%2.3)<.14?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0},o));
const bk=t=>(t%3)<.13?1:0;
const CENAS=[
(t,k)=>{parede(P.parede,P.ruivo);const z=Math.max(0,1-k/2);pombo(t,90,186-z*10,1.25+z*1.6,{cracha:true,blink:0,vira:tremida(t,z?0:0)});
  if(z<.3){caixa(6,232,168,14,3,P.ruivo,{base:2.6});for(const x of [16,156])caixa(x,244,9,66,2,P.ruivo,{base:1.6});cartaz(90,268,['SINDICO'],{tam:11,papel:P.mostarda});cartaz(148,62,['47 VOTOS'],{tam:8});}},
(t,k)=>{parede(P.teto,P.parede);foto(44,116,'osv');cartaz(44,162,['EX-SINDICO'],{tam:6});porta(142,238,.12,t);cartaz(122,74,['FIM DA 6x1?','REUNIAO NO 301'],{tam:8,w:86});
  al(t,78,186,.58,{medo:.6,lx:k>3?1:-1});},
(t,k)=>{parede(P.parede,P.ruivo);cartaz(90,86+(k<1?Math.round(Math.max(0,Math.sin(k*14))*3):0),['PROIBIDO','SAPATO APOS','AS 22H'],{tam:13,w:140,cor:'#90181c'});
  pombo(t,90,208,.95,{bica:k<2.2,blink:bk(t)});caixa(138,190,32,74,2,P.branco,{base:2.6});pt(154,192,'#3a3658',1,70);texto(154,204,'2 RINS','#90181c',7);
  elip(154,224,9,11,P.vermelho);for(const[a,b]of[[-4,-2],[3,1],[-1,5],[4,-5]])pt(154+a,224+b,'#ffffff',2,2);elip(154,212,7,3,P.verde);},
(t,k)=>{parede(P.roxo,P.ruivo);caixa(20,56,140,58,3,P.parede,{base:3});cartaz(90,70,['PADARIA'],{tam:9,papel:P.mostarda});cartaz(90,95,['PAO SABOR ENERGETICO'],{tam:6,w:100});
  const passo=Math.sin(t*5)*4;figurante(40+Math.min(30,k*6),146+Math.round(Math.abs(passo)),'jeff',{s:.85,olhar:1});figurante(136-Math.min(20,k*4),150+Math.round(Math.abs(Math.cos(t*5)*4)),'careca',{s:.82,olhar:-1});
  cartaz(90,288,['MULTA: 2 PAES'],{tam:11,cor:'#90181c'});for(const x of [74,106]){elip(x,262,18,8,P.ouro,{base:2.8});for(const a of [-7,0,7])pt(x+a,258,'#6a3c0c',2,6);}},
(t,k)=>{parede(P.parede,P.teto);const olha=k>4;figurante(90,olha?118:150+Math.round(Math.max(0,Math.sin(t*5))*16),'cida',{s:1.4,olhar:olha?0:1,blink:0});
  cartaz(90,226,['SE TOCA, BABU'],{tam:8,papel:P.mostarda,cor:'#90181c'});for(let i=0;i<24;i++)pt(20+(i*29)%140,262+(i*13)%40,'#f2c230',2,2);
  if(olha)cartaz(138+tremida(t,1),78,['PRU.'],{tam:14});cartaz(36,66,['301'],{tam:10});},
(t,k)=>{parede(P.roxo,P.preto,226);caixa(8,208,164,34,8,P.banco,{base:2.4});for(let i=0;i<50;i++)pt(14+(i*31)%150,210+(i*7)%16,'#ffd04a',2,2);
  cartaz(34,70,['DEZEMBRO','67'],{tam:8});caixa(118,52,48,26,3,P.preto);texto(142,65,'22:00','#ff5c5c',11);
  al(t,86,128,.82,{medo:.2,baixa:0,boca:0,tx:tremida(t,1),lx:0,ly:k>4?1:0});if(k>2){luz(90,130,90,'#701010',.45);}
  caixa(128,262,40,28,2,P.verde,{base:3});texto(148,272,'GTA 6','#fff2a8',9);texto(148,283,'LACRADO','#ffffff',6);},
(t,k)=>{parede(P.parede,P.ruivo);const pula=Math.round(Math.abs(Math.sin(t*11))*14),x=58+Math.round(Math.sin(t*3)*18);al(t,x,150-pula,.75,{medo:0,boca:.5});
  for(const d of [-1,1]){const r=(t*3)%1*22+6;for(let i=0;i<9;i++){const a=i/8*Math.PI;pt(x+d*18+Math.cos(a)*r,304-Math.sin(a)*r*.4,'#fff2a8',2,2);}}
  if(k>2){pombo(t,142,212,.62,{suor:true,vira:Math.round(Math.sin(t*13)*7)});cartaz(138,110,['NAO. NAO.','NAO.'],{tam:11,cor:'#90181c'});}
  caixa(10,56,36,54,3,P.banco);texto(28,68,'BRASIL','#ffd04a',7);caixa(18,76,20,26,4,P.ouro);cartaz(132,66,['NAO FALE','DO HAALAND'],{tam:7});},
(t,k)=>{parede(P.teto,P.preto,230);const abre=Math.max(0,Math.min(1,(k-2.6)/2));const treme=k<2.2&&(k%.6)<.12?3:0;
  porta(130+tremida(t,treme),232,abre,t);caixa(34,52,112,20,3,P.preto);texto(90,62,abre>0?'ELEVADOR: -1':'ELEVADOR: T','#ff5c5c',10);
  al(t,48,166+tremida(t,treme),.72,{medo:1,lx:1,suor:true,tx:tremida(t,abre?2:1)});},
(t,k)=>{ceuNoite(t);caixa(108,44,64,96,3,P.ouro);caixa(113,49,54,86,1,P.teto,{chato:true,base:1});elip(152,66,9,9,P.ouro,{base:4});
  const voa=Math.max(0,k-3.5),px=44+Math.min(96,voa*40),py=190-Math.min(104,voa*44);pombo(t,px,py,.72-Math.min(.34,voa*.13),{voa:voa>0,blink:0});
  al(t,62,214,.55,{medo:1,lx:1,ly:-1});if(k>2)gravata(62,240,.8);if(k>2.5)cartaz(78,60,['PARABENS,','SINDICO.'],{tam:11,w:84});
  cartaz(146,288,['LINHA 67'],{tam:8,papel:P.mostarda});},
(t,k)=>{parede(P.roxo,P.ruivo);const s=k>2.5?Math.sin(t*4)*4:0;foto(90,132,'alc');
  for(const d of [-1,1]){const h=Math.sin(t*6+(d>0?3.14:0))*14;tubo([[90+d*58,238],[90+d*44,200],[90+d*40,174+h]],[9,7,6],P.velho,{base:1.8});for(const a of [-8,-2,4,10])tubo([[90+d*40,174+h],[90+d*40+a,156+h+Math.abs(a)*.4]],[3,1.4],P.velho,{base:1.8});}
  cartaz(90,66,['VOCE TIRA O SEU?'],{tam:11,papel:P.mostarda});cartaz(90,278,['67'],{tam:14});}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  CENAS[i](t,k);acabamento(t);esc();if(k<.14)for(let p=0;p<buf.length;p+=4){buf[p]*=.35;buf[p+1]*=.35;buf[p+2]*=.45;}
  g.putImageData(im,0,0);return c.toDataURL('image/png');};
