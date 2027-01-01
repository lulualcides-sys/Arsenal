// Brisa: o spa que era uma sopa.
let BOCA,FALAS;
window.init=d=>{T=d.t;BOCA=d.boca;FALAS=d.falas;return d.fim};
Object.assign(ELENCO,{jeff:{pele:'clara',roupa:'vermelho',calca:'jeans',rx:16,ry:20,corpo:18,cab:'lado',cor:'preto',boca:'reta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function escurece(a){for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}}
const voz=(t,q)=>FALAS.some(f=>f[2]===q&&t>=f[0]&&t<f[1])?Math.max(.15,BOCA[Math.round(t*15)]||0):0;
// Alcides na brisa: olho caido e vermelho
function al(t,x,y,s,o={}){const v=voz(t,'alcides'),lento=o.acordado?0:.42;
  alcides(t,t,x,y,s,Object.assign({empe:true,blink:(t%2.7)<.16?1:lento,lx:0,ly:0,medo:0,baixa:0,boca:v,semBoca:false},o));
  if(!o.acordado)for(const d of [-1,1])sobr(x+d*8*s,y+10*s,x+d*15*s,y+13*s,x+d*23*s,y+10*s,.7*s,.7*s,'#c4485a');}
function polegar(h,s,r=P.pele){const[x,y]=h;tubo([[x+5*s,y+4*s],[x-1*s,y],[x-7*s,y-3*s]],[4*s,3.4*s,2.6*s],r);}
const PELO=P.ruivo;
function capivara(t,x,y,s,o={}){const Q=v=>v*s,v=voz(t,'capivara');// y = chao
  sombra(x,y,Q(38),Q(7));
  for(const d of [-1,1]){tubo([[x+d*Q(15),y-Q(34)],[x+d*Q(17),y-Q(6)]],Q(9),PELO,{base:2.2});elip(x+d*Q(19),y-Q(4),Q(12),Q(6),PELO,{base:1.8});}
  elip(x,y-Q(66),Q(36),Q(44),PELO,{base:2.8});
  caixa(x-Q(23),y-Q(84),Q(46),Q(56),Q(10),P.branco,{base:3.4});for(const d of [-1,1])tubo([[x+d*Q(18),y-Q(82)],[x+d*Q(8),y-Q(104)]],Q(2),P.branco,{base:3});
  const hy=y-Q(132);
  for(const d of [-1,1]){elip(x+d*Q(25),hy-Q(20),Q(8),Q(9),PELO,{base:2.4});elip(x+d*Q(25),hy-Q(20),Q(3.6),Q(4.4),P.banco,{base:2.4});}
  caixa(x-Q(30),hy-Q(26),Q(60),Q(58),Q(24),PELO,{base:3});caixa(x-Q(22),hy+Q(2),Q(44),Q(34),Q(15),PELO,{base:3.6});
  for(const d of [-1,1]){const ex=x+d*Q(17),ey=hy-Q(9);olho(ex,ey,Q(6.4),Q(6.4),(t%3.4)<.14?1:0,0,0,P.preto);if(!o.arregala){caixa(ex-Q(8),ey-Q(8),Q(16),Q(7),Q(3),PELO,{base:2.4});}
    elip(x+d*Q(8),hy+Q(8),Q(3),Q(2.2),P.preto,{base:2});}
  if(v>0)elip(x,hy+Q(24),Q(9),Q(2+v*7),P.boca);else sobr(x-Q(9),hy+Q(23),x,hy+Q(25),x+Q(9),hy+Q(23),Q(1.4),Q(1.4),'#2a0a10');
  pt(x-Q(1),hy+Q(11),'#5a1e0a',Q(2),Q(8));
  // touca de cozinheiro
  for(const[a,b,r]of[[-12,-40,12],[0,-46,14],[12,-40,12]])elip(x+Q(a),hy+Q(b),Q(r),Q(r),P.branco,{base:3.8});caixa(x-Q(18),hy-Q(36),Q(36),Q(13),Q(4),P.branco,{base:3.4});
  const m=o.maos||[[x-Q(40),y-Q(44)],[x+Q(40),y-Q(44)]];
  m.forEach((h,i)=>{const d=i?1:-1;tubo([[x+d*Q(28),y-Q(88)],[(x+d*Q(46)+h[0])/2,(y-Q(72)+h[1])/2+Q(6)],h],[Q(11),Q(8),Q(6)],PELO,{base:2.8});elip(h[0],h[1],Q(7.5),Q(7),PELO,{base:2.2});});}
function livro(x,y,s=1){caixa(x-17*s,y-12*s,34*s,24*s,2,P.vermelho,{base:2.8});caixa(x-14*s,y-9*s,28*s,18*s,1,P.branco,{base:3.8,chato:true});texto(x,y-4*s,'CAPIVARA','#12080c',4.6*s);texto(x,y+3*s,'LIDERA','#90181c',4.6*s);}
function cabide(x){sombra(x,298,22,5);caixa(x-2,120,5,176,1,P.ruivo,{base:2.4});caixa(x-16,292,32,8,3,P.ruivo,{base:2});for(const d of [-1,1]){tubo([[x,132],[x+d*16,122],[x+d*18,114]],2,P.ruivo,{base:3});}elip(x,116,5,5,P.ouro,{base:4});
  tubo([[x-12,126],[x,142],[x+12,126]],1.2,P.branco,{base:3});caixa(x-9,140,18,26,3,P.branco,{base:3.4});forma(x-21,162,x+21,214,(px,py)=>Math.abs(px-x)<11+(py-162)*.18?[(px-x)/30,0]:null,P.branco,{base:3.4});sobr(x-22,166,x,170,x+22,166,.9,.9,'#c42a26');caixa(x-10,180,20,14,3,P.branco,{base:2.4});}
function vela(t,x,y){caixa(x-4,y-13,8,13,2,P.branco,{base:4});elip(x,y-19+Math.sin(t*11+x)*.6,2.4,5,P.laranja,{base:4.6,contorno:false});luz(x,y-19,20,'#a05818',.55);}
function salaSpa(t){tela(0,0,180,262,(x,y,px,py)=>{const u=((x%16)+16)%16;let l=2.9-Math.hypot((x-90)/190,(y-110)/220)*1.2;if(u<1)l-=.5;return tom(P.parede,l+ruido(px>>1,py>>1)*.25,px,py);});
  caixa(62,60,58,44,3,P.ruivo,{base:3});caixa(66,64,50,36,1,P.branco,{base:3.8,chato:true});texto(91,75,'RELAXE','#26643c',8);texto(91,89,'HEXA 2030','#a86a10',6);
  caixa(134,148,44,5,2,P.ruivo,{base:3.2});vela(t,144,148);vela(t,166,148);for(const[i,c]of[[0,P.rosa],[1,P.azulc],[2,P.verde]])caixa(136+i*13,122,10,26,4,c,{base:3});
  caixa(134,122-40,44,5,2,P.ruivo,{base:3.2});for(let i=0;i<3;i++)caixa(138,75-i*9,34,8,3,P.branco,{base:3.6-i*.3});
  tela(0,262,180,320,(x,y,px,py)=>{const d=y-262,l=Math.floor(d/11),xx=x+l*29;let v=3-d/130;if(d%11<1||((xx%50)+50)%50<1)v=1.2;return tom(P.ruivo,v,px,py);});caixa(-4,259,188,5,1,P.preto);}
// azulejo do "spa"
function paredeBanho(t){tela(0,0,180,300,(x,y,px,py)=>{const u=((x%22)+22)%22,v=y%22;let l=3.1-Math.hypot((x-90)/200,(y-120)/240)*1.3+ruido(Math.floor(x/22),Math.floor(y/22))*.6;if(u<1||v<1)l-=1.3;return tom(P.parede,l,px,py);});
  caixa(16,66,40,30,3,P.ruivo,{base:3});caixa(19,69,34,24,1,P.branco,{base:3.8,chato:true});texto(36,81,'HEXA 2030','#a86a10',5);
  caixa(126,86,44,5,2,P.ruivo,{base:3.2});vela(t,136,86);vela(t,160,86);}
function agua(y){elip(90,y,80,13,P.azulc,{base:3,forca:.6});for(let i=0;i<10;i++)pt(22+i*14,y-4+(i%3)*4,'#a0e4ff',6,1);}
// panela que o Alcides acha que e banheira
function fundoPanela(y){elip(90,y,84,16,P.velho,{base:3.6,forca:1});agua(y+1);}
function frentePanela(y){forma(6,y,174,y+98,(px,py)=>{const u=(px-90)/84;if(Math.abs(u)>1)return null;const topo=y+14*Math.sqrt(1-u*u),fim=y+82+12*Math.sqrt(1-u*u*.6);return py>=topo&&py<=fim?[u*.85,0]:null;},P.velho,{base:2.4});
  const q=[];for(let i=0;i<=14;i++){const a=i/14*Math.PI;q.push([90-Math.cos(a)*83,y+Math.sin(a)*15]);}tubo(q,3,P.branco,{base:3.4});
  for(const d of [-1,1])tubo([[90+d*82,y+12],[90+d*92,y+14],[90+d*82,y+30]],4,P.preto,{base:3});}
function batata(x,y,s,o={}){elip(x,y,13*s,10*s,P.ouro,{base:2.2});for(const d of [-1,1]){olho(x+d*4.5*s,y-2*s,3.4*s,3.4*s,o.blink||0,0,0,P.preto);}sobr(x-3*s,y+4*s,x,y+6*s,x+3*s,y+4*s,.6,.6,'#3a1a08');pt(x+7*s,y+2*s,'#6a3c0c',1.5,1.5);pt(x-9*s,y-1*s,'#6a3c0c',1.5,1.5);}
function cenoura(x,y,a){const dx=Math.cos(a)*11,dy=Math.sin(a)*11;tubo([[x-dx,y-dy],[x+dx,y+dy]],[5,1.4],P.laranja,{base:3.4});for(const k of [-1,0,1])tubo([[x-dx,y-dy],[x-dx*1.7+k*3,y-dy*1.7-2]],1.4,P.verde,{base:3});}
function bolhas(t,y,n){for(let i=0;i<n;i++){const u=(t*.8+ruido(i,3))%1,x=18+ruido(i,5)*144,r=1.5+ruido(i,7)*3*(1-u*.5);elip(x,y+6-u*22,r,r,P.azulc,{base:4.4,contorno:false});pt(x-r*.4,y+6-u*22-r*.4,'#ffffff',r*.4,r*.4);}}
function fogao(t){for(let i=0;i<13;i++){const h=22+Math.abs(Math.sin(t*11+i*2))*18,x=18+i*12;forma(x-7,320-h,x+7,320,(px,py)=>{const u=(py-(320-h))/h,w=6.5*Math.sin(Math.min(1,u)*2.2);return Math.abs(px-x-Math.sin(t*9+i+u*3)*2*(1-u))<w?[0,0]:null;},i%2?P.laranja:P.vermelho,{base:4,forca:0});elip(x,320-h*.22,2.6,h*.18,P.ouro,{base:4.6,contorno:false});}luz(90,312,100,'#a04810',.6);}
function louro(x,y){elip(x,y,11,5,P.verde,{base:3});sobr(x-11,y,x,y-1,x+11,y,.5,.5,'#0e2a1c');}
function banho(t,o={}){paredeBanho(t);const y=o.y??226;caixa(-4,306,188,30,2,o.fogo?P.preto:P.ruivo,{base:2.4});
  fundoPanela(y);if(o.dentro)o.dentro(y);frentePanela(y);if(o.fogo)fogao(t);if(o.frente)o.frente(y);}
const verm=(a)=>{for(let i=0;i<buf.length;i+=4){buf[i]=Math.min(255,buf[i]*(1+a*.3));buf[i+1]*=1-a*.2;buf[i+2]*=1-a*.25;}};
const AX=58,AY=146,AS=.86;
const alBanho=(t,o={})=>al(t,AX,AY+Math.sin(t*2)*1.5,AS,Object.assign({maos:[[AX-42,222],[AX+42,222]]},o));
const SHOTS=[
(t,k,d)=>{salaSpa(t);cabide(132);const ac=Math.sin(t*6)*4;al(t,62,145,.72,{lx:1,boca:k>d*.6?.5:0,maos:[[26,238],[104+ac,150]]});return[92,190,1+.1*suave(k/d)];},
(t,k,d)=>{salaSpa(t);cabide(132);const u=k>d*.55;al(t,62,145,.72,{lx:1,medo:u?.4:0,maos:[[26,238],[96,196]]});return u?[66,148,2.1]:[132,150,2+.15*k];},
(t,k,d)=>{salaSpa(t);const e=suave(k/(d*.4));capivara(t,240-150*e,300,1,{});return k>d*.45?[90,168,1.5+.25*suave((k-d*.45)/(d*.5))]:[90,190,1.05];},
(t,k,d)=>{salaSpa(t);capivara(t,90,300,1,{maos:[[70,236],[112,236]]});livro(91,236,1.15);for(const x of [72,110])elip(x,240,6,6,PELO,{base:2.2});return[90,176,1.55+.05*k];},
(t,k,d)=>{salaSpa(t);al(t,90,130,.95,{maos:[[52,262],[128,262]],boca:Math.max(.35,voz(t,'alcides'))});return[90,140,1.65+.05*k];},
(t,k,d)=>{salaSpa(t);const aperta=Math.sin(t*12)*3;al(t,52,145,.72,{lx:1,acordado:true,medo:.5,maos:[[18,238],[78,262]]});capivara(t,132,300,.92,{maos:[[76+aperta,214],[166,246]]});return[90,196,1.18+.1*suave(k/d)];},
(t,k,d)=>{salaSpa(t);al(t,90,130,.95,{lx:Math.sin(t*2.5)*.8,ly:-1,maos:[[52,262],[116,186]]});return[90,138,1.6+.15*suave(k/d)];},
(t,k,d)=>{salaSpa(t);const risco=Math.sin(t*20)*4;capivara(t,90,300,1,{maos:[[72,236],[108+risco,228]]});livro(82,238,1.15);tubo([[108+risco,228],[97+risco,234]],1.6,P.ouro,{base:3});return[90,176,1.6];},
(t,k,d)=>{const z=suave(k/d);banho(t,{dentro:()=>alBanho(t,{boca:0})});for(let i=0;i<5;i++)luz(40+i*25,214-((t*14+i*9)%46),9,'#707890',.35);return[84,190,1.25-.1*z];},
(t,k,d)=>{banho(t,{dentro:()=>{alBanho(t,{lx:1,ly:-1});capivara(t,136,296,.9,{maos:[[104,162+Math.sin(t*14)*4],[166,226]]});},frente:()=>{}});caixa(90,140,30,24,4,P.branco,{base:3.6});texto(105,148,'SAL','#12080c',6);texto(105,157,'6,7','#90181c',6);polegar([104,162+Math.sin(t*14)*4],1,PELO);
  for(let i=0;i<22;i++){const u=(t*1.6+ruido(i,2))%1;pt(82+ruido(i,4)*18-u*10,166+u*56,'#ffffff',1.6,1.6);}return[90,182,1.18];},
(t,k,d)=>{banho(t,{dentro:()=>alBanho(t,{blink:1,boca:Math.max(.3,voz(t,'alcides'))})});return[AX,156,1.95+.1*k];},
(t,k,d)=>{banho(t,{dentro:()=>{alBanho(t,{lx:1,ly:-1});capivara(t,136,296,.9,{maos:[[104,158],[166,226]]});}});cenoura(104,150,1.9);
  for(let i=0;i<4;i++){const u=suave((k-i*.18)/.55);if(u<1)cenoura(20+i*40,90+u*134,1.4+i+u*5);else cenoura(22+i*38,228+(i%2)*6,.2+i*.9);}return[90,182,1.14];},
(t,k,d)=>{banho(t,{dentro:()=>alBanho(t,{lx:1,acordado:true,boca:Math.max(0,voz(t,'alcides'))})});cenoura(124,226,.3);return[AX+6,160,1.75];},
(t,k,d)=>{banho(t,{dentro:()=>capivara(t,90,300,1,{arregala:false,maos:[[46,228],[134,228]]})});return[90,172,1.9+.2*suave(k/d)];},
(t,k,d)=>{banho(t,{dentro:()=>alBanho(t,{lx:.8,ly:1,boca:Math.abs(Math.sin(t*7))*.7,maos:[[AX-30,222],[AX+50,214]]}),frente:()=>{}});batata(AX+56,204+Math.sin(t*3)*2,1.5,{blink:(t%2)<.15?1:0});polegar([AX+50,214],1);return[84,188,1.35+.15*suave(k/d)];},
(t,k,d)=>{const e=suave((k-d*.25)/(d*.35));banho(t,{dentro:y=>{alBanho(t,{lx:1});const x=136,jy=176+(1-e)*110;gente_(t,x,jy);},frente:()=>{}});batata(28,228,1);return[90,182,1.08+.12*suave((k-d*.6)/(d*.4))];},
(t,k,d)=>{banho(t,{dentro:()=>{gente_(t,126,176);}});return[122,176,1.75+.1*suave(k/d)];},
(t,k,d)=>{const q=suave(k/d);banho(t,{fogo:k>d*.6,dentro:()=>{alBanho(t,{lx:1});gente_(t,136,176);},frente:y=>bolhas(t,y,Math.round(8+22*q))});verm(q*.6);return[90,184,1.06];},
(t,k,d)=>{banho(t,{fogo:true,dentro:()=>{al(t,AX,AY-Math.round(Math.abs(Math.sin(t*9))*8),AS,{acordado:true,maos:[[AX-44,150],[AX+44,150]],boca:Math.max(.5,voz(t,'alcides'))});gente_(t,136,176);},frente:y=>bolhas(t,y,30)});verm(.45);return[78,170,1.4];},
(t,k,d)=>{const z=suave((k-d*.15)/(d*.6));banho(t,{fogo:true,dentro:()=>{elip(156,196,19,40,P.velho,{base:3.2});elip(156,196,12,28,P.velho,{base:2.6});elip(153,192,6,8,P.preto,{base:3});alBanho(t,{acordado:k>d*.45,lx:Math.sin(t*4),medo:k>d*.6?1:0,suor:true});gente_(t,136,176);},frente:y=>bolhas(t,y,26)});
  verm(.3);return[90,188,1.55-.55*z];},
(t,k,d)=>{banho(t,{fogo:true,dentro:()=>{alBanho(t,{acordado:true,medo:1,suor:true,boca:Math.max(.3,voz(t,'alcides'))});},frente:y=>bolhas(t,y,30)});verm(.35);return[AX,158,1.9+.25*suave(k/d)];},
(t,k,d)=>{banho(t,{fogo:true,dentro:()=>{alBanho(t,{acordado:true,medo:1,lx:1,suor:true});capivara(t,134,298,.98,{arregala:true,maos:[[98,176],[164,228]]});},frente:y=>bolhas(t,y,30)});
  tubo([[98,176],[84,222]],3.4,P.ruivo,{base:3});elip(84,226,10,6,P.ruivo,{base:2.4});polegar([98,176],1,PELO);caixa(68,80,62,24,3,P.branco,{base:3.8,chato:true});texto(99,87,'HOJE:','#12080c',7);texto(99,97,'CALDO DA CASA','#90181c',6);verm(.3);return[90,184,1.12+.06*suave(k/d)];},
(t,k,d)=>{banho(t,{fogo:true,dentro:()=>{alBanho(t,{acordado:true,medo:.4,lx:1,boca:voz(t,'alcides')});},frente:y=>bolhas(t,y,22)});verm(.3);return[AX,160,1.8];},
(t,k,d)=>{const desce=suave((k-d*.55)/(d*.4));banho(t,{fogo:true,dentro:()=>{alBanho(t,{acordado:true,medo:desce>.3?1:0,ly:-1,lx:.6,suor:true});capivara(t,136,298,.98,{arregala:true,maos:[[100,120+desce*66],[166,228]]});},frente:y=>bolhas(t,y,30)});
  const hx=100,hy=120+desce*66;tubo([[hx,hy+8],[hx-38*desce-8,hy-26+desce*14]],3,P.velho,{base:3.4});const mx=hx-38*desce-8,my=hy-26+desce*14;elip(mx,my,14,6,P.velho,{base:3.6});for(let i=-2;i<=2;i++)pt(mx+i*5,my-1,'#241a33',2,2);polegar([hx,hy],1,PELO);verm(.3);return[84,170,1.2+.3*desce];}];
function gente_(t,x,y){const v=voz(t,'jefferson');window.FALA=v?{quem:'jeff',v}:null;figurante(x,y,'jeff',{s:.98,empe:true,semSombra:true,blink:(t%3)<.14?1:.4,tempo:t,maos:[[x-22,y+46],[x+22,y+46]]});louro(x+2,y-22-(v?Math.round(v*3):0));window.FALA=null;}
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();if(i===T.length-1)escurece(suave((k-d+.35)/.3));g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
