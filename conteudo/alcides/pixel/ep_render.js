// uso: node ep_render.js episodio.js pasta [prova]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const [ep,dir,modo]=process.argv.slice(2);const b=await chromium.launch(),p=await b.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setContent('<body></body>');await p.evaluate(([e,c])=>{window.ESCALA=e;window.CINEMA=c},[+(process.env.ESCALA||2),!!process.env.CINEMA]);const usa=(fs.readFileSync(path.join(__dirname,ep),'utf8').match(/^\/\/ usa: (.+)$/m)||[,''])[1].split(' ').filter(Boolean);for(const f of ['personagens.js','kit.js','cenarios.js',...usa,ep])await p.addScriptTag({content:fs.readFileSync(path.join(__dirname,f),'utf8')});
const d=JSON.parse(fs.readFileSync(path.join(dir,'tempos.json')));await p.evaluate(d=>window.init(d),d);fs.mkdirSync(path.join(dir,'q'),{recursive:true});
const ts=modo==='prova'?d.t.map(([a,z])=>a+(z-a)*.7):Array.from({length:Math.ceil(d.fim*15)},(_,i)=>i/15);
const[pk,pn]=(process.env.PARTE||'0/1').split('/').map(Number);  // PARTE=k/n: renderiza em paralelo
const so=process.env.CENAS&&new Set(process.env.CENAS.split(',').map(Number));  // CENAS=0,13: refaz so essas cenas
for(let i=0;i<ts.length;i++){if(i%pn!==pk)continue;if(so&&!d.t.some(([a,z],n)=>so.has(n)&&ts[i]>=a-.07&&ts[i]<=z+.07))continue;const u=await p.evaluate(t=>window.render(t),ts[i]);fs.writeFileSync(path.join(dir,'q',(modo==='prova'?'p':'f')+String(i).padStart(4,'0')+'.png'),Buffer.from(u.split(',')[1],'base64'));if(errs.length)break;}
console.log('ok',ts.length,errs.slice(0,3));await b.close();})().catch(e=>{console.log(e.message);process.exit(1)});
