// Personagens e ferramentas de desenho: reaproveitados em todos os roteiros. Nao mudar sem aprovacao.
const S=window.ESCALA||1,W=180*S,H=320*S,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');let T;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const R=(...a)=>a.map(hex);
const P={pele:R('#2a1420','#5a2b2a','#8a4a32','#b56e44','#d99a62','#f5c48a'),
 velho:R('#241a33','#4f3a55','#866570','#b8908c','#dcbcaa','#f6e2c8'),
 mostarda:R('#2b1418','#66321a','#a3590f','#d68a10','#f4b526','#ffe06a'),
 farda:R('#07061a','#11123a','#1c2660','#2c3f8c','#4762b4','#7f9be0'),
 cabelo:R('#07040a','#140b12','#261520','#3c2430','#573844','#7a5560'),
 branco:R('#3a3658','#6c6a8c','#a4a2bc','#d2d0de','#eeecf2','#ffffff'),
 lingua:R('#3a0a24','#7a1438','#b82a52','#e8486c','#ff7b92','#ffc0c8'),
 banco:R('#1a0618','#3e0f2c','#6a1c3c','#98304a','#c04c5c','#e2787a'),
 teto:R('#050410','#0c0a1e','#151330','#201d46','#2e2a60','#443f80'),
 parede:R('#061018','#0b2029','#12343f','#1b4b55','#29666c','#418a88'),
 ouro:R('#2a1408','#6a3c0c','#a86a10','#dca022','#ffd04a','#fff2a8'),
 jeans:R('#080816','#121630','#1d2648','#2b3962','#3f5280','#5e75a4'),
 preto:R('#030208','#08060f','#110e1c','#1d1930','#302a48','#4a426a'),
 boca:R('#10020a','#24060f','#3a0a16','#52101e','#6a1828','#822234'),
 verde:R('#06140e','#0e2a1c','#18452c','#26643c','#3c8650','#66b070'),
 roxo:R('#120820','#26103c','#3e1c5e','#5a2c82','#7a44a6','#a46cca')};
const B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
let buf,ids,nid;
const set=(x,y,col)=>{const i=(y*W+x)*4;buf[i]=col[0];buf[i+1]=col[1];buf[i+2]=col[2];buf[i+3]=255;};
// pinta uma forma: f(x,y) devolve a normal [nx,ny] se o ponto esta dentro
function forma(x0,y0,x1,y1,f,ramp,o={}){const id=++nid,pts=[];
  for(let y=Math.max(0,(y0*S)|0);y<Math.min(H,Math.ceil(y1*S));y++)for(let x=Math.max(0,(x0*S)|0);x<Math.min(W,Math.ceil(x1*S));x++){const n=f((x+.5)/S,(y+.5)/S);if(!n)continue;
    const nz=Math.sqrt(Math.max(0,1-n[0]*n[0]-n[1]*n[1]));let l=(-n[0]*.55-n[1]*.6+nz*.55);l=(o.base??2.0)+l*(o.forca??2.4);
    let k=Math.floor(l+(B[y&3][x&3]/16-.5)*.9);k=Math.max(1,Math.min(5,k));let col=ramp[k];
    
    set(x,y,col);ids[y*W+x]=id;pts.push(x,y);}
  const borda=[];if(o.rim)for(let i=0;i<pts.length;i+=2){const x=pts[i],y=pts[i+1];if(x+2<W&&ids[y*W+x+2]!==id&&(x+y)%9!==0)borda.push(x,y);}
  if(o.contorno!==false)for(let i=0;i<pts.length;i+=2){const x=pts[i],y=pts[i+1];for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy;if(a<0||b<0||a>=W||b>=H||ids[b*W+a]!==id){set(x,y,ramp[0]);break;}}}
  for(let i=0;i<borda.length;i+=2)set(borda[i],borda[i+1],o.rim);}
const elip=(cx,cy,rx,ry,r,o)=>forma(cx-rx-1,cy-ry-1,cx+rx+1,cy+ry+1,(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry;return u*u+v*v<=1?[u,v]:null;},r,o);
const caixa=(x,y,w,h,rad,r,o={})=>forma(x,y,x+w,y+h,(px,py)=>{const dx=Math.max(x+rad-px,0,px-(x+w-rad)),dy=Math.max(y+rad-py,0,py-(y+h-rad));if(dx*dx+dy*dy>rad*rad)return null;
  const u=((px-x)/w*2-1),v=((py-y)/h*2-1);return o.chato?[0,0]:[u*Math.abs(u)*.85,v*Math.abs(v)*.6];},r,o);
function tubo(pts,esp,r,o){const s=[],raios=Array.isArray(esp)?esp:pts.map(()=>esp);for(let i=0;i<pts.length-1;i++)s.push([pts[i],pts[i+1],raios[i],raios[i+1]]);esp=Math.max(...raios);const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  forma(Math.min(...xs)-esp,Math.min(...ys)-esp,Math.max(...xs)+esp,Math.max(...ys)+esp,(x,y)=>{let best=1e9,n=null;for(const[[ax,ay],[bx,by],r0,r1]of s){const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1))),ex=x-ax-dx*t,ey=y-ay-dy*t,raio=r0+(r1-r0)*t,d=Math.hypot(ex,ey)/raio;if(d<best){best=d;n=[ex/raio,ey/raio];}}return best<=1?n:null;},r,o);}
const pt=(x,y,cor,w=1,h=1)=>{if(window.TF){const p=ir(x+w/2,y+h/2);w*=TF.sx;h*=TF.sy;x=p[0]-w/2;y=p[1]-h/2;}const col=hex(cor);for(let j=0;j<Math.round(h*S);j++)for(let i=0;i<Math.round(w*S);i++){const a=Math.round(x*S)+i,b=Math.round(y*S)+j;if(a>=0&&b>=0&&a<W&&b<H)set(a,b,col);}};
const luz=(cx,cy,raio,cor,forca)=>{const cl=hex(cor);cx=Math.round(cx*S);cy=Math.round(cy*S);raio*=S;for(let y=Math.max(0,cy-raio|0);y<Math.min(H,cy+raio);y++)for(let x=Math.max(0,cx-raio|0);x<Math.min(W,cx+raio);x++){const d=Math.hypot(x-cx,y-cy)/raio;if(d>=1)continue;let a=(1-d)*forca;a=Math.floor(a*6+B[y&3][x&3]/16)/6;const i=(y*W+x)*4;for(let k=0;k<3;k++)buf[i+k]=Math.min(255,buf[i+k]+cl[k]*a);}};
const rgb=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
const esc=(f)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x/S-90)/120,(y/S-160)/190);if(d<.62)continue;let a=Math.min(.82,(d-.62)*1.5);a=Math.floor(a*5+B[y&3][x&3]/16)/5;const i=(y*W+x)*4;buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a*.75;}};
function fundo(t,bal){ // ceu, lua, cidade
  const ceu=['#0b0824','#140d34','#211248','#3a1a5a','#5e2462','#8c3466','#c04c62','#e8745c'].map(hex);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=Math.max(0,Math.min(7,Math.floor((y-60)/21+(B[y&3][x&3]/16))));set(x,y,ceu[v]);}
  elip(132,96,13,13,P.ouro,{base:4.2,forca:1,contorno:false});luz(132,96,30,'#806030',.5);
  for(const[vel,alt,base,cor,jan]of[[9,40,196,'#2a1650','#8a5a9a'],[26,62,212,'#150c30','#ffd35a']]){for(let i=0;i<14;i++){const x=Math.round(((i*41-t*vel)%430+430)%430-60),h=alt+(i*53)%55;pt(x,base-h,cor,27,h+20);pt(x,base-h,'#4a2a70',27,1);
      for(let k=0;k<12;k++)if((i*7+k*5)%3===0)pt(x+4+(k%3)*8,base-h+5+Math.floor(k/3)*9,jan,3,4);}}
  // onibus com janelas vazadas
  const janela=(x,y)=>y>64+bal&&y<190+bal&&[[-38,62],[32,62],[102,62],[172,62]].some(([a,w])=>x>a&&x<a+w&&!((x<a+7||x>a+w-7)&&(y<71+bal||y>183+bal)));
  forma(0,0,W,H,(x,y)=>janela(x,y)?null:[(x-90)/300,(y-120)/900],P.parede,{contorno:false,base:1.2,forca:1.8});
  for(const a of [-38,32,102,172]){caixa(a-3,61+bal,68,4,2,P.preto);caixa(a-3,188+bal,68,5,2,P.preto);pt(a,66+bal,'#6fd0d8',1,30);pt(a+3,66+bal,'#6fd0d8',1,14);}
  caixa(-10,-10,200,52+bal,4,P.teto,{chato:true});for(const x of [20,120]){caixa(x,22+bal,40,9,4,P.ouro,{base:4.3,forca:1.2});luz(x+20,27+bal,44,'#705428',.55);}
  caixa(-10,196+bal,200,7,3,P.ouro);caixa(-10,262+bal,200,70,2,P.teto);for(let i=0;i<190;i++)pt((i*67)%180,268+bal+(i*29)%52,i%2?'#2e2a60':'#0c0a1e');
  for(const x of [10,166])caixa(x,38,6,240,3,P.ouro);}
function olho(cx,cy,rx,ry,blink,lx,ly,iris){const h=Math.max(1,ry*(1-blink));elip(cx,cy,rx,h,P.branco,{base:3.6,forca:1});if(h>ry*.45){const ix=cx+lx*rx*.4,iy=cy+ly*ry*.35;elip(ix,iy,rx*.52,Math.min(h-1,rx*.56),iris,{base:3,forca:1.6,contorno:false});pt(ix-1,iy-1,'#0a0408',3,3);pt(ix-2,iy-3,'#ffffff',2,2);}}
let ABRE=1;
function motorista(t,k,sh,bal,blink){const inc=sh===0?Math.min(1,k/2.6):.7;const cx=90+Math.round(Math.sin(k*2.2)*4),cy=124+bal+Math.round(inc*5);const rim=hex('#ff5c8a'),rim2=hex('#56d8ff');
  caixa(32,178+bal,116,130,34,P.farda,{rim:rim2});forma(66,176+bal,114,208+bal,(x,y)=>Math.abs(x-90)<(208+bal-y)*.75?[0,0]:null,P.branco);forma(84,184+bal,97,238+bal,(x,y)=>Math.abs(x-90)<(y<230+bal?3+(y-184-bal)*.08:238+bal-y)?[(x-90)/9,0]:null,P.ouro);
  for(const d of [-1,1]){elip(cx+d*40,cy+4,11,17,P.velho,{rim:d>0?rim:null});elip(cx+d*40,cy+5,5,9,P.velho,{base:.8});}
  elip(cx,cy+6,39,51,P.velho,{rim});for(const d of [-1,1])tubo([[cx+d*36,cy-22],[cx+d*40,cy-2],[cx+d*35,cy+12]],6,P.branco);
  const lx=sh===3?Math.sin(k*2.4):0;for(const d of [-1,1]){elip(cx+d*16,cy-6,13,13,P.velho,{base:.6,forca:1.4,contorno:false});olho(cx+d*16,cy-6,10,10,blink,lx,0,P.ouro);
    palpebra(cx+d*16,cy-6,10,Math.max(1,10*(1-blink)),'#241a33');sobr(cx+d*5,cy-17,cx+d*17,cy-31,cx+d*32,cy-21,4.4,2,'#3a3658');sobr(cx+d*5,cy-18,cx+d*17,cy-32,cx+d*31,cy-22,3,1,'#eeecf2');tubo([[cx+d*26,cy+5],[cx+d*18,cy+10],[cx+d*8,cy+8]],1,P.velho,{base:.5,contorno:false});}
  nariz(cx,cy-8,cy+19,2.6,9.5,P.velho);
  forma(cx-28,cy+24,cx+28,cy+50,(x,y)=>{const u=(x-cx)/27;return Math.abs(u)<=1&&y>cy+25+u*u*2&&y<cy+26+23*ABRE*(1-u*u)?[u*.3,.2]:null;},P.boca);
  dentes(cx,cy,ABRE);
  tubo([[cx-26,cy+27],[cx-12,cy+21],[cx,cy+24],[cx+12,cy+21],[cx+26,cy+27]],3.2,P.branco);
  // quepe
  caixa(cx-41,cy-52,82,20,8,P.farda,{rim:rim2});elip(cx,cy-58,40,17,P.farda,{rim:rim2});caixa(cx-44,cy-37,88,9,4,P.preto);pt(cx-30,cy-35,'#7f9be0',22,1);elip(cx,cy-49,7,8,P.ouro,{base:3});
  if(sh===3){const L=Math.max(0,Math.min(1,(k-.3)/1.1));if(L>0){const ex=Math.sin(k*3.2)*52*L;const q=[];for(let i=0;i<=8;i++){const u=i/8;q.push([cx+ex*u*u,cy+38+52*L*u-10*L*u*u*u]);}tubo(q,8,P.lingua,{forca:2.8});tubo(q.slice(0,7).map(([x,y])=>[x,y]),1,P.lingua,{base:1,contorno:false});pt(q[8][0]-3,q[8][1]-4,'#ffffff',2,2);}}
  // volante e maos
  const a=Math.sin(t*2.1)*.25,vy=262+bal;const anel=[];for(let i=0;i<=28;i++){const q=i/28*Math.PI*2+a;anel.push([90+Math.cos(q)*62,vy+Math.sin(q)*36]);}
  tubo([[90,vy],[anel[14][0],anel[14][1]]],4,P.preto);tubo([[90,vy],[anel[0][0],anel[0][1]]],4,P.preto);tubo([[90,vy],[90,vy+36]],4,P.preto);tubo(anel,7,P.preto,{forca:3.4,base:2.6});elip(90,vy,14,9,P.preto,{base:3});
  for(const d of [-1,1]){elip(90+d*46,198+bal,15,16,P.farda,{rim:d>0?rim2:null});tubo([[90+d*49,200+bal],[90+d*74,229+bal],[90+d*58,251+bal]],[14,10,7],P.farda,{rim:d>0?rim2:null});mao(90+d*56,251+bal,1.05,d,P.velho);}}
function banco(x,y,w){caixa(x-w/2,y,w,120,18,P.banco);caixa(x-w/2+8,y+8,w-16,70,12,P.banco,{base:2.6});caixa(x-w/2-4,y+108,w+8,26,9,P.banco,{base:1.6});}
function alcides(t,k,x,y,s,o){const Q=v=>v*s,rim=hex('#56d8ff'),rim2=hex('#ff5c8a');const tx=o.tx||0;
  caixa(x-Q(46),y+Q(48),Q(92),Q(108),Q(30),P.mostarda,{rim});caixa(x-Q(27),y+Q(112),Q(54),Q(28),Q(9),P.mostarda,{base:1.6});for(const d of [-1,1])tubo([[x+Q(d*11),y+Q(56)],[x+Q(d*13),y+Q(96)]],Math.max(1.2,Q(2.2)),P.branco);
  if(o.empe)caixa(x-Q(36),y+Q(142),Q(72),Q(26),Q(11),P.jeans,{base:2.4});for(const d of [-1,1]){tubo([[x+Q(d*22),y+Q(158)],[x+Q(d*24),y+Q(198)]],[Q(13),Q(9)],P.jeans);if(!o.empe)elip(x+Q(d*22),y+Q(155),Q(19),Q(14),P.jeans,{base:2.6});elip(x+Q(d*25),y+Q(204),Q(16),Q(9),P.branco);}
  for(const d of [-1,1]){elip(x+Q(d*38),y+Q(68),Q(15),Q(17),P.mostarda,{rim:d>0?rim:null});const h=o.maos&&o.maos[d<0?0:1];if(h){tubo([[x+Q(d*42),y+Q(70)],[(x+Q(d*56)+h[0])/2+d*Q(8),(y+Q(92)+h[1])/2+Q(10)],h],[Q(14),Q(10),Q(7)],P.mostarda,{rim:d>0?rim:null});maoDir(h,[(x+Q(d*56)+h[0])/2+d*Q(8),(y+Q(92)+h[1])/2+Q(10)],Q(10),-d,P.pele);}else{tubo([[x+Q(d*42),y+Q(70)],[x+Q(d*55),y+Q(111)],[x+Q(d*26),y+Q(137)]],[Q(14),Q(11),Q(7.5)],P.mostarda,{rim:d>0?rim:null});mao(x+Q(d*24),y+Q(143),s*.95,d,P.pele);}}
  elip(x,y+Q(52),Q(34),Q(12),P.mostarda,{base:1.4});
  const hx=x+tx,hy=y+Q(o.baixa*9);for(const d of [-1,1]){elip(hx+Q(d*38),hy+Q(6),Q(8),Q(12),P.pele,{rim:d>0?rim2:null});}
  forma(hx-Q(42),hy-Q(50),hx+Q(42),hy+Q(50),(px,py)=>{const v=(py-hy)/Q(47);if(v<-1||v>1)return null;const w=Q(38)*(v<0?Math.sqrt(1-v*v):Math.pow(1-Math.pow(v,4),.6)*(1-v*.14)),u=(px-hx)/(w||1);return Math.abs(u)<=1?[u*.9,v*.8]:null;},P.pele,{rim:rim2});
  forma(hx-Q(40),hy-Q(52),hx+Q(40),hy-Q(8),(px,py)=>{const u=(px-hx)/Q(39),v=(py-hy)/Q(49);if(u*u+v*v>1)return null;return v<-.62+Math.pow(Math.abs(u),6)*.5?[u,v]:null;},P.cabelo,{forca:2.8});
  for(const d of [-1,1])for(let i=0;i<40;i++){const px=hx+d*Q(31+(i%5)*1.6),py=hy-Q(22)+Q(i*.55);if((i*7)%3&&Math.abs(px-hx)<Q(38)*Math.sqrt(Math.max(0,1-Math.pow((py-hy)/Q(47),2)))-Q(.8))pt(px,py,'#261520');}
  for(const d of [-1,1]){olho(hx+Q(d*15),hy-Q(2),Q(10),Q(10),o.blink,o.lx,o.ly,P.pele);const m=o.medo;palpebra(hx+Q(d*15),hy-Q(2),Q(10),Math.max(1,Q(10)*(1-o.blink)),'#2a1420');if(window.sobrancelha)sobrancelha(hx+Q(d*17),hy-Q(18-(o.bravo?1.5:0)),s,d,{bravo:o.bravo?1:0,triste:m*.8,sobe:(o.fala||0)*(o.bravo?-1:2)+m*.6});else sobr(hx+Q(d*5),hy-Q(18+m*5),hx+Q(d*16),hy-Q(23+m*2),hx+Q(d*29),hy-Q(16-m),Math.max(1.6,Q(3.4)),Math.max(.8,Q(1.4)),'#1a0e14');}
  nariz(hx,hy-Q(2),hy+Q(18),Math.max(1.4,Q(2.6)),Q(8.6),P.pele);
  tubo([[hx-Q(17),hy+Q(28)],[hx-Q(7),hy+Q(22)],[hx+Q(7),hy+Q(22)],[hx+Q(17),hy+Q(28)]],Math.max(1.4,Q(3)),P.cabelo);if((o.boca||0)>.12)sorriso(hx,hy+Q(29),Q(9),Q(7)*o.boca,s*.9);else if(!o.semBoca)tubo([[hx-Q(7),hy+Q(31)],[hx,hy+Q(29)],[hx+Q(7),hy+Q(31)]],1,P.boca);elip(hx,hy+Q(40),Q(10),Q(8),P.cabelo);
  if(o.suor)for(let i=0;i<4;i++){const u=(t*.6+i*.27)%1,sx=hx+(i%2?1:-1)*Q(27+i*2),sy=hy-Q(24)+u*Q(44);pt(sx,sy-2,'#d8f6ff',1,2);pt(sx-1,sy,'#7fd4f4',3,3);pt(sx,sy,'#ffffff');}}
function passageiro(x,y,ramp,pele,i,t,olhar){
  for(const d of [-1,1]){tubo([[x+d*7,y+80],[x+d*12,y+92],[x+d*10,y+122]],7,P.jeans);elip(x+d*12,y+126,9,5,P.preto,{base:3});}
  caixa(x-19,y+20,38,66,13,ramp);for(const d of [-1,1]){tubo([[x+d*18,y+30],[x+d*24,y+56],[x+d*7,y+74]],6,ramp);elip(x+d*6,y+75,5,5,pele);}
  elip(x-17,y+2,4,6,pele);elip(x+17,y+2,4,6,pele);elip(x,y,17,21,pele);forma(x-19,y-24,x+19,y-6,(px,py)=>{const u=(px-x)/18,v=(py-y+2)/22;return u*u+v*v<=1&&py<y-11+u*u*5?[u,v]:null;},P[i?'branco':'cabelo'],{forca:2.6});
  for(const d of [-1,1]){olho(x+d*7,y,4,4,((t+i)%2)<.14?1:0,0,olhar,P.cabelo);sobr(x+d*3,y-7,x+d*7,y-9,x+d*12,y-6,1.3,.8,i?'#6c6a8c':'#140b12');}
  tubo([[x,y+2],[x-1,y+8]],1.6,pele,{base:2.6});tubo([[x-6,y+13],[x,y+11],[x+6,y+13]],1,P.boca);}
function sobr(ix,iy,mx,my,ox,oy,wi,wo,cor){const col=hex(cor);ix*=S;iy*=S;mx*=S;my*=S;ox*=S;oy*=S;wi*=S;wo*=S;for(let i=0;i<=40;i++){const u=i/40,a=(1-u)*(1-u),b=2*u*(1-u),d=u*u,x=a*ix+b*mx+d*ox,y=a*iy+b*my+d*oy,w=wi+(wo-wi)*u;
  for(let py=Math.floor(y-w);py<=y+w;py++)for(let px=Math.floor(x-w);px<=x+w;px++)if(px>=0&&py>=0&&px<W&&py<H&&Math.hypot(px+.5-x,py+.5-y)<=w)set(px,py,col);}}
function palpebra(cx,cy,rx,ry,cor){sobr(cx-rx,cy-ry*.4,cx,cy-ry*1.3,cx+rx,cy-ry*.4,1,1,cor);}
// nariz: ponte, ponta, abas e narinas, com um lado na sombra
function nariz(cx,y0,y1,wt,wb,ramp){const h=y1-y0;
  for(let y=Math.round(y0);y<=y1;y++){const u=(y-y0)/h,w=wt+(wb*.55-wt)*u*u;for(let x=Math.floor(cx-w);x<=cx+w;x++){const d=(x+.5-cx)/w;pt(x,y,rgb(ramp[d<-.45?3:d<.05?4:d<.55?3:2]));}
    if(u>.12)pt(Math.ceil(cx+w),y,rgb(ramp[1]));}
  const ty=y1-wb*.15;
  for(const d of [-1,1])elip(cx+d*wb*.62,ty+wb*.14,wb*.46,wb*.4,ramp,{base:d<0?2.7:2.0,forca:1.6,contorno:false});
  elip(cx,ty,wb*.62,wb*.56,ramp,{base:3.0,forca:2.2,contorno:false});
  for(const d of [-1,1]){sobr(cx+d*wb*.92,ty-wb*.1,cx+d*wb*1.22,ty+wb*.34,cx+d*wb*.66,ty+wb*.52,.6,.6,rgb(ramp[1]));
    pt(cx+d*wb*.55-1,ty+wb*.42,rgb(ramp[0]),Math.max(2,Math.round(wb*.3)),2);}
  sobr(cx-wb*.4,ty+wb*.56,cx,ty+wb*.74,cx+wb*.4,ty+wb*.56,.6,.6,rgb(ramp[1]));
  pt(cx-wb*.3,ty-wb*.28,rgb(ramp[5]),2,2);}
// mao com palma, polegar e quatro dedos separados
function mao(x,y,s,d,ramp){const Q=v=>v*s;
  tubo([[x-d*Q(8),y-Q(5)],[x-d*Q(13),y+Q(3)],[x-d*Q(12),y+Q(11)]],Math.max(2,Q(3.6)),ramp,{base:2.4});
  caixa(x-Q(11),y-Q(10),Q(22),Q(16),Q(6),ramp,{base:2.6});
  const comp=[13,16,17,14];for(let i=0;i<4;i++){const j=d<0?3-i:i,fx=x-Q(11)+i*Q(5.5),len=Q(comp[j]);caixa(fx,y+Q(1),Math.max(4,Q(6.2)),len,Math.max(2,Q(3)),ramp,{base:2.7-j*.12,forca:1.8});
    pt(fx+1.5,y+Q(1)+len*.55,rgb(ramp[1]),Math.max(2,Math.round(Q(3))),1);}}
// mao aberta apontando na direcao do braco: palma, polegar e quatro dedos
function maoDir(h,cot,r,d,ramp){let ux=h[0]-cot[0],uy=h[1]-cot[1];const n=Math.hypot(ux,uy)||1;ux/=n;uy/=n;const vx=-uy,vy=ux,P_=(a,b)=>[h[0]+ux*a*r+vx*b*r,h[1]+uy*a*r+vy*b*r];
  tubo([P_(-.2,d*.8),P_(.35,d*1.35),P_(.95,d*1.45)],[r*.38,r*.3,r*.24],ramp,{base:2.5});
  [-.66,-.22,.22,.66].forEach((b,i)=>tubo([P_(.35,b),P_(i===1||i===2?2.05:1.75,b*1.3)],[r*.27,r*.2],ramp,{base:2.8}));
  elip(h[0],h[1],r*.92,r*.92,ramp,{base:2.7});}
function sorriso(cx,y,larg,abre,q=1){const P_=P.pele,a=Math.max(0,abre);
  if(a>.5){forma(cx-larg,y-2,cx+larg,y+larg,(x,py)=>{const u=(x-cx)/larg,cima=y+u*u*-1.6*q+1.2*q,baixo=y+(a+3.2*q)*(1-u*u);return Math.abs(u)<1&&py>cima&&py<baixo?[u*.3,.2]:null;},P.boca,{contorno:false,base:2});
    forma(cx-larg*.72,y,cx+larg*.72,y+6*q,(x,py)=>{const u=(x-cx)/(larg*.72),cima=y+1.2*q-1.2*q*u*u,baixo=cima+Math.min(a*.55,2.6*q)*(1-u*u*u*u);return Math.abs(u)<1&&py>cima&&py<baixo?[0,-.2]:null;},P.branco,{contorno:false,base:3.8,forca:.5});}
  sobr(cx-larg,y-1.6*q,cx,y+2.6*q,cx+larg,y-1.6*q,.55*q,.55*q,'#3a0a16');
  if(a>.5)sobr(cx-larg,y-1.6*q,cx,y+(a+3.2*q)*2+1.6*q,cx+larg,y-1.6*q,.8*q,.8*q,rgb(P_[1]));
  for(const d of [-1,1])sobr(cx+d*larg*1.06,y-3.6*q,cx+d*larg*1.2,y-1.4*q,cx+d*larg*1.04,y+.6*q,.45*q,.45*q,rgb(P_[1]));}
// fileiras continuas de dentes dentro da boca, com gengiva e duas presas
function dentes(cx,cy,ab=1){const L=4.8;
  for(let dx=-24;dx<=24;dx++){const u=dx/27,fundo=cy+26+23*ab*(1-u*u),topo=Math.round(cy+27+u*u*2);
    const q=(dx+24+L*.5)/L,i=Math.floor(q),f=q-i,n=i-5,presa=Math.abs(n)===3;
    const alt=presa?Math.round(12-Math.abs(f-.5)*14):(f<.22||f>.82?5:6);
    pt(cx+dx,topo,'#8a2a44',1,2);
    for(let j=2;j<2+alt&&topo+j<fundo-1;j++){const borda=f<.2;pt(cx+dx,topo+j,borda?'#9a8a78':j<3?'#c9b99a':f<.55?'#fff6dc':'#e4d4b0');}
    if(Math.abs(dx)<17){const b=Math.floor(fundo)-1,f2=((dx+40)/4.4)%1,h=f2<.2?2:4;for(let j=0;j<h;j++)pt(cx+dx,b-j,f2<.2?'#8a7a68':j===h-1?'#f4e8c8':'#cfbf9c');}}}

// ---- elenco: cada pessoa tem corpo, rosto, cabelo e roupa proprios ----
Object.assign(P,{clara:R('#2a1420','#7a4040','#b86a58','#dc9678','#f4c0a0','#ffe4cc'),escura:R('#12080c','#2e1614','#4a2620','#6a3a2c','#8e5540','#b87a5c'),
 rosa:R('#2a0820','#64184a','#9a2c6e','#c84a92','#ec74b4','#ffb0d8'),vermelho:R('#24060a','#5a0e14','#90181c','#c42a26','#e85038','#ff8a60'),
 ruivo:R('#240a06','#5a1e0a','#8e3a10','#c05a18','#e68028','#ffb050'),laranja:R('#2a0c04','#6e260a','#aa480c','#dc7010','#ff9a20','#ffcc60'),
 azulc:R('#081a2a','#12406a','#1c68a0','#2c94cc','#54bce8','#a0e4ff')});
const ELENCO={
 cacheada:{pele:'escura',roupa:'rosa',calca:'jeans',rx:16,ry:19,corpo:15,cab:'cachos',cor:'preto',oculos:true,brinco:true,boca:'o'},
 careca:{pele:'clara',roupa:'verde',calca:'preto',rx:23,ry:21,corpo:29,cab:'careca',cor:'ruivo',barba:true,boca:'reta'},
 vovo:{pele:'velho',roupa:'roxo',calca:'roxo',rx:15,ry:17,corpo:17,baixo:8,cab:'coque',cor:'branco',oculos:true,boca:'bico'},
 jovem:{pele:'pele',roupa:'vermelho',calca:'jeans',rx:15,ry:20,corpo:14,cab:'bone',cor:'azulc',fone:true,boca:'torta'},
 executivo:{pele:'clara',roupa:'farda',calca:'farda',rx:13,ry:25,corpo:14,alto:8,cab:'lado',cor:'preto',gravata:true,boca:'fina'},
 fiscal:{pele:'escura',roupa:'laranja',calca:'preto',rx:20,ry:20,corpo:22,cab:'quepe',cor:'farda',bigode:true,boca:'aberta'}};
function figurante(x,y,nome,o={}){const c=ELENCO[nome],s=o.s??1,Q=v=>v*s,pele=P[c.pele],roupa=P[c.roupa],cor=P[c.cor];
  const hy=y+Q((c.baixo||0)-(c.alto||0)),rx=Q(c.rx),ry=Q(c.ry),w=Q(c.corpo),oy=hy+ry*.98;
  if(c.cab==='cachos')for(const[a,b,r2]of[[-15,-6,10],[15,-6,10],[-18,8,9],[18,8,9],[-9,-17,10],[9,-17,10],[0,-21,10],[-15,21,8],[15,21,8]])elip(x+Q(a),hy+Q(b),Q(r2),Q(r2),cor,{forca:2.8});
  if(o.empe)caixa(x-w*.92,y+Q(72),w*1.84,Q(24),Q(9),P[c.calca],{base:2.4});for(const d of [-1,1]){tubo([[x+d*w*.55,y+Q(o.empe?80:92)],[x+d*w*.6,y+Q(122)]],[Q(c.corpo>24?9:6.5),Q(5)],P[c.calca]);elip(x+d*w*.65,y+Q(126),Q(9),Q(5),P.preto,{base:3});}
  caixa(x-w,oy,w*2,y+Q(86)-oy,Math.min(w*.7,Q(14)),roupa);
  if(!o.empe)for(const d of [-1,1])elip(x+d*w*.55,y+Q(88),Math.max(Q(10),w*.55),Q(10),P[c.calca],{base:2.8});
  if(c.gravata){forma(x-Q(8),oy,x+Q(8),oy+Q(14),(px,py)=>Math.abs(px-x)<(oy+Q(14)-py)*.55?[0,0]:null,P.branco);tubo([[x,oy+Q(5)],[x,oy+Q(34)]],Q(2.6),P.vermelho);}
  for(const d of [-1,1]){const h=o.maos&&o.maos[d<0?0:1],e=c.corpo>24?[Q(10),Q(8),Q(5)]:[Q(7),Q(5.5),Q(4)];if(h){tubo([[x+d*(w-Q(1)),oy+Q(9)],[(x+d*(w+Q(10))+h[0])/2+d*Q(5),(oy+Q(30)+h[1])/2+Q(6)],h],e,roupa);maoDir(h,[(x+d*(w+Q(10))+h[0])/2+d*Q(5),(oy+Q(30)+h[1])/2+Q(6)],Q(6.5),-d,pele);}else{tubo([[x+d*(w-Q(1)),oy+Q(9)],[x+d*(w+Q(5)),y+Q(58)],[x+d*Q(7),y+Q(74)]],e,roupa);maoDir([x+d*Q(7),y+Q(74)],[x+d*(w+Q(5)),y+Q(58)],Q(5.5),-d,pele);}}
  for(const d of [-1,1]){elip(x+d*rx,hy+Q(2),Q(4),Q(6),pele);if(c.brinco)elip(x+d*(rx+Q(1)),hy+Q(11),Q(3),Q(3),P.ouro,{base:3.5});}
  elip(x,hy,rx,ry,pele);
  const topo=(lim,r2)=>forma(x-rx-2,hy-ry-4,x+rx+2,hy+ry,(px,py)=>{const u=(px-x)/(rx+1),v=(py-hy)/(ry+2);return u*u+v*v<=1&&v<lim(u)?[u,v]:null;},r2,{forca:2.6});
  if(c.cab==='cachos')topo(u=>-.55+u*u*.4,cor);
  if(c.cab==='lado')topo(u=>-.55-u*.22+Math.pow(Math.abs(u),5)*.5,cor);
  if(c.cab==='coque'){elip(x,hy-ry-Q(5),Q(9),Q(8),cor);topo(u=>-.45+u*u*.55,cor);}
  if(c.cab==='bone'){topo(()=>-.42,cor);caixa(x-rx*.4,hy-ry*.55,rx*2,Math.max(3,Q(5)),2,cor,{base:1.8});}
  if(c.cab==='quepe'){caixa(x-rx*.95,hy-ry-Q(5),rx*1.9,Q(12),Q(4),cor);caixa(x-rx*1.1,hy-ry+Q(5),rx*2.2,Math.max(3,Q(4)),2,P.preto);elip(x,hy-ry+Q(1),Q(3),Q(3),P.ouro,{base:3.5});}
  if(c.cab==='careca'){elip(x-rx*.35,hy-ry*.62,Q(6),Q(4),pele,{base:3.8,contorno:false});for(const d of [-1,1])elip(x+d*rx*.92,hy-Q(4),Q(4),Q(8),cor);}
  if(c.barba)forma(x-rx,hy,x+rx,hy+ry+Q(12),(px,py)=>{const u=(px-x)/(rx*.95),v=(py-hy-Q(4))/(ry+Q(6));return u*u+v*v<=1&&py>hy+Q(5)+Q(5)*(1-u*u)?[u,v]:null;},cor,{forca:2.6});
  const fx=x+(o.vira||0);
  for(const d of [-1,1]){const ex=fx+d*rx*.42;olho(ex,hy-Q(2),Q(4.6),Q(c.oculos?4:4.6),o.blink||0,0,o.olhar||0,P.cabelo);
    if(window.sobrancelha)sobrancelha(ex+d*Q(.6),hy-Q(c.cab==='quepe'?8:9.6)+Q(o.brava?1:0),s,d,{l:12.5,e:1.75,bravo:o.brava?1:0,triste:o.triste||0,sobe:(window.FALA&&FALA.quem?FALA.v:0)*(o.brava?-.5:1.5),claro:c.cor==='branco'});else if(o.brava)sobr(ex-d*Q(5),hy-Q(5.5),ex,hy-Q(8.5),ex+d*Q(5.5),hy-Q(12),Q(1.8),Q(1),'#140b12');else if(o.triste)sobr(ex-d*Q(4.6),hy-Q(9+o.triste*4),ex,hy-Q(9.5+o.triste),ex+d*Q(5.4),hy-Q(8.5-o.triste*2),Q(1.3),Q(.9),'#140b12');else sobr(ex-d*Q(4),hy-Q(c.cab==='quepe'?7:9.5),ex,hy-Q(12),ex+d*Q(5),hy-Q(c.cab==='quepe'?12:9),Q(1.5),Q(.9),c.cor==='branco'?'#6c6a8c':'#140b12');
    if(c.oculos){const q=[];for(let i=0;i<=16;i++){const a=i/16*Math.PI*2;q.push([ex+Math.cos(a)*Q(7),hy-Q(2)+Math.sin(a)*Q(6.4)]);}for(let i=0;i<16;i++)sobr(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2,q[i+1][0],q[i+1][1],.7,.7,'#f2c230');}}
  if(c.oculos)sobr(fx-Q(3),hy-Q(2),fx,hy-Q(4),fx+Q(3),hy-Q(2),.6,.6,'#f2c230');
  nariz(fx,hy-Q(1),hy+Q(8),Math.max(1,Q(1.4)),Math.max(3,Q(c.pele==='escura'?4.8:3.8)),pele);
  const by=hy+Q(14);
  if(o.semBoca){}else if(o.triste){const tm=Math.sin((o.tempo||0)*31)*Q(.35)*o.triste;sobr(fx-Q(5),by+Q(2.6)+tm,fx,by-Q(2.2)-tm,fx+Q(5),by+Q(2.6)+tm,Q(.95),Q(.95),'#3a0a16');}else if(o.fala>.1){elip(fx,by+Q(1),Q(5),Math.max(1.2,Q(6.5)*o.fala),P.boca);pt(fx-Q(3),by+Q(1)-Q(5)*o.fala,'#e4d4b0',Q(6),1);}else{if(c.boca==='o')elip(fx,by,Q(3.5),Q(3.5),P.boca);
  if(c.boca==='reta')sobr(fx-Q(6),by,fx,by,fx+Q(6),by,1.1,1.1,'#2a0a10');
  if(c.boca==='bico'){elip(fx,by,Q(3),Q(2.2),P.lingua);}
  if(c.boca==='torta')sobr(fx-Q(6),by+Q(2),fx,by,fx+Q(7),by-Q(2),1,1,'#2a0a10');
  if(c.boca==='fina')sobr(fx-Q(4),by+Q(2),fx,by,fx+Q(4),by+Q(2),.8,.8,'#2a0a10');
  if(c.boca==='aberta')elip(fx,by+Q(1),Q(5.5),Q(4),P.boca);}
  if(c.bigode)sobr(fx-Q(10),by-Q(1),fx,by-Q(8),fx+Q(10),by-Q(1),Q(2.4),Q(2.4),'#140b12');
  if(c.fone){const a=[];for(let i=0;i<=8;i++){const q=Math.PI+i/8*Math.PI;a.push([x+Math.cos(q)*(rx+Q(2)),hy+Math.sin(q)*(ry+Q(3))]);}tubo(a,Q(2),P.preto,{base:3});for(const d of [-1,1])elip(x+d*(rx+Q(1)),hy+Q(2),Q(5),Q(8),P.azulc);}}
