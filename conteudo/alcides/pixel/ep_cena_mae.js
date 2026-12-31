// Cena de teste com direcao de camera: a mae na porta.
let BOCA;
window.init=d=>{T=d.t;BOCA=d.boca;return d.fim};
Object.assign(ELENCO,{mae:{pele:'pele',roupa:'roxo',calca:'roxo',rx:17,ry:19,corpo:18,cab:'coque',cor:'preto',brinco:true,boca:'reta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function lagrima(x,y,u,r){const yy=y+u*r*7;tubo([[x,y],[x,yy]],r*.22,P.azulc,{base:4,contorno:false});elip(x,yy,r*.7,r,P.azulc,{base:4.2,forca:1.4,contorno:false});pt(x-r*.3,yy-r*.5,'#ffffff',r*.35,r*.35);}
function corredor(){tela(0,0,180,320,(x,y,px,py)=>tom(P.roxo,2.4-Math.hypot((x-90)/120,(y-130)/170)*1.6+(((x%20)+20)%20<1?-.5:0),px,py));}
function porta(t){corredor();caixa(34,40,112,282,4,P.ruivo,{base:1.5});caixa(43,49,94,273,2,P.preto,{chato:true,base:2.2});luz(90,120,90,'#8a6420',.55);
  const ch=(k,v)=>{for(let i=0;i<50;i++){const u=(t*v+i*.137)%1;pt(46+(i*37)%88,50+u*260,'#4a68a0',.5,4);}};ch(0,1.3);}
// rosto grande da mae
function maeClose(t,o){corredor();luz(90,130,110,'#6a4a80',.5);figurante(90,176+o.resp,'mae',{s:3.1,empe:true,triste:o.triste,tempo:t,blink:o.blink,olhar:o.olhar||0,fala:o.fala||0,maos:[[62,330],[118,330]]});}
const olhoMae=(t,resp)=>{const s=3.1,hy=176+resp,x=ELENCO.mae.rx*s*.42;return[[90-x,hy-2*s],[90+x,hy-2*s]];};
const SHOTS=[
(t,k,d)=>{porta(t);const e=suave(k/1.2);figurante(90,150,'mae',{s:1.25,empe:true,triste:1,tempo:t,maos:[[68,214],[112,214]],blink:(t%2.2)<.14?1:0});elip(90,222,32,9,P.branco,{base:3.8});elip(90,217,20,6,P.ouro,{base:2.6});elip(80,215,7,3,P.verde);
  for(let i=0;i<4;i++){const v=(t*.6+i/4)%1;pt(78+i*8+Math.sin(v*7+i)*3,208-v*30,'#d2d0de',1.2,1.2);}
  if(k>1.6){const[a,b]=[90-9,150-2];lagrima(a,b+6,(t*.5)%1,1.6);}
  const p=(1-e);for(let i=0;i<buf.length;i+=4){buf[i]*=1-p*.95;buf[i+1]*=1-p*.95;buf[i+2]*=1-p*.95;}return[90,150,1+.28*suave(k/d)];},
(t,k,d)=>{const resp=Math.round(Math.sin(t*5)*1.2);maeClose(t,{resp,triste:.9,blink:(k%1.9)<.16?1:0,fala:0});for(const[i,[x,y]]of olhoMae(t,resp).entries()){pt(x-6,y-7,'#ffffff',3,3);lagrima(x+(i?3:-3),y+12,suave((k-.3-i*.7)/1.6),3.4);}return[90,170,1.05+.18*suave(k/d)];},
(t,k,d)=>{corredor();const ri=suave(k/.5),m=BOCA[Math.round(t*15)]||0;alcides(t,k,90,150,2.15,{empe:true,blink:(t%1.6)<.13?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0,maos:[[46,330-8],[150,262-Math.round(ri*34)]]});
  // sorriso educado de quem nao faz ideia
  const hy=150;elip(90,hy+66,23,4+ri*7+m*7,P.boca);pt(70,hy+62,'#fff6dc',40,4+ri*2);for(let x=75;x<108;x+=7)pt(x,hy+62,'#c9b99a',1,5);return[90,165,1+.1*suave(k/d)];},
(t,k,d)=>{const cai=Math.max(0,k-.55),lento=cai*cai*150;if(k<.55){maeClose(t,{resp:0,triste:.35,blink:0,olhar:0});return[90,150,1.35];}
  corredor();caixa(-4,268,188,60,2,P.ruivo,{base:1.4});figurante(90,96,'mae',{s:1.35,empe:true,triste:1,tempo:t,maos:[[64,152],[116,152]]});const py=Math.min(268,168+lento),gira=Math.min(1,cai)*14;
  if(py<268){tubo([[58,py-gira*.5],[122,py+gira*.5]],[5,5],P.branco,{base:3.8});elip(90,py-8,20,7,P.ouro,{base:2.6});return[90,200,1.12];}
  const q=Math.min(1,(cai-.82)*3);for(let i=0;i<9;i++){const a=i/9*Math.PI,r=20+q*52;forma(90+Math.cos(a)*r-9,268-Math.sin(a)*q*26-6,90+Math.cos(a)*r+9,268-Math.sin(a)*q*26+6,(x,y)=>Math.abs(x-(90+Math.cos(a)*r))+Math.abs(y-(268-Math.sin(a)*q*26))*1.6<8?[0,-.4]:null,P.branco,{base:3.8});}
  for(let i=0;i<40;i++)pt(90+Math.sin(i*7.3)*q*70,262+Math.sin(i*3.1)*8,'#f4b526',2.5,2);const tr=q<.5?Math.sin(t*80)*4:0;return[90+tr,200+tr,1.18];},
(t,k,d)=>{const resp=0;maeClose(t,{resp,triste:1,blink:(k>2.2&&k<2.5)?1:0,fala:0});const[e1,e2]=olhoMae(t,resp);for(const[x,y]of[e1,e2]){pt(x-7,y-7,'#ffffff',4,4);pt(x+3,y+3,'#d8f6ff',2,2);}lagrima(e1[0]-4,e1[1]+12,suave((k-.4)/2.2),4.2);
  const fim=suave((k-3.2)/.8);for(let i=0;i<buf.length;i+=4){buf[i]*=1-fim;buf[i+1]*=1-fim;buf[i+2]*=1-fim;}return[90,176+resp-4,1.25+.55*suave(k/3)];}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
