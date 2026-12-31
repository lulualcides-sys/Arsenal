// Episodio: meu reflexo esta atrasado.
let BOCA,FALAS=[];
window.init=d=>{T=d.t;BOCA=d.boca;FALAS=d.falas||[];return d.fim};
const AZ=R('#06101c','#0e2438','#17405a','#22607a','#388698','#6ab8c0'),LOU=R('#1c2038','#3e4466','#6a7294','#9aa4c0','#ccd4e6','#f6f8ff');
function azulejos(ramp,x0,y0,x1,y1,brilho=1){tela(x0,y0,x1,y1,(x,y,px,py)=>{const c=Math.floor(x/18),l=Math.floor(y/18),fx=x-c*18,fy=y-l*18;
  let v=2.3+ruido(c,l)*.9-Math.hypot((x-90)/140,(y-110)/200)*1.2;if(fx<1||fy<1)v=.7;else if(fx<2.2||fy<2.2)v+=1.1;else if(fx>16||fy>16)v-=.6;if(Math.abs((x+y*.6)%97-30)<3)v+=.5*brilho;return tom(ramp,v,px,py);});}
function toalha(x,y){tubo([[x-18,y],[x+18,y]],2,P.ouro,{base:3});caixa(x-13,y,26,52,4,P.vermelho,{base:2.6});for(const h of [36,42])pt(x-13,y+h,'#ffd04a',26,2);for(let i=0;i<12;i++)pt(x-11+i*2,y+52,'#c42a26',1,4);texto(x,y+20,'67','#ffe4cc',11);}
function pia(t,correto){caixa(-4,236,188,14,4,LOU,{base:3.4});pt(-4,238,'#f6f8ff',188,1);caixa(4,249,172,80,3,P.ruivo,{base:2});for(const x of [12,94]){caixa(x,258,74,60,3,P.ruivo,{base:2.6});elip(x+(x<50?64:10),286,3,3,P.ouro,{base:3.5});}
  elip(92,243,34,7,LOU,{base:1.8});tubo([[92,238],[92,222],[104,220],[106,229]],[3.5,3,3,2.5],LOU,{base:3.2});if((t*3|0)%2)pt(106,233+(t*30)%9,'#a0e4ff',1.5,3);
  // xampu, sabonete morango, escovas
  caixa(12,204,22,34,6,P.verde,{base:3});caixa(18,196,10,10,2,P.preto,{base:3});pt(14,214,'#eeecf2',18,17);texto(23,219,'SABOR','#18452c',4.5);texto(23,226,'ENERG.','#18452c',4.5);
  forma(140,224,162,240,(x,y)=>{const v=(y-232)/8,w=11*(1-Math.max(0,v)*.8)*Math.sqrt(Math.max(0,1-Math.min(0,v)**2));return Math.abs(x-151)<w?[(x-151)/12,v*.7]:null;},P.vermelho,{base:3});for(const d of [-5,0,5]){pt(151+d,229+Math.abs(d)*.4,'#ffd04a',1,1);elip(151+d*.8,224,3.5,2,P.verde,{base:3});}
  caixa(164,216,12,22,3,P.azulc,{base:3});for(const [d,c] of [[-2,'#ff7b92'],[3,'#ffe06a']]){tubo([[170+d,218],[170+d*3,200]],1.2,P.branco,{base:3.4});pt(168+d*3,197,c,4,5);}}
function moldura(x,y,w,h){const e=8;for(const[a,b,c,d]of[[x-e,y-e,w+2*e,e],[x-e,y+h,w+2*e,e],[x-e,y-e,e,h+2*e],[x+w,y-e,e,h+2*e]])caixa(a,b,c,d,3,P.ouro,{base:2.8});
  for(const[a,b]of[[x-4,y-4],[x+w+4,y-4],[x-4,y+h+4],[x+w+4,y+h+4]])elip(a,b,6,6,P.ouro,{base:3.4});for(let i=x+8;i<x+w;i+=14){pt(i,y-5,'#fff2a8',3,2);pt(i,y+h+3,'#6a3c0c',3,2);}}
// Alcides visto de costas (em primeiro plano); braco = ponto da mao levantada
function costas(x,y,s,braco){const Q=v=>v*s;sombra(x,y+Q(150),Q(70),Q(14));
  caixa(x-Q(50),y+Q(34),Q(100),Q(150),Q(36),P.mostarda,{base:1.9,rim:hex('#56d8ff')});for(const d of [-1,1]){if(!(braco&&d>0))tubo([[x+d*Q(42),y+Q(60)],[x+d*Q(56),y+Q(110)],[x+d*Q(46),y+Q(160)]],[Q(17),Q(13),Q(10)],P.mostarda,{base:1.7});}
  if(braco){tubo([[x+Q(40),y+Q(62)],[x+Q(72),y+Q(70)],braco],[Q(17),Q(12),Q(8)],P.mostarda,{base:2});elip(braco[0],braco[1]-Q(6),Q(10),Q(12),P.pele,{base:2.6});for(let i=0;i<4;i++)tubo([[braco[0]-Q(7)+i*Q(5),braco[1]-Q(12)],[braco[0]-Q(9)+i*Q(6),braco[1]-Q(24)]],Q(2.6),P.pele,{base:2.6});}
  elip(x,y+Q(42),Q(34),Q(16),P.mostarda,{base:1.3});sobr(x-Q(30),y+Q(44),x,y+Q(62),x+Q(30),y+Q(44),.6,.6,rgb(P.mostarda[1]));sobr(x,y+Q(70),x,y+Q(120),x,y+Q(170),.5,.5,rgb(P.mostarda[1]));
  caixa(x-Q(15),y+Q(14),Q(30),Q(28),Q(8),P.pele,{base:1.8});for(const d of [-1,1])elip(x+d*Q(34),y-Q(4),Q(8),Q(12),P.pele,{base:2.4});
  elip(x,y-Q(8),Q(36),Q(42),P.pele,{base:1.9,rim:hex('#ff5c8a')});forma(x-Q(38),y-Q(54),x+Q(38),y+Q(20),(px,py)=>{const u=(px-x)/Q(36.5),v=(py-y+Q(8))/Q(43);return u*u+v*v<=1&&v<.42+Math.abs(u)*-.1?[u,v]:null;},P.cabelo,{forca:2.6});
  for(let i=0;i<60;i++){const u=ruido(i,1)*2-1,v=ruido(i,2);pt(x+u*Q(30),y+Q(12)+v*Q(12),'#261520',1,1);}}
const rf=(t,o)=>alcides(t,t,o.x??96,o.y??118,o.s??.78,Object.assign({empe:true,blink:(t%2.7)<.14?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0},o));
function cena(t,o){window.ESPELHO=!o.certo;azulejos(P.parede,-10,-10,190,330,1);toalha(160,64);caixa(4,54,18,30,3,P.preto);texto(13,69,'67','#ff5c5c',7);
  // dentro do espelho
  azulejos(o.vazio?P.preto:AZ,26,56,154,238,1.6);if(!o.vazio){caixa(34,66,30,40,2,LOU,{base:2});texto(49,80,'BOM','#1c2038',7);texto(49,90,'DIA','#1c2038',7);luz(90,70,70,'#406878',.35);}
  if(o.dentro)o.dentro();moldura(26,56,128,182);for(let i=0;i<3;i++){const x=34+i*7;sobr(x,110-i*8,x+9,92-i*8,x+20,76-i*8,.5,.2,'#d8f6ff');}
  pia(t);for(const x of [20,160]){elip(x,42,9,7,P.ouro,{base:4.4,forca:.6});luz(x,44,42,'#8a6a20',.55);}if(o.frente)o.frente();window.ESPELHO=false;}
const acena=(k,ini)=>k<ini?null:Math.sin((k-ini)*7)*10;
function pao(x,y){elip(x,y,13,7,P.ouro,{base:2.8});for(const a of [-6,0,6])tubo([[x+a-2,y-4],[x+a+2,y+2]],1,P.ruivo,{base:2,contorno:false});}
const CENAS=[
(t,k)=>cena(t,{dentro:()=>rf(t,{maos:[[118,188],[74,196]],medo:0,lx:.2}),frente:()=>{const b=[140+Math.sin(t*16)*4,226];costas(62,214,.9,b);tubo([[b[0],b[1]-8],[b[0]-26,b[1]-16]],2,P.azulc,{base:3.4});pt(b[0]-32,b[1]-20,'#ffffff',7,4);}}),
(t,k)=>cena(t,{dentro:()=>{const w=acena(k,3);rf(t,{maos:w===null?[[118,188],[74,196]]:[undefined,[134+w,136]],lx:w===null?0:.3});},frente:()=>costas(58,214,.9,[124+(acena(k,.4)??0),178])}),
(t,k)=>cena(t,{dentro:()=>{if(k<1.6)return;const e=Math.min(1,(k-1.6)/.8),x=Math.round(180-84*e),q=window.FALA?window.FALA.v:0;rf(t,{x,y:118+Math.round(Math.abs(Math.sin(t*12))*5*(1-e)),maos:[[x-10,166],[x+36,190]],boca:q||(.3+.3*Math.sin(t*14)),medo:.3});pao(x-14,160);for(let i=0;i<8;i++)pt(x-20+(i*13)%30,176+((t*40+i*11)%30),'#e68028',2,2);},frente:()=>costas(54,218,.9)}),
(t,k)=>cena(t,{dentro:()=>{rf(t,{x:92,y:96,s:.74,maos:[[46,130],[138,130]],lx:-.3,boca:window.FALA?window.FALA.v:0,blink:(k%2)<.4?1:0});for(const d of [0,1]){const x=104+d*26;tubo([[92+d*12,214],[x,228],[x+10,234]],[11,8,7],P.jeans);elip(x+16,230,11,9,P.branco,{base:3.4});pt(x+8,235,'#c42a26',16,1.5);}},frente:()=>costas(46,222,.85)}),
(t,k)=>cena(t,{dentro:()=>{rf(t,{x:100,maos:[[70,170],[120,196]],boca:window.FALA?window.FALA.v:0,medo:0,lx:-.4});caixa(34,112,46,62,2,P.branco,{base:3.8,forca:.7});texto(57,120,'SUA ROTINA','#90181c',4.6);['CELULAR','GELADEIRA','CELULAR','GELADEIRA','CELULAR'].forEach((s,i)=>texto(57,131+i*9,s,'#2a1420',5.5));},frente:()=>costas(44,224,.85)}),
(t,k)=>cena(t,{dentro:()=>{const g=window.FALA,x=96+(g?tremida(t,2):0);rf(t,{x,y:g?106:118,s:g?.88:.78,medo:g||k>3?1:0,boca:g?g.v:0,lx:-.8,maos:g?[[x-52,150+Math.sin(t*20)*5],[x+52,150-Math.sin(t*20)*5]]:[[118,188],[74,196]],suor:true});},frente:()=>{costas(52,220,.88,k>5?[132,192]:null);}}),
(t,k)=>{const vira=k>.8;if(!vira)return cena(t,{dentro:()=>rf(t,{medo:1,lx:-.8,suor:true}),frente:()=>costas(52,220,.88)});
  window.ESPELHO=false;caixa(-10,-10,200,340,2,P.preto,{chato:true,base:1});for(let i=0;i<40;i++)pt((i*67+t*4)%180,(i*41)%320,'#2e2a60',1,1);
  caixa(54,70,72,150,3,P.ruivo,{base:1.4});for(const y of [84,154])caixa(62,y,56,56,2,P.ruivo,{base:2});elip(114,152,4,4,P.ouro,{base:3.4});pt(148,110,'#a4a2bc',4,4);tubo([[150,112],[143,120]],1.2,P.branco);
  luz(90,250,90,'#304860',.5);if(window.FALA){texto(90,42,'','#ffffff');}
  alcides(t,k,52,190,.6,{empe:true,medo:1,lx:.8,ly:0,baixa:0,boca:0,blink:(t%2.3)<.14?1:0,suor:true,tx:tremida(t,1)});},
(t,k)=>{window.ESPELHO=false;const z=Math.min(1,k/1.5);azulejos(P.ruivo,-10,-10,190,330,.8);toalha(20,62);
  azulejos(AZ,30,56,150,236,1.6);rf(t,{x:90,y:110,s:.8,medo:1,suor:true,lx:Math.sin(k*2)*.6,maos:[[52,150+Math.sin(t*9)*5],[128,150-Math.sin(t*9)*5]],tx:tremida(t,1)});moldura(30,56,120,180);
  caixa(-4,244,188,90,4,P.ruivo,{base:2});cartazPequeno();const sx=Math.round(190-44*z);costas(sx,224,.9);if(window.FALA){luz(sx,190,70,'#a04020',.45);}},
(t,k)=>{window.ESPELHO=false;const apagou=k>1.6;if(!apagou){azulejos(P.ruivo,-10,-10,190,330,.6);azulejos(AZ,30,56,150,236,1.2);rf(t,{x:90,y:110,s:.8,medo:1});moldura(30,56,120,180);caixa(-4,244,188,90,4,P.ruivo,{base:2});costas(150+Math.round(k*30),224,.9);return;}
  caixa(-10,-10,200,340,2,P.preto,{chato:true,base:.4});const z=Math.min(1,(k-1.6)/4),s=1+z*1.4,pisca=(c,d)=>k>c&&k<c+d;const meu=pisca(4,.18)||pisca(7.2,.18),outro=pisca(5.4,.25);
  for(const d of [-1,1]){const x=90+d*22*s,y=140;if(!meu){olho(x,y,12*s,12*s,0,outro?0:Math.sin(k)*.3,0,P.pele);palpebra(x,y,12*s,12*s,'#8a4a32');sobr(x-13*s,y-15*s,x,y-23*s,x+13*s,y-(d*9+14)*s,2.4*s,1.4*s,'#573844');}else pt(x-10*s,y,'#573844',20*s,2);}
  if(k>7.6)texto(90,230,'OLHA O SEU.','#eeecf2',12);}];
function cartazPequeno(){caixa(8,252,50,20,3,P.branco,{base:3.6});texto(33,262,'BOM DIA','#2a0a10',7);}
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0];
  const fa=FALAS.find(([a,z])=>t>=a&&t<z);window.FALA=fa?{quem:fa[2],v:Math.max(.15,BOCA[Math.min(BOCA.length-1,Math.round(t*15))]||0)}:null;
  const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;CENAS[i](t,k);window.ESPELHO=false;acabamento(t);esc();if(k<.14)for(let p=0;p<buf.length;p+=4){buf[p]*=.35;buf[p+1]*=.35;buf[p+2]*=.45;}
  g.putImageData(im,0,0);return c.toDataURL('image/png');};
