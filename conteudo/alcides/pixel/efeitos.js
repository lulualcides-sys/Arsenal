// Efeitos de motor de jogo adaptados ao pixel art: corpo mole, particulas com gravidade, sombra suave, feixe de luz, chao molhado e cor.
// Carregar pelo "// usa:" do episodio, depois de bichos.js.
window.TF=null;window.NA_PAREDE=false;window.COR=null;
const ir=(x,y)=>{const a=TF,dx=(x-a.x)*a.sx,dy=(y-a.y)*a.sy;return[a.x+dx*a.c-dy*a.s,a.y+dx*a.s+dy*a.c];};
const volta=(x,y)=>{const a=TF,dx=x-a.x,dy=y-a.y;return[a.x+(dx*a.c+dy*a.s)/a.sx,a.y+(-dx*a.s+dy*a.c)/a.sy];};
// corpo mole: desenha f esticado/achatado/inclinado em volta do apoio (x,y); m>0 achata, m<0 estica
function mole(x,y,m,giro,f){TF={x,y,sx:1+m*.7,sy:1-m,c:Math.cos(giro||0),s:Math.sin(giro||0)};try{return f();}finally{TF=null;}}
const _forma=forma,_sobr=sobr,_texto=texto;
forma=function(x0,y0,x1,y1,f,r,o){if(!TF)return _forma(x0,y0,x1,y1,f,r,o);const q=[ir(x0,y0),ir(x1,y0),ir(x0,y1),ir(x1,y1)],xs=q.map(p=>p[0]),ys=q.map(p=>p[1]);
  return _forma(Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),(x,y)=>{const p=volta(x,y);return f(p[0],p[1]);},r,o);};
sobr=function(ix,iy,mx,my,ox,oy,wi,wo,cor){if(!TF)return _sobr(ix,iy,mx,my,ox,oy,wi,wo,cor);const a=ir(ix,iy),b=ir(mx,my),d=ir(ox,oy);return _sobr(a[0],a[1],b[0],b[1],d[0],d[1],wi,wo,cor);};
texto=function(x,y,s,cor,tam){if(TF){const p=ir(x,y);x=p[0];y=p[1];}return _texto(x,y,s,cor,tam);};
// mola amortecida: 1 no impacto, balanca e para em 0
const mola=(k,f=14,a=5)=>k<0?0:Math.cos(k*f)*Math.exp(-k*a);
// particulas: emissor continuo com gravidade
function gotas(t,x,y,n,o={}){const vida=o.vida||.8;for(let i=0;i<n;i++){const q=t/vida+i/n,c_=Math.floor(q),u=(q-c_)*vida,a=ruido(i*3+c_*7+1,o.semente||5),b=ruido(i*5+c_*11+2,(o.semente||5)+9),lado=i%2?1:-1,vx=o.centro?(a-.5)*2*(o.vx||40):lado*(.4+a*.6)*(o.vx||40),vy=-(o.vy||50)*(.6+b*.6);
  const px=x+(o.centro?a-.5:lado*.5)*(o.larg||20)+vx*u,py=y+vy*u+(o.g||170)*u*u/2,r=(o.r||1.5)*(1-.4*u/vida);elip(px,py,r,r*1.3,o.cor||P.azulc,{base:4.2,contorno:false});pt(px-r*.4,py-r*.6,'#ffffff',r*.5,r*.5);}}
// faiscas de um impacto (k = segundos depois dele)
function faiscas(x,y,k,n=18,cor='#ffe070'){if(k<0||k>.7)return;for(let i=0;i<n;i++){const a=i/n*6.283+ruido(i,3),v=50+ruido(i,8)*80;for(let j=0;j<4;j++){const u=Math.max(0,k-j*.02);pt(x+Math.cos(a)*v*u,y+Math.sin(a)*v*u+130*u*u,j?'#e88020':cor,1.5-j*.3,1.5-j*.3);}}}
// bola de poeira/fumaca translucida com reticula
function nevoa(x,y,r,cor,f){const cl=hex(cor),cx=x*S,cy=y*S,R_=r*S;for(let b=Math.max(0,cy-R_|0);b<Math.min(H,cy+R_);b++)for(let a=Math.max(0,cx-R_|0);a<Math.min(W,cx+R_);a++){const d=Math.hypot(a-cx,b-cy)/R_;if(d>=1)continue;const v=Math.floor(Math.min(1,(1-d)*1.6)*f*6+B[b&3][a&3]/16)/6,i=(b*W+a)*4;for(let q=0;q<3;q++)buf[i+q]+=(cl[q]-buf[i+q])*v;}}
function poeira(x,y,k,larg=40,cor='#c8a890'){if(k<0||k>.9)return;const u=k/.9;for(let i=0;i<12;i++){const d=i%2?1:-1,v=.4+ruido(i,4)*.6;nevoa(x+d*(larg*.5+larg*v*u),y-ruido(i,6)*12*u,4+7*u*v,cor,.5*(1-u));}}
// feixe de lanterna com poeira flutuando
function feixe(t,x,y,d,comp,abre,cor='#ffe8a0'){const cl=hex(cor),x0=d>0?x:x-comp;for(let b=Math.max(0,(y-abre)*S|0);b<Math.min(H,(y+abre)*S);b++)for(let a=Math.max(0,x0*S|0);a<Math.min(W,(x0+comp)*S);a++){const u=(a/S-x)*d/comp;if(u<=0||u>=1)continue;const e=Math.abs(b/S-y)/(5+abre*.8*u);if(e>=1)continue;const v=Math.floor((1-u*.75)*(1-e*e)*.5*7+B[b&3][a&3]/16)/7,i=(b*W+a)*4;for(let q=0;q<3;q++)buf[i+q]=Math.min(255,buf[i+q]+cl[q]*v*.6);}
  for(let i=0;i<14;i++){const u=.1+.85*ruido(i,2),w=(ruido(i,7)-.5)*abre*u;pt(x+d*u*comp+Math.sin(t*.8+i)*3,y+w+Math.cos(t*.6+i*2)*3,'#fff6d0',.8,.8);}}
// chao molhado: reflete o que esta acima da linha
function molhado(t,linha,forca=.4){const L0=linha*S|0,src=buf.slice();for(let y=L0;y<H;y++){const d=y-L0,sy=L0-1-Math.floor(d*1.5);if(sy<0)break;const on=Math.round(Math.sin((y>>1)*.3+t*2.2)*(1+d*.022)),f=forca*(1-d/(H-L0)*.6);for(let x=0;x<W;x++){const a=(y*W+x)*4,b=(sy*W+Math.max(0,Math.min(W-1,x+on)))*4;for(let q=0;q<3;q++)buf[a+q]+=(src[b+q]-buf[a+q])*f*(q===2?1.05:1);}}}
// tudo que ja foi desenhado vira fundo (nao faz sombra)
function fundoPronto(parede){ids.fill(0);NA_PAREDE=!!parede;}
// sombra suave: o que esta na frente escurece o que esta atras, abaixo e a direita
function oclusao(){const perto=[1,2,3.2,4.6],longe=[3,5.5,8,11],out=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x,id=ids[k],L_=id?perto:longe;if(!id&&!NA_PAREDE)continue;let n=0;for(const q of L_){const a=x-(q*S*.75|0),b=y-(q*S*(id?1:.6)|0);if(a>=0&&b>=0){const j=ids[b*W+a];if(id?j>id+1:j>0)n++;}}out[k]=n/4*(id?.3:.42);}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(!out[k])continue;const a=Math.floor(out[k]*10+B[y&3][x&3]/16)/10,i=k*4;buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a*.75;}}
// correcao de cor: [cor das sombras, cor das luzes, forca]
function corrige(){if(!COR)return;const[a,b,f]=COR,A=hex(a),Z=hex(b);for(let i=0;i<buf.length;i+=4){const l=(buf[i]*.3+buf[i+1]*.59+buf[i+2]*.11)/255;for(let q=0;q<3;q++){let v=buf[i+q];v=l*255+(v-l*255)*1.1;v+=((A[q]-128)*(1-l)*(l*2+.15)+(Z[q]-128)*l)*f;buf[i+q]=v<0?0:v>255?255:v;}}}
const _acab=acabamento;acabamento=function(t){oclusao();_acab(t);corrige();};
// cotovelo por cinematica inversa: ombro, mao, comprimento do osso e lado
function cotovelo(o,m,l,d){const dx=m[0]-o[0],dy=m[1]-o[1],D=Math.hypot(dx,dy)||1,h=Math.sqrt(Math.max(0,l*l-D*D/4)),nx=-dy/D,ny=dx/D,s=(nx*d+.35*ny>=0)?1:-1;return[(o[0]+m[0])/2+nx*h*s,(o[1]+m[1])/2+ny*h*s];}
// sobrancelha com formato: grossa perto do nariz, arco e ponta fina, com fios. (cx,cy) = centro, d = lado (-1/1)
// o: bravo, triste (0..1), sobe (levanta, em unidades), l comprimento, e espessura, claro (cor grisalha)
function sobrancelha(cx,cy,s,d,o={}){const L_=(o.l||27)*s,e=(o.e||3.7)*s,b=+o.bravo||0,tr=+o.triste||0,r=o.claro?P.branco:P.cabelo,x0=cx-d*L_*.47,yb=cy-(o.sobe||0)*s;
  const k=L_/27,y=u=>yb+k*(-(4.6-b*2.6-tr*1.5)*Math.sin(Math.PI*Math.min(1,Math.pow(u,1.25)*.86+.06))+1.6*u*u*u+b*(5.2-10.5*u)+tr*(-5+8.5*u)),g_=u=>e*(u<.1?.36+6.4*u:.14+.86*(1-Math.pow((u-.1)/.9,2.1)));
  forma(Math.min(x0,x0+d*L_)-1,yb-L_*.55,Math.max(x0,x0+d*L_)+1,yb+L_*.45,(a,c_)=>{const u=(a-x0)*d/L_;if(u<0||u>1)return null;const q=(c_-y(u))/g_(u);return Math.abs(q)<=1?[0,q*.55]:null;},r,{base:o.claro?2.2:.9,forca:1.5,contorno:false});
  const esc_=rgb(r[o.claro?1:0]),cl_=rgb(r[o.claro?4:3]),w=Math.max(.34,.34*s);
  for(let i=0;i<11;i++){const u=.03+i*.085,a=x0+d*L_*u,yy=y(u),g1=g_(u);const u2=Math.min(1,u+.13);sobr(a,yy-g1*.7,a+d*L_*.06,yy-g1*1.02,a+d*L_*.13,y(u2)-g_(u2)*(1.22-u*.15),w,w*.6,esc_);if(i%2&&u<.8)sobr(a,yy+g1*.5,a+d*L_*.03,yy,a+d*L_*.08,yy-g1*.45,w*.7,w*.7,cl_);}
  if(b>.6)sobr(x0-d*1.6*s,yb+1*s,x0-d*2.6*s,yb+4*s,x0-d*1.8*s,yb+7*s,.5*s,.4*s,o.ruga||'#7a3c24');}
