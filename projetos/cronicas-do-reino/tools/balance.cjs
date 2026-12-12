// Relatório de balanceamento: node tools/balance.cjs [jogos=6] [dias=60] [dificuldade 0|1|2]
// Roda N reinos (um navegador por reino) e resume nível, mortes e chefes a cada 20 dias.
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),MT={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(root,q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':MT[path.extname(f)]||'application/octet-stream'});r.end(d)})});
(async()=>{const N=+process.argv[2]||6,D=+process.argv[3]||60,DF=process.argv[4];await new Promise(r=>srv.listen(0,r));const port=srv.address().port,rows=[];
for(let k=0;k<N;k++){const b=await chromium.launch();const p=await b.newPage();await p.goto(`http://localhost:${port}/index.html`);await p.waitForFunction(()=>window.__ready,null,{timeout:30000});
rows.push(await p.evaluate(([D,DF])=>{const R=window.__rpg,S=R.S();if(DF!==undefined&&DF!==null)S.diff=+DF;const o={};for(let d=1;d<=D;d++){for(let i=0;i<600;i++)R.step();if(d%20==0){const l=S.heroes.filter(h=>h.alive).map(h=>h.lvl);o['d'+d]={top:Math.max(0,...l),avg:l.length?+(l.reduce((a,b)=>a+b)/l.length).toFixed(1):0,alive:l.length,graves:S.graves.length,chefes:S.bossKills||0,dragoes:S.dragonsKilled||0}}}return o},[D,DF===undefined?null:DF]));await b.close()}
console.log('dia   nível topo   nível médio   vivos   mortes   chefes   dragões');
for(const k of Object.keys(rows[0])){const t=rows.map(r=>r[k]),mm=f=>{const v=t.map(f);return Math.min(...v)+'–'+Math.max(...v)};console.log(k.padEnd(6),mm(x=>x.top).padEnd(12),mm(x=>x.avg).padEnd(13),mm(x=>x.alive).padEnd(7),mm(x=>x.graves).padEnd(8),mm(x=>x.chefes).padEnd(8),mm(x=>x.dragoes))}
srv.close()})();
