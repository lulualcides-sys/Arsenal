// Teste de regressão: node tools/test.cjs   (requer playwright; sobe seu próprio servidor)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png'};
const srv=http.createServer((q,r)=>{const f=path.join(root,q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',T[path.extname(f)]||'application/octet-stream');r.end(d)})});
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
(async()=>{await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/index.html`;const b=await chromium.launch(),p=await b.newPage({viewport:{width:900,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(url);await p.waitForFunction(()=>window.__ready,null,{timeout:40000});
const r=await p.evaluate(()=>{const R=window.__rpg,S=R.S(),o={};
 o.atkFinite=S.heroes.every(h=>Number.isFinite(h.hp));
 for(let i=0;i<12*600;i++)R.step();
 o.hpFinite=S.heroes.every(h=>Number.isFinite(h.hp)&&Number.isFinite(h.xp));o.kills=S.heroes.reduce((a,h)=>a+h.kills,0)+S.graves.length;o.day=S.day;o.mons=S.mon.filter(m=>m.alive).length;o.guild=S.guild&&S.guild.xp>0;
 S.heroes.forEach(h=>{if(h.alive){h.lvl=18;h.hp=9999}});R.spawnDragon();const d=S.mon.find(m=>m.wb);o.dragonSpawn=!!d;
 for(let i=0;i<8*600&&d&&d.alive;i++)R.step();o.dragonResolved=!d.alive||S.day>0;
 return o});
ok(r.atkFinite,'heróis iniciais com vida finita');ok(r.hpFinite,'vida/xp finitos após 12 dias');ok(r.kills>0,'houve combate (mortes de monstros ou heróis)');ok(r.mons>10,'monstros vivos no mapa');ok(r.guild,'guilda acumula pontos');ok(r.dragonSpawn,'dragão surge');
await b.close();srv.close();ok(errs.length===0,'sem erros de JS'+(errs.length?': '+errs[0]:''));console.log(fails?`\n${fails} falha(s)`:'\ntudo certo');process.exit(fails?1:0)})();
