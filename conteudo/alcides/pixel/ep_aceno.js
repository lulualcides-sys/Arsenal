// Comedia de vergonha: o aceno.
let BOCA;
window.init=d=>{T=d.t;BOCA=d.boca;return d.fim};
Object.assign(ELENCO,{
 homem:{pele:'clara',roupa:'verde',calca:'jeans',rx:17,ry:20,corpo:19,cab:'lado',cor:'ruivo',bigode:true,boca:'reta'},
 moca:{pele:'pele',roupa:'rosa',calca:'jeans',rx:15,ry:19,corpo:14,cab:'cachos',cor:'preto',brinco:true,boca:'reta'},
 chofer:{pele:'escura',roupa:'azulc',calca:'preto',rx:18,ry:20,corpo:21,cab:'quepe',cor:'farda',bigode:true,boca:'reta'},
 dona:{pele:'velho',roupa:'roxo',calca:'roxo',rx:17,ry:18,corpo:19,baixo:6,cab:'coque',cor:'branco',oculos:true,boca:'reta'},
 lurdes:{pele:'escura',roupa:'laranja',calca:'preto',rx:18,ry:19,corpo:21,baixo:6,cab:'cachos',cor:'branco',brinco:true,boca:'reta'},
 cida:{pele:'clara',roupa:'vermelho',calca:'roxo',rx:16,ry:18,corpo:18,baixo:6,cab:'coque',cor:'ruivo',oculos:true,boca:'reta'},
 mae:{pele:'pele',roupa:'roxo',calca:'roxo',rx:17,ry:19,corpo:18,cab:'coque',cor:'preto',brinco:true,boca:'reta'}});
const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
const suave=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
const vai=(a,b,u)=>a+(b-a)*u;
function escurece(a){for(let i=0;i<buf.length;i+=4){buf[i]*=1-a;buf[i+1]*=1-a;buf[i+2]*=1-a;}}
function lagrima(x,y,u,r){const yy=y+u*r*9;tubo([[x,y],[x,yy]],r*.25,P.azulc,{base:4,contorno:false});elip(x,yy,r*.7,r,P.azulc,{base:4.2,forca:1.4,contorno:false});}
function chora(t,nome,x,y,s){const c=ELENCO[nome],hy=y+((c.baixo||0)-(c.alto||0))*s;for(const d of [-1,1])lagrima(x+d*c.rx*.42*s,hy+2.6*s,(t*.9+(d>0?.5:0))%1,1.5*s);}
function gente(t,nome,x,y,s,o={},riso){figurante(x,y,nome,Object.assign({s,empe:true,blink:((t+x*.09)%2.8)<.13?1:0,tempo:t,semBoca:!!riso},o));if(riso){const c=ELENCO[nome];sorriso(x,y+((c.baixo||0)-(c.alto||0)+14)*s,riso[0]*s,riso[1]*s,s*.62);}}
// pe do chao -> y do boneco
const chaoG=(pe,s)=>pe-130*s, chaoA=(pe,s)=>pe-210*s;
// Alcides: braco direito levantado por padrao (o aceno)
// Alcides 18% menor que o pedido, com os pes no mesmo lugar (as maos pedidas acompanham)
function al(t,x,y,s,o={}){const pe=y+210*s,s2=s*.82,y2=pe-210*s2,m=p=>p&&[x+(p[0]-x)*.82,pe+(p[1]-pe)*.82];
  const balanca=o.acena?Math.sin(t*10)*7*s2:0,esq=m(o.esq)||[x-52*s2,y2+132*s2],dir=m(o.dir)||[x+64*s2+balanca,y2-14*s2+Math.abs(balanca)*.4];
  alcides(t,t,x,y2,s2,Object.assign({empe:true,blink:(t%2.3)<.13?1:0,lx:0,ly:0,medo:0,baixa:0,boca:0},o,{maos:[esq,dir]}));
  if(o.riso)sorriso(x,y2+31*s2,11*s2,6*s2,s2);return{esq,dir,y:y2,s:s2};}
// ---- cenarios ----
const LOJAS=[[P.vermelho,-6],[P.azulc,56],[P.mostarda,118]];
function rua(t){tela(0,0,180,130,(x,y,px,py)=>{const c=['#2a5a9a','#3a78b8','#5a9ad0','#86bce0','#b8dcee'].map(hex);return c[Math.max(0,Math.min(4,Math.floor(y/28+(B[py&3][px&3]/16-.5))))];});
  for(const[x,y]of[[22,34],[116,22],[160,60]]){const xx=(x+t*3)%220-20;for(const[a,b,r]of[[0,0,11],[11,3,8],[-11,3,8]])elip(xx+a,y+b,r,r*.62,P.branco,{base:4.3,contorno:false});}
  for(const[r,x]of LOJAS){caixa(x,92,66,160,3,r,{base:2.6});caixa(x-2,88,70,8,2,P.branco,{base:3});
    for(const jx of [x+9,x+39])for(const jy of [104,136]){caixa(jx-2,jy-2,20,24,2,P.branco,{base:3.2});caixa(jx,jy,16,20,1,P.azulc,{base:2,chato:true});pt(jx+7,jy,'#d2d0de',2,20);}
    for(let i=0;i<8;i++)caixa(x+3+i*7.5,174,8,12,3,i%2?P.branco:P.vermelho,{base:3.2});
    caixa(x+8,196,24,56,2,P.ruivo,{base:2});caixa(x+36,200,24,30,2,P.azulc,{base:2.6,chato:true});}
  caixa(57,188,62,11,2,P.branco,{base:3.6,chato:true});texto(88,194,'PÃO FRANCÊS 6,7','#5a1e0a',6);
  tela(0,250,180,320,(x,y,px,py)=>{if(y>302){const f=((x+6)%34)<18&&y>309&&y<313;return f?hex('#f4e8a0'):tom(P.preto,3+ruido(px,py)*.6,px,py);}
    const lin=Math.floor((y-250)/13),u=((x+(lin%2)*13)%26+26)%26;let l=2.6+ruido(Math.floor(x/26),lin)*.6;if(u<.8||((y-250)%13)<.8)l=1.4;return tom(P.velho,l,px,py);});
  caixa(-6,299,192,5,2,P.branco,{base:2.4});}
function postinho(x){caixa(x-2,196,4,104,1,P.velho,{base:2.4});caixa(x-6,296,12,6,2,P.velho,{base:2});elip(x,192,8,8,P.ouro,{base:4});luz(x,192,20,'#806020',.4);}
function banca(x){caixa(x,226,40,72,3,P.verde,{base:2.6});caixa(x-4,218,48,12,3,P.verde,{base:3.4});caixa(x+4,236,32,22,1,P.branco,{base:3.8,chato:true});texto(x+20,242,'CAPIVARA','#12080c',5.5);texto(x+20,250,'LIDERA','#90181c',5.5);
  for(let i=0;i<3;i++)caixa(x+5+i*11,264,9,14,1,[P.rosa,P.azulc,P.ouro][i],{base:3,chato:true});}
function roda(t,x,y,r,gira){elip(x,y,r,r,P.preto,{base:2.6});elip(x,y,r*.46,r*.46,P.velho,{base:3.6});const a=gira?t*9:0;pt(x+Math.cos(a)*r*.3-1,y+Math.sin(a)*r*.3-1,'#12080c',2,2);}
// onibus visto de lado; x = lado esquerdo. janelas: funcao que desenha quem esta dentro
function onibus(t,x,o={}){const y=o.y??110,anda=o.anda;sombra(x+90,y+190,100,9);caixa(x,y,180,170,16,P.mostarda,{base:3});caixa(x,y+112,180,14,3,P.vermelho,{base:3});
  caixa(x+34,y+8,112,19,3,P.preto,{base:2,chato:true});texto(x+90,y+18,o.letreiro||'DESTINO: HEXA 2030','#ffd35a',7);
  for(let i=0;i<3;i++){const jx=x+10+i*40;caixa(jx-2,y+34,36,62,4,P.branco,{base:3});caixa(jx,y+36,32,58,3,P.azulc,{base:1.6,chato:true});if(o.janela)o.janela(i,jx+16,y+70);caixa(jx-2,y+90,36,7,2,P.branco,{base:3.2});}
  if(o.porta){caixa(x+132,y+34,40,132,4,P.preto,{base:2.2,chato:true});o.porta(x+152,y+34);caixa(x+130,y+30,44,6,2,P.branco,{base:3});}
  else{caixa(x+134,y+34,34,62,4,P.branco,{base:3});caixa(x+136,y+36,30,58,3,P.azulc,{base:1.8,chato:true});}
  roda(t,x+34,y+172,18,anda);roda(t,x+(o.porta?108:146),y+172,18,anda);elip(x+4,y+142,4,7,P.ouro,{base:4.4});}
function cabeca(x,y,pele,cor,olhar=0){elip(x,y-12,8,7,cor,{base:2.8});elip(x,y,12,13,pele,{base:3});for(const d of [-1,1]){olho(x+d*4.6,y-1,3,3,0,0,olhar,P.cabelo);}sobr(x-4,y+7,x,y+9,x+4,y+7,.6,.6,'#3a0a16');}
function flor(x,y){caixa(x-11,y-6,22,9,4,P.rosa,{base:3});for(const d of [-6,0,6])elip(x+d,y-7,2.4,2.4,P.ouro,{base:4});}
function banco2(x,y,w){caixa(x-w/2,y,w,320-y,12,P.azulc,{base:2.2});caixa(x-w/2+5,y+6,w-10,26,8,P.azulc,{base:3});caixa(x-w/2+10,y-3,w-20,7,3,P.branco,{base:3.4});}
function interior(t){tela(0,0,180,320,(x,y,px,py)=>tom(P.mostarda,1.6-Math.hypot((x-90)/200,(y-90)/300),px,py));
  for(let i=0;i<3;i++){const x=6+i*58;caixa(x,64,52,66,8,P.branco,{base:3});const cor=['#5a9ad0','#86bce0','#b8dcee'].map(hex);tela(x+4,68,x+48,126,(a,b,px,py)=>cor[Math.max(0,Math.min(2,Math.floor((b-68)/20)))]);
    for(let j=0;j<3;j++){const u=((t*70+j*30+i*17)%60);pt(x+46-u*.75,104+j*4,'#26643c',7,16);}}
  caixa(-6,30,192,12,3,P.velho,{base:3});for(let i=0;i<6;i++){caixa(12+i*30,20,18,11,3,[P.vermelho,P.verde,P.roxo][i%3],{base:3});}luz(90,0,140,'#604828',.4);}
function orelhao(x,y){caixa(x-3,y,6,90,1,P.velho,{base:2.4});forma(x-27,y-54,x+27,y+4,(px,py)=>{const u=(px-x)/26,v=(py-y+24)/30;return u*u+v*v<=1?[u,v]:null;},P.laranja,{base:3});
  elip(x,y-20,16,20,P.preto,{base:2});caixa(x-9,y-26,18,24,3,P.velho,{base:2.8});tubo([[x-6,y-2],[x-13,y+14],[x-7,y+26]],1,P.preto);caixa(x-12,y+26,9,5,2,P.preto,{base:3});sobr(x-20,y-40,x-6,y-30,x+4,y-44,.5,.5,'#2a0c04');}
function praca(t){rua(t);for(const x of [16,168]){caixa(x-4,230,8,70,2,P.ruivo,{base:2});for(const[a,b,r]of[[0,-6,20],[-12,6,15],[12,6,15]])elip(x+a,224+b,r,r*.85,P.verde,{base:2.8});}}
const flash=(t,x,y,f)=>{if(((t*1.3+f)%1)<.09)luz(x,y,30,'#ffffff',.9);};
function camera(x,y){caixa(x-9,y-8,18,12,2,P.preto,{base:3});elip(x,y-2,3.6,3.6,P.azulc,{base:4});pt(x+4,y-7,'#ffffff',2,2);}
function polegar(h,s){const[x,y]=h;tubo([[x+5*s,y+4*s],[x-1*s,y],[x-7*s,y-3*s]],[4*s,3.4*s,2.6*s],P.velho);}
const SHOTS=[
(t,k,d)=>{rua(t);const s=.74,H=chaoG(294,1);gente(t,'moca',148,chaoG(292,.85),.85,{maos:[[136,251],[160,251]]},[8,3]);
  gente(t,'homem',36,H,1,{maos:[[18,238],[62+Math.sin(t*10)*6,118]]},[10,7]);
  al(t,97,chaoA(298,s),s,{lx:-1,riso:true,semBoca:true,acena:k>d*.45,dir:k>d*.45?undefined:[125,262]});return[90,190,1+.07*suave(k/d)];},
(t,k,d)=>{rua(t);const s=.74,u=suave(k/(d*.55)),mx=vai(148,68,u),pula=Math.round(Math.abs(Math.sin(t*11))*6*(u<1?1:0));
  gente(t,'homem',36,chaoG(294,1),1,{maos:u<.95?[[14,170],[64,170]]:[[18,238],[64,196]]},[10,7]);gente(t,'moca',mx,chaoG(290,.85)-pula,.85,{maos:u<.95?[[mx-24,188],[mx+14,240]]:[[mx-30,204],[mx+14,240]]},[8,6]);
  al(t,118,chaoA(298,s),s,{lx:-1,medo:k>d*.5?1:0,riso:k<d*.5,semBoca:k<d*.5});return[90,190,1+.07*suave(k/d)];},
(t,k,d)=>{rua(t);const tr=Math.sin(t*38)*(k>d*.4?1:0);al(t,80,118,1.15,{tx:tr,medo:1,suor:true,lx:k>d*.6?Math.sin(t*3):-1,esq:[34,262],dir:[152,96+Math.sin(t*22)*1.5]});return[90,178,1+.08*suave(k/d)];},
(t,k,d)=>{rua(t);const u=suave(k/(d*.7)),bx=vai(190,6,u);onibus(t,bx,{anda:u<1,janela:(i,x,y)=>{cabeca(x,y,i%2?P.escura:P.velho,i===1?P.ruivo:P.branco,-1);}});
  al(t,40,chaoA(310,.7),.7,{medo:1,lx:1,suor:true});if(u>.9&&k<d*.85){for(let i=0;i<3;i++)elip(176-i*7,288-i*4,5+i*2,4+i,P.branco,{base:3.6,contorno:false});}return[90,190,1.02];},
(t,k,d)=>{rua(t);const passo=suave((k-d*.6)/(d*.35));onibus(t,2,{y:104,janela:(i,x,y)=>{cabeca(x,y,i%2?P.escura:P.clara,i?P.branco:P.ruivo,-1);},porta:(x,y)=>{gente(t,'chofer',x,y+30,.72,{maos:[[x-13,y+92],[x+13,y+92]]});}});
  const ax=vai(40,104,passo),sobe=Math.round(Math.abs(Math.sin(passo*9))*4*(passo<1?1:0));al(t,ax,chaoA(310,.68)-sobe,.68,{medo:1,lx:1,suor:true});return[90,190,1+.05*suave(k/d)];},
(t,k,d)=>{interior(t);const pulinho=i=>Math.round(Math.abs(Math.sin(t*6+i))*2);
  [['dona',28,134],['lurdes',90,104],['cida',152,134]].forEach(([n,x,y],i)=>{gente(t,n,x,y-pulinho(i),.86,{olhar:0,maos:[n==='cida'?[136,170]:[x-14,y+58],[x+14,y+58]]},k>d*.7?[9,6]:null);});
  banco2(28,196,52);banco2(90,170,54);banco2(152,196,52);tubo([[136,174],[136,154]],1.4,P.velho,{base:3.6});elip(136,150,6.5,7,P.vermelho,{base:3.6});pt(133,142,'#3c8650',6,2.5);pt(133,147,'#ffb0a0',2,2);polegar([136,170],.8);
  const fala=k>d*.65;al(t,90,182,.72,{medo:fala?0:1,suor:!fala,riso:fala,semBoca:fala,lx:fala?0:Math.sin(t*4),esq:[56,268],dir:[136,190]});return[90,184,1+.08*suave(k/d)];},
(t,k,d)=>{praca(t);orelhao(40,206);const s=.64,ax=100,ay=chaoA(298,s);al(t,ax,ay,s,{riso:true,semBoca:true,esq:[66,212],dir:[136,142]});
  gente(t,'dona',144,chaoG(306,.72),.72,{olhar:0,maos:[[132,252],[152,252]]},[9,4]);camera(142,250);polegar([132,252],.8);polegar([152,252],.8);flash(t,142,248,0);return[90,190,1+.07*suave(k/d)];},
(t,k,d)=>{praca(t);const chorou=k>d*.45;gente(t,'dona',48,chaoG(300,1.08),1.08,{maos:[[32,238],[64,236]]},[9,3]);
  caixa(38,222,22,28,2,P.branco,{base:3.8,chato:true});for(let i=0;i<4;i++)pt(42,228+i*5,'#3a3658',14*Math.min(1,k/d*4-i>0?k/d*4-i:0),1);polegar([32,238],1);tubo([[64,236],[55+Math.sin(t*14)*3,229]],1.6,P.azulc,{base:3});polegar([64,236],1);
  gente(t,'lurdes',132,chaoG(300,1.08),1.08,{triste:chorou?1:0,maos:[[110,240],[154,240]]});if(chorou)chora(t,'lurdes',132,chaoG(300,1.08),1.08);return[90,194,1+.1*suave(k/d)];},
(t,k,d)=>{praca(t);[['cida',152,276,.56],['lurdes',128,284,.6],['dona',28,284,.6]].forEach(([n,x,pe,s],i)=>{const y=chaoG(pe,s)-Math.round(Math.abs(Math.sin(t*7+i*2))*4);gente(t,n,x,y,s,{maos:[[x-15,y+4],[x+15,y+54]]},[10,7]);});
  const ax=86,h=al(t,ax,chaoA(304,.72),.72,{riso:true,semBoca:true,acena:true,esq:[44,222]}),[mx,my]=h.esq,y=h.y,q=h.s;
  tubo([[mx,my+4],[mx,my-52]],1.6,P.ruivo,{base:3});caixa(mx,my-52,22,14,2,P.vermelho,{base:3.4});polegar(h.esq,1);
  sobr(ax-9*q,y+54*q,ax,y+86*q,ax+9*q,y+54*q,.6,.6,'#c42a26');caixa(ax-9,y+84*q,18,13,2,P.branco,{base:4,chato:true});texto(ax,y+84*q+7,'GUIA','#12080c',5.5);return[90,188,1+.08*suave(k/d)];},
(t,k,d)=>{quarto(t);const ax=62,h=al(t,ax,chaoA(300,.74),.74,{medo:1,lx:1,suor:true}),q=h.s,dir=h.dir,cot=[(ax+56*q+dir[0])/2+8*1,(h.y+92*q+dir[1])/2+10*q];
  tubo([[cot[0]*.6+dir[0]*.4,cot[1]*.6+dir[1]*.4],[cot[0]*.16+dir[0]*.84,cot[1]*.16+dir[1]*.84]],10*q,P.branco,{base:3.6});
  gente(t,'mae',138,chaoG(298,1),1,{brava:k>d*.5,maos:[[122,232],[154,232]]});return[90,186,1+.07*suave(k/d)];},
(t,k,d)=>{rua(t);postinho(100);gente(t,'homem',146,chaoG(290,.8),.8,{maos:[[132,240],[162,240]]},k>d*.6?[10,5]:null);
  const s=.74;al(t,42,chaoA(298,s),s,{lx:1,medo:0,esq:[18,262],dir:[70,262],baixa:k<d*.5?0:0});return[90,190,1+.09*suave(k/d)];},
(t,k,d)=>{rua(t);postinho(100);const volta=k>d*.45;gente(t,'homem',144,chaoG(290,.85),.85,{maos:[[130,238],volta?[162+Math.sin(t*10)*4,140]:[158,238]]},volta?[10,7]:[10,3]);
  const s=.74;al(t,42,chaoA(298,s),s,{lx:1,riso:true,semBoca:true,acena:true,esq:[18,262]});return[90,190,1+.09*suave(k/d)];},
(t,k,d)=>{rua(t);const vira=k>d*.35;gente(t,'moca',31,chaoG(292,.82),.82,{maos:[[18,246],[44,246]]},[8,3]);
  gente(t,'homem',140,chaoG(292,.95),.95,{triste:vira?.6:0,maos:[[124,244],[164+(vira?Math.sin(t*30):0),134]],olhar:0},vira?null:[10,7]);
  if(vira){for(let i=0;i<3;i++){const u=(t*.8+i*.33)%1;lagrima(122+i*17,160+u*6,0,1.6);}}
  al(t,84,chaoA(300,.72),.72,{lx:vira?-1:1,ly:0,riso:true,semBoca:true,acena:true,dir:[112+Math.sin(t*10)*5,136],esq:[58,262]});return[90,190,1+.1*suave(k/d)];},
(t,k,d)=>{rua(t);const u=suave((k-d*.35)/(d*.65)),bx=vai(0,-70,u);onibus(t,bx,{y:104,anda:true,letreiro:'DESTINO: ARGENTINA',janela:(i,x,y)=>{if(i===2){caixa(x-11,y+6,22,20,6,P.verde,{base:3});cabeca(x-2,y-4,P.clara,P.ruivo,0);sobr(x-9,y+2,x-2,y-1,x+5,y+2,1.6,1.6,'#5a1e0a');
        tubo([[x+6,y+18],[x+13,y+4],[x+11,y-14]],[4,3.4,2.6],P.verde,{base:3});elip(x+11,y-18,4.6,4.6,P.clara,{base:3.4});for(const a of [-3,0,3])tubo([[x+11+a*.6,y-20],[x+11+a,y-28]],1.3,P.clara,{base:3.4});}else cabeca(x,y,i?P.escura:P.velho,P.branco,1);}});
  al(t,134,chaoA(312,.56),.56,{lx:-1,riso:true,semBoca:true,acena:true,esq:[110,268]});return[90,190,1+.04*suave(k/d)];}];
window.render=t=>{let i=0;for(let j=0;j<T.length;j++)if(t>=T[j][0])i=j;const k=t-T[i][0],d=T[i][1]-T[i][0];const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  const[cx,cy,z]=SHOTS[i](t,k,d);acabamento(t);esc();if(i===T.length-1)escurece(suave((k-d+.6)/.55));if(k<.1)escurece(.4);g.putImageData(im,0,0);
  const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*S-w/2)),y=Math.max(0,Math.min(H-h,cy*S-h/2));g2.clearRect(0,0,W,H);g2.drawImage(c,x,y,w,h,0,0,W,H);return c2.toDataURL('image/png');};
