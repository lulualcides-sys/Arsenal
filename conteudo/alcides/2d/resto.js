const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const d=JSON.parse(fs.readFileSync('tempos.json'));const n=Math.round((d.fim+.3)*30);
for(let ini=0;ini<n;ini+=100){const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});
await p.setContent('<body style="margin:0"></body>');await p.addScriptTag({content:fs.readFileSync('cena.js','utf8')});await p.evaluate(d=>window.init(d,true),d);
for(let i=ini;i<Math.min(n,ini+100);i++){if(fs.existsSync('qb/f'+String(i).padStart(4,'0')+'.jpg'))continue;const u=await p.evaluate(t=>window.render(t),i/30);fs.writeFileSync('qb/f'+String(i).padStart(4,'0')+'.jpg',Buffer.from(u.split(',')[1],'base64'));}await b.close();}
console.log('ok',n);})().catch(e=>{console.log(e.message);process.exit(1)});
