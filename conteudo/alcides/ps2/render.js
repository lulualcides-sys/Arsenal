const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:720,height:1280}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
const files={'/':'<body style="margin:0"><script type="importmap">{"imports":{"three":"/three.module.js","three/addons/RoundedBoxGeometry.js":"/rbg.js"}}</script><script type="module" src="/cena.js"></script>',
'/cena.js':fs.readFileSync('cena.js'),'/three.module.js':fs.readFileSync('node_modules/three/build/three.module.js'),'/rbg.js':fs.readFileSync('node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js')};
await p.route('**/*',r=>{const u=new URL(r.request().url()).pathname;files[u]?r.fulfill({body:files[u],contentType:u==='/'?'text/html':'text/javascript'}):r.fulfill({status:404,body:''});});
await p.goto('http://local/');try{await p.waitForFunction('window.pronto',null,{timeout:60000});}catch(e){console.log(errs);process.exit(1)}
const d=JSON.parse(fs.readFileSync('tempos.json'));await p.evaluate(x=>window.init(x),d);
const prova=process.argv[2]==='prova';fs.mkdirSync('q',{recursive:true});
const T=d.t;const ts=prova?[1.0,2.4,T[2][0]+1,T[3][0]+1,T[3][0]+2.8,T[5][0]+1.8]:Array.from({length:Math.round((d.fim+0.3)*30)},(_,i)=>i/30);
for(let i=0;i<ts.length;i++){const u=await p.evaluate(t=>window.render(t),ts[i]);fs.writeFileSync((prova?'q/p':'q/f')+String(i).padStart(4,'0')+'.jpg',Buffer.from(u.split(',')[1],'base64'));}
console.log('ok',ts.length,errs);await b.close();})();
