// node render.js <pasta com cena.html, three.min.js, tempos.json> [prova]
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
(async()=>{const D=path.resolve(process.argv[2]),prova=process.argv[3];
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const p=await b.newPage({viewport:{width:720,height:1280}});p.on('pageerror',e=>{console.log(e.message);process.exit(1)});
  await p.goto('file://'+D+'/cena.html');const t=JSON.parse(fs.readFileSync(D+'/tempos.json'));const fim=await p.evaluate(d=>window.init(d),t);
  fs.mkdirSync(D+'/q',{recursive:true});const salva=async(n,s)=>fs.writeFileSync(D+'/q/'+n+'.png',Buffer.from((await p.evaluate(x=>window.render(x),s)).split(',')[1],'base64'));
  if(prova){const s=[.5,t.t[0][1]*.45,t.t[0][1]*.85,t.t[1][0]+.5,t.t[1][0]+(t.t[1][1]-t.t[1][0])*.5,t.t[1][1]-.4];for(let i=0;i<s.length;i++)await salva('p'+i,s[i]);}
  else{const ini=Date.now();for(let i=0;i<Math.floor(fim*24);i++)await salva('f'+String(i).padStart(4,'0'),i/24);console.log('seg',(Date.now()-ini)/1000);}
  console.log('ok',fim);await b.close();})();
