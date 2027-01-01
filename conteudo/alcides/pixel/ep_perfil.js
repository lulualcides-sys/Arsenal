// Foto de perfil do Alcides. Quadrado central (180x180 logico), pensado para o recorte redondo.
window.init=()=>1;
window.render=()=>{const im=g.createImageData(W,H);buf=im.data;ids=new Int32Array(W*H);nid=0;
  tela(0,0,180,320,(x,y,px,py)=>tom(P.roxo,4.2-Math.hypot(x-90,y-145)/42,px,py));
  for(let i=0;i<14;i++){const a=i/14*6.283,x=90+Math.cos(a)*78,y=160+Math.sin(a)*78;if(y<185){elip(x,y,2.6,2.6,P.ouro,{base:4.4,contorno:false});luz(x,y,11,'#9a7020',.5);}}
  alcides(0,0,90,146,1.28,{empe:true,blink:.08,lx:0,ly:0,medo:0,baixa:0,boca:.55});
  acabamento(0);g.putImageData(im,0,0);const c2=document.createElement('canvas');c2.width=c2.height=1080;const q=c2.getContext('2d');q.imageSmoothingEnabled=false;
  q.drawImage(c,0,70*S,180*S,180*S,0,0,1080,1080);return c2.toDataURL('image/png');};
