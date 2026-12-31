// Cenas deste roteiro.
window.init=d=>{T=d.t;return d.fim};
window.render=t=>{const sh=t<T[2][0]?0:t<T[3][0]?1:t<T[5][0]?2:3,k=t-[0,T[2][0],T[3][0],T[5][0]][sh];
  const blink=(t%2.3)<.14?Math.sin((t%2.3)/.14*Math.PI):0,bal=Math.round(Math.sin(t*9)*1.2);
  const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  fundo(t,bal);
  if(sh===0||sh===3)motorista(t,k,sh,bal,blink);
  else if(sh===1){for(const[x,i]of[[30,0],[152,1]]){banco(x,170+bal,54);figurante(x,(i?164:166)+bal,i?'careca':'cacheada',{s:i?.92:1,blink:((t+i)%2)<.14?1:0,olhar:Math.min(1,Math.max(0,(k-.5)*2))});}
    banco(90,150+bal,104);alcides(t,k,90,142+bal,.82,{blink,lx:.1,ly:Math.min(1,Math.max(0,k-.6)*2),medo:Math.min(1,k*2),baixa:0});}
  else{const b=Math.max(0,Math.min(1,(k-2)/.7));banco(90,122+bal,150);alcides(t,k,90,128+bal,1.25,{blink,lx:(1-b)*Math.sin(k*3.4),ly:b,medo:Math.min(1,k/.6),baixa:b,suor:true,tx:k>2.6?Math.round(Math.sin(t*55)):0});}
  for(let i=0;i<22;i++)pt((i*97+t*6*(1+i%3))%180,(i*151+t*4)%320,i%3?'#8a7aa8':'#fff2a8');
  esc();g.putImageData(im,0,0);return c.toDataURL('image/png');};
window.pronto=1;
