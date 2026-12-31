const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setContent('<body style="margin:0"></body>');await p.addScriptTag({content:fs.readFileSync('cena.js','utf8')});
const d=JSON.parse(fs.readFileSync('tempos.json')),T=d.t;const prova=process.argv[2]==='prova';
for(const [nome,m] of [['a',false],['b',true]]){await p.evaluate(([d,m])=>window.init(d,m),[d,m]);fs.mkdirSync('q'+nome,{recursive:true});
const ts=prova?[2.4,T[2][0]+1,T[3][0]+2.8,T[5][0]+1.8]:Array.from({length:Math.round((d.fim+.3)*30)},(_,i)=>i/30);
for(let i=0;i<ts.length;i++){const u=await p.evaluate(t=>window.render(t),ts[i]);fs.writeFileSync('q'+nome+'/f'+String(i).padStart(4,'0')+'.jpg',Buffer.from(u.split(',')[1],'base64'));}}
console.log('ok',errs);await b.close();})().catch(e=>{console.log(e.message);process.exit(1)});
