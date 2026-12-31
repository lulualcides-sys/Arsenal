// Cenas deste roteiro.
let BOCA,LUZ;
window.init=d=>{T=d.t;BOCA=d.boca;LUZ=d.luzes;return d.fim};
// alcas penduradas balancando
function alcas(t,bal){for(const[x,f]of[[36,0],[58,1],[124,2],[146,3]]){const a=Math.sin(t*4.2+f*.7)*5+Math.sin(t*9)*1.5,ex=x+a,ey=72+bal;sobr(x,34+bal,(x+ex)/2,54+bal,ex,ey,1,1,'#3a3350');const q=[];for(let i=0;i<=12;i++){const g2=i/12*Math.PI*2;q.push([ex+Math.cos(g2)*5,ey+6+Math.sin(g2)*6]);}tubo(q,1.8,P.ouro,{contorno:false,base:3});}}
window.render=t=>{const sh=t<T[2][0]?0:t<T[3][0]?1:t<T[5][0]?2:3,k=t-[0,T[2][0],T[3][0],T[5][0]][sh];
  const blink=(t%2.3)<.14?Math.sin((t%2.3)/.14*Math.PI):0,lomba=Math.max(0,Math.sin(t*1.9))**14,bal=Math.round(Math.sin(t*9)*1.2+Math.sin(t*23)*3*lomba);
  const env=BOCA[Math.min(BOCA.length-1,Math.round(t*15))]||0,seg=T.find(([a,b])=>t>=a&&t<b)||[],quem=seg[3],treme=seg[4]||0,jit=treme>.3?Math.round(Math.sin(t*47)*treme*1.8):0;ABRE=quem==='M'?.3+.75*env:1;
  const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  fundo(t,bal);alcas(t,bal);
  if(sh===0||sh===3)motorista(t,quem==='M'?Math.max(0,1.4-(t-T[7][0])*3):k,sh,bal+Math.round(Math.sin(t*5.5)),blink);
  else if(sh===1){for(const[x,i]of[[30,0],[152,1]]){banco(x,170+bal,54);figurante(x,(i?164:166)+bal,i?'careca':'cacheada',{s:i?.92:1,blink:((t+i)%2)<.14?1:0,olhar:Math.min(1,Math.max(0,(k-.5)*2)),vira:Math.round((i?-1:1)*Math.max(0,Math.min(1,(k-.3)*2))*(k<2.2?4:-4))});}
    banco(90,150+bal,104);alcides(t,k,90,142+bal,.82,{blink,lx:.1,ly:Math.min(1,Math.max(0,k-.6)*2),medo:Math.min(1,k*2+treme),baixa:0,tx:jit,boca:quem==='A'?env:0});}
  else{const b=Math.max(0,Math.min(1,(k-2)/.7));banco(90,122+bal,150);alcides(t,k,90,128+bal+Math.round(Math.sin(t*3.1)*1.5),1.25,{boca:quem==='A'?env:0,blink,lx:(1-b)*Math.sin(k*3.4),ly:b,medo:Math.min(1,k/.6),baixa:b,suor:true,tx:jit});}
  for(let i=0;i<22;i++)pt((i*97+t*6*(1+i%3))%180,(i*151+t*4)%320,i%3?'#8a7aa8':'#fff2a8');
  esc();for(const l of LUZ){const u=t-l;if(u>=0&&u<.45&&((u*14)|0)%2===0)for(let i=0;i<buf.length;i+=4){buf[i]*=.28;buf[i+1]*=.28;buf[i+2]*=.4;}}
  g.putImageData(im,0,0);return c.toDataURL('image/png');};
window.pronto=1;
