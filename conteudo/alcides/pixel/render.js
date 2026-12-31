const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setContent('<body></body>');for(const f of ['personagens.js','cena.js'])await p.addScriptTag({content:fs.readFileSync(f,'utf8')});
const d=JSON.parse(fs.readFileSync('tempos.json')),T=d.t;await p.evaluate(d=>window.init(d),d);fs.mkdirSync('q',{recursive:true});
const prova=process.argv[2]==='prova';const ts=prova?[2.4,T[2][0]+1,T[3][0]+2.8,T[5][0]+1.8]:Array.from({length:Math.round((d.fim+.3)*15)},(_,i)=>i/15);
for(let i=0;i<ts.length;i++){const u=await p.evaluate(t=>window.render(t),ts[i]);fs.writeFileSync('q/'+(prova?'p':'f')+String(i).padStart(4,'0')+'.png',Buffer.from(u.split(',')[1],'base64'));}
console.log('ok',ts.length,errs);await b.close();})().catch(e=>{console.log(e.message);process.exit(1)});
