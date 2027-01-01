// usa: bichos.js
// Brisa: a festa que era um cartorio.
let BOCA,FALAS;
window.init=d=>{T=d.t;BOCA=d.boca;FALAS=d.falas;return d.fim};
Object.assign(ELENCO,{
 velha:{pele:'velho',roupa:'rosa',calca:'roxo',rx:17,ry:18,corpo:19,baixo:10,cab:'coque',cor:'branco',oculos:true,brinco:true,boca:'reta'},
 motoboy:{pele:'escura',roupa:'preto',calca:'jeans',rx:17,ry:20,corpo:18,cab:'lado',cor:'preto',boca:'reta'},
 palhaco:{pele:'clara',roupa:'ouro',calca:'vermelho',rx:18,ry:20,corpo:20,cab:'careca',cor:'vermelho',boca:'reta'},
 noiva:{pele:'pele',roupa:'branco',calca:'branco',rx:15,ry:19,corpo:16,cab:'coque',cor:'ruivo',brinco:true,boca:'reta'},
 pirata:{pele:'clara',roupa:'vermelho',calca:'preto',rx:18,ry:20,corpo:22,cab:'lado',cor:'preto',barba:true,boca:'reta'},
 surfista:{pele:'clara',roupa:'azulc',calca:'verde',rx:15,ry:20,corpo:16,alto:8,cab:'cachos',cor:'ouro',boca:'torta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function escurece(a){for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}}
const voz=(t,q)=>FALAS.some(f=>(f[2]===q||f[2]==='todos')&&t>=f[0]&&t<f[1])?Math.max(.15,BOCA[Math.round(t*15)]||0):0;
function al(t,x,y,s,o={}){const v=voz(t,'alcides'),lento=o.acordado?0:.42;
  alcides(t,t,x,y,s,Object.assign({empe:true,blink:(t%2.7)<.16?1:lento,lx:0,ly:0,medo:0,baixa:0,boca:v},o));
  if(!o.acordado)for(const d of [-1,1])sobr(x+d*8*s,y+10*s,x+d*15*s,y+13*s,x+d*23*s,y+10*s,.7*s,.7*s,'#c4485a');}
function polegar(h,s,r=P.pele){const[x,y]=h;tubo([[x+5*s,y+4*s],[x-1*s,y],[x-7*s,y-3*s]],[4*s,3.4*s,2.6*s],r);}
// ---- gente com acessorios; (x,pe) = onde pisa ----
function gente(t,nome,x,pe,s,o={}){const c=ELENCO[nome],y=pe-130*s,v=voz(t,nome),pulo=v?Math.round(v*3):0;
  const hy=y+((c.baixo||0)-(c.alto||0))*s-pulo,Q=n=>n*s,rx=Q(c.rx),ry=Q(c.ry);
  if(nome==='surfista'){const px=x+Q(34);forma(px-Q(13),pe-Q(190),px+Q(13),pe,(a,b)=>{const u=(a-px)/Q(12),w=(b-(pe-Q(95)))/Q(95);return u*u+w*w<=1?[u,w*.3]:null;},P.laranja,{base:3});sobr(px,pe-Q(180),px,pe-Q(95),px,pe-Q(10),Q(1.4),Q(1.4),'#fff2a8');}
  if(nome==='noiva')forma(x-Q(28),hy-Q(24),x+Q(28),hy+Q(62),(a,b)=>{const w=Q(16)+(b-hy+Q(24))*.16;return Math.abs(a-x)<w?[(a-x)/w*.9,0]:null;},P.branco,{base:3.6});
  const maos=o.maos||[[x-Q(c.corpo+6),y+Q(62)],[x+Q(c.corpo+6),y+Q(62)]];
  window.FALA=v?{quem:nome,v}:null;figurante(x,y,nome,Object.assign({s,empe:true,tempo:t,blink:((t+x*.07)%3)<.13?1:0},o,{maos}));window.FALA=null;
  if(nome==='noiva'){forma(x-Q(36),y+Q(76),x+Q(36),pe,(a,b)=>{const w=Q(15)+(b-y-Q(76))*.38;return Math.abs(a-x)<w?[(a-x)/w*.9,0]:null;},P.branco,{base:3.2});for(const a of [-7,0,7])elip(x+Q(a),y+Q(60)-pulo,Q(5),Q(5),a?P.rosa:P.vermelho,{base:3.6});polegar([x-Q(6),y+Q(62)-pulo],s*.9);polegar([x+Q(6),y+Q(62)-pulo],s*.9);
    elip(x,hy-ry-Q(2),Q(13),Q(4),P.branco,{base:4.2});}
  if(nome==='motoboy'){forma(x-rx-Q(6),hy-ry-Q(10),x+rx+Q(6),hy-Q(6),(a,b)=>{const u=(a-x)/(rx+Q(5)),w=(b-(hy-Q(6)))/(ry+Q(3));return u*u+w*w<=1?[u,w]:null;},P.vermelho,{base:3});caixa(x-rx-Q(2),hy-Q(14),(rx+Q(2))*2,Q(6),Q(3),P.preto,{base:3});pt(x-Q(10),hy-ry-Q(2),'#ffffff',Q(5),Q(3));for(const d of [-1,1])caixa(x+d*(rx+Q(2))-Q(3),hy-Q(10),Q(6),Q(20),Q(3),P.vermelho,{base:2.4});}
  if(nome==='palhaco'){for(const d of [-1,1])for(const[a,b,r]of[[19,-8,9],[22,6,8],[13,-19,8]])elip(x+d*Q(a),hy+Q(b),Q(r),Q(r),b<-10?P.azulc:d<0?P.verde:P.rosa,{base:3.2});elip(x,hy+Q(5),Q(6.4),Q(6.4),P.vermelho,{base:3.6});pt(x-Q(3),hy+Q(2),'#ffc0c8',Q(2),Q(2));for(const d of [-1,1])elip(x+d*Q(5),y+Q(40),Q(5),Q(5),P.azulc,{base:3.6});}
  if(nome==='pirata'){sobr(x-rx,hy-Q(12),x,hy-Q(8),x+rx*.9,hy+Q(3),Q(1.2),Q(1.2),'#0a0408');elip(x+rx*.42,hy-Q(2),Q(7),Q(6.4),P.preto,{base:2});caixa(x-rx*1.15,hy-ry-Q(2),rx*2.3,Q(9),Q(3),P.preto,{base:3});elip(x,hy-ry-Q(5),rx*.8,Q(9),P.preto,{base:3});elip(x,hy-ry-Q(5),Q(3.6),Q(3.6),P.branco,{base:4});}
  if(nome==='velha'&&o.bengala){const m=maos[1];tubo([[m[0],m[1]-pulo],[m[0]+Q(3),pe]],Q(2.4),P.ruivo,{base:3});polegar([m[0],m[1]-pulo],s,P.velho);}
  return{hy,maos};}
function coruja(t,x,y,s,o={}){const Q=v=>v*s,v=voz(t,'coruja');
  elip(x,y,Q(34),Q(40),P.ruivo,{base:2.4});elip(x,y+Q(10),Q(22),Q(27),P.velho,{base:3.4});for(let i=0;i<3;i++)for(let j=-1;j<=1;j++)sobr(x+j*Q(11)-Q(4),y+Q(6+i*9),x+j*Q(11),y+Q(10+i*9),x+j*Q(11)+Q(4),y+Q(6+i*9),.6,.6,'#866570');
  for(const d of [-1,1]){forma(x+d*Q(24)-Q(9),y-Q(52),x+d*Q(24)+Q(9),y-Q(28),(a,b)=>Math.abs(a-x-d*Q(26))<(b-y+Q(52))*.45?[d*.4,-.3]:null,P.ruivo,{base:3});
    const ex=x+d*Q(13),ey=y-Q(17);elip(ex,ey,Q(13),Q(13),P.branco,{base:3.4});olho(ex,ey,Q(9),Q((t%3.2)<.13?1:9),0,0,0,P.preto);
    const q=[];for(let i=0;i<=16;i++){const a=i/16*6.283;q.push([ex+Math.cos(a)*Q(14),ey+Math.sin(a)*Q(14)]);}for(let i=0;i<16;i++)sobr(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2,q[i+1][0],q[i+1][1],.8,.8,'#f2c230');
    sobr(ex-d*Q(10),ey-Q(13),ex,ey-Q(17),ex+d*Q(11),ey-Q(19),Q(2),Q(1),'#2a1408');
    tubo([[x+d*Q(30),y-Q(4)],[x+d*Q(40),y+Q(16)],o.mao&&d>0?o.mao:[x+d*Q(26),y+Q(30)]],[Q(9),Q(7),Q(4)],P.ruivo,{base:2.6});}
  sobr(x-Q(2),y-Q(17),x,y-Q(20),x+Q(2),y-Q(17),.8,.8,'#f2c230');const ab=v*Q(7);forma(x-Q(6),y-Q(6),x+Q(6),y+Q(4),(a,b)=>Math.abs(a-x)<(y+Q(4)-b)*.6?[0,-.3]:null,P.ouro,{base:3.6});
  if(ab>.4)forma(x-Q(4),y+Q(3),x+Q(4),y+Q(5)+ab,(a,b)=>Math.abs(a-x)<(y+Q(5)+ab-b)*.6?[0,.4]:null,P.laranja,{base:2.6});
  if(o.mao){const[mx,my]=o.mao;caixa(mx-Q(5),my-Q(12),Q(10),Q(9),2,P.ruivo,{base:2.4});caixa(mx-Q(9),my-Q(4),Q(18),Q(8),2,P.preto,{base:3});polegar(o.mao,s,P.velho);}}
// ---- cenario: a mesma sala, com luz de festa ou de reparticao ----
function cartaz2(x,y,a,b){caixa(x,y,46,28,2,P.branco,{base:3.8,chato:true});texto(x+23,y+9,a,'#12080c',6);texto(x+23,y+20,b,'#90181c',6);}
function painel(t,n,apagado,y=44){caixa(64,y,52,28,3,P.preto,{base:2.6});if(!apagado){texto(90,y+8,'SENHA','#a0e4ff',5);texto(90,y+20,n,'#ff5c5c',11);}else if(((t*5)|0)%2)texto(90,y+16,'ERRO','#ff5c5c',9);}
function sala(t,o={}){const festa=!o.real,par=festa?P.roxo:P.parede;
  tela(0,0,180,240,(x,y,px,py)=>{let l=(festa?2.2:3.4)-Math.hypot((x-90)/190,(y-100)/220)*1.1+ruido(px>>1,py>>1)*.25;if(((x%30)+30)%30<1)l-=.5;return tom(par,l,px,py);});
  tela(0,240,180,320,(x,y,px,py)=>{const v=y-240,xx=(x-90)/(1+v/60),i=(Math.floor(xx/22)+Math.floor(v/12))&1;return tom(festa?P.preto:P.velho,i?3.2:2.2,px,py);});caixa(-4,236,188,5,1,P.preto);
  cartaz2(8,80,'HEXA','2030');cartaz2(126,80,festa?'OPEN':'AGUARDE',festa?'BAR':'SUA VEZ');painel(t,o.n||(festa&&((t*.5)|0)%2?'347':'346'),o.apagado,o.py);
  if(festa){for(let i=0;i<5;i++){const cor=['#ff5c8a','#56d8ff','#ffd04a','#8fd090','#c080ff'][i],x=18+i*36+Math.sin(t*2+i)*26;luz(x,236,34,cor,.5);luz(x*.7+30,20,22,cor,.45);}
    for(let i=0;i<26;i++){const v=(t*.35+ruido(i,9))%1;pt(ruido(i,8)*180,v*238,['#ff5c8a','#ffd04a','#56d8ff','#8fd090'][i%4],1.6,2.4);}}
  else{for(const x of [30,110]){caixa(x,8,40,9,2,P.branco,{base:4.6,chato:true});luz(x+20,16,50,'#8a9090',.5);}}}
const pula=(t,f)=>Math.round(Math.abs(Math.sin(t*7+f))*5);
function papel(x,y,s){caixa(x-13*s,y-17*s,26*s,24*s,2,P.branco,{base:4,chato:true});texto(x,y-11*s,'SENHA','#12080c',5*s);texto(x,y-1*s,'347','#90181c',9*s);}
function balcao(x0,x1){caixa(x0,232,x1-x0,8,2,P.velho,{base:3.8});caixa(x0+3,238,x1-x0-6,90,3,P.ruivo,{base:2.4});for(let x=x0+12;x<x1-14;x+=24)caixa(x,248,18,56,2,P.ruivo,{base:2});}
// um personagem sozinho no centro, camera fechando
const solo=(nome,o={})=>(t,k,d)=>{sala(t,{real:o.real});const c=ELENCO[nome],s=1.2,pe=300;const y=pe-130*s-(o.pula&&!o.real?pula(t,1):0)+0;
  const r=gente(t,nome,90,y+130*s,s,o.extra?o.extra(t,y,s):{});const z0=o.perto?1.9:1.25,z1=o.perto?2.1:1.45;return[90,o.perto?r.hy+26:190,z0+(z1-z0)*suave(k/d)];};
const velhaO={extra:(t,y,s)=>({bengala:true,maos:[[90-32*s,y+62*s],[90+34*s,y+54*s+Math.sin(t*8)*4]],vira:Math.sin(t*8)*3})};
// todo mundo junto: fileiras de tras para a frente
function multidao(t,o={}){const m=o.modo,p=i=>m==='festa'?pula(t,i*1.7):0,bra=(x,y,s,i)=>m==='festa'?[[x-30*s,y-(i%2?6:-40)*s],[x+30*s,y-(i%2?-40:6)*s]]:m==='panico'?[[x-22*s,y-4*s+Math.sin(t*17+i)*3],[x+22*s,y-4*s-Math.sin(t*17+i)*3]]:undefined;
  const g=(nome,x,pe,s,i)=>{const y=pe-130*s-p(i);const o2={brava:m==='serio',triste:m==='panico'?.8:0};const b=bra(x,y,s,i);if(b)o2.maos=b;gente(t,nome,x,y+130*s,s,o2);};
  g('surfista',20,214,.6,0);g('pirata',56,212,.6,1);g('motoboy',124,212,.6,2);g('palhaco',162,214,.6,3);
  et(t,90,212-p(4),.6,{fala:m!=='serio',brava:false});
  g('velha',26,262,.72,5);g('noiva',154,262,.72,6);capivara(t,62,266-p(7),.52,{arregala:m==='panico'});bodeG(t,122,266-p(8),.66,{});
  galinha(t,150,306-p(9),.72,{d:-1,asa:m==='panico'&&((t*6)|0)%2,fala:m==='panico',chora:m==='panico'});
  al(t,80,208-p(10),.6,Object.assign({},o.al));}
const SHOTS=[
(t,k,d)=>{sala(t,{py:88});const e=suave(k/(d*.6));al(t,-20+110*e,152-Math.round(Math.abs(Math.sin(e*9))*5),.72,{lx:1});return[90,190,1.18-.14*suave(k/d)];},
(t,k,d)=>{sala(t);caixa(50,100,80,196,5,P.preto,{base:2});caixa(44,94,92,12,3,P.ouro,{base:3});bodeG(t,90,300,1.15,{});return[90,190,1.15+.3*suave(k/d)];},
(t,k,d)=>{sala(t);const h=[128,204];bodeG(t,90,300,1.15,{maos:[[50,240],h]});papel(h[0],h[1]-8,1);polegar(h,1,P.velho);return[100,186,1.75];},
(t,k,d)=>{sala(t);const h=[136,142-Math.abs(Math.sin(t*8))*8];al(t,90,150,.82,{acordado:true,boca:Math.max(.5,voz(t,'alcides')),maos:[[56,262],h]});papel(h[0],h[1]-14,1);polegar(h,1);return[100,178,1.35+.15*suave(k/d)];},
(t,k,d)=>{sala(t);const h=[104,212];al(t,60,150,.82,{ly:1,lx:1,maos:[[34,262],h]});papel(h[0],h[1]-22,1.6);polegar(h,1.4);return[104,190,1.9+.4*suave(k/d)];},
solo('velha',{pula:true,extra:velhaO.extra}),
solo('velha',{perto:true,extra:velhaO.extra}),
solo('motoboy'),solo('motoboy',{perto:true}),
solo('palhaco',{pula:true}),solo('palhaco',{perto:true}),
solo('noiva'),solo('noiva',{perto:true}),
solo('pirata'),solo('pirata',{perto:true}),
(t,k,d)=>{sala(t,{py:88});gente(t,'surfista',36,292,.9);capivara(t,92,298,.72,{});et(t,148,294,.9,{});return[90,200,1.02+.06*suave(k/d)];},
solo('surfista',{perto:true}),
(t,k,d)=>{sala(t);capivara(t,90,300,1.1,{maos:[[68,230],[114,230]]});caixa(70,214,40,30,3,P.verde,{base:3});texto(90,223,'CAPIVARA','#fff2a8',5);texto(90,233,'LIDERA','#fff2a8',5);for(const x of [70,110])polegar([x,230],1,PELO);return[90,196,1.6+.2*suave(k/d)];},
(t,k,d)=>{sala(t);et(t,90,296,1.5,{fala:voz(t,'et')>0,brava:true,maos:[[54,238],[126,238]]});for(let i=0;i<3;i++)caixa(110+i*3,226-i*3,24,30,2,P.branco,{base:4-i*.2,chato:true});elip(126,238,6,6,P.verde,{base:4});return[92,200,1.6+.2*suave(k/d)];},
(t,k,d)=>{sala(t);galinha(t,62,296,1.25,{d:1});bodeG(t,132,300,1,{});return[94,214,1.35+.1*suave(k/d)];},
(t,k,d)=>{sala(t);galinha(t,90,292,1.9,{d:1,fala:voz(t,'galinha')>0,aponta:((t*2)|0)%2?1:0});return[100,216,1.8];},
(t,k,d)=>{sala(t,{py:88});multidao(t,{modo:'festa',al:{acordado:false}});return[90,180,1.06+.05*Math.exp(-((t*2.2)%1)*6)];},
(t,k,d)=>{sala(t);coruja(t,90,196,1.15,{});balcao(30,150);for(const x of [58,122]){elip(x,231,15,5,P.preto,{base:2});elip(x,231,4,2,P.vermelho,{base:4});}return[90,190,1.2+.35*suave(k/d)];},
(t,k,d)=>{sala(t,{n:'347'});coruja(t,90,196,1.15,{});balcao(30,150);return[90,172,1.9];},
(t,k,d)=>{sala(t,{n:'347'});const e=suave(k/d);al(t,40+70*e,150-Math.abs(Math.sin(t*10))*12,.8,{acordado:true,boca:Math.max(.5,voz(t,'alcides')),maos:[[10+70*e,150],[72+70*e,140]]});return[90,190,1.15+.2*e];},
(t,k,d)=>{sala(t,{real:true,n:'347',py:88});coruja(t,124,196,1,{mao:[140,226-(((t*1.6)%1)<.5?16:0)]});balcao(70,176);al(t,42,158,.66,{lx:1,acordado:k>d*.4,medo:k>d*.4?.6:0});return[90,190,1+.03*suave(k/d)];},
(t,k,d)=>{sala(t,{real:true,n:'347'});coruja(t,90,196,1.15,{});balcao(30,150);return[90,176,1.8+.2*suave(k/d)];},
(t,k,d)=>{sala(t,{real:true,n:'347'});al(t,90,140,.95,{acordado:true,lx:Math.sin(t*3),medo:.4,maos:[[54,262],[126,262]]});return[90,150,1.6+.15*suave(k/d)];},
(t,k,d)=>{sala(t,{real:true,n:'347',py:88});multidao(t,{modo:'serio',al:{acordado:true,lx:Math.sin(t*2.5),medo:.5}});return[90,190,1.16-.1*suave(k/d)];},
(t,k,d)=>{const off=k>d*.35;sala(t,{real:true,n:'347',apagado:off});return[90,66,2.6-.4*suave(k/d)];},
(t,k,d)=>{sala(t,{real:true,apagado:true,py:88});multidao(t,{modo:'panico',al:{acordado:true,medo:1}});return[90+Math.sin(t*40)*2,186,1.1+.08*suave(k/d)];},
(t,k,d)=>{sala(t,{real:true,apagado:true});multidao(t,{modo:'panico',al:{acordado:false,blink:1,boca:Math.max(.35,voz(t,'alcides'))}});return[80,220,1.25+1*suave(k/(d*.7))];}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();if(i===T.length-1)escurece(suave((k-d+.35)/.3));g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
