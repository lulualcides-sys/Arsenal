// Comedia: o primo Marquinhos.
let BOCA;
window.init=d=>{T=d.t;BOCA=d.boca;return d.fim};
Object.assign(ELENCO,{tia:{pele:'clara',roupa:'rosa',calca:'roxo',rx:18,ry:20,corpo:22,cab:'cachos',cor:'ruivo',brinco:true,boca:'reta'},
 avo:{pele:'velho',roupa:'azulc',calca:'roxo',rx:17,ry:18,corpo:19,baixo:6,cab:'coque',cor:'branco',oculos:true,boca:'reta'},
 tio:{pele:'clara',roupa:'verde',calca:'preto',rx:21,ry:21,corpo:27,cab:'careca',cor:'ruivo',bigode:true,boca:'reta'},
 guri:{pele:'pele',roupa:'ouro',calca:'jeans',rx:16,ry:17,corpo:13,cab:'bone',cor:'vermelho',boca:'reta'},
 primo:{pele:'pele',roupa:'preto',calca:'jeans',rx:16,ry:21,corpo:16,alto:4,cab:'lado',cor:'preto',boca:'reta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function escurece(a){for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}}
function fundoLiso(ramp,v=2.8){tela(0,0,180,320,(x,y,px,py)=>tom(ramp,v-Math.hypot((x-90)/130,(y-140)/200)*1.3+(((x%20)+20)%20<1?-.45:0),px,py));}
function lagrima(x,y,u,r){const yy=y+u*r*9;tubo([[x,y],[x,yy]],r*.25,P.azulc,{base:4,contorno:false});elip(x,yy,r*.7,r,P.azulc,{base:4.2,forca:1.4,contorno:false});pt(x-r*.3,yy-r*.5,'#ffffff',r*.35,r*.35);}
// salao de festa: parede, bandeirinhas e baloes nos cantos
function choraFig(t,nome,x,y,s){const c=ELENCO[nome],hy=y+((c.baixo||0)-(c.alto||0))*s;for(const d of [-1,1])lagrima(x+d*c.rx*.42*s,hy+(c.oculos?2:2.6)*s,(t*.9+(d>0?.5:0))%1,1.5*s);}
function choraAl(x,y,s,u){for(const d of [-1,1])lagrima(x+d*15*s,y+7*s,u,2*s);}
// coxinha presa na mao direita: desenha a coxinha e depois os dedos por cima
function segura(h,s,cs){const[hx,hy]=h;coxinha(hx-7*s,hy-7*s,cs);tubo([[hx+5*s,hy+5*s],[hx-2*s,hy+1*s],[hx-9*s,hy-1*s]],[5*s,4*s,3*s],P.pele);}
function mesa(x,y,w){for(const lx of [x+6,x+w-10])caixa(lx,y+8,5,320-y,1,P.ruivo,{base:1.8});caixa(x,y,w,11,3,P.ruivo,{base:3.2});}
function festa(ramp=P.parede){fundoLiso(ramp,3);tela(0,262,180,320,(x,y,px,py)=>{const d=y-262,l=Math.floor(d/12),xx=x+l*31;let v=2.4-d/150;if(d%12<1||((xx%56)+56)%56<1)v=.8;return tom(P.ruivo,v,px,py);});caixa(-4,259,188,5,1,P.preto);
  const cs=[P.vermelho,P.ouro,P.azulc,P.verde,P.rosa];sobr(0,44,90,62,180,44,.5,.5,'#d2d0de');for(let i=0;i<9;i++){const x=8+i*20,y=45+18*(x/180)*(1-x/180)*2+2;forma(x-7,y,x+7,y+13,(px,py)=>Math.abs(px-x)<(y+13-py)*.55?[(px-x)/9,0]:null,cs[i%5],{base:3.2});}
  for(const[x,y,c]of[[14,82,P.vermelho],[28,66,P.ouro],[166,82,P.azulc],[152,66,P.rosa]]){sobr(x,y+12,x+3,y+30,x-2,y+46,.35,.35,'#a4a2bc');elip(x,y,9,12,c,{base:3.2});elip(x-3,y-5,2,3,P.branco,{base:4.6,contorno:false});}}
function coxinha(x,y,s=1){forma(x-11*s,y-17*s,x+11*s,y+10*s,(px,py)=>{const v=(py-y)/(10*s);const w=v<0?11*s*(1+v*.58):11*s*Math.sqrt(Math.max(0,1-v*v));return v>=-1.7&&v<=1&&Math.abs(px-x)<w?[(px-x)/(w+1),v*.5]:null;},P.ouro,{base:2.6});for(let i=0;i<14;i++)pt(x-7*s+ruido(i,6)*14*s,y-6*s+ruido(i,7)*13*s,'#6a3c0c',.8*s,.8*s);}
function bandeja(x,y){caixa(x-34,y,68,6,3,P.branco,{base:3.4});for(const[a,b]of[[-20,-8],[0,-8],[20,-8],[-10,-22],[10,-22]])coxinha(x+a,y+b,.8);}
const al=(t,x,y,s,o={})=>alcides(t,t,x,y,s,Object.assign({empe:true,blink:(t%2.3)<.13?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0},o));
function gente(t,nome,x,y,s,o={},riso){figurante(x,y,nome,Object.assign({s,empe:true,blink:((t+x*.09)%2.8)<.13?1:0,tempo:t,semBoca:!!riso},o));if(riso){const c=ELENCO[nome];sorriso(x,y+((c.baixo||0)-(c.alto||0)+14)*s,riso[0]*s,riso[1]*s,s*.62);}}
const pula=(t,f,a=6)=>Math.round(Math.abs(Math.sin(t*f))*a);
const SHOTS=[
(t,k,d)=>{festa();const abr=suave((k-4)/.4);gente(t,'tia',132+(1-abr)*8,150,1.15,{vira:-5,maos:abr>0?[[72,236],[150,240]]:undefined},[8,abr*5]);
  al(t,62,166,.95,{lx:k<4?.2:1,semBoca:true,medo:abr,maos:[null,[84,214+Math.round(Math.sin(t*9)*3)]]});sorriso(62,166+28,9,Math.abs(Math.sin(t*9))*3,.95);segura([84,214+Math.round(Math.sin(t*9)*3)],.95,1.05);mesa(-8,284,88);bandeja(34,278);return[88,180,1+.16*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.rosa,2.2);const seg=k>d*.62;if(!seg){const z=suave(k/d*1.6);gente(t,'tia',90,168,3,{olhar:0,brava:false,blink:0,maos:[[40,330],[140,330]]},[9,BOCA[Math.round(t*15)]*5]);return[90,150,1+.3*z];}
  al(t,90,152,2.05,{lx:0,medo:1,semBoca:true,maos:[[58,296],[122,262]]});const m=BOCA[Math.round(t*15)]||0;sorriso(90,152+59,15,m*8,2);segura([122,262],1.9,1.7);return[90,160,1.08];},
(t,k,d)=>{festa(P.roxo);const corre=suave((k-.5)/1.6);gente(t,'tia',90,128-pula(t,9),1.25,{maos:[[50,104],[130,104]]},[10,9]);
  const xt=200-corre*54,xa=-20+corre*56,xg=-10+corre*102,yg=228-pula(t,13);gente(t,'tio',xt,166-pula(t,11),.9,{vira:-4,maos:[[xt-22,180],[xt+24,160]]},[9,7]);gente(t,'avo',xa,172-pula(t,10,4),.9,{vira:4,maos:[[xa-18,210],[xa+22,206]]},[8,7]);gente(t,'guri',xg,yg,.7,{maos:[[xg-16,yg+4],[xg+16,yg+4]]},[8,5]);
  return[90+(k<.5?Math.sin(t*90)*4:0),170,1.12-.12*suave(k/.8)];},
(t,k,d)=>{festa();gente(t,'tio',146,156,1.05,{vira:-5,maos:[[112,208+Math.round(Math.sin(t*6)*3)],[164,230]]},[9,4]);gente(t,'avo',40,160,1.05,{triste:1,vira:5,maos:[[18,236],[72,222]]});
  al(t,92,162,.86,{medo:1,lx:Math.sin(k*2),maos:k>3?[[70,272],[114,272]]:undefined});choraFig(t,'avo',40,160,1.05);
  if(k>3)gente(t,'guri',132,250,.82,{olhar:-1,maos:[[110,262-Math.round(Math.sin(t*8)*3)],[152,300]]},[8,6]);return[90,184,1+.15*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.preto,2.6);const feixe=(x)=>forma(x-50,0,x+50,300,(px,py)=>Math.abs(px-x)<6+py*.14?[0,0]:null,P.teto,{contorno:false,base:3.4,forca:0});feixe(90);luz(90,150,110,'#806040',.5);
  al(t,90,156,1.35,{medo:k<2.5?1:.2,boca:BOCA[Math.round(t*15)]||0,lx:Math.sin(k*1.3)*(k<2.5?1:.3),maos:[[64,266],[128,258]]});const mx=64,my=244;tubo([[mx,my+26],[mx+10,my-2]],3.5,P.preto,{base:3});elip(mx+12,my-10,9,10,P.branco,{base:2.6});for(let i=-6;i<8;i+=3)pt(mx+12+i,my-18,'#3a3658',.6,16);
  return[90,176,1+.22*suave(k/d)];},
(t,k,d)=>{festa(P.verde);gente(t,'avo',136,158,1.25,{vira:-5,maos:[[92,226],[164,230]]},[8,5]);al(t,50,168,.9,{lx:1,semBoca:true,maos:[[46,246],[92,232]]});sorriso(50,195,11,k>2?6:3,.9);
  if(k<2.2){caixa(52,226,44,32,3,P.vermelho,{base:2.6});texto(74,237,'ALBUM','#fff2a8',8);texto(74,249,'DA FAMILIA','#ffffff',5);}else if(k<4){caixa(54,228,42,26,7,P.azulc,{base:3.6});caixa(52,224,46,8,3,P.vermelho,{base:3});for(let i=0;i<3;i++){const u=(t*.8+i/3)%1;pt(64+i*10+Math.sin(u*8)*3,220-u*24,'#d2d0de',1.5,1.5);}}
  else{caixa(48,226,52,28,4,P.branco,{base:4});texto(74,235,'WI-FI','#0e2a1c',9);texto(74,247,'vovo123','#90181c',7);}for(let i=0;i<8;i++){const u=(t*.35+i/8)%1;pt(20+(i*23)%140,250-u*170,i%2?'#ff7b92':'#ffd04a',2,2);}return[90,180,1+.12*suave(k/d)];},
(t,k,d)=>{fundoLiso(P.teto,2.4);const ab=suave((k-.9)/.8);caixa(28,36,124,286,4,P.ruivo,{base:1.8});caixa(38,46,104,276,2,P.ouro,{chato:true,base:4});luz(90,150,130,'#c09040',.7*ab);
  if(ab>.3){gente(t,'primo',90,138,1.3,{blink:0,brava:k>2.6,maos:[[64,230],[116,230]]});}escurece(k<.9?.0:0);caixa(38,46,104*(1-ab),276,2,P.ruivo,{base:2.4});const bate=k<.9&&(k%.4)<.1?Math.sin(t*90)*3:0;return[90+bate,170,1+.28*suave((k-1.5)/2)];},
(t,k,d)=>{festa(P.roxo);const vira=k>2.4,sai=suave((k-4)/.6);if(sai<.5)gente(t,'primo',146+sai*20,160,.95,{olhar:-1,vira:-4,triste:1,maos:[[136,216],[164,216]]});gente(t,'avo',108,156,1.2,{brava:true,vira:vira?-5:5,maos:vira?[[86,224],[156,206]]:[[84,232],[128,232]]});
  al(t,54,188,.7,{lx:1,medo:vira?0:1,semBoca:true,maos:sai>.5?[[34,166+Math.sin(t*14)*6],[76,166-Math.sin(t*14)*6]]:undefined});sorriso(54,209,9,sai>.5?6:0,.75);
  if(k>5){const y=264;mesa(100,y,78);caixa(108,y-30,62,30,3,P.branco,{base:3.6});for(let i=0;i<3;i++)elip(122+i*17,y-30,8,4,P.branco,{base:4});texto(139,y-15,'LOUÇA','#0b2029',8);}return[90,180,1.02+.05*suave(k/d)];},
(t,k,d)=>{festa();const vib=k>3&&(k%.5)<.2?Math.round(Math.sin(t*80)*2):0,cel=suave((k-3)/.4);al(t,90,162,1.2,{semBoca:true,lx:0,ly:cel,blink:k<3?1:(t%2.3)<.13?1:0,medo:cel,maos:k<3?[[40,150+Math.sin(t*12)*7],[140,150-Math.sin(t*12)*7]]:[[66+vib,270],[114+vib,270]]});
  sorriso(90,162+35,14,k<3?9:0,1.2);if(cel>0){caixa(72+vib,240-cel*4,36,52,6,P.preto,{base:3});caixa(76+vib,246-cel*4,28,38,2,P.azulc,{chato:true,base:3.6});elip(104+vib,242-cel*4,6,6,P.vermelho,{base:3.4});texto(104+vib,242.5-cel*4,'1','#ffffff',8);}
  if(k<3)for(let i=0;i<30;i++){const u=(t*.6+ruido(i,2))%1;pt(ruido(i,1)*180,60+u*220,['#ff5c8a','#ffd04a','#56d8ff'][i%3],2,3);}return[90,200,1+.15*suave((k-3)/1)];},
(t,k,d)=>{const fim=suave((k-6.2)/.5);
  if(k<6.2){fundoLiso(P.preto,2.4);caixa(22,62,136,236,14,P.preto,{base:3});caixa(29,72,122,216,6,P.parede,{chato:true,base:1.6});elip(48,88,9,9,P.preto,{base:3.4});texto(48,88,'M','#ffffff',9);texto(100,88,'Marquinhos','#d2d0de',9);
    const msgs=[['Obrigado, irmao.'],['Faz 10 anos que tento','sair dessa familia.'],['Domingo o churrasco','e por sua conta.'],['E voce deve','R$ 300 pra tia.']],tempos=[0,1.2,3,4.6];let y=104;msgs.forEach((m,i)=>{if(k<tempos[i])return;const h=m.length*11+10;caixa(34,y,112,h,6,i===3?P.vermelho:P.branco,{base:i===3?2.6:4,forca:.4});m.forEach((s,j)=>texto(90,y+10+j*11,s,i===3?'#ffffff':'#12080c',8));y+=h+7;});return[90,176,1+.06*suave(k/6)];}
  festa(P.vermelho);al(t,90,160,1.9,{semBoca:false,medo:1,lx:0,blink:(k>7.2&&k<7.4)?1:0,maos:[[46,330],[134,330]],tx:tremida(t,.8)});const p=suave((k-7)/.6);if(p>0)lagrima(90-15*1.9,160+7*1.9,p*.9,3.6);return[90,162,1.1+.3*suave((k-6.2)/2)];}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();if(i===T.length-1)escurece(suave((k-d+.6)/.55));if(k<.1)escurece(.45);g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
