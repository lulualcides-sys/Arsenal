{
const $=id=>document.getElementById(id);
const W=128,H=98,IH=49,HW=H+IH,DAY=600,KEY='cronicas-do-reino-v10';
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0],cl=(v,a,b)=>v<a?a:v>b?b:v;
const OPT=(()=>{try{return JSON.parse(localStorage.getItem('cdr-opt')||'{}')}catch(e){return{}}})();
function applyOpt(){document.body.classList.toggle('cb',!!OPT.cb);document.body.classList.toggle('big',!!OPT.big)}
const CBM={'#7ddc8f':'#4aa8ff','#e0605a':'#ff9a2a','#ff7a6a':'#ffb347','#ffb347':'#ffd24a'};
const dist=(a,b)=>(a.z||0)!==(b.z||0)?1e3:Math.hypot(a.x-b.x,a.y-b.y);
const VIL={x:64,y:49,r:9},GV={x:56.6,y:55.6};
const CAMPS=[
 {id:'floresta',n:'a Floresta Sombria',x:49,y:59,lv:1,kinds:['goblin','goblin','goblin_arq','goblin_xama','lobo','bandido'],boss:'bandido',cnt:6},
 {id:'bandidos',n:'o Esconderijo dos Bandidos',x:66,y:35.5,lv:2,kinds:['bandido','bandido','bandido_arq','lobo','assassino','goblin_chefe'],boss:'bandido',cnt:5},
 {id:'pantano',n:'o Pântano dos Orcs',x:82,y:56,lv:3,kinds:['goblin','orc','orc_arq','orc_xama','lagarto','lagarto','bruxa','orc_berserker'],boss:'orc_chefe',cnt:6},
 {id:'castelo',n:'o Castelo Sombrio',x:82,y:39,lv:4,kinds:['orc','esqueleto','esqueleto_arq','esqueleto_mago','cultista','zumbi','esqueleto_guerreiro','orc_berserker'],boss:'orc_chefe',cnt:5},
 {id:'caverna',n:'a Caverna dos Goblins',x:27,y:52,t:'cave',lv:4,kinds:['goblin','goblin_arq','goblin_xama','lobo','lobo_negro'],boss:'troll',cnt:5},
 {id:'cripta',n:'a Cripta Antiga',x:30,y:28,t:'dungeon',lv:5,kinds:['esqueleto','esqueleto','esqueleto_arq','esqueleto_mago','zumbi','zumbi_armado','esqueleto_guerreiro','necromante'],boss:'esqueleto_chefe',cnt:5},
 {id:'masmorra',n:'a Masmorra Perdida',x:62,y:24,t:'dungeon',lv:6,kinds:['esqueleto_arq','esqueleto_mago','zumbi_armado','cultista','cavaleiro_negro','necromante','esqueleto_guerreiro'],boss:'esqueleto_chefe',cnt:5},
 {id:'mina',n:'a Mina Abandonada',x:33,y:72,t:'cave',lv:6,kinds:['esqueleto','zumbi','troll','ogro','lagarto'],boss:'ogro',cnt:5},
 {id:'ninho',n:'o Ninho dos Lagartos',x:58,y:88,t:'cave',lv:7,kinds:['lagarto','lagarto','orc','orc_xama','troll_verde'],boss:'lagarto_chefe',cnt:5},
 {id:'toca',n:'a Toca dos Lobos Negros',x:12,y:86,t:'cave',lv:7,kinds:['lobo','lobo_negro','lobo_negro','lobisomem','bandido_arq'],boss:'lobisomem',cnt:5},
 {id:'gruta',n:'a Gruta das Sombras',x:102,y:54,t:'cave',lv:8,kinds:['lobo_negro','lagarto','ogro','orc_xama','assassino','orc_berserker','bruxa'],boss:'orc_chefe',cnt:5},
 {id:'geleira',n:'a Geleira Eterna',x:88,y:8,t:'cave',lv:9,kinds:['lobo_branco','lobo_branco','zumbi_gelo','troll_gelo'],boss:'troll_gelo',cnt:5},
 {id:'catacumbas',n:'as Catacumbas',x:100,y:27,t:'dungeon',lv:9,kinds:['cultista','esqueleto_mago','zumbi_armado','cavaleiro_negro','minotauro','necromante','bruxa'],boss:'cavaleiro_negro',cnt:5},
 {id:'tumulo',n:'o Túmulo Real',x:14,y:12,t:'dungeon',lv:10,kinds:['esqueleto_arq','esqueleto_mago','zumbi_armado','cavaleiro_negro','cultista','necromante','esqueleto_guerreiro'],boss:'esqueleto_chefe',cnt:4},
 {id:'forja',n:'a Forja dos Trolls',x:112,y:10,t:'cave',lv:10,kinds:['troll','ogro','orc','minotauro'],boss:'minotauro_chefe',cnt:4},
 {id:'covil',n:'o Covil do Minotauro',x:96,y:72,t:'dungeon',lv:11,kinds:['minotauro','ogro','assassino','troll_verde','cultista'],boss:'minotauro_chefe',cnt:4},
 {id:'abismo',n:'o Abismo Esquecido',x:44,y:12,t:'dungeon',lv:13,deep:1,kinds:['cavaleiro_negro','necromante','minotauro','esqueleto_guerreiro','cultista','zumbi_armado'],boss:'minotauro_chefe',cnt:0},
 {id:'templo',n:'o Templo Profano',x:113,y:88,t:'dungeon',lv:12,kinds:['cultista','cavaleiro_negro','esqueleto_mago','assassino','minotauro','bruxa','necromante'],boss:'cultista',cnt:4}];
const WBC={id:'dragao',n:'o Pico do Dragão',x:62,y:9,lv:12};
const ZC=CAMPS.filter(c=>c.t);ZC.forEach((c,k)=>{const x0=1.5+(k%5)*25,y0=H+1+Math.floor(k/5)*16;c.rm={x0,y0,w:23,h:14,cx:x0+11.5,cy:y0+5,ex:x0+11.5,ey:y0+12.2,k}});
const zoneAt=(x,y)=>{if(y<H)return 0;const k=Math.floor((x-1.5)/25)+5*Math.floor((y-H-1)/16),c=ZC[k];return c?c.id:0};
const campZ=id=>CAMPS.find(c=>c.id===id);

const CLS={
 guerreiro:{hp:62,atk:9,def:3,rng:1.3,spd:1,col:'#b04a3a',hair:'#5a3a22'},
 maga:{hp:38,atk:13,def:1,rng:4,spd:1,col:'#6a4cc0',hair:'#e8e8f0'},
 arqueiro:{hp:44,atk:10,def:1.5,rng:9.5,spd:1.05,col:'#3a8a4a',hair:'#8a5a2a'},
 clerigo:{hp:52,atk:6,def:2,rng:2.6,spd:1,col:'#e8d8a0',hair:'#c9a24a'},
 barbaro:{hp:72,atk:10.5,def:2,rng:1.3,spd:1,col:'#8a5a2a',hair:'#5a3a22'},
 paladino:{hp:68,atk:8.5,def:4,rng:1.3,spd:.95,col:'#cfd2dc',hair:'#c9a24a'},
 ladino:{hp:42,atk:11,def:1.5,rng:1.3,spd:1.15,col:'#3b3f4a',hair:'#222'},
 druida:{hp:46,atk:11.5,def:1.5,rng:3.8,spd:1,col:'#4a9a52',hair:'#6a8a3a'},
 monge:{hp:56,atk:10.5,def:2.5,rng:1.3,spd:1.15,col:'#e08a3a',hair:'#222'},
 cacador:{hp:44,atk:11,def:1.5,rng:7.5,spd:1.1,col:'#7a9a3a',hair:'#5a3a22'},
 bardo:{hp:46,atk:7.5,def:1.5,rng:3,spd:1.05,col:'#e0709a',hair:'#8a3a22'},
 bruxo:{hp:40,atk:12.5,def:1,rng:4.5,spd:1,col:'#7a2a9a',hair:'#222'},
 cavaleiro:{hp:70,atk:9,def:3.5,rng:1.5,spd:1,col:'#4a6ab0',hair:'#c9a24a'},
 xama:{hp:50,atk:9.5,def:2,rng:3.5,spd:1,col:'#3aa89a',hair:'#6a4a2a'}};
const SPRC={},TINT={};
const MK={
 orc:{hp:58,atk:9,def:2,rng:1.3,col:'#5f8f3a',spd:.9,xp:14},
 goblin:{hp:28,atk:6,def:.5,rng:1.2,col:'#8fbf4a',spd:1.1,xp:7},
 esqueleto:{hp:38,atk:8,def:1.5,rng:1.3,col:'#e6e2d2',spd:.95,xp:10},
 zumbi:{hp:46,atk:7,def:1,rng:1.2,col:'#8a9a6a',spd:.7,xp:9},
 troll:{hp:78,atk:11,def:2.5,rng:1.4,col:'#8a6a4a',spd:.85,xp:20},
 minotauro:{hp:95,atk:13,def:3,rng:1.5,col:'#6a3a2a',spd:.95,xp:28},
 esqueleto_arq:{hp:30,atk:9,def:1,rng:4.6,spd:.9,xp:12},
 esqueleto_chefe:{hp:110,atk:13,def:4,rng:1.4,spd:.9,xp:40},
 goblin_arq:{hp:22,atk:7,def:.3,rng:4.4,spd:1.05,xp:9},
 orc_chefe:{hp:150,atk:15,def:4,rng:1.5,spd:.85,xp:45},
 orc_arq:{hp:42,atk:10,def:1.2,rng:4.8,spd:.9,xp:16},
 lagarto:{hp:50,atk:9,def:2,rng:1.3,spd:1,xp:14},
 lobo_negro:{hp:44,atk:10,def:1,rng:1.2,spd:1.35,xp:13},
 bandido:{hp:46,atk:9,def:2,rng:1.3,spd:1.05,xp:13},
 bandido_arq:{hp:34,atk:10,def:1,rng:4.6,spd:1,xp:13},
 cultista:{hp:36,atk:14,def:1,rng:4,spd:.95,xp:18},
 troll_verde:{hp:88,atk:12,def:2.5,rng:1.4,spd:.8,xp:24},
 zumbi_armado:{hp:62,atk:8,def:3,rng:1.2,spd:.65,xp:14},
 lobo:{hp:32,atk:8,def:.5,rng:1.2,col:'#8a8f98',spd:1.3,xp:9},
 lobo_branco:{hp:46,atk:11,def:1,rng:1.2,spd:1.35,xp:15},
 troll_gelo:{hp:105,atk:14,def:3,rng:1.4,spd:.8,xp:30},
 zumbi_gelo:{hp:60,atk:9,def:1.5,rng:1.2,spd:.7,xp:16},
 esqueleto_mago:{hp:34,atk:15,def:.8,rng:4.2,spd:.9,xp:20},
 orc_xama:{hp:44,atk:13,def:1,rng:4,spd:.9,xp:19},
 goblin_xama:{hp:26,atk:9,def:.4,rng:3.8,spd:1,xp:11},
 ogro:{hp:120,atk:14,def:3,rng:1.5,spd:.8,xp:32},
 lagarto_chefe:{hp:170,atk:16,def:4.5,rng:1.5,spd:.95,xp:50},
 cavaleiro_negro:{hp:130,atk:15,def:5.5,rng:1.4,spd:.85,xp:42},
 minotauro_chefe:{hp:200,atk:18,def:5,rng:1.6,spd:.9,xp:60},
 lobisomem:{hp:90,atk:15,def:2,rng:1.3,spd:1.2,xp:30},
 assassino:{hp:48,atk:16,def:1.5,rng:1.2,spd:1.5,xp:24},
 dragao:{hp:420,atk:30,def:5,rng:2.6,spd:.85,xp:500},bruxa:{hp:46,atk:15,def:1,rng:4.4,spd:.9,xp:24},necromante:{hp:60,atk:17,def:1.8,rng:4.6,spd:.8,xp:30},goblin_chefe:{hp:62,atk:11,def:2.2,rng:1.3,spd:1.05,xp:20},orc_berserker:{hp:78,atk:15,def:1.2,rng:1.3,spd:1.25,xp:25},esqueleto_guerreiro:{hp:64,atk:12.5,def:4,rng:1.3,spd:.9,xp:22}};
const KN={esqueleto_arq:'esqueleto arqueiro',esqueleto_chefe:'rei esqueleto',goblin_arq:'goblin arqueiro',orc_chefe:'chefe orc',orc_arq:'orc arqueiro',lagarto:'homem-lagarto',lobo_negro:'lobo negro',bandido_arq:'bandido arqueiro',troll_verde:'troll do pântano',zumbi_armado:'zumbi armado',lobo_branco:'lobo de gelo',troll_gelo:'troll glacial',zumbi_gelo:'zumbi congelado',esqueleto_mago:'esqueleto mago',orc_xama:'orc xamã',goblin_xama:'goblin xamã',lagarto_chefe:'rei lagarto',cavaleiro_negro:'cavaleiro negro',minotauro_chefe:'lorde minotauro',lobisomem:'lobisomem',dragao:'Dragão',bruxa:'bruxa',necromante:'necromante',goblin_chefe:'chefe goblin',orc_berserker:'orc berserker',esqueleto_guerreiro:'esqueleto guerreiro',assassino:'assassino',ogro:'ogro'},kn=k=>KN[k]||k;
const TR={corajoso:{flee:.15,rate:1,rev:.7},covarde:{flee:.5,rate:1,rev:.2},leal:{flee:.28,rate:2,rev:1},orgulhoso:{flee:.25,rate:.5,rev:.7,titled:1},ganancioso:{flee:.3,rate:.8,rev:.4}};
const HN=['Borin','Lyra','Kael','Mira','Thorn','Elara','Dorn','Sela','Rurik','Nyx','Alden','Freya','Gorm','Isolde','Tavi','Bran','Vesna','Orik','Yara','Cael','Hilda','Ragnar','Selene','Taro','Astrid','Bjorn','Ciro','Dagna','Eira','Fenris','Gwen','Hakon','Ilsa','Joren','Kara','Leif','Mael','Nora','Osric','Petra','Quin','Rowan','Sigrid','Tomas'];
const MN=['Grok','Zug','Mog','Skarn','Brug','Vruk','Gnash','Ruk','Thrag','Urzul','Snik','Dreg','Krag','Mulga','Azgal','Bolg','Crusk','Durg','Egrim','Fang','Gor','Hexa','Ilth','Jorg','Kroz','Lurk'];
const CLSN={guerreiro:'Guerreiro',maga:'Maga',arqueiro:'Arqueiro',clerigo:'Clérigo',ladino:'Ladino',barbaro:'Bárbaro',paladino:'Paladino',druida:'Druida',monge:'Monge',cacador:'Caçador',bardo:'Bardo',bruxo:'Bruxo',cavaleiro:'Cavaleiro',xama:'Xamã'};
let camZ=0,camX=24,camY=16,ZT=1.3,follow=true,ZZ=1,VX0=0,VY0=0,VW=48,VH=32,S=null,ID=new Map(),sel=0,speed=1,tab='diario',FX=[],BUB=[],terr=null,cv=$('map'),cx=cv.getContext('2d'),sc=10,lastSig='',lastLog=-1;

/* ---------- estado ---------- */
function idx(){ID=new Map();S.heroes.forEach(h=>ID.set(h.id,h));S.mon.forEach(m=>ID.set(m.id,m));(S.vill||[]).forEach(v=>ID.set(v.id,v))}
const E=id=>ID.get(id);
const nmn=id=>(S.nm[id]&&S.nm[id].n)||'alguém';
const mname=m=>m.name+(m.title?' '+m.title:'');
function mem(e,t){e.mem.push({d:S.day,t})}
function chron(c,t){S.log.unshift({d:S.day,c,t});if(S.log.length>4000)S.log.pop()}
function uname(pool){const used=new Set(Object.values(S.nm).map(o=>o.n));const free=pool.filter(x=>!used.has(x));return free.length?pick(free):pick(pool)+' '+pick(['II','III','o Moço','Jr.'])}
const heroMax=h=>(1+.05*TAL(h,'vid'))*(S&&S.diff!==undefined?DIFF().h:1)*(1+.06*PKN(h,'vigor'))*(S&&S.plague&&S.plague>S.day&&h.immune!==S.plague?.85:1)*GX(h).hp*CLS[h.cls].hp*(1+.2*(h.lvl-1))*(1+.06*(tier(h)-1))*(1+.03*(GP(h,'a')+GP(h,'h')))*(1+.04*GP(h,'r'));
const setInfo=h=>{const g=h.gear||{},its=Object.values(g);if(!its.length)return{n:0,t:0,lt:0,col:null,col2:null,sum:0,el:'',name:'',bonus:0};const cnt={};let sum=0,mn=9;for(const i of its){sum+=i.p;if(i.el)cnt[i.el]=(cnt[i.el]||0)+1}for(const k of['w','a','h','b','r'])mn=Math.min(mn,g[k]?g[k].p:0);
  let el='',n=0;for(const k in cnt)if(cnt[k]>n){n=cnt[k];el=k}const best=its.reduce((a,b)=>b.p>a.p?b:a);let t=0,name='';
  if(n>=5){t=3;name='Conjunto Completo '+ELN[el].trim()}else if(n>=3){t=2;name='Conjunto '+ELN[el].trim()}else if(n===2){t=1;name='Par '+ELN[el].trim()}
  let lt=0;if(mn>=4){lt=2;name=(name?name+' + ':'')+'Panóplia Lendária'}else if(mn>=3&&its.length>=5){lt=1;name=(name?name+' + ':'')+'Panóplia Rúnica'}
  return{n,t,lt,el,col:t?ELC[el]:RARC[best.p-1],col2:RARC[best.p-1],sum,name,bonus:(t>=2?.04*t:0)+(lt?.05*lt:0)}};
const heroAtk=h=>(1+.04*TAL(h,'atq'))*(h.rage>S.tick?1.35:1)*(1+.06*PKN(h,'furia'))*(1+setInfo(h).bonus)*GX(h).a*(h.elx>S.tick?1.2:1)*CLS[h.cls].atk*(1+.14*(h.lvl-1))*(1+.04*(tier(h)-1))*(1+.04*cl(h.faith,-3,3))*(1+.08*GP(h,'w'))*(1+.03*GP(h,'r'));
const TALD={atq:['Golpe afiado','ataque +4% por nível'],vid:['Pele de pedra','vida máxima +5% por nível'],vel:['Pés leves','velocidade +3% por nível'],foc:['Foco','habilidades recarregam 8% mais rápido por nível'],sor:['Sorte do aventureiro','+4% de experiência e +4% de ouro por nível']};
const TALW={guerreiro:{vid:3,atq:3,foc:2,vel:1,sor:1},arqueiro:{atq:4,foc:3,vel:2,vid:1,sor:1},maga:{atq:4,foc:4,vid:1,vel:1,sor:1},clerigo:{vid:3,foc:4,sor:2,atq:1,vel:1},barbaro:{vid:4,atq:3,vel:1,foc:2,sor:1},paladino:{vid:4,foc:2,atq:2,sor:1,vel:1},ladino:{atq:3,vel:4,foc:3,sor:2,vid:1},druida:{foc:3,vid:2,atq:3,sor:2,vel:1},monge:{vel:3,atq:3,vid:2,foc:3,sor:1},cacador:{atq:4,vel:3,foc:3,vid:1,sor:2},bardo:{foc:4,sor:3,vel:2,atq:1,vid:1},bruxo:{atq:4,foc:3,vid:1,vel:1,sor:1},cavaleiro:{vid:4,atq:3,foc:2,vel:1,sor:1},xama:{foc:4,vid:2,atq:2,sor:2,vel:1}};
const GX=h=>{let a=1,hp=1;const g=h.gear;if(!g)return{a,hp};const cn={};for(const k in g){const i=g[k];if(i.set)cn[i.set]=(cn[i.set]||0)+1;if(i.curse){a*=1.1;hp*=.92}if(i.leg)a*=1.12}for(const k in cn){if(cn[k]>=3){a*=1.07;hp*=1.07}if(cn[k]>=5){a*=1.1;hp*=1.1}}return{a,hp}};
const SLI={w:'⚔️',a:'🛡️',h:'🪖',b:'👢',r:'💍'};
const TAL=(h,k)=>(h.tal&&h.tal[k])||0;
function grantTal(h){const w=TALW[h.cls]||{atq:1,vid:1,vel:1,foc:1,sor:1},ks=Object.keys(w);let r=R()*ks.reduce((a,k)=>a+w[k],0),k=ks[0];for(const x of ks){r-=w[x];if(r<=0){k=x;break}}h.tal=h.tal||{};h.tal[k]=(h.tal[k]||0)+1;mem(h,`Aprendeu o talento ${TALD[k][0]} (${h.tal[k]}).`);FX.push({x:h.x,y:h.y-3.2,t:'Talento: '+TALD[k][0],ttl:60,c:'#9fe0ff'})}
const hspd=h=>(1+.03*TAL(h,'vel'))*CLS[h.cls].spd*(1+.035*GP(h,'b'))*(1+.05*PKN(h,'veloz'));
const PKN=(h,k)=>{let n=0;if(h.gear)for(const i in h.gear){const g=h.gear[i];if(g.pk&&g.pk.includes(k))n++}return n},GP=(h,s)=>h.gear&&h.gear[s]?h.gear[s].p:0,gsum=h=>GP(h,'w')+GP(h,'a')+GP(h,'h');
const tier=h=>Math.min(7,1+Math.floor((h.lvl-1)/4)+h.gift+Math.floor(gsum(h)/5));
const RAR=['Gasto','Comum','Fino','Rúnico','Lendário','Mítico','Ancestral','Celestial','Divino','Primordial'],RARF=['Gasta','Comum','Fina','Rúnica','Lendária','Mítica','Ancestral','Celestial','Divina','Primordial'],RARP=['Gastas','Comuns','Finas','Rúnicas','Lendárias','Míticas','Ancestrais','Celestiais','Divinas','Primordiais'],PLU=new Set(['Botas','Sandálias','Grevas','Sapatilhas','Botinas','Manoplas']),FEM=new Set(['Espada','Couraça','Cota de malha','Maça','Adaga','Coifa','Cimitarra','Alabarda','Lança','Besta','Varinha','Clava','Foice','Brigandina','Túnica','Armadura','Cota de escamas','Loriga','Tiara','Coroa','Máscara','Barbuta','Cógula','Maça Estrela','Espada Curta']),RARC=['#9aa0aa','#e8e0cc','#7ddc8f','#7aa8ff','#ffb347','#ff6adf','#ff6a6a','#5ae6ff','#fff3a0','#ff3df0'];
const BASEB=['Botas','Sandálias','Grevas','Sapatilhas','Botinas','Manoplas'],BASER=['Amuleto','Anel','Talismã','Colar','Brinco','Medalhão','Pingente','Relicário','Broche','Bracelete'],SLOTN={w:'arma',a:'armadura',h:'elmo',b:'botas',r:'amuleto'},
 EL={lobo_branco:'gelo',troll_gelo:'gelo',zumbi_gelo:'gelo',esqueleto:'cripta',esqueleto_arq:'cripta',esqueleto_mago:'sombras',esqueleto_chefe:'cripta',zumbi:'cripta',zumbi_armado:'cripta',cavaleiro_negro:'sombras',cultista:'sombras',assassino:'sombras',lagarto:'pantano',lagarto_chefe:'pantano',orc_xama:'pantano',minotauro:'fogo',minotauro_chefe:'fogo',troll:'fogo',ogro:'fogo',lobo:'floresta',lobo_negro:'floresta',lobisomem:'floresta',goblin:'floresta',goblin_arq:'floresta',goblin_xama:'floresta',goblin_chefe:'floresta',bruxa:'pantano',necromante:'cripta',esqueleto_guerreiro:'cripta',orc_berserker:'fogo'},
 ELN={gelo:' do Gelo',sombras:' das Sombras',pantano:' do Pântano',cripta:' da Cripta',fogo:' do Fogo',floresta:' da Floresta'},ELC={gelo:'#9fe0ff',sombras:'#c07aff',pantano:'#8fd05a',cripta:'#e8e0cc',fogo:'#ff8a3a',floresta:'#7ddc8f'};
const WN={guerreiro:['Espada','Machado','Montante','Cimitarra','Alabarda','Lança','Martelo'],arqueiro:['Arco','Besta','Arco Longo','Arco Curto'],maga:['Cajado','Varinha','Orbe','Grimório','Cetro'],clerigo:['Maça','Martelo','Cetro','Maça Estrela'],ladino:['Adaga','Punhal','Estilete','Espada Curta','Kris'],barbaro:['Maça','Machado','Clava','Machadão','Martelo'],paladino:['Espada','Martelo','Lança','Montante','Maça'],druida:['Bastão','Foice','Cajado','Cetro'],monge:['Bracelete','Manoplas','Cajado','Nunchaku'],cacador:['Arco','Besta','Arco Longo','Zarabatana'],bardo:['Alaúde','Flauta','Rapieira','Lira'],bruxo:['Cajado Negro','Grimório','Foice','Orbe Sombrio'],cavaleiro:['Espada','Lança de Justa','Montante','Maça de Cavalaria'],xama:['Totem','Bastão','Maracá','Cajado de Osso']},AN=['Couraça','Cota de malha','Gibão','Peitoral','Brigandina','Túnica','Armadura','Manto','Cota de escamas','Loriga'],HNM=['Elmo','Capuz','Capacete','Coifa','Tiara','Coroa','Máscara','Barbuta','Gorro','Cógula'];
function mkItem(slot,p,cls,from,kind){const base=slot==='w'?pick(WN[cls]):slot==='a'?pick(AN):slot==='h'?pick(HNM):slot==='b'?pick(BASEB):pick(BASER);p=cl(p,1,10);const el=kind&&EL[kind]&&p>=2&&R()<.5?EL[kind]:'';
  const POOL={w:['vamp','furia','crit'],a:['guarda','espinhos','vigor'],h:['guarda','espinhos','vigor'],b:['veloz','esquiva'],r:['sabio','vigor','furia']},pk=[];
  if(p>=3&&R()<.55){const pl=POOL[slot].slice();pk.push(pl.splice(R()*pl.length|0,1)[0]);if(p>=5&&R()<.6)pk.push(pl.splice(R()*pl.length|0,1)[0])}
  const it={s:slot,p,el,pk,base,from:from||''};it.n=itemName(it);return it}
function itemName(it){const b=it.base,rw=(PLU.has(b)?RARP:FEM.has(b)?RARF:RAR)[it.p-1];if(it.leg)return `${b} (${RAR[it.p-1]})`+((it.pk||[]).length?' '+'✦'.repeat(it.pk.length):'');return `${b} ${rw}`+(it.el?ELN[it.el]:'')+(it.from&&it.p>=4?' de '+it.from:'')+((it.pk||[]).length?' '+'✦'.repeat(it.pk.length):'')+(it.set?' ❖':'')+(it.curse?' ☠':'')}
const PKD={vamp:['Vampirismo','cura <b>5%</b> do dano causado a cada golpe.'],furia:['Fúria','ataque <b>+6%</b>.'],crit:['Golpe certeiro','<b>8%</b> de chance de dano <b>×1,5</b>.'],guarda:['Guardião','recebe <b>5%</b> menos dano.'],espinhos:['Espinhos','devolve <b>6%</b> do dano recebido ao atacante.'],vigor:['Vigor','vida máxima <b>+6%</b>.'],veloz:['Veloz','velocidade <b>+5%</b>.'],esquiva:['Esquiva','<b>6%</b> de chance de evitar um golpe.'],sabio:['Sábio','experiência ganha <b>+8%</b>.']};
const itemTxt=i=>`${i.n} (+${i.p})`;
const SLNx=0;
const CLD={guerreiro:'Combatente de linha de frente, equilibrado: boa vida e defesa, luta corpo a corpo.',maga:'Dano mágico à distância com orbes arcanos. Muito dano, pouca vida: precisa ficar longe do combate.',arqueiro:'Maior alcance do reino. Dano constante à distância e movimento ágil.',clerigo:'Cura o aliado ferido (abaixo de 60% de vida) com luz sagrada a cada ~2 s. Ataque fraco, mas mantém o grupo vivo.',barbaro:'Maior vida e golpes brutos corpo a corpo. Aguenta muito, mas defesa média.',paladino:'O mais resistente: defesa e vida altas. É lento, mas raramente cai.',ladino:'Rápido e letal: 25% de chance de golpe crítico (dano ×2). Pouca vida.',druida:'Magia da natureza à distância e um pulso de cura em área (raio 6) a cada ~3 s.',monge:'Lutador corpo a corpo veloz e resistente, com golpes rápidos.',cacador:'Atirador de alcance médio que prende inimigos com armadilhas e marca a presa mais forte.',bardo:'Apoio ofensivo: canções que enfurecem os aliados e acordes que atordoam inimigos.',bruxo:'Mago sombrio de dano alto e pouca vida. Drena a vida dos inimigos e amaldiçoa grupos.',cavaleiro:'Blindado de investida: dá o primeiro golpe com força e protege o grupo com um baluarte.',xama:'Cura com totens e invoca relâmpagos. Equilibra apoio e dano à distância.'};
const TRD={corajoso:'Só foge abaixo de 15% de vida e costuma buscar vingança contra quem o feriu.',covarde:'Foge cedo, abaixo de 50% de vida. Raramente busca vingança.',leal:'Faz amizades 2× mais rápido, corre para ajudar amigos feridos e sempre busca vingança. Foge abaixo de 28%.',orgulhoso:'Faz amizades devagar (0,5×) e prefere enfrentar monstros com título. Foge abaixo de 25%.',ganancioso:'Prefere monstros de nível alto, onde há mais saque. Foge abaixo de 30% de vida.'};
function heroStats(e){const c=CLS[e.cls],df=c.def*(1+.1*(tier(e)-1))*(1+.07*(GP(e,'a')+GP(e,'h')))*(1+.12*(e.lvl-1)),need=Math.round(34*e.lvl*(1+e.lvl/3.5)),mx=heroMax(e);
  const T=(ic,a,b)=>`<div class="tile"><span class="ti">${ic}</span><small>${a}</small><b>${b}</b></div>`,bar=(v,col)=>`<div class="pb"><i style="width:${Math.round(cl(v,0,1)*100)}%;background:${col}"></i></div>`;
  const role=c.rng>=6?'Longo alcance':c.rng>=2.4?'Médio alcance':'Corpo a corpo';
  const sk=(SKS[e.cls]||[]).map(x=>`<div class="skc${x.u?' ult':''}"><b>${x.u?'★ ':''}${esc(x.n)}</b><span>${esc(x.d)}</span></div>`).join('');
  const gl=e.goal&&GOALS.find(x=>x.t===e.goal.t),si=setInfo(e);
  const tr=TRD[e.trait]||'';
  return `<div class="hero-card"><div class="chips"><span class="chip cls" style="--cc:${c.col}">${esc(CLSN[e.cls])}</span><span class="chip">${role}</span><span class="chip">${esc(e.trait)}</span>${si.name?`<span class="chip set">${esc(si.name)} +${Math.round(si.bonus*100)}%</span>`:''}</div>
  <p class="lore">${esc(CLD[e.cls]||'')}</p>
  <div class="vit"><div><small>Vida</small><b>${Math.round(e.hp)} / ${Math.round(mx)}</b></div>${bar(e.hp/mx,'linear-gradient(90deg,#c0463a,#7ddc8f)')}<div><small>Experiência — nível ${e.lvl}</small><b>${Math.round(e.xp)} / ${need}</b></div>${bar(e.xp/need,'linear-gradient(90deg,#b8892a,#ffd24a)')}</div>
  <div class="tiles">${T('⚔',"Ataque",heroAtk(e).toFixed(1))}${T('🛡',"Defesa",df.toFixed(1))}${T('👟',"Velocidade",hspd(e).toFixed(2))}${T('🎯',"Alcance",c.rng.toFixed(1))}${T('💀',"Abates",e.kills)}${T('💰',"Ouro",Math.round(e.gold||0))}${T('🧪',"Poções",e.pot||0)}${T('🎒',"Consumíveis",Object.values(e.cons||{}).reduce((a,b)=>a+b,0))}${T('⭐',"Talentos",Object.values(e.tal||{}).reduce((a,b)=>a+b,0))}</div>
  <h4>Habilidades</h4><div class="sks">${sk}</div>
  <h4>Talentos</h4>${Object.keys(e.tal||{}).length?`<div class="tals">${Object.keys(e.tal).sort((x,y)=>e.tal[y]-e.tal[x]).map(k=>`<div class="tal"><div class="tn"><b>${esc(TALD[k][0])}</b><span>nív. ${e.tal[k]}</span></div><div class="tb"><i style="width:${Math.min(100,e.tal[k]*10)}%"></i></div><small>${esc(TALD[k][1])}</small></div>`).join('')}</div>`:'<p class="lore"><small>Ganha um ponto de talento a cada 3 níveis, escolhido conforme a classe.</small></p>'}<h4>Temperamento</h4><p class="lore"><b>${esc(e.trait)}.</b> ${esc(tr)} <small>Foge com ${Math.round(TR[e.trait].flee*100)}% de vida.</small></p>
  ${gl?`<h4>Sonho</h4><div class="vit"><div><small>${esc(gl.n||'Meta pessoal')}</small><b>${e.goal.done?'✔ concluído':Math.min(gl.v(e),gl.max)+' / '+gl.max}</b></div>${bar(Math.min(gl.v(e),gl.max)/gl.max,'linear-gradient(90deg,#6a5acd,#c07aff)')}</div>`:''}
  <small class="dim">Equipamento grau ${tier(e)}</small></div>`}
const SLN={w:'Arma',a:'Armadura',h:'Capacete',b:'Botas',r:'Amuleto'},ELD={gelo:'monstros de gelo',sombras:'monstros sombrios',pantano:'monstros do pântano',cripta:'mortos-vivos',fogo:'monstros de fogo',floresta:'feras da floresta'};
function tagDesc(k,e){const bx=(t,b)=>`<div class="itemdesc"><b>${esc(t)}</b>${b}</div>`;
  if(k==='tT')return bx('Traço: '+e.trait,esc(TRD[e.trait]||''));
  if(k==='tF'){const f=e.faith;return bx('Fé '+(f>0?'+':'')+f,'Cada ponto de fé muda o ataque em 4% (de −3 a +3, ou seja, até ±12%). '+(f>0?'Os deuses o favorecem: bônus de ataque ativo. Você ganha fé para ele usando Abençoar.':f<0?'Os deuses o desaprovam: penalidade de ataque. Abençoá-lo recupera a fé.':'Fé neutra: sem bônus nem penalidade.')+' A fé também define o epitáfio no túmulo.')}
  if(k[0]==='t'&&k[1]==='t'){const t=e.titles[+k.slice(2)]||'';return bx(t,/Dragão/.test(t)?'Matou o dragão ancião que aterrorizava o reino. Os aldeões o celebram e os monstros temem seu nome.':/^Algoz de /.test(t)?`Derrubou o temido ${esc(t.slice(9))}, um monstro que já havia matado heróis e ganhou fama. Aldeões e outros heróis lembram do feito.`:/^Matador de /.test(t)?'Título ganho por derrotar um herói. Heróis mais fortes o procuram para vingança.':'Título conquistado por feitos memoráveis. Os habitantes do reino lembram dele.')}
  if(k==='tV'){const rv=E(e.revenge);return bx('Vingança',`Jurou vingança contra ${rv?esc(mname(rv)):'um monstro'}. Ele prioriza esse alvo e luta com mais determinação. Ao cumprir, ganha XP extra e fecha o ciclo.`)}
  if(k[0]==='m'&&k[1]==='s'){const sc=e.scars[+k.slice(2)]||'';return bx(sc,'Cicatriz de uma luta anterior. Monstros marcados são lembrados pelos heróis e crescem em fama.')}
  if(k==='mK')return bx(e.kills.length+' morte'+(e.kills.length>1?'s':''),'Heróis que este monstro já derrotou: '+esc(e.kills.map(x=>x.name).join(', '))+'. Cada vitória o torna mais famoso e perigoso.');
  if(k==='mG'){const gr=E(e.grudge);return bx('Ódio',`Guarda rancor de ${gr?esc(gr.name):'um herói'} por uma derrota anterior e o persegue quando o encontra.`)}
  return''}
const RARN=['gasto','comum','fino','rúnico','lendário','mítico','ancestral','celestial','divino','primordial'],SLR={w:'Arma',a:'Armadura',h:'Elmo',b:'Botas',r:'Amuleto'},SLWHY={w:'Aumenta o dano de todo golpe do herói.',a:'Absorve dano e aumenta a vida máxima.',h:'Absorve dano e aumenta a vida máxima.',b:'Faz o herói chegar mais rápido às caçadas e fugir melhor.',r:'Reforça vida e ataque ao mesmo tempo.'};
function itemDesc(it){const p=it.p,L=[],sl=it.s,cost=forgeCost(it);
  if(sl==='w'){L.push(`Ataque do herói <b>+${8*p}%</b>.`);if(it.el)L.push(`Elemento <b style="color:${ELC[it.el]}">${it.el}</b>: 14% de chance por golpe de causar dano elemental <b>×1,5</b>, com efeito visual.`)}
  else if(sl==='a'||sl==='h'){L.push(`Defesa <b>+${7*p}%</b> contra todos os golpes.`);L.push(`Vida máxima <b>+${3*p}%</b>.`)}
  else if(sl==='b')L.push(`Velocidade de movimento <b>+${(3.5*p).toFixed(1)}%</b>.`);
  else L.push(`Vida máxima <b>+${4*p}%</b> e ataque <b>+${3*p}%</b>.`);
  if(it.el&&sl!=='w')L.push(`Elemento <b style="color:${ELC[it.el]}">${it.el}</b>: reduz em <b>8%</b> o dano recebido de ${ELD[it.el]} (acumula por peça; 3 peças do mesmo elemento formam um conjunto com bônus de ataque e defesa).`);
  for(const k of it.pk||[])L.push(`<b style="color:#ffd24a">✦ ${PKD[k][0]}:</b> ${PKD[k][1]}`);
  if(it.set)L.push(`<b style="color:#7fd1ff">❖ Conjunto ${esc(it.set)}:</b> 3 peças: ataque e vida <b>+7%</b>; 5 peças: mais <b>+10%</b>.`);
  if(it.curse)L.push(`<b style="color:#c07aff">☠ Maldito:</b> ataque <b>+10%</b>, mas vida máxima <b>−8%</b>.`);
  if(it.leg)L.push(`<b style="color:#ffd24a">★ Arma lendária:</b> ataque <b>+12%</b> extra. Existe uma só no reino.`);
  const nx=p<10?`Na forja, sobe para <b>+${p+1}</b> por <b>${cost} ouro</b> (o herói precisa estar na vila).`:'Nível máximo (+10).';
  return `<div class="itemdesc" style="border-left-color:${RARC[p-1]}"><b style="color:${RARC[p-1]}">${SLI[sl]} ${esc(it.n)}</b><small>${SLN[sl]} · qualidade ${RARN[p-1]} · <b>+${p}/10</b>${it.from?' · origem: '+esc(it.from):''}</small><div class="sub" style="margin:2px 0 4px">${SLWHY[sl]}</div><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul><small>${nx} Um item de qualidade maior substitui o atual automaticamente.</small></div>`}
let ISEL='',ISELS=0;const ISL=()=>ISELS===sel?ISEL:'';

function equip(h,it,how){h.gear=h.gear||{};const cur=h.gear[it.s];if(cur&&cur.p>=it.p)return false;h.gear[it.s]=it;mem(h,`${how} ${itemTxt(it)}${it.from&&!/ de /.test(it.n)?', tirado de '+it.from:''}.`);
  chron('saque',`${h.name} ${how.toLowerCase()} ${itemTxt(it)}${it.from&&!/ de /.test(it.n)?' (de '+it.from+')':''}.`);FX.push({x:h.x,y:h.y-2.4,t:it.n,ttl:60,c:RARC[it.p-1]});PICK.push({h,it,t:0});SND.play(it.p>=5?'rare':'loot');if(it.p>=4)ef('spiral',h.x,h.y,RARC[it.p-1],{max:50});ef('beam',h.x,h.y,RARC[it.p-1],{max:45});if(it.p>=4)ef('ring',h.x,h.y,RARC[it.p-1],{max:40,r:3});if(it.p>=5){ef('pillar',h.x,h.y,RARC[it.p-1],{max:60});ef('ring',h.x,h.y,'#fff',{max:55,r:5});for(let i=0;i<6;i++)ef('star',h.x+rnd(-1.5,1.5),h.y-rnd(.5,2.5),RARC[it.p-1],{max:20+i*4});burst(h.x,h.y-1,RARC[it.p-1],26,.2,.08);if(it.p>=6)SHAKE=Math.max(SHAKE,8)}if(PICK.length>12)PICK.shift();if(h.hp>heroMax(h))h.hp=heroMax(h);return true}
const TOWN={muralha:['Muralha','Invasões e cercos causam 6% menos dano por nível.'],templo:['Templo','Descanso cura 25% mais rápido por nível.'],forja:['Forja','Reforçar custa 8% menos por nível.'],mercado:['Mercado','O mercador traz 1 item a mais por dia por nível e a poção fica mais barata.']},townLv=k=>(S.town&&S.town[k])||0,townCost=k=>Math.round(500*Math.pow(townLv(k)+1,2));
const profLv=()=>Math.min(10,Math.floor(Math.sqrt(((S&&S.prof&&S.prof.forja)||0)/3))),forgeCost=it=>Math.round(20*it.p*it.p*(1-.08*townLv('forja'))*(1-.02*profLv())),shopPrice=it=>Math.round((30*it.p*it.p+20)*(1-(S.rep===undefined?20:S.rep)/400));
function mentorHelp(){
  const all=S.heroes.filter(h=>h.alive),nov=all.filter(h=>h.lvl<=9&&inVil(h)).sort((a,b)=>a.lvl-b.lvl);
  for(const n of nov){const st=all.filter(o=>o!==n&&o.lvl>=n.lvl+4).sort((a,b)=>(inVil(b)-inVil(a))||b.lvl-a.lvl)[0];if(!st)continue;const via=inVil(st)?'':' (por recado, pelo mercador)';
    const parts=[];
    // ouro: 10% do ouro do mentor, ao menos o que ele pode dar sem zerar
    const g=Math.min(Math.round((st.gold||0)*.15),30+st.lvl*4);if(g>=5){st.gold-=g;n.gold=(n.gold||0)+g;parts.push(g+' de ouro')}
    // experiência: aulas diárias
    const xp=Math.round(8+n.lvl*4+st.lvl*1.5);n.xp+=xp;parts.push(xp+' de experiência');
    // item: se o mentor é rico, compra no mercado o que mais melhora o novato
    if(S.shop&&S.shop.length&&(st.gold||0)>=300){let best=null;for(const it of S.shop){const cur=n.gear&&n.gear[it.s],gain=it.p-(cur?cur.p:0);if(gain>0&&it.price*2.5<=st.gold&&(!best||gain>best.g))best={it,g:gain}}
      if(best){const it=best.it;st.gold-=it.price;st.spent=(st.spent||0)+it.price;S.shop=S.shop.filter(x=>x!==it);n.giftDay=S.day;S.bought=(S.bought||0)+1;if(equip(n,it,'Ganhou de '+st.name+':'))parts.push('um item comprado no mercado ('+itemTxt(it)+', '+it.price+' de ouro)')}}
    // item: a cada 3 dias, o espaço mais fraco do novato
    if(S.day-(n.giftDay||-9)>=3){const ks=['w','a','h','b','r'].sort((a,b)=>((n.gear&&n.gear[a])?n.gear[a].p:0)-((n.gear&&n.gear[b])?n.gear[b].p:0)),sl=ks[0],cur=(n.gear&&n.gear[sl])?n.gear[sl].p:0,cap=Math.min(3,Math.max(1,Math.max(...['w','a','h','b','r'].map(k=>GP(st,k)))-1)),p=cl(Math.min(cur+1+(R()<.3?1:0),cap),1,10);
      if(p>cur){const it=mkItem(sl,p,n.cls,'Presente de '+st.name);n.giftDay=S.day;if(equip(n,it,'Ganhou de '+st.name+':'))parts.push('um item ('+itemTxt(it)+')')}}
    bond(n,st,2.5);n.mentor=st.id;st.mentorOf=n.id;S.mentored=(S.mentored||0)+1;
    mem(n,`${st.name} me ajudou hoje: ${parts.join(', ')}.`);mem(st,`Ajudei ${n.name}, que ainda está começando.`);
    chron('amizade',`${st.name} ajudou o novato ${n.name}${via}: ${parts.join(', ')}.`);levelCheck(n)}}
function restock(){S.shop=(S.shop||[]).filter(x=>S.day-x.d<=1);const hs=S.heroes.filter(h=>h.alive);if(!hs.length)return;const avg=hs.reduce((a,h)=>a+h.lvl,0)/hs.length;
  for(let i=0;i<4+townLv('mercado')&&S.shop.length<8+townLv('mercado');i++){const h=pick(hs),p=cl(1+Math.floor(avg/7)+(R()<.35?1:0)-(R()<.3?1:0),1,3),it=mkItem(pick(['w','a','h','b','r']),p,h.cls,'Mercador');it.pk=[];it.el='';it.n=itemName(it);it.d=S.day;it.price=shopPrice(it);S.shop.push(it)}}
function shopBuy(h){if(!S.shop||!S.shop.length)return;let best=null;for(const it of S.shop){const cur=h.gear&&h.gear[it.s];if((h.gold||0)<it.price)continue;const gain=it.p-(cur?cur.p:0);if(gain<=0)continue;if(!best||gain>best.g)best={it,g:gain}}
  if(!best)return;const it=best.it;h.gold-=it.price;h.spent=(h.spent||0)+it.price;S.shop=S.shop.filter(x=>x!==it);S.bought=(S.bought||0)+1;equip(h,it,'Comprou no mercador:');chron('evento',`${h.name} gastou ${it.price} de ouro no mercador e comprou ${itemTxt(it)}.`)}
function forgeUp(h){if(!h.gear)return false;const ks=Object.keys(h.gear).filter(k=>h.gear[k].p<10).sort((a,b)=>h.gear[a].p-h.gear[b].p);if(!ks.length)return false;const it=h.gear[ks[0]],c=forgeCost(it);if((h.gold||0)<c)return false;h.gold-=c;h.spent=(h.spent||0)+c;it.p++;S.prof=S.prof||{};S.prof.forja=(S.prof.forja||0)+it.p;if(!it.base)it.base=it.n.split(' ')[0];it.n=itemName(it);mem(h,`Pagou ${c} de ouro ao ferreiro e reforçou ${itemTxt(it)}.`);chron('saque',`${h.name} pagou ${c} de ouro ao ferreiro e reforçou ${itemTxt(it)}.`);burst(h.x,h.y-1,'#ffb347',14,.14,.05);if(it.p>=7)ef('pillar',h.x,h.y,RARC[it.p-1],{max:50});return true}
const dropChance=m=>Math.min(.5,(SEAS()==='Outono'?.02:0)+DIFF().d*.07+(m.boss?.12:0)+(m.title?.12:0)+(m.kills.length?.03:0)+.003*m.lvl);
function dropLoot(m,h){
  const items=(m.loot||[]).slice();m.loot=[];
  if(m.wb&&m.vr){const LG={fire:['Brasa da Fênix','Presa do Dragão Rubro','Coração de Cinzas'],ice:['Lâmina do Inverno Eterno','Geada Ancestral','Presa de Cristal'],venom:['Ferrão da Víbora Rei','Sopro Peçonhento','Lâmina Esmeralda'],shadow:['Fenda das Sombras','Ceifa da Noite','Lamento do Abismo']}[m.vr]||['Relíquia Primordial'];const it=mkItem('w',Math.min(9,6+(R()<.4?1:0)+(R()<.1?1:0)),h.cls,m.name,m.kind);it.base=pick(LG);it.leg=1;it.pk=['crit','vamp'];it.n=itemName(it);items.push(it);FX.push({x:m.x,y:m.y-4,t:'ARMA LENDÁRIA!',ttl:90,c:'#ffd24a'});chron('saque',`${m.name} deixou cair uma arma lendária: ${it.n}.`)}
  const ch=dropChance(m),roll=R();if(roll<ch){let p=1+Math.floor(m.lvl/7)+(m.title?1:0)+(m.boss?1:0);if(R()<.22)p++;if(R()<.06)p++;if(R()<.015)p++;if(R()<.004)p++;{const it=mkItem(pick(['w','w','a','a','h','h','b','r']),p,h.cls,m.title?m.name:'',m.kind);if(R()<.04&&p>=3){it.p=Math.min(10,p+2);it.curse=1;it.n=itemName(it);FX.push({x:m.x,y:m.y-2,t:'item maldito...',ttl:60,c:'#c07aff'})}items.push(it)}}
  if(m.boss&&!m.wb&&R()<.10){let p=3+Math.floor(m.lvl/10)+(R()<.3?1:0)+(R()<.06?1:0);p=Math.min(6,p);{const it=mkItem(['w','a','a','h','h','b','r'][R()*7|0],p,h.cls,m.name,m.kind);it.set='Relíquias de '+kn(m.kind);it.n=itemName(it);items.push(it)}
    FX.push({x:m.x,y:m.y-3,t:'RELÍQUIA DO CHEFE!',ttl:80,c:'#ffd24a'});for(let i=0;i<3;i++)ef('ring',m.x,m.y,['#ffd24a','#ffb347','#fff1a8'][i],{max:30+i*14,r:3+i*2.2});for(let i=0;i<8;i++)ef('star',m.x+rnd(-2,2),m.y-rnd(.5,3),'#ffe066',{max:24+i*3});SHAKE=Math.max(SHAKE,12)}
  for(const it of items)if(!equip(h,it,'Encontrou')){h.gold=(h.gold||0)+it.p*7;S.cofre=(S.cofre||0)+it.p;S.scrap=(S.scrap||0)+it.p;if(R()<.4)FX.push({x:m.x,y:m.y-1,t:'saque descartado',ttl:30,c:'#9aa0aa'})}}
const monMax=m=>MK[m.kind].hp*(1+.2*(m.lvl-1));
const SEASN=['Primavera','Verão','Outono','Inverno'],SEAS=()=>S?SEASN[Math.floor((S.day-1)/12)%4]:'Primavera',SEASC={Primavera:'rgba(120,255,140,.035)',Verão:'rgba(255,215,90,.05)',Outono:'rgba(255,135,40,.09)',Inverno:'rgba(170,205,255,.13)'},SEASD={Primavera:'Dias amenos. Sem efeitos especiais.',Verão:'Dias longos. Sem efeitos especiais.',Outono:'Colheita farta: +2% de chance de saque.',Inverno:'Frio rigoroso: monstros causam +8% de dano.'};
const monAtk=m=>(m.raid?1-.06*townLv('muralha'):1)*(SEAS()==='Inverno'?1.08:1)*MK[m.kind].atk*.44*(1+.09*(m.lvl-1))*(1+.04*(m.loot||[]).reduce((a,i)=>a+i.p,0)/2);
function where(e){if(e.z){const c=campZ(e.z);return 'dentro d'+c.n.replace(/^(a|o|as|os) /,(m,q)=>({a:'a ',o:'o ',as:'as ',os:'os '})[q])}let b=null,bd=1e9;for(const c of CAMPS){const d=dist(e,c);if(d<bd){bd=d;b=c}}return bd<9?'perto d'+b.n:(dist(e,VIL)<VIL.r+3?'perto da vila':'na estrada')}
function fresh(){
  S={day:1,tick:0,favor:3,nid:1,heroes:[],mon:[],graves:[],log:[],nm:{},meet:{},spawnT:0};
  idx();initVill();for(let i=0;i<3;i++)recruit(true);
  CAMPS.forEach(c=>{if(c.deep)return;spawnMon(c,true);c.bossT=0;for(let i=1;i<c.cnt;i++)spawnMon(c)});
  chron('chegada','O reino desperta. Três aventureiros se reúnem na taverna da vila. Daqui em diante, ninguém esquece nada.');
  sel=0;FX=[];BUB=[]}
const VR=[['Fazendeiro',[[0,7.5],[-3,5]],1],['Ferreiro',[[-13.6,4.6],[-10,3]],1],['Mercador',[[-6.5,2.6],[5.5,2.6]],1],['Padre',[[-2,-2.4],[-5.5,6]],0],['Guarda',[[-8,-6],[8,-6],[8,6],[-8,6]],0],['Guarda',[[8,6],[-8,6],[-8,-6],[8,-6]],0],['Lavadeira',[[0,2.2],[-3,4.5]],1],['Taverneira',[[-4.7,-2.6],[-3,-1]],1],['Caçador',[[7,5],[-7,5]],0],['Aldeão',[[-2,-1],[2,3],[-3,0]],0],['Pescador',[[9,-1],[9,3]],1],['Lenhador',[[-9,8],[-6,10]],1],['Bardo',[[2,-2],[-2,1],[3,2]],0],['Sábia',[[6,-3],[3,-4]],0],['Pastora',[[-4,8.5],[4,8.5]],0],['Mensageiro',[[0,-5],[0,5],[-6,0],[6,0]],0],['Curandeira',[[-2,1],[3,2]],0],['Estalajadeiro',[[2,-2],[-3,0]],0],['Pedreiro',[[6,0],[6,-3]],1],['Tecelã',[[-6,0],[-3,4.5]],1],['Ourives',[[0,5],[2,3]],1],['Vendedora',[[3,-4],[5.5,2.6]],0]];
function initVill(from){if(!from)S.vill=[];VR.forEach((r,i)=>{if(from&&i<from)return;const n=uname(HN),v={id:S.nid++,k:'v',name:n,role:r[0],look:i,st:r[1],work:r[2],i:0,wait:rnd(0,200),x:VIL.x+r[1][0][0]+rnd(-.5,.5),y:VIL.y+r[1][0][1]+rnd(-.5,.5),mem:[],alive:true,walk:0,dir:2,gossip:0};S.vill.push(v);S.nm[v.id]={n,k:'v'};mem(v,`Vive na vila e trabalha como ${r[0].toLowerCase()}.`)},);idx()}
function villTick(v){
  if(v.atkT>0)return;let near=null,nd=99;for(const m of S.mon)if(m.alive){const d=dist(v,m);if(d<nd){nd=d;near=m}}
  if(near&&nd<6.5){v.scared=120;if(!v.said||S.tick-v.said>900){v.said=S.tick;talk(v,'scared',{},1);mem(v,`Vi ${mname(near)} rondando a vila.`)}}
  if(v.scared<=0&&R()<.0009)talk(v,'vill',{},1);
  if(v.scared>0){v.scared--;moveTo(v,VIL.x,VIL.y+1.5,1.5);return}
  if(v.wait>0){v.wait--;if(v.work&&v.wait%110===0&&v.at)v.atkT=22;
    if(v.wait%400===0&&R()<.5)for(const o of S.vill)if(o!==v&&dist(o,v)<2.6&&S.tick-(v.gossip||0)>1500&&o.mem.length>1){v.gossip=S.tick;const mm=pick(o.mem.slice(1));say(v,'Ouvi dizer: '+mm.t.replace(/^(\w)/,c=>c.toLowerCase()));mem(v,`${o.name} me contou: “${mm.t}”`);break}
    return}
  const p=v.st[v.i%v.st.length],tx=VIL.x+p[0],ty=VIL.y+p[1];
  if(dist(v,{x:tx,y:ty})>.5){moveTo(v,tx,ty,.55);v.at=false}else{v.at=true;v.wait=250+R()*350|0;v.i++}}
function recruit(silent){
  const cls=pick(Object.keys(CLS)),n=uname(HN),trait=pick(Object.keys(TR));
  const h={id:S.nid++,k:'h',name:n,cls,trait,lvl:1,xp:0,gift:0,gear:{},x:VIL.x+rnd(-2,2),y:VIL.y+rnd(-2,2),ox:rnd(-4.2,4.2),oy:rnd(-3.2,3.2),state:'rest',tgt:0,help:0,cd:0,cd2:0,faith:0,bonds:{},fled:{},revenge:0,mem:[],kills:0,titles:[],alive:true,walk:0,fx:1,born:S.day,age0:18+(R()*14|0)};
  h.hp=heroMax(h);S.heroes.push(h);S.nm[h.id]={n,k:'h'};idx();
  mem(h,`Chegou à vila como ${CLSN[cls].toLowerCase()}, de temperamento ${trait}.`);
  if(!silent)chron('chegada',`${n} (${CLSN[cls].toLowerCase()}, ${trait}) chega à vila em busca de glória.`);
  return h}
const avgLvl=()=>{const a=S.heroes.filter(h=>h.alive);return a.length?a.reduce((s,h)=>s+h.lvl,0)/a.length:1};
const DIFF=()=>[{m:.85,d:1.35,h:1.12,n:'Tranquilo'},{m:1,d:1,h:1,n:'Normal'},{m:1.15,d:.75,h:.92,n:'Brutal'}][(S&&S.diff!==undefined)?S.diff:1];
const MINH=()=>{const l=S.heroes.filter(h=>h.alive).map(h=>h.lvl);return l.length?Math.min(...l):1},HREF0=0,HREF=()=>{const l=S.heroes.filter(h=>h.alive).map(h=>h.lvl);return l.length?Math.round((Math.max(...l)*2+l.reduce((a,b)=>a+b,0)/l.length)/3):1},CTGT=c=>{const t=Math.round(Math.min(HREF()+3,Math.round(HREF()*.75+c.lv*.3))*DIFF().m);return c.lv<=2?Math.max(c.lv,Math.min(t,MINH()+2)):t};
function spawnMon(c,boss){
  const kind=boss?c.boss:pick(c.kinds),lvl=Math.max((boss?2:0)+c.lv+(R()*2|0)+Math.min(7,Math.floor(S.day/18)),CTGT(c)-(R()*2|0)+(boss?2:0));
  const m={id:S.nid++,k:'m',boss:!!boss,kind,name:uname(MN),camp:c.id,lvl,x:c.x+rnd(-2,2),y:c.y+rnd(-2,2),state:'idle',cd:0,mem:[],kills:[],scars:[],loot:[],title:'',grudge:0,hunt:0,huntEnd:0,fleeing:false,fledFrom:{},alive:true,walk:0,fx:-1,wx:c.x,wy:c.y,wt:0};
  if(c.t&&(boss||c.guard)){m.z=c.id;m.x=c.rm.cx+rnd(-2,2);m.y=c.rm.cy+rnd(-1,1)}else solid(m);m.hp=monMax(m);S.mon.push(m);S.nm[m.id]={n:m.name,k:'m'};idx();if(boss&&c.t&&!c.guard){c.guard=1;for(let i=0;i<2;i++){const g=spawnMon(c,false);g.lvl=Math.max(g.lvl,m.lvl-2);g.hp=monMax(g)}c.guard=0}mem(m,`Nasceu ${c.n.replace(/^(as|os|a|o) /,(m,x)=>({a:'na ',o:'no ',as:'nas ',os:'nos '})[x])}.`);return m}

/* ---------- vínculos ---------- */
function badd(a,b,v){
  const o=a.bonds[b.id]||0,n=o+v;a.bonds[b.id]=n;
  if(o<5&&n>=5){mem(a,`Tornou-se grande amigo de ${b.name}.`);if(a.id<b.id)chron('amizade',`${a.name} e ${b.name} se tornaram grandes amigos.`)}
  if(o>-4&&n<=-4){mem(a,`Passou a desprezar ${b.name}.`);chron('fuga',`${a.name} passou a desprezar ${b.name}.`)}}
function bond(a,b,v){badd(a,b,v>0?v*TR[a.trait].rate:v);badd(b,a,v>0?v*TR[b.trait].rate:v)}
function say(e,t,delay,force){if(!force&&(BUB.length>=4||(e.k==='v'&&BUB.length>=2)))return false;if(BUB.some(b=>{if(b.id===e.id)return true;const o=E(b.id);return o&&dist(o,e)<3.2}))return false;BUB.push({id:e.id,t,ttl:380,w:delay||0});return true}
/* ---------- falas ---------- */
const SP={
h:{
 rest:['Que cansaço... uma caneca resolve.','Preciso afiar minhas coisas antes de sair.','A vila está tranquila hoje.','Alguém viu meu cantil?','Dormiria uma semana inteira.','Essas cicatrizes não doem mais... quase.','Será que hoje chove?','Boa comida, boa cama. O que mais um herói quer?','Ainda sinto o cheiro de fumaça nas roupas.','Preciso de botas novas.','Quando eu me aposentar, abro uma taverna.','Escutei rumores sobre tesouros em cavernas.','Que silêncio bom.','Cuidado com o que bebe aqui, {n} avisou a si mesmo.','Hora de reorganizar a mochila.'],
 depart:['Hora de trabalhar.','Vamos acabar com isso.','Voltarei antes do anoitecer.','Os monstros não vão se matar sozinhos.','Rumo à aventura!','Que os deuses me guardem.','Sinto que hoje é meu dia.','Pé na estrada.','Mais uma caçada.','Vou atrás de {k}.'],
 travel:['A estrada está longa.','Sinto que estou sendo observado...','Esse caminho é mais perigoso que parece.','Falta pouco.','Meus pés doem.','Silêncio demais. Isso não é bom sinal.','Ouvi dizer que {k} anda por aqui.','Atenção ao redor.','Que paisagem bonita para morrer...','Se eu voltar rico, pago uma rodada.'],
 start:['Sua hora chegou!','Venha!','Prepare-se!','Em nome da vila!','Não vou recuar!','Isso vai doer... em você!','Mais um para a lista.','Aqui vamos nós!','Você não devia ter vindo.','Lutem comigo!'],
 hurt:['Ugh... isso doeu.','Estou sangrando!','Preciso aguentar mais um pouco.','Não vou cair aqui!','Minha vista escurece...','Maldição!','Alguém me ajude!','Ainda de pé!'],
 win:['Um a menos.','Sem rancor.','Foi fácil.','Próximo!','Isso é pelos que caíram.','Nada mal.','Vitória!','Os deuses sorriram.','Ufa. Essa foi por pouco.','Tragam o próximo!'],
 flee:['Recuar! Recuar!','Isso é demais para mim!','Volto para a vila!','Eu volto depois!','Não vale a pena morrer hoje.','Socorro!','Estratégia! É estratégia!','Corram!'],
 home:['Em casa, finalmente.','Estou vivo. Isso basta.','Preciso de uma poção.','Que dia...','Pelo menos voltei inteiro. Quase.','Alguém me traga água.','Sobrevivi.'],
 lvl:['Estou mais forte!','Sinto o poder crescer!','Mais um nível!','Treinar compensa.','Os deuses me abençoaram.','Agora sim!','Cada batalha me ensina algo.'],
 loot:['Olha só o que eu achei!','Isso vai servir!','Presente dos deuses!','Tinha que ser meu.','Brilha mais que a anterior.','Nada mau, nada mau!','Isso é bom. Isso é muito bom.','Finalmente um equipamento decente.'],
 night:['A noite está escura demais.','Dizem que de noite eles ficam mais fortes.','Acendam uma tocha.','Não gosto da noite.','Esse silêncio me arrepia.'],
 rain:['Essa chuva não para!','Minhas botas estão encharcadas.','Chuva boa para dormir.','A armadura vai enferrujar...','Pelo menos lava o sangue.'],
 snow:['Que frio!','Meus dedos congelaram.','Esse gelo é traiçoeiro.','Nunca mais reclamo do calor.'],
 chat:['Como foi a caçada?','Cuide-se lá fora.','Você viu aquele {k}?','Uma rodada por minha conta.','Lembra do dia em que quase morremos?','Fico mais tranquilo com você por perto.','Vamos juntos da próxima vez.','Trocaria meu elmo por uma boa noite de sono.'],
 reply:['Com certeza.','Pode deixar.','Ha! Verdade.','Sempre.','Só se você pagar.','Estou contigo.','Combinado.','Quem diria, hein?'],
 grief:['Sinto falta dele...','Ele não merecia isso.','Vou vingar {o}.','Não esqueço {o}.'],
 festa:['Viva a vila!','Mais uma rodada!','Que festa boa!','Dancem, bravos!'],
 dragon:['É o dragão! Todos juntos!','Pelo reino!','Que os deuses nos protejam!','Mirem nas asas!','Hoje entramos na lenda!','Não recuem!'],raid:['Eles estão na vila!','Defendam as casas!','Protejam os aldeões!','Não passarão!']},
cls:{
 guerreiro:{start:['Meu escudo é minha muralha!','Aço contra aço!','Fique firme!'],win:['A espada fala por mim.','Mais um tombou diante do meu escudo.'],rest:['Preciso reforçar o escudo.','Lâmina afiada, mente tranquila.']},
 clerigo:{start:['A luz me guia!','Que a luz o consuma!','Os deuses estão comigo!'],win:['Que descanse em paz.','A luz venceu.'],rest:['Vou rezar pelos caídos.','Hora da prece da tarde.']},
 arqueiro:{start:['Já estou mirando!','Sem erro!','Uma flecha basta.'],win:['Direto no alvo.','Nem viu de onde veio.'],rest:['Preciso de flechas novas.','Encerar o arco é um ritual.']},
 maga:{start:['Sinta o poder arcano!','Vai arder!','Studium arcanum!'],win:['Cinzas e silêncio.','Fascinante... e fatal.'],rest:['Meus grimórios estão bagunçados.','Preciso estudar um novo feitiço.']},
 ladino:{start:['Nem vai me ver!','Pelas costas é mais divertido.','Rápido e limpo!'],win:['Foi só um arranhão.','Sem testemunhas.'],rest:['Contar moedas é meu hobby.','Se tem fechadura, eu abro.']},
 barbaro:{start:['AAARGH!','Sangue e glória!','Vou esmagar vocês!'],win:['HA! Fraco!','Mais! Eu quero mais!'],rest:['Cerveja. Muita cerveja.','Carne! Preciso de carne!']},
 paladino:{start:['Pela honra!','Em nome da justiça!','Prepare-se para o julgamento!'],win:['Justiça foi feita.','A honra permanece.'],rest:['Meu juramento não descansa.','Vou polir a armadura.']},
 druida:{start:['A natureza se ergue!','As raízes lhe prendem!','A floresta não perdoa!'],win:['A terra reclama o que é dela.','O ciclo continua.'],rest:['As árvores sussurram hoje.','Preciso de ervas frescas.']},
 cacador:{start:['A presa está marcada.','Silêncio na mata.','Sem pressa, sem erro.'],win:['Mais um troféu.','A floresta agradece.'],rest:['Afio as pontas das flechas.','Hoje tem caça assada.']},
 bardo:{start:['Uma canção para a luta!','Ouçam o meu acorde!','Que a plateia aplauda!'],win:['Isso rende uma balada.','Vou cantar sobre este dia.'],rest:['Afinando o alaúde.','Quem quer ouvir uma história?']},
 bruxo:{start:['As sombras me obedecem.','Sua vida me pertence.','Sinta a maldição!'],win:['Só restou o silêncio.','A escuridão agradece.'],rest:['Estudo velhos grimórios.','A lua cheia me dá forças.']},
 cavaleiro:{start:['Carregar!','Por meu juramento!','Mantenham a formação!'],win:['A linha se manteve.','Honra ao reino.'],rest:['Cuido do meu cavalo.','Polir a armadura é meditar.']},
 xama:{start:['Os espíritos escutam!','O trovão me responde!','Totem, proteja-nos!'],win:['Os ancestrais sorriem.','O vento leva o inimigo.'],rest:['Converso com os espíritos.','Preparo ervas e ossos.']},
 monge:{start:['Respire... e ataque!','Punhos são suficientes.','O equilíbrio é tudo.'],win:['A mente vence a força.','Sem raiva. Sem pressa.'],rest:['Meditação ao nascer do sol.','Corpo e mente em harmonia.']}},
trait:{
 corajoso:{start:['Não tenho medo de nada!','Quem tem medo, fica em casa!'],hurt:['Isso é só um arranhão!'],flee:['Recuo tático... só dessa vez.']},
 covarde:{start:['Eu... eu consigo fazer isso.','Por favor, que seja rápido...','Meus joelhos tremem!'],hurt:['Eu disse que era má ideia!','Mamãe!'],flee:['Eu sabia! Eu sabia!','Fujam, seus tolos!']},
 leal:{start:['Por meus amigos!','Ninguém fica para trás!'],win:['Estamos juntos nessa.'],grief:['Jurei protegê-lo...']},
 orgulhoso:{start:['Sabe quem eu sou?!','Vão cantar meu nome!'],win:['Mais uma canção para os bardos.','Escrevam isso nos livros!'],flee:['Isso nunca aconteceu.']},
 ganancioso:{start:['Espero que carregue algo valioso!','Hora do pagamento!'],win:['Vamos ver o que tem nos bolsos.','Lucrativo!'],loot:['Ouro! Digo... equipamento!']}},
m:{
 gen:{start:['Grrr!','Vou te destruir!','Sua carne será minha!','Ninguém passa!'],hurt:['Argh!','Isso... dói...','Maldito!'],flee:['Recuar!','Não... ainda não!'],win:['Mais um!','Fraco.'],idle:['*rosna*','Tem alguém por aqui...','Que tédio.']},
 goblin:{start:['Hihihi! Matar! Matar!','Brilhante! Me dá!','Goblins são muitos! Você é um!','Eeeek!'],hurt:['Ai! Ai! Ai!','Meu nariz!'],flee:['Fugir! Fugir!','Mamãe goblin!'],win:['Hihi! Mais um pro saco!'],idle:['Sinto cheiro de comida.','Cadê meu pão?','Hihi...']},
 orc:{start:['WAAAGH!','Esmagar humano!','Sangue pra Ruk!','Kill! Kill!'],hurt:['Humano forte...','Meu braço!'],flee:['Orcs recuam... só um pouco.'],win:['Orc ganha!','Mais caveira pro colar!'],idle:['Orc com fome.','Humano cheira mal.','Onde tem briga?']},
 esq:{start:['*ossos rangem*','Junte-se a nós...','Nós nunca descansamos.','Seu fim é a nossa fome.'],hurt:['*crack*','Ossos... quebrados...'],flee:['Retornar... à terra...'],win:['Mais um para a legião.','Descanse... conosco.'],idle:['*clac clac*','O silêncio é eterno.','Tantos anos aqui...']},
 zumbi:{start:['Cééérebro...','Uuuuhhh...','Fome...','Gruuuh!'],hurt:['Uhhh...','Aaargh...'],flee:['Uuuh... uuuh...'],win:['Hummm... carne.'],idle:['Uuuuh...','Fome... sempre fome...','*arrasta os pés*']},
 lobo:{start:['Grrrrr!','AUUUUU!','*rosna ferozmente*','*mostra os dentes*'],hurt:['*ganido*','*uiva de dor*'],flee:['*foge com o rabo entre as pernas*'],win:['*uiva vitorioso*'],idle:['*fareja o ar*','Auuuu...','*rosna baixinho*']},
 troll:{start:['TROLL ESMAGAR!','Pequeno herói! Pequeno lanche!','Roooar!','Hmm... carne mole!'],hurt:['Ai! Troll machucado!','Isso doeu, anão!'],flee:['Troll não gosta de sangrar!'],win:['Troll ganhou! Troll feliz!'],idle:['Hmm... fome.','Troll quer cochilo.','Cadê o almoço?']},
 mino:{start:['Meu labirinto, minhas regras!','Eu sou o touro da perdição!','Corra, se puder!','Mugir de guerra!'],hurt:['Mmmuuuh!','Você ousa ferir um touro?!'],flee:['Voltarei mais forte!'],win:['O labirinto cobra!','Mais um para os chifres.'],idle:['Sinto cheiro de medo.','Há muito não caço.']},
 cult:{start:['Em nome do abismo!','O mestre exige sacrifícios!','Sua alma é nossa!','Cânticos antigos, poder novo!'],hurt:['O mestre vai me salvar...','Impossível!'],flee:['O ritual... continuará sem mim!'],win:['O abismo agradece.','Uma alma a mais para o mestre.'],idle:['*murmura um cântico*','As estrelas se alinham...','Silêncio. O mestre fala.']},
 band:{start:['A bolsa ou a vida!','Passa o ouro!','Nem tente correr!','Peguem ele, rapazes!'],hurt:['Droga, esse sabe lutar!','Meu ombro!'],flee:['Vamos nessa, rapazes!','Hoje não!'],win:['Foi fácil. Vamos ver os bolsos.','Mais um otário.'],idle:['Quando passa a próxima caravana?','Vou contar o butim.','Que vida de cachorro...']},
 dragao:{start:['*ruge*','Insetos! Eu queimei reinos inteiros!','Cinzas... tudo vira cinzas!','Quem ousa acordar-me?','Seu ouro será meu!'],hurt:['Rrraaargh!','Suas lâminas coçam!','Impossível!'],flee:['*bate as asas*'],win:['*ruge de triunfo*','Mais um punhado de cinzas.'],idle:['*solta fumaça*','*rosna baixo*']},
 lag:{start:['Ssssua carne ssserá minha!','Ssssinto seu medo!','Ssssss!','O pântano não perdoa, ssser!'],hurt:['Sssss! Ferida!','Ssseu verme!'],flee:['Voltar à lama... ssss.'],win:['Ssssucesso!'],idle:['Ssss... ssabor de chuva.','O sssol queima...']}},
v:{
 Fazendeiro:['A colheita vem boa este ano.','Essas pragas vão me arruinar.','Se chover, salva a plantação.','Terra boa, trabalho duro.','Os corvos comem mais que eu!','Dia de sol, dia de arar.'],
 Ferreiro:['O ferro canta quando está bom.','Preciso de mais carvão.','Essa lâmina vai durar uma vida.','Traga-me aço de qualidade!','Martelo certo, golpe certo.','Cada espada tem um dono.'],
 Mercador:['Poções! Frescas, quase frescas!','Preço bom, só hoje!','Temos de tudo, menos garantia.','Entrega rápida, desde que ninguém morra!','Tapetes de Oriente... ou quase.','Mais barato que no vizinho!'],
 Padre:['Que os deuses os acompanhem.','A fé é a melhor armadura.','Rezem pelos caídos.','A luz sempre vence a escuridão.','Venham à capela no próximo dia.','Que paz esta vila merece.'],
 Guarda:['Tudo calmo por aqui.','Ninguém entra sem eu saber.','Fim de turno ainda longe...','Vi umas sombras ontem.','Meu posto, minha honra.','Não durmo em serviço. Quase nunca.'],
 Lavadeira:['Essa roupa nunca fica limpa!','Sangue sai com vinagre, sabia?','Lavar, lavar, lavar...','Quem sujou tanto esta capa?','O rio hoje está gelado.'],
 Taverneira:['Cerveja gelada, histórias quentes!','Cuidado com o chão, ainda está molhado.','Mais uma rodada?','Aqui ninguém brigou hoje. Milagre!','Sopa do dia: surpresa.','Não aceito fiado de herói!'],
 Caçador:['Pegadas frescas na floresta.','Hoje o jantar é coelho.','Lobos andam ousados.','Vi um cervo de chifres dourados.','Silêncio ajuda a caçar.'],
 Aldeão:['Que dia lindo, não é?','Ouvi dizer que tem monstros perto.','Os heróis nos salvam sempre.','Preciso lembrar de comprar pão.','Minha avó dizia que ia chover.','Será que o festival vem logo?'],
 Pescador:['Os peixes não mordem hoje.','Peguei um do tamanho do braço!','O rio sabe de tudo.','Paciência é tudo na pesca.','Isca nova, sorte nova.'],
 Lenhador:['Mais uma árvore, mais um dia.','Machado afiado, trabalho rápido.','Cuidado! Árvore caindo!','Madeira boa, lareira quente.','Os pinheiros brancos são difíceis.'],
 Bardo:['♪ Ó herói, ó herói... ♪','Quer ouvir uma balada?','Essa história vai virar canção!','Lá-lá-lá, a vida é uma estrada.','Preciso de uma rima para "dragão".','Cada herói merece uma música.'],
 Curandeira:['Ervas frescas para todos!','Quem está ferido?','Chá de camomila ajuda.','Nenhum herói deixa a vila sem curativo.','Cuide desse ombro!'],
 Estalajadeiro:['Quartos limpos e camas macias!','Quem vai pedir o ensopado?','Ninguém dorme sem pagar.','A cama está quente.'],
 Pedreiro:['Pedra por pedra, a vila cresce.','Esse muro aguenta qualquer troll.','Falta argamassa!','Trabalho bom dura séculos.'],
 Tecelã:['Linha nova, capa nova.','Tecer é paciência.','Essa túnica vai ficar linda.','Preciso de mais lã.'],
 Ourives:['Brilho de ouro puro!','Ouro não mente.','Esse anel é peça rara.','Cuidado com as mãos, é delicado.'],
 Vendedora:['Frutas frescas!','Pão quentinho!','Leve dois, pague um... quase.','Tudo fresco do dia!'],
 Sábia:['As estrelas dizem que algo vem.','O conhecimento é um fardo leve.','Anotei tudo no livro.','Os monstros têm padrões, sabia?','Leio as runas toda manhã.'],
 Pastora:['Mééé! Voltem, ovelhas!','Mais uma noite sem lobos.','Minhas ovelhas, minhas amigas.','O pasto está verde.','Cuidado com os lobos negros...'],
 Mensageiro:['Mensagem urgente! Ou quase.','Corro mais rápido que boato.','Cartas do reino!','Já corri meio mundo hoje.','Sem notícia ruim hoje, graças aos deuses.']},
 scared:['Monstros!','Socorro!','Chamem os heróis!','Corram!','Estão invadindo!','Salvem-se quem puder!','Pelos deuses!','Escondam as crianças!'],
 rain:['Lá vem chuva...','Ainda bem que colhi ontem.','Que chuvarada!','Alguém tem um guarda-chuva?','Lama, lama, lama.'],
 night:['Já escureceu...','Hora de fechar tudo.','Boa noite, vila.','Que as tochas não apaguem.'],
 raid:['Invasores na vila!','Socorro, estão atacando!','Fechem as portas!','Heróis, ajudem!','Estão nas nossas casas!'],
 festa:['Que festa linda!','Viva os heróis!','Alguém dança comigo?','Mais música!','A melhor noite do ano!'],
 hero:['{n} é nosso herói!','Que Deus proteja {n}!','Aí vem {n}!','{n} voltou! Graças aos deuses.','Olhem, é {n}!']
};
const FAM=k=>/dragao/.test(k)?'dragao':/goblin/.test(k)?'goblin':/orc/.test(k)?'orc':/esqueleto|cavaleiro|necro/.test(k)?'esq':/zumbi/.test(k)?'zumbi':/lobo|lobis/.test(k)?'lobo':/troll|ogro/.test(k)?'troll':/minotauro/.test(k)?'mino':/cultista|bruxa/.test(k)?'cult':/bandido|assassino|ladrao/.test(k)?'band':/lagarto/.test(k)?'lag':'gen';
const CDT={start:700,win:300,hurt:900,rest:1600,depart:900,travel:2000,flee:500,home:1200,lvl:0,loot:0,idle:2600,night:2500,rain:2200,snow:2200,chat:1800,reply:0,grief:2000,festa:700,raid:600,dragon:900,scared:500,hero:900,vill:1100};
function talk(e,ctx,a,p){a=a||{};if(p!==undefined&&R()>p)return false;e.tk=e.tk||{};const cd=CDT[ctx]??600;if(S.tick-(e.tk[ctx]??-1e9)<cd||S.tick-(e.tkA??-1e9)<120)return false;
  let pool=[];if(e.k==='h'){pool=[...(SP.h[ctx]||[]),...(SP.cls[e.cls]?.[ctx]||[]),...(SP.trait[e.trait]?.[ctx]||[])];if(!pool.length)return false;if(SP.cls[e.cls]?.[ctx]&&R()<.45)pool=SP.cls[e.cls][ctx];else if(SP.trait[e.trait]?.[ctx]&&R()<.3)pool=SP.trait[e.trait][ctx]}
  else if(e.k==='m'){pool=[...(SP.m.gen[ctx]||[]),...(SP.m[FAM(e.kind)]?.[ctx]||[]),...(SP.m[FAM(e.kind)]?.[ctx]||[])]}
  else{pool=ctx==='vill'?SP.v[e.role]||SP.v.Aldeão:ctx==='hero'?SP.hero:SP[ctx]||[]}
  if(!pool.length)return false;const t=pick(pool).replace(/\{n\}/g,a.n||e.name||'').replace(/\{o\}/g,a.o||'').replace(/\{k\}/g,a.k||'monstros');
  if(say(e,t,a.d||0,a.force)===false)return false;e.tk[ctx]=S.tick;e.tkA=S.tick;return true}


/* ---------- movimento e combate ---------- */
let BLK=null;
function buildBlk(){BLK=new Uint8Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=i+.5,y=j+.5;let b=0;for(const[dx,dy]of[[0,0],[.42,.42],[-.42,.42],[.42,-.42],[-.42,-.42]])if(inOB(x+dx,y+dy)){b=1;break}
  if(!b)for(const L of LAKES)if(Math.hypot((x-L.x)/(L.rx+.3),(y-L.y)/(L.ry+.3))<1){b=1;break}
  if(!b&&!isBridge(x,y)&&Math.abs(x-RIV(y))<RHW+.05)b=1;if(i<1||j<1||i>=W-1||j>=H-1)b=1;BLK[j*W+i]=b}}
const cell=(x,y)=>(y|0)*W+(x|0);
function clear(ax,ay,bx,by){const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/.4);for(let k=1;k<n;k++){const t=k/n;if(BLK[cell(ax+(bx-ax)*t,ay+(by-ay)*t)])return false}return true}
function freeCell(x,y){const cx=x|0,cy=y|0;if(!BLK[cy*W+cx])return[cx,cy];for(let r=1;r<6;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const a=cx+i,b=cy+j;if(a>0&&b>0&&a<W&&b<H&&!BLK[b*W+a])return[a,b]}return[cx,cy]}
const GS=new Float32Array(1),NB=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.41],[1,-1,1.41],[-1,1,1.41],[-1,-1,1.41]];
function astar(sx,sy,gx,gy){const N=W*H,g=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),open=[],s0=sy*W+sx,g0=gy*W+gx;g[s0]=0;open.push([0,s0]);
  const push=(it)=>{open.push(it);let i=open.length-1;while(i>0){const p=(i-1)>>1;if(open[p][0]<=open[i][0])break;[open[p],open[i]]=[open[i],open[p]];i=p}},pop=()=>{const t=open[0],l=open.pop();if(open.length){open[0]=l;let i=0;for(;;){let a=2*i+1,b=a+1,m=i;if(a<open.length&&open[a][0]<open[m][0])m=a;if(b<open.length&&open[b][0]<open[m][0])m=b;if(m===i)break;[open[m],open[i]]=[open[i],open[m]];i=m}}return t};
  let it=0;while(open.length&&it++<20000){const[,c]=pop();if(c===g0)break;const cx=c%W,cy=(c/W)|0;for(const[dx,dy,w]of NB){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(BLK[n]&&n!==g0)continue;if(dx&&dy&&(BLK[cy*W+nx]||BLK[ny*W+cx]))continue;const ng=g[c]+w;if(ng<g[n]){g[n]=ng;from[n]=c;push([ng+Math.hypot(gx-nx,gy-ny),n])}}}
  if(from[g0]<0&&g0!==s0)return null;const p=[];for(let c=g0;c!==-1&&c!==s0;c=from[c])p.push([c%W+.5,((c/W)|0)+.5]);return p.reverse()}
function waypoint(e,x,y){const gk=freeCell(x,y);if(!e.pa||Math.abs((e.pg||[0,0])[0]-gk[0])+Math.abs((e.pg||[0,0])[1]-gk[1])>2||S.tick-(e.pt||0)>300){const sc0=freeCell(e.x,e.y);e.pa=astar(sc0[0],sc0[1],gk[0],gk[1])||[];e.pg=gk;e.pt=S.tick;e.pi=0}
  const pa=e.pa;if(!pa.length)return null;let best=-1;for(let k=Math.min(pa.length-1,(e.pi||0)+10);k>=(e.pi||0);k--){if(clear(e.x,e.y,pa[k][0],pa[k][1])){best=k;break}}if(best<0)best=Math.min(pa.length-1,e.pi||0);e.pi=best;if(dist(e,{x:pa[best][0],y:pa[best][1]})<.6&&best<pa.length-1)e.pi=++best;return pa[best]}
function inStep(e,x,y,sp,c){const r=c.rm;x=cl(x,r.x0+1,r.x0+r.w-1);y=cl(y,r.y0+1.4,r.y0+r.h-.6);const dx=x-e.x,dy=y-e.y,d=Math.hypot(dx,dy);if(d<.05)return;const st=Math.min(d,.04*sp);e.x=cl(e.x+dx/d*st,r.x0+.8,r.x0+r.w-.8);e.y=cl(e.y+dy/d*st,r.y0+1.2,r.y0+r.h-.4);if(Math.abs(dx)>.02)e.fx=dx>0?1:-1;{const ax=Math.abs(dx),ay=Math.abs(dy);e.dir=ax>ay?(dx>0?3:1):(dy>0?2:0)}e.sd=(e.sd||0)+st;e.walk++}
function moveTo(e,x,y,sp){const ez=e.z||0,tz=zoneAt(x,y);
  if(ez!==tz){if(ez){const c=campZ(ez),r=c.rm;if(Math.hypot(e.x-r.ex,e.y-r.ey)<1.2){ef('ring',e.x,e.y,'#8fa0ff',{max:24,r:1.6});e.z=0;e.x=c.x+rnd(-.8,.8);e.y=c.y+1.8;ef('ring',e.x,e.y,'#8fa0ff',{max:24,r:1.6});if(e.k==='h')mem(e,`Saiu d${c.n.replace(/^(a|o|as|os) /,(m,q)=>({a:'a ',o:'o ',as:'as ',os:'os '})[q])}.`)}else inStep(e,r.ex,r.ey,sp,c);return}
    const c=campZ(tz);if(Math.hypot(e.x-c.x,e.y-(c.y+1.6))<1.4){ef('ring',e.x,e.y,'#8fa0ff',{max:24,r:1.6});e.z=tz;e.x=c.rm.ex+rnd(-1,1);e.y=c.rm.ey-.8;ef('ring',e.x,e.y,'#8fa0ff',{max:24,r:1.6});if(e.k==='h'){mem(e,`Entrou n${c.n.replace(/^(a|o|as|os) /,(m,q)=>({a:'a ',o:'o ',as:'as ',os:'os '})[q])}.`);FX.push({x:e.x,y:e.y-2.2,t:'Entrou!',ttl:50,c:'#8fa0ff'})}}else moveTo(e,c.x,c.y+1.6,sp);return}
  if(ez){inStep(e,x,y,sp,campZ(ez));return}
  {const r=route(e,x,y);x=r[0];y=r[1]}if(BLK&&!clear(e.x,e.y,x,y)){const w=waypoint(e,x,y);if(w){x=w[0];y=w[1]}}const dx=x-e.x,dy=y-e.y,d=Math.hypot(dx,dy);if(d<.05)return;const st=Math.min(d,.04*sp);{const base=Math.atan2(dy,dx);let ok=false;for(const a of [0,.7,-.7,1.4,-1.4,2.0,-2.0]){const nx=cl(e.x+Math.cos(base+a)*st,1,W-1),ny=cl(e.y+Math.sin(base+a)*st,1.5,H-1);if(!inOB(nx,ny)){e.x=nx;e.y=ny;ok=true;break}}if(!ok){e.x=cl(e.x+dx/d*st,1,W-1);e.y=cl(e.y+dy/d*st,1.5,H-1)}}if(Math.abs(dx)>.02)e.fx=dx>0?1:-1;{const ax=Math.abs(dx),ay=Math.abs(dy);if(e.dir===undefined||Math.abs(ax-ay)>.35*d||(e.dir%2===1)!==(ax>ay)&&Math.abs(ax-ay)>.15*d)e.dir=ax>ay?(dx>0?3:1):(dy>0?2:0)}e.sd=(e.sd||0)+st;e.walk++;solid(e)}
function hit(a,b){
  const ah=a.k==='h';a.atkT=22;{const ddx=b.x-a.x,ddy=b.y-a.y;b.kdx=Math.abs(ddx)>.15?Math.sign(ddx):0;a.dir=Math.abs(ddx)>Math.abs(ddy)?(ddx>0?3:1):(ddy>0?2:0)}let atk=ah?heroAtk(a):monAtk(a);
  const df=(b.k==='h'?CLS[b.cls].def*(1+.1*(tier(b)-1))*(1+.07*(GP(b,'a')+GP(b,'h'))):MK[b.kind].def)*(1+.12*((b.lvl||1)-1));
  let d=atk*rnd(.8,1.2)-df,crit=false;if(b.shield>S.tick)d*=.5;if(ah&&a.cls==='ladino'&&R()<.25){d*=2;crit=true}
  if(!ah)d*=1-Math.min(.2,setInfo(b).bonus*.8);if(!ah&&b.lvl<=3)d*=b.lvl<=2?.65:.8;if(ah&&!crit&&R()<.08*PKN(a,'crit')){d*=1.5;crit=true}if(!ah){d*=1-.05*PKN(b,'guarda');if(R()<.06*PKN(b,'esquiva')){d=-1;FX.push({x:b.x,y:b.y-2,t:'esquivou',ttl:30,c:'#9cf0b0'})}}const evd=d<0;d=Math.max(1,d);if(!ah&&b.gear){const e0=EL[a.kind];if(e0){let n=0;for(const k of['a','h','b','r'])if(b.gear[k]&&b.gear[k].el===e0)n++;if(n)d=Math.max(1,d*(1-.08*n))}}if(ah&&a.gear&&a.gear.w&&a.gear.w.el&&R()<.14){d*=1.5;burst(b.x,b.y-1.3,ELC[a.gear.w.el],12,.2);ef(a.gear.w.el==='fogo'?'flame':'sparks',b.x,b.y,ELC[a.gear.w.el],{max:30,r:2});FX.push({x:b.x,y:b.y-2.2,t:a.gear.w.el,ttl:36,c:ELC[a.gear.w.el]})}if(b.wb&&ah)b.dmg[a.id]=(b.dmg[a.id]||0)+d;if(evd)d=0;if(ah){const vp=PKN(a,'vamp');if(vp&&d>0)a.hp=Math.min(heroMax(a),a.hp+d*.05*vp)}else{const sp=PKN(b,'espinhos');if(sp&&d>0)a.hp=Math.max(1,a.hp-d*.06*sp)}b.hp-=d;a.cd=ah?(a.cls==='maga'?55:45):50;if(b.hp>0&&b.hp<(b.k==='h'?heroMax(b):monMax(b))*.5)talk(b,'hurt',{},.5);else talk(a,'start',{k:b.k==='m'?kn(b.kind):''},.35);
  FX.push({x:b.x+rnd(-.3,.3),y:b.y-1.6,t:Math.round(d)+(crit?'!':''),ttl:40,c:b.k==='h'?'#ff9a8a':'#ffe08a'});
  const rg=ah?CLS[a.cls].rng:MK[a.kind].rng;const hc=b.k==='h'?'#ff7a6a':'#ffe08a';
  if(rg>2){const kd=ah?(a.cls==='maga'||a.cls==='druida'||a.cls==='bruxo'||a.cls==='xama'||a.cls==='bardo'?'orb':a.cls==='clerigo'?'holy':'arrow'):({cultista:'dark',esqueleto_mago:'dark',orc_xama:'dark',goblin_xama:'orb',bruxa:'dark',necromante:'dark'})[a.kind]||'arrow';shoot(a,b,kd)}else{hurtFx(b,hc,crit?10:5);if(crit)SHAKE=6;if(crit)SND.play('crit');hitFx(a,b,ah,crit)}if(crit){ef('star',b.x,b.y-1.3,'#ffe066',{max:16});ef('sparks',b.x,b.y-1,'#ffe066',{max:22,r:2.2})}{const big=d>(b.k==='h'?heroMax(b):monMax(b))*.18;ef('impact',b.x,b.y-1.1,b.k==='h'?'#ff6a5a':(ah&&a.gear&&a.gear.w&&a.gear.w.el?ELC[a.gear.w.el]:'#ffd27a'),{max:big?16:9,r:big?1.8:1.0});if(big)SHAKE=Math.max(SHAKE,4)}
  if(b.hp<=0&&b.alive){b.k==='m'?monDies(b,a):heroDies(b,a)}}
function hitFx(a,b,ah,crit){const ang=Math.atan2(b.y-a.y,b.x-a.x),x=b.x,y=b.y-1;
  if(ah){const c=a.cls;
    if(c==='guerreiro'||c==='paladino'||c==='cavaleiro'){ef('slash',x,y,'#fff1c0',{ang:ang-.3,max:12});ef('star',x,y,'#ffd27a',{max:10})}
    else if(c==='barbaro'){ef('slash',x,y,'#ff9a6a',{ang:ang-.5,max:14});ef('slash',x,y,'#fff',{ang:ang+.5,max:14});ef('dust',b.x,b.y,'#9a8a70',{max:16,vx:.5});if(crit)SHAKE=Math.max(SHAKE,6)}
    else if(c==='ladino'){ef('cross',x,y,'#c9b8ff',{max:12})}
    else if(c==='monge'){for(let i=0;i<3;i++)ef('impact',x+rnd(-.4,.4),y+rnd(-.3,.3),'#ffd27a',{max:7+i*2,r:.9})}
    else if(c==='clerigo'){ef('ring',b.x,b.y,'#fff3a0',{max:16,r:1.4});ef('star',x,y,'#fff3a0',{max:12})}
    else if(c==='bardo'){ef('slash',x,y,'#ffb0e0',{ang:ang-.3,max:11});ef('notes',x,y,'#ffd9ff',{max:24,r:1.2})}
    else ef('slash',x,y,'#fff1c0',{ang:ang-.3,max:12});return}
  const k=a.kind||'';
  if(/lobo|lobisomem/.test(k)){for(let i=0;i<3;i++)ef('slash',x+(i-1)*.3,y,'#ff7a6a',{ang:ang-.9+i*.45,max:11})}
  else if(/lagarto/.test(k)){ef('cross',x,y,'#8fd05a',{max:11});ef('impact',x,y,'#8fd05a',{max:9,r:1.1})}
  else if(/troll|ogro|minotauro/.test(k)){ef('ring',b.x,b.y,'#ffb347',{max:18,r:2});ef('dust',b.x,b.y,'#9a8a70',{max:18,vx:.6});SHAKE=Math.max(SHAKE,3);ef('slash',x,y,'#ff9a6a',{ang:ang-.5,max:13})}
  else if(/esqueleto/.test(k)){ef('slash',x,y,'#e8e0cc',{ang:ang-.3,max:11});ef('star',x,y,'#e8e0cc',{max:9})}
  else if(/zumbi/.test(k)){ef('impact',x,y,'#8fd05a',{max:12,r:1.3});ef('dust',b.x,b.y,'#6a8a4a',{max:14,vx:.3})}
  else if(/assassino|bandido/.test(k)){ef('cross',x,y,'#ffd0d0',{max:11})}
  else if(/cultista|necromante|bruxa|xama/.test(k)){ef('vortex',b.x,b.y,'#a040ff',{max:20,r:1.6});ef('impact',x,y,'#c07aff',{max:10,r:1.1})}
  else if(/orc/.test(k)){ef('slash',x,y,'#ff9a8a',{ang:ang-.5,max:13});ef('slash',x,y,'#fff',{ang:ang+.4,max:11})}
  else ef('slash',x,y,'#ff9a8a',{ang:ang-.3,max:12});
  if(a.boss){ef('nova',b.x,b.y,'#ff5a3a',{max:18,r:2.4})}}
function meet(h,m){
  const key=h.id+'-'+m.id;if(S.tick-(S.meet[key]??-9999)<1500)return;S.meet[key]=S.tick;
  const ka=m.kills.find(k=>k.id!==h.id&&(h.bonds[k.id]||0)>=2);
  if(ka){say(m,`Lembra de ${ka.name}, ${h.name}? Ele gritou seu nome no fim.`);say(h,`Você vai pagar por ${ka.name}!`,50);mem(h,`Reencontrou ${mname(m)}, o assassino de ${ka.name}.`);mem(m,`Reencontrou ${h.name}, amigo de ${ka.name}.`);chron('fala',`${m.name} provoca ${h.name}: “Lembra de ${ka.name}? Ele gritou seu nome no fim.”`)}
  else if(m.fledFrom[h.id]){say(m,`${h.name}... esta cicatriz é sua. Hoje eu cobro.`);say(h,'Você sobreviveu? Vou terminar o serviço.',50);mem(m,`Reencontrou ${h.name}, dono da minha cicatriz.`);chron('fala',`${m.name} reconhece ${h.name}: “Esta cicatriz é sua. Hoje eu cobro.”`)}
  else if(h.fled[m.id]){say(m,`Voltou para apanhar, ${h.name}? Da última vez você correu.`);say(h,'Desta vez eu não fujo!',50);mem(h,`Enfrentou de novo ${mname(m)}, o monstro de quem fugiu.`);chron('fala',`${m.name} zomba de ${h.name}: “Da última vez você correu.”`)}
  else if(m.kills.length>=2){say(m,`Já mandei ${m.kills.length} para o cemitério. Você é o próximo.`);chron('fala',`${mname(m)} ameaça ${h.name}: “Já mandei ${m.kills.length} para o cemitério.”`)}}

const WBV={fire:{n:['Vermithrax','Ignivorax','Cinderfang','Ashmaw','Drakhul','Pyrotheon'],t:'o Ancião',k:'O DRAGÃO',who:'matou o dragão',dm:1.25,c:'#ff6a1a',fl:['#a82a0a','#ff5a14','#ff9a2a','#ffd24a','#fff3b0'],P:['#8a1e1e','#b83030','#5a1010','#e0b060','#2a0808'],hall:'Dragão',p:6},
 ice:{n:['Glaciax','Kryovar','Frostmaw','Niveroth','Hrimthurs'],t:'o Gélido',k:'O WYRM GLACIAL',who:'matou o Wyrm Glacial',dm:1.45,c:'#7ac8ff',fl:['#1a4a8a','#3a8ae0','#7ac8ff','#bfe8ff','#f0fbff'],P:['#2a5a8a','#4a8ac0','#12304a','#d8f0ff','#08182a'],hall:'Wyrm',p:6},
 venom:{n:['Toxivar','Viperax','Mirevenom','Gorgathal','Spitefang'],t:'o Peçonhento',k:'A WYVERN PEÇONHENTA',who:'matou a Wyvern Peçonhenta',dm:1.3,c:'#8fe03a',fl:['#1a4a0a','#3a8a1a','#7ac83a','#c8f06a','#f0ffc8'],P:['#2a6a1a','#4a9a2a','#143a0a','#e8f0a0','#08200a'],hall:'Wyvern',p:7},
 shadow:{n:['Nyxaroth','Umbraxis','Voidmaw','Morthuul','Tenebris'],t:'o Sombrio',k:'O DRAGÃO SOMBRIO',who:'matou o Dragão Sombrio',dm:1.65,c:'#b04aff',fl:['#2a0a4a','#6a1aa0','#a04aff','#d8a0ff','#f6e8ff'],P:['#3a1a5a','#5a2a8a','#1a0a2a','#c8a0f0','#0a0414'],hall:'Dragão Sombrio',p:8}};
const WBO=['fire','ice','venom','shadow'];
function spawnDragon(){SND.play('dragon');const VR=WBO[(S.wbN||0)%4],V=WBV[VR],ICE=VR==='ice';S.wbN=(S.wbN||0)+1;const hs=S.heroes.filter(h=>h.alive),avg=hs.reduce((a,h)=>a+h.lvl,0)/Math.max(1,hs.length),lvl=Math.max(8,Math.round(avg+2+hs.length*.4));
  const m={id:S.nid++,k:'m',boss:true,wb:1,dmg:{},kind:'dragao',ice:ICE?1:0,vr:VR,name:pick(V.n),camp:'dragao',lvl,x:WBC.x,y:WBC.y,state:'idle',cd:0,mem:[],kills:[],scars:[],loot:[],title:V.t,grudge:0,hunt:0,huntEnd:0,fleeing:false,fledFrom:{},alive:true,walk:0,fx:-1,wx:WBC.x,wy:WBC.y,wt:0};
  m.hp=monMax(m);S.mon.push(m);S.nm[m.id]={n:m.name,k:'m'};idx();solid(m);mem(m,'Despertei após séculos de sono.');S.wbEnd=S.day+5;
  chron('sagrado',`${V.k} ${m.name} despertou no Pico do Dragão! Todos os heróis partem para enfrentá-lo.${VR==='ice'?' Seu sopro gela e o dano é maior.':VR==='venom'?' Seu sopro é venenoso e ela é rápida.':VR==='shadow'?' É o mais perigoso: seu sopro sombrio arrasa armaduras fracas.':''}`);SHAKE=14;ef('ring',m.x,m.y,V.c,{max:60,r:8});ef('pillar',m.x,m.y,V.fl[3],{max:90});
  for(const h of hs){mem(h,`Um dragão, ${m.name}, despertou. O reino inteiro vai enfrentá-lo.`);talk(h,'dragon',{force:1},1)}for(const v of S.vill)talk(v,'scared',{},1)}
function dragonBreath(m,t){SND.play('breath');const ang=Math.atan2(t.y-m.y,t.x-m.x);m.breath=45;m.fx=t.x<m.x?-1:1;ef('flame',m.x,m.y-1.2,(WBV[m.vr]||WBV.fire).c,{ang,max:46,len:7.5,fl:(WBV[m.vr]||WBV.fire).fl});SHAKE=9;
  for(const h of S.heroes){if(!h.alive||h.z)continue;const dx=h.x-m.x,dy=h.y-m.y,d=Math.hypot(dx,dy);if(d>7.8)continue;let da=Math.abs(Math.atan2(dy,dx)-ang);if(da>Math.PI)da=6.283-da;if(da>.6&&d>2.2)continue;
    const dm=Math.max(2,monAtk(m)*(WBV[m.vr]||WBV.fire).dm*(1-.05*GP(h,'a')-.05*GP(h,'h')));h.hp-=dm;hurtFx(h,'#ff9a3a',10);FX.push({x:h.x,y:h.y-2,t:Math.round(dm)+'🔥',ttl:44,c:'#ff9a3a'});if(h.hp<=0&&h.alive)heroDies(h,m)}}
function wbDies(m,h){const ps=S.heroes.filter(o=>o.alive&&(m.dmg[o.id]||dist(o,m)<12));S.dragonsKilled=(S.dragonsKilled||0)+1;for(const o of ps)hallAdd(o,(WBV[m.vr]||WBV.fire).who);SHAKE=18;ef('ring',m.x,m.y,'#ffb347',{max:70,r:9});ef('pillar',m.x,m.y,'#ffd24a',{max:100});ef('beam',m.x,m.y,'#ffd24a',{max:90});
  chron('vitoria',`${(WBV[m.vr]||WBV.fire).k} ${m.name} FOI DERROTADO! ${ps.map(o=>o.name).join(', ')} entram para a lenda.`);
  for(const o of ps){o.xp+=m.lvl*55;o.faith+=2;if(!o.titles.includes('Matador de Dragão'))o.titles.push('Matador de Dragão');const it=mkItem(pick(['w','a','h','b','r']),(WBV[m.vr]||WBV.fire).p,o.cls,(WBV[m.vr]||WBV.fire).hall+' '+m.name);equip(o,it,'Recebeu do tesouro do dragão:');mem(o,`Participei da queda do dragão ${m.name}.`);talk(o,'win',{force:1},1);burst(o.x,o.y-1.5,'#ffd24a',16,.2,.15)}
  for(const v of S.vill){mem(v,`O dragão ${m.name} foi derrotado!`);talk(v,'festa',{},1)}S.wbNext=S.day+40}
function monDies(m,h){if(m.wb)wbDies(m,h);if(m.chain&&S.chain){const it=mkItem(pick(['w','a','h','b','r']),Math.min(6,3+Math.floor(S.day/15)),h.cls,'Caravana Perdida');chron('vitoria',`${h.name} derrubou ${m.name} e recuperou os bens da caravana, o que rendeu o mercador e uma recompensa.`);if(!equip(h,it,'Recompensa do mercador:'))h.gold=(h.gold||0)+it.p*40;S.chain=null;S.chainsDone=(S.chainsDone||0)+1}
  if(m.abyss)abyssWin(m,h);questKill(m,h);if(m.boss||m.wb)repAdd(m.wb?4:1.5);else if(m.title)repAdd(.4);
  SND.play(m.boss?'boss':'die');m.alive=false;m.deadAt=S.tick;h.kills++;ef('soul',m.x,m.y-.6,'#fff',{max:60});ef('dust',m.x,m.y,'#9a8a70',{max:20,vx:.6});if(m.boss||m.title){ef('ring',m.x,m.y,'#ffb347',{max:36,r:5});ef('beam',m.x,m.y,'#ffb347',{max:50})}dieFx(m,'m_'+m.kind,(MSCALE[m.kind]||(/chefe/.test(m.kind)?1.3:1))*(m.boss?1.15:1));if(m.boss){burst(m.x,m.y-1,'#ffb347',60,.3,.06);burst(m.x,m.y-1,'#fff1a8',30,.16,.1);SHAKE=16;ef('flash',0,0,'#fff1c0',{max:14});ef('spiral',m.x,m.y,'#ffd24a',{max:80});ef('ring',m.x,m.y,'#fff',{max:50,r:8});ef('pillar',m.x,m.y,'#ffb347',{max:70})}
  const notable=!!(m.title||m.kills.length||m.grudge===h.id||h.revenge===m.id||m.scars.length);
  h.gold=(h.gold||0)+Math.round(m.lvl*1.8*(m.boss?4:m.title?2:1)*(1+.04*TAL(h,'sor'))/(1+(h.gold||0)/(260+h.lvl*18)));if(m.boss)h.bossK=(h.bossK||0)+1;
  {const base=MK[m.kind].xp*m.lvl*(m.title?2:1)*(m.boss?3:1),G=S.guild||(S.guild={xp:0,lv:1}),gm=1+Math.min(.3,.03*(G.lv-1));let gain=base*gm*(1+.08*PKN(h,'sabio'))*(1+.04*TAL(h,'sor'));
   const weak=S.heroes.filter(o=>o.alive&&o!==h&&o.lvl<=h.lvl-3&&dist(o,m)<9);
   if(weak.length){gain*=.7;for(const o of weak){o.xp+=base*gm*.6;o.guided=(o.guided||0)+1;bond(o,h,.04);if(o.guided%12===0){mem(o,`Aprendi muito lutando ao lado de ${h.name}.`);mem(h,`Ensinei ${o.name} a lutar.`)}}}
   h.xp+=gain;G.xp+=base*.5}
  if(m.boss){S.bossKills=(S.bossKills||0)+1;S.fk=S.fk||{};S.fk[m.camp]=(S.fk[m.camp]||0)+1;if(S.day>=8&&S.day-(S.revLast||-99)>=6&&!(S.rev&&!S.rev.done))S.rev={camp:m.camp,at:S.day+2,done:0};const al=S.heroes.filter(o=>o.alive&&o!==h&&dist(o,m)<9).map(o=>o.name);chron('vitoria',`${h.name} (nv ${h.lvl}) derrubou o chefe ${m.name}, ${kn(m.kind)} de nível ${m.lvl}, ${where(m)}${al.length?', com a ajuda de '+al.join(' e '):', sozinho'}. ${m.kills.length?'O chefe havia matado '+m.kills.length+' herói'+(m.kills.length>1?'s':'')+'. ':''}É o ${S.bossKills}º chefe derrubado no reino.`)}
  if(m.title||m.boss)for(const v of S.vill){mem(v,`${h.name} derrubou ${mname(m)}!`);if(R()<.4)talk(v,'hero',{n:h.name},1)}
  if(m.title){h.titles.push('Algoz de '+m.name);h.faith+=0;mem(h,`Derrubou o temido ${mname(m)}.`);chron('vitoria',`${h.name} derrubou o temido ${mname(m)}! Ganhou o título “Algoz de ${m.name}”.`);
    for(const o of S.heroes)if(o.alive&&o!==h&&(o.bonds[h.id]||0)>=1)mem(o,`Viu ${h.name} derrubar ${mname(m)}.`)}
  else if(notable){mem(h,`Derrotou ${m.name}${m.scars.length?', que carregava uma cicatriz':''}.`);if(m.scars.length||m.grudge===h.id)chron('vitoria',`${h.name} derrotou ${m.name}, o monstro que escapou antes.`)}
  else if(h.kills===1||h.kills%8===0)mem(h,`Já derrotou ${h.kills} monstros.`);
  for(const o of S.heroes){if(!o.alive||o===h)continue;
    if(o.revenge===m.id){o.revenge=0;mem(o,`Soube que ${h.name} vingou nosso amigo ao derrubar ${m.name}.`);bond(o,h,3)}
    if(o.hp<heroMax(o)*.5&&dist(o,m)<5&&(o.bonds[h.id]||0)>=1){mem(o,`${h.name} me salvou de ${mname(m)}.`);bond(o,h,4);chron('amizade',`${h.name} salvou ${o.name} de ${mname(m)}.`)}}
  if(h.revenge===m.id){h.revenge=0;mem(h,`Vingança cumprida: ${mname(m)} caiu.`);chron('vinganca',`${h.name} cumpriu a vingança contra ${m.name}.`);h.xp+=20*m.lvl}
  dropLoot(m,h);if(m.z&&m.boss){dropLoot(m,h);chron('saque',`${h.name} abriu o baú do chefe ${m.name}.`);ef('beam',m.x,m.y,'#ffd24a',{max:60})}levelCheck(h);talk(h,'win',{k:kn(m.kind)},.6);talk(m,'win',{},0)}
function levelCheck(h){
  while(h.xp>=34*h.lvl*(1+h.lvl/3.5)){h.xp-=34*h.lvl*(1+h.lvl/3.5);const t0=tier(h);h.lvl++;if(h.lvl%3===0)grantTal(h);h.hp=heroMax(h);talk(h,'lvl',{force:1,d:20},1);burst(h.x,h.y-1,'#ffe066',14,.14,.12);ef('pillar',h.x,h.y,'#ffe066',{max:50});ef('ring',h.x,h.y,'#ffe066',{max:40,r:3});ef('spiral',h.x,h.y,'#ffe066',{max:60});SND.play('lvl');ef('ring',h.x,h.y,'#fff',{max:55,r:5});FX.push({x:h.x,y:h.y-2.6,t:'NÍVEL '+h.lvl+'!',ttl:70,c:'#ffe066'});
    if(tier(h)>t0){mem(h,`Alcançou o nível ${h.lvl} e equipou um novo conjunto de armadura.`);chron('vitoria',`${h.name} chegou ao nível ${h.lvl} e trocou de armadura.`)}
    else if(h.lvl%2===0)mem(h,`Alcançou o nível ${h.lvl}.`)}}
function epitaph(h){
  if(Object.values(h.bonds).some(v=>v>=5))return 'Morreu cercado de amigos e foi pranteado.';
  if(h.kills>=12)return 'Matou muitos. Foi morto por um.';
  if(Object.keys(h.fled).length)return 'Fugiu uma vez. Não fugiu de novo.';
  if(h.faith>=2)return 'Os deuses o amaram. Mesmo assim, caiu.';
  if(h.faith<=-2)return 'Os deuses o castigaram em vida.';
  return 'Caiu lutando, como a maioria.'}
function deathCause(h,m){const g=m.lvl-h.lvl,L=[];if(g>=3)L.push(`enfrentou um monstro ${g} níveis acima`);else if(g<=-3)L.push('foi pego por um monstro bem mais fraco (provavelmente já ferido)');
  if(S.plague&&S.plague>S.day)L.push('a praga reduzia sua vida máxima');if(h.z)L.push('estava dentro de uma masmorra');if(m.boss||m.wb)L.push('o inimigo era um chefe');if(m.title)L.push('o monstro já tinha fama de matador');
  if(!h.gear||GP(h,'a')<2)L.push('armadura fraca (grau '+GP(h,'a')+')');const nr=S.heroes.filter(o=>o.alive&&o!==h&&dist(o,h)<8).length;if(!nr)L.push('lutava sem aliados por perto');
  return L.length?L.slice(0,3).join('; ')+'.':'foi uma luta equilibrada que não deu certo.'}
function heroDies(h,m){SND.play('die');
  ef('soul',h.x,h.y-.6,'#fff',{max:80});ef('ring',h.x,h.y,'#b8c8ff',{max:40,r:3});dieFx(h,heroLook(h),1);SHAKE=8;h.alive=false;h.state='dead';const place=where(h);
  S.graves.push({id:h.id,cls:h.cls,lvl:h.lvl,kills:h.kills,day:S.day,killer:mname(m),epi:epitaph(h),place,cause:deathCause(h,m)});
  mem(h,`Morreu ${place}, derrotado por ${mname(m)}.`);for(const v of S.vill){mem(v,`${h.name}, ${CLSN[h.cls].toLowerCase()}, morreu ${place}, derrotado por ${mname(m)}.`);if(R()<.3)say(v,pick([`Pobre ${h.name}...`,`${h.name} não volta mais.`,`Que os deuses o guardem, ${h.name}.`]))}
  {const ks=Object.keys(h.gear||{}).sort((a,b)=>h.gear[b].p-h.gear[a].p);if(ks.length){const it=h.gear[ks[0]];delete h.gear[ks[0]];(m.loot=m.loot||[]).push(it);chron('saque',`${m.name} tomou ${itemTxt(it)} do corpo de ${h.name}.`);mem(m,`Peguei ${itemTxt(it)} de ${h.name}.`)}}
  m.kills.push({id:h.id,name:h.name});m.lvl=Math.min(m.lvl+1,20);m.hp=Math.min(monMax(m),m.hp+monMax(m)*.5);
  const n=m.kills.length,camp=CAMPS.find(c=>c.id===m.camp)||WBC;
  m.title=n===1?`o Matador de ${h.name}`:n===2?'o Ceifador':`o Terror d${camp.n}`;
  mem(m,`Matou ${h.name} (${CLSN[h.cls].toLowerCase()}, nível ${h.lvl}) ${place}. Agora sou ${m.title}.`);
  S.rep=cl((S.rep===undefined?20:S.rep)-2,0,100);
  chron('morte',`${h.name} morreu ${place}, derrotado por ${m.name}, que agora é conhecido como ${mname(m)}.`);
  if(m.hunt===h.id){m.hunt=0;m.grudge=0}
  if(h.spouse){const sp=E(h.spouse);if(sp&&sp.alive){sp.revenge=m.id;sp.spouse=0;mem(sp,`${h.name}, meu cônjuge, foi morto por ${mname(m)}. Jurei vingança.`);chron('amizade',`${sp.name} jurou vingança pela morte de ${h.name}, seu cônjuge.`);talk(sp,'grief',{o:h.name,force:1},1)}}
  if(h.exp)h.exp=false;
  for(const o of S.heroes){if(!o.alive)continue;const b=o.bonds[h.id]||0;
    if(b>=3){mem(o,`Viu ${h.name} cair diante de ${mname(m)}.`);if(R()<TR[o.trait].rev+.3){o.revenge=m.id;mem(o,`Jurou vingança contra ${mname(m)}.`);chron('vinganca',`${o.name} jurou vingança contra ${m.name} pela morte de ${h.name}.`)}}
    else if(b>=1)mem(o,`Soube da morte de ${h.name}.`)}}
function startFlee(h,m){talk(h,'flee',{},1);
  h.state='flee';h.fled[m.id]=S.day;
  mem(h,`Fugiu de ${mname(m)} com ${Math.round(h.hp/heroMax(h)*100)}% de vida.`);mem(m,`${h.name} fugiu de mim.`);
  chron('fuga',`${h.name} fugiu de ${mname(m)}.`);
  for(const o of S.heroes)if(o.alive&&o!==h&&(o.bonds[h.id]||0)>=2&&o.state==='fight'&&dist(o,h)<8){mem(o,`${h.name} fugiu e me deixou lutando sozinho.`);bond(o,h,-3)}}
function monFlee(m,h){
  m.fleeing=true;m.scars.push('cicatriz de '+h.name);m.lvl++;m.grudge=h.id;m.fledFrom[h.id]=1;
  mem(m,`Escapei ferido de ${h.name}. Jurei vingança.`);mem(h,`Deixou ${mname(m)} escapar ferido.`);
  chron('cicatriz',`${mname(m)} escapou ferido de ${h.name} e jurou vingança.`)}

/* ---------- IA ---------- */
const RANKS=['Novato','Veterano','Mestre','Lenda'],RANK=l=>l>=15?'Lenda':l>=10?'Mestre':l>=5?'Veterano':'Novato';
function chooseTarget(h){
  for(const o of S.heroes)if(o.alive&&o!==h&&(h.bonds[o.id]||0)>=3&&o.state==='fight'&&o.hp<heroMax(o)*.55){const t=E(o.tgt);if(t&&t.alive&&t.k==='m'&&dist(h,o)<20){if(h.help!==o.id){h.help=o.id;mem(h,`Correu para ajudar ${o.name}.`)}return t.id}}
  h.help=0;
  if(!window.__noEsc&&h.hp>heroMax(h)*.6&&!h.exp)for(const o of S.heroes)if(o.alive&&o!==h&&o.lvl<=h.lvl-3&&o.state==='fight'&&o.hp<heroMax(o)*.9||(o.alive&&o!==h&&o.lvl<=h.lvl-3&&o.state==='fight'&&dist(h,o)<22)){const t=E(o.tgt);if(t&&t.alive&&t.k==='m'&&t.lvl<=h.lvl+2&&dist(h,o)<22){if(h.escort!==o.id){h.escort=o.id;mem(h,`Foi escoltar ${o.name}, que ainda é novato.`)}return t.id}}
  h.escort=0;
  {const wb=S.mon.find(m=>m.alive&&m.wb);if(wb&&h.hp>heroMax(h)*.55)return wb.id}
  if(h.exp&&S.exp){const t=S.mon.find(m=>m.alive&&m.camp===S.exp.camp&&m.boss)||S.mon.find(m=>m.alive&&m.camp===S.exp.camp);if(t)return t.id}
  const rv=E(h.revenge);if(rv&&rv.alive&&(h.lvl+2>=rv.lvl||TR[h.trait].rev>=1))return rv.id;
  let best=0,bs=-1e9;
  for(const m of S.mon){if(!m.alive)continue;const pd=(h.z||0)===(m.z||0)?Math.hypot(h.x-m.x,h.y-m.y):(m.z&&!h.z?Math.hypot(h.x-campZ(m.z).x,h.y-campZ(m.z).y)+6:(!m.z&&h.z?40:300));let s=-pd*.6;const gap=m.lvl-h.lvl;
    if(gap>2+(TR[h.trait].rev>.5?1:0))s-=40*(gap-2);
    if(m.title&&TR[h.trait].titled)s+=14;if(h.fled[m.id]&&gap<=1)s+=18;if(m.fledFrom[h.id])s+=22;
    if(m.camp==='abismo'&&h.lvl>=m.lvl-2&&h.hp>=heroMax(h)*.7)s+=45;if(gap>=-1&&gap<=1)s+=7;if(h.trait==='ganancioso')s+=m.lvl*2;s+=rnd(0,6);if(s>bs){bs=s;best=m.id}}
  return best}
const inVil=e=>dist(e,VIL)<VIL.r;
const ST=[{n:'a taverna',x:-4.7,y:-2.4,heal:1.8},{n:'a taverna',x:-6.5,y:-2.2,heal:1.8},{n:'a forja',x:-13.6,y:4.6,heal:1},{n:'o mercado',x:-6.5,y:2.8,heal:1},{n:'o mercado',x:5.5,y:2.8,heal:1},{n:'o poço',x:0,y:1.8,heal:1.2}];
function heroTick(h){
  if(S.tick%22===(h.id%22)&&EF.length<70){if(h.rage>S.tick)ef('aura',h.x,h.y,'#ff4a2a',{max:30,r:1.6});else if(h.shield>S.tick)ef('aura',h.x,h.y,'#6ab0ff',{max:30,r:1.6});else if(h.elx>S.tick)ef('aura',h.x,h.y,'#ffb347',{max:30,r:1.6});else if(h.gear&&h.gear.w&&(h.gear.w.leg||h.gear.w.p>=8)&&R()<.5)ef('aura',h.x,h.y,'#ffd24a',{max:30,r:1.3})}
  const c=CLS[h.cls],mx=heroMax(h);if(h.cd>0)h.cd--;if(h.skc){for(let i=0;i<3;i++)if(h.skc[i]>0)h.skc[i]--}
  let near=null,nd=99;for(const m of S.mon)if(m.alive){const d=dist(h,m);if(d<nd){nd=d;near=m}}
  if(h.state==='rest'){
    if(h.stn===undefined||h.stn<0||(S.tick+h.id*37)%1100===0)h.stn=R()*ST.length|0;const st=ST[h.stn];
    moveTo(h,VIL.x+st.x+((h.id*7)%5-2)*.8,VIL.y+st.y+((h.id*3)%3-1)*.7,.5);h.hp=Math.min(mx,h.hp+mx*.0016*st.heal*(1+.25*townLv('templo')));
    for(const o of S.heroes)if(o!==h&&o.alive&&o.state==='rest'&&dist(o,h)<(st.n==='a taverna'?4:3.2)&&o.id>h.id)bond(h,o,st.n==='a taverna'?.012:.003);
    if((S.tick+h.id*71)%(DAY/4)===0&&inVil(h))villageVisit(h);
    if(st.n==='a forja'&&dist(h,{x:VIL.x+st.x,y:VIL.y+st.y})<3&&(S.tick+h.id*53)%(DAY/3)===0&&h.gear){const ks=Object.keys(h.gear).filter(k=>h.gear[k].p<10).sort((a,b)=>h.gear[a].p-h.gear[b].p);if(ks.length){const it=h.gear[ks[0]],cost=forgeCost(it);if((h.gold||0)>=cost||(it.p<3&&R()<.5)){if((h.gold||0)>=cost)h.gold-=cost;it.p++;if(!it.base)it.base=it.n.split(' ')[0];it.n=itemName(it);mem(h,`Reforçou ${itemTxt(it)} na forja${cost?` (${cost} ouro)`:''}.`);chron('saque',`${h.name} reforçou ${itemTxt(it)} na forja.`);burst(VIL.x+st.x,VIL.y+st.y-1,'#ffb347',12,.14,.05);if(it.p>=7)ef('pillar',h.x,h.y,RARC[it.p-1],{max:50})}}}
    {const rd=S.mon.find(m=>m.alive&&m.raid&&dist(m,h)<14);if(rd&&h.hp>mx*.5){h.tgt=rd.id;h.state='travel';talk(h,'raid',{},1);return}}
    if(RAINY()&&R()<.002)talk(h,'rain',{},1);else if(R()<.0012)talk(h,'rest',{},1);if(R()<.0004){const o=S.heroes.find(o=>o!==h&&o.alive&&o.state==='rest'&&dist(o,h)<3.5);if(o&&talk(h,'chat',{k:kn(pick(Object.keys(MK)))},1))talk(o,'reply',{d:60},1)}
    if(h.hp>=mx*(S.mon.some(m=>m.alive&&m.wb)?.75:.97)){h.tgt=chooseTarget(h);h.state=h.tgt?'travel':'rest';if(h.tgt)talk(h,'depart',{k:(E(h.tgt)?kn(E(h.tgt).kind):'')},1)}return}
  if(h.state==='flee'){moveTo(h,VIL.x+h.ox,VIL.y+h.oy,hspd(h)*1.1);if(inVil(h)){h.state='rest';talk(h,'home',{},1)}return}
  if(h.cls==='druida'&&(S.tick+h.id*11)%200===0){for(const o of S.heroes)if(o.alive&&dist(o,h)<6&&o.hp<heroMax(o)){o.hp=Math.min(heroMax(o),o.hp+7*(1+.12*(h.lvl-1)));FX.push({x:o.x,y:o.y-1.8,t:'✿',ttl:34,c:'#9cf0b0'});ef('heal',o.x,o.y,'#9cf0b0',{max:40})}}
  if(c.rng>2&&h.cls==='clerigo'){if(h.cd2>0)h.cd2--;else{const al=S.heroes.find(o=>o.alive&&o!==h&&dist(o,h)<5&&o.hp<heroMax(o)*.6);if(al){al.hp=Math.min(heroMax(al),al.hp+16*(1+.15*(h.lvl-1)));h.cd2=120;bond(h,al,.8);FX.push({x:al.x,y:al.y-1.8,t:'+',ttl:40,c:'#9cf0b0'});ef('heal',al.x,al.y,'#9cf0b0',{max:40});SND.play('heal');ef('ring',al.x,al.y,'#9cf0b0',{max:26,r:1.6});burst(al.x,al.y-1.2,'#9cf0b0',8,.08,.1);shoot(h,al,'holy');if(R()<.3)mem(al,`${h.name} curou meus ferimentos.`)}}}
  let t=E(h.tgt);
  if(near&&nd<2.2&&(!t||near.id!==t.id)&&!near.fleeing){h.tgt=near.id;t=near}
  if(!t||!t.alive||t.k!=='m'){h.tgt=chooseTarget(h);t=E(h.tgt);if(!t){h.state='rest';return}}
  if(nd<6&&near&&h.hp<mx*TR[h.trait].flee){startFlee(h,near);return}
  if(h.hp<mx*.45&&nd>7){h.state='flee';return}
  const d=dist(h,t);if(d<4)meet(h,t);
  if(d>c.rng*.95){moveTo(h,t.x,t.y,hspd(h));h.state='travel';if(R()<.0006)talk(h,'travel',{k:kn(t.kind)},1);if(S.tick%9===0)ef('dust',h.x,h.y,'#a89a78',{max:18,vx:-.4})}
  else{h.state='fight';
    for(const o of S.heroes)if(o!==h&&o.alive&&o.state==='fight'&&o.id>h.id&&dist(o,h)<4)bond(h,o,.004);
    if((h.cls==='arqueiro'||h.cls==='maga')&&d<c.rng*.72&&!h.z&&t.k==='m'&&MK[t.kind].rng<=2.2){const dx=h.x-t.x,dy=h.y-t.y,l=Math.hypot(dx,dy)||1;moveTo(h,h.x+dx/l*3,h.y+dy/l*3,hspd(h)*1.1);h.dir=Math.abs(t.x-h.x)>Math.abs(t.y-h.y)?(t.x>h.x?3:1):(t.y>h.y?2:0)}
    if(useCons(h,t))return;
    if(h.pot>0&&h.hp<heroMax(h)*.35){h.pot--;h.hp=Math.min(heroMax(h),h.hp+heroMax(h)*.45);FX.push({x:h.x,y:h.y-2.4,t:'Poção! +'+Math.round(heroMax(h)*.45),ttl:50,c:'#ff9ad0'});ef('heal',h.x,h.y,'#ff9ad0',{max:30});ef('ring',h.x,h.y,'#ff9ad0',{max:24,r:1.6});mem(h,'Bebeu uma poção no meio da luta e se salvou.');S.potUse=(S.potUse||0)+1}
    if(h.cd<=0){if(!skill(h,t))hit(h,t)}}}
const SKS={
 guerreiro:[{n:'Golpe giratório',d:'2+ inimigos colados: acerta todos ao redor.'},{n:'Brado de guerra',d:'Aliados próximos ganham +35% de ataque quando o grupo luta.'},{n:"Tormenta de aço",d:"Nível 8: gira a lâmina em fúria, golpeando todos ao redor várias vezes.",u:1}],
 arqueiro:[{n:'Chuva de flechas',d:'3+ inimigos juntos: atinge até 5 alvos.'},{n:'Tiro certeiro',d:'Contra chefe ou inimigo famoso: três flechas em sequência.'},{n:"Chuva do céu",d:"Nível 8: uma saraivada de flechas cobre uma grande área.",u:1}],
 maga:[{n:'Meteoro',d:'Grupo de 3+, chefe ou dragão: dano dobrado em área.'},{n:'Nova de gelo',d:'Abaixo de 50% de vida com inimigos colados: atordoa todos ao redor.'},{n:"Meteoro ancestral",d:"Nível 8: um meteoro cai sobre o alvo e devasta o grupo inteiro.",u:1}],
 clerigo:[{n:'Prece coletiva',d:'2+ aliados feridos: cura todos os próximos.'},{n:'Luz purificadora',d:'Contra mortos-vivos ou chefes: golpe sagrado duplo.'},{n:"Luz divina",d:"Nível 8: onda sagrada que cura 40% da vida de todos os aliados próximos.",u:1}],
 barbaro:[{n:'Fúria',d:'Abaixo de 65% de vida: +35% de ataque por alguns segundos.'},{n:'Grito aterrador',d:'3+ inimigos por perto: todos hesitam por um instante.'},{n:"Fúria sanguinária",d:"Nível 8: cura 25% da vida e ataca com +35% por muito tempo.",u:1}],
 paladino:[{n:'Escudo sagrado',d:'Abaixo de 55% de vida: recebe metade do dano.'},{n:'Julgamento',d:'Contra chefes e criaturas sombrias: três golpes sagrados.'},{n:"Aura sagrada",d:"Nível 8: aliados próximos curam 20% e recebem metade do dano.",u:1}],
 ladino:[{n:'Golpe sombrio',d:'Alvo com vida cheia: três golpes seguidos.'},{n:'Bomba de fumaça',d:'Abaixo de 40% de vida: atordoa quem está colado e reduz o dano recebido.'},{n:"Dança das lâminas",d:"Nível 8: cinco golpes cruzados em sequência no alvo.",u:1}],
 druida:[{n:'Espinhos',d:'2+ inimigos: acerta todos e os deixa atordoados.'},{n:'Tempestade',d:'Grupo de 3+: dois golpes em todos ao redor.'},{n:"Despertar da floresta",d:"Nível 8: raízes prendem inimigos e a natureza cura os aliados.",u:1}],
 monge:[{n:'Rajada de socos',d:'Alvo com vida alta: quatro golpes rápidos.'},{n:'Palma explosiva',d:'2+ inimigos: onda que acerta e atordoa todos.'},{n:"Mil punhos",d:"Nível 8: seis golpes relâmpago contra o alvo.",u:1}],
 cacador:[{n:'Armadilha',d:'Prende o alvo e quem está colado nele.'},{n:'Marca da presa',d:'Contra chefe ou inimigo famoso: dois tiros extras.'},{n:"Disparo mortal",d:"Nível 8: tiro perfurante contra chefes e inimigos famosos.",u:1}],
 bardo:[{n:'Canção de guerra',d:'Aliados próximos ganham +35% de ataque.'},{n:'Acorde dissonante',d:'2+ inimigos: atordoa todos num raio curto.'},{n:"Canção épica",d:"Nível 8: aliados próximos ganham ataque e proteção; notas enchem o ar.",u:1}],
 bruxo:[{n:'Drenar vida',d:'Abaixo de 70% de vida: dois golpes e recupera vida.'},{n:'Maldição',d:'Chefe ou grupo de 3+: golpe e atordoamento em área.'},{n:"Colheita de almas",d:"Nível 8: golpeia em área e recupera 30% da vida.",u:1}],
 cavaleiro:[{n:'Investida',d:'Alvo com vida alta: dois golpes e atordoa o alvo.'},{n:'Baluarte',d:'Abaixo de 50% de vida: protege você e aliados próximos (metade do dano).'},{n:"Carga devastadora",d:"Nível 8: abala o chão, golpeia e atordoa todos num raio amplo.",u:1}],
 xama:[{n:'Totem de cura',d:'Aliado abaixo de 65% de vida: cura todos os próximos.'},{n:'Relâmpago',d:'2+ inimigos: dois golpes em todos ao redor.'},{n:"Tempestade de raios",d:"Nível 8: raios saltam entre vários inimigos e os atordoam.",u:1}]};
function near(x,y,r){return S.mon.filter(m=>m.alive&&Math.hypot(m.x-x,m.y-y)<r)}
const stun=(m,n)=>{m.cd=Math.max(m.cd||0,n)},allies=(h,r)=>S.heroes.filter(o=>o.alive&&Math.hypot(o.x-h.x,o.y-h.y)<r);
const CCOL={guerreiro:'#ffd27a',maga:'#9f7aff',arqueiro:'#9fe39a',clerigo:'#fff3a0',barbaro:'#ff5a3a',paladino:'#ffe9a0',ladino:'#c9b8ff',druida:'#7ddc8f',monge:'#ffb347',cacador:'#8fd05a',bardo:'#ff9ad0',bruxo:'#a040ff',cavaleiro:'#c0c8d8',xama:'#5ae6ff'};
function skfx(h,i){ef('circle',h.x,h.y,CCOL[h.cls]||'#fff',{max:i===2?60:40,r:i===2?4:2.6});ef('sparks',h.x,h.y-1,CCOL[h.cls]||'#fff',{max:24,r:2});FX.push({x:h.x,y:h.y-2.9,t:SKS[h.cls][i].n,ttl:46,c:'#ffe9a0'});S.skUse=(S.skUse||0)+1}
const SKR={
 guerreiro:[(h,t,g,hp)=>{const a=near(h.x,h.y,2.3).filter(m=>(m.z||0)===(h.z||0));if(a.length>=2){ef('ring',h.x,h.y,'#ffd27a',{max:20,r:2.3});SHAKE=Math.max(SHAKE,5);for(const m of a.slice(0,5))hit(h,m);return 420}},
  (h,t,g)=>{const al=allies(h,6).filter(o=>o!==h);if(g.length>=2&&al.length){ef('ring',h.x,h.y,'#ff9a5a',{max:26,r:3});for(const o of al.concat(h))o.rage=S.tick+240;return 1500}}],
 arqueiro:[(h,t,g)=>{if(g.length>=3){for(const m of g.slice(0,5)){hit(h,m);ef('impact',m.x,m.y-1,'#9fe39a',{max:10,r:1.2})}return 480}},
  (h,t)=>{if(t.boss||t.wb||t.title){hit(h,t);hit(h,t);hit(h,t);ef('star',t.x,t.y-1.3,'#ffe066',{max:16});return 700}}],
 maga:[(h,t,g)=>{if(g.length>=3||t.boss||t.wb){ef('pillar',t.x,t.y,'#ff9a3a',{max:50});ef('ring',t.x,t.y,'#ff7a2a',{max:26,r:2.6});SHAKE=Math.max(SHAKE,8);for(const m of g.slice(0,6)){hit(h,m);hit(h,m)}if(!g.includes(t)){hit(h,t);hit(h,t)}return 720}},
  (h,t,g,hp)=>{const a=near(h.x,h.y,3);if(hp<.5&&a.length>=2){ef('ring',h.x,h.y,'#9fe0ff',{max:30,r:3});for(const m of a)stun(m,150);return 1000}}],
 clerigo:[(h)=>{const al=allies(h,7).filter(o=>o.hp<heroMax(o)*.7);if(al.length>=2){for(const o of allies(h,7)){o.hp=Math.min(heroMax(o),o.hp+heroMax(o)*.25);FX.push({x:o.x,y:o.y-1.8,t:'+',ttl:40,c:'#9fffb0'})}ef('ring',h.x,h.y,'#fff3a0',{max:34,r:4});return 1100}},
  (h,t,g)=>{if((t.boss||t.wb||/esqueleto|zumbi|necromante|cultista/.test(t.kind||''))){hit(h,t);hit(h,t);ef('beam',t.x,t.y,'#fff3a0',{max:40});return 650}}],
 barbaro:[(h,t,g,hp)=>{if(hp<.65){h.rage=S.tick+260;ef('ring',h.x,h.y,'#ff5a4a',{max:24,r:2});return 900}},
  (h,t,g)=>{const a=near(h.x,h.y,4);if(a.length>=3){ef('ring',h.x,h.y,'#ffb06a',{max:28,r:4});SHAKE=Math.max(SHAKE,5);for(const m of a)stun(m,110);return 1100}}],
 paladino:[(h,t,g,hp)=>{if(hp<.55){h.shield=S.tick+240;ef('ring',h.x,h.y,'#fff3a0',{max:30,r:1.8});ef('beam',h.x,h.y,'#fff3a0',{max:40});return 1000}},
  (h,t)=>{if(t.boss||t.wb||EL[t.kind]==='sombras'||EL[t.kind]==='cripta'){hit(h,t);hit(h,t);hit(h,t);ef('pillar',t.x,t.y,'#fff3a0',{max:40});return 800}}],
 ladino:[(h,t)=>{if(t.hp>=monMax(t)*.9){hit(h,t);hit(h,t);hit(h,t);ef('star',t.x,t.y-1.3,'#c07aff',{max:20});return 520}},
  (h,t,g,hp)=>{if(hp<.4){h.shield=S.tick+160;for(const m of near(h.x,h.y,2))stun(m,100);ef('ring',h.x,h.y,'#8a8a9a',{max:30,r:2.2});return 1100}}],
 druida:[(h,t,g)=>{if(g.length>=2){ef('ring',t.x,t.y,'#6adf6a',{max:28,r:2.4});for(const m of g.slice(0,5)){hit(h,m);stun(m,60)}return 560}},
  (h,t,g)=>{if(g.length>=3){ef('pillar',t.x,t.y,'#9fe0ff',{max:44});for(const m of g.slice(0,6)){hit(h,m);hit(h,m)}return 1300}}],
 monge:[(h,t)=>{if(t.hp>=monMax(t)*.6){for(let i=0;i<4;i++)hit(h,t);ef('star',t.x,t.y-1.3,'#ffcf7a',{max:18});return 450}},
  (h,t,g)=>{const a=near(h.x,h.y,2.6);if(a.length>=2){ef('ring',h.x,h.y,'#ffcf7a',{max:24,r:2.6});for(const m of a.slice(0,5)){hit(h,m);stun(m,80)}return 900}}],
 cacador:[(h,t,g)=>{if(t.hp>=monMax(t)*.5){for(const m of g.slice(0,4))stun(m,130);ef('ring',t.x,t.y,'#b0d060',{max:26,r:1.8});return 700}},
  (h,t)=>{if(t.boss||t.wb||t.title){hit(h,t);hit(h,t);ef('star',t.x,t.y-1.3,'#ffe066',{max:16});return 900}}],
 bardo:[(h,t,g)=>{const al=allies(h,7).filter(o=>o!==h);if(al.length&&g.length>=1){for(const o of al.concat(h))o.rage=S.tick+240;ef('ring',h.x,h.y,'#ff8ab8',{max:34,r:4});return 1300}},
  (h,t,g)=>{const a=near(h.x,h.y,3);if(a.length>=2){ef('ring',h.x,h.y,'#ffb0d0',{max:26,r:3});for(const m of a)stun(m,100);return 850}}],
 bruxo:[(h,t,g,hp)=>{if(hp<.7){hit(h,t);hit(h,t);h.hp=Math.min(heroMax(h),h.hp+heroMax(h)*.15);FX.push({x:h.x,y:h.y-2,t:'+',ttl:40,c:'#c07aff'});ef('beam',t.x,t.y,'#a040e0',{max:40});return 700}},
  (h,t,g)=>{if(t.boss||t.wb||g.length>=3){ef('ring',t.x,t.y,'#7a2a9a',{max:30,r:2.6});for(const m of g.slice(0,6)){hit(h,m);stun(m,100)}return 1000}}],
 cavaleiro:[(h,t)=>{if(t.hp>=monMax(t)*.8){hit(h,t);hit(h,t);stun(t,90);SHAKE=Math.max(SHAKE,4);ef('impact',t.x,t.y-1,'#cfd8ff',{max:14,r:1.6});return 600}},
  (h,t,g,hp)=>{if(hp<.5){const al=allies(h,4);for(const o of al.concat(h))o.shield=S.tick+220;ef('ring',h.x,h.y,'#9fc0ff',{max:34,r:4});return 1300}}],
 xama:[(h)=>{const al=allies(h,6).filter(o=>o.hp<heroMax(o)*.65);if(al.length){for(const o of allies(h,6)){o.hp=Math.min(heroMax(o),o.hp+heroMax(o)*.2);FX.push({x:o.x,y:o.y-1.8,t:'+',ttl:40,c:'#8fffd0'})}ef('ring',h.x,h.y,'#5affd0',{max:34,r:3.5});return 1000}},
  (h,t,g)=>{if(g.length>=2){ef('pillar',t.x,t.y,'#bfe8ff',{max:44});for(const m of g.slice(0,5)){hit(h,m);hit(h,m)}return 800}}]};
const UL=h=>h.lvl>=8,BIG=t=>t.boss||t.wb||t.title,CD=2400,HEALA=(h,r,f)=>{for(const o of allies(h,r)){o.hp=Math.min(heroMax(o),o.hp+heroMax(o)*f);ef('heal',o.x,o.y,'#9fffb0',{max:30})}};
SKR.guerreiro.push((h,t,g)=>{if(UL(h)&&(g.length>=3||BIG(t))){SHAKE=Math.max(SHAKE,9);ef('nova',h.x,h.y,'#ffd27a',{max:26,r:4});for(let i=0;i<3;i++)ef('slash',h.x,h.y-.6,'#fff',{max:14+i*3,ang:i*2.1});for(const m of near(h.x,h.y,3.2).slice(0,8)){hit(h,m);hit(h,m);hit(h,m)}return CD}});
SKR.arqueiro.push((h,t,g)=>{if(UL(h)&&(g.length>=3||BIG(t))){ef('rain',t.x,t.y,'#bfe8a0',{max:44,r:4});SHAKE=Math.max(SHAKE,4);for(const m of near(t.x,t.y,4).slice(0,8)){hit(h,m);hit(h,m);ef('impact',m.x,m.y-1,'#9fe39a',{max:10,r:1.2})}return CD}});
SKR.maga.push((h,t,g)=>{if(UL(h)&&(g.length>=3||BIG(t))){ef('meteor',t.x,t.y,'#ff7a2a',{max:42,r:4.5});SHAKE=Math.max(SHAKE,14);ef('flash',0,0,'#ffb060',{max:8});for(const m of near(t.x,t.y,3.8).slice(0,10)){hit(h,m);hit(h,m);hit(h,m);stun(m,50)}return CD}});
SKR.clerigo.push((h,t,g,hp)=>{const al=allies(h,8);if(UL(h)&&al.filter(o=>o.hp<heroMax(o)*.6).length>=1&&(g.length>=1)){ef('nova',h.x,h.y,'#fff3a0',{max:40,r:8});ef('pillar',h.x,h.y,'#fff3a0',{max:50});HEALA(h,8,.4);return CD}});
SKR.barbaro.push((h,t,g,hp)=>{if(UL(h)&&(g.length>=2||BIG(t))&&hp<.8){h.rage=S.tick+700;h.hp=Math.min(heroMax(h),h.hp+heroMax(h)*.25);ef('nova',h.x,h.y,'#ff3a3a',{max:30,r:4});ef('spiral',h.x,h.y,'#ff5a3a',{max:50});SHAKE=Math.max(SHAKE,8);for(const m of near(h.x,h.y,4))stun(m,40);return CD}});
SKR.paladino.push((h,t,g,hp)=>{if(UL(h)&&(g.length>=2||BIG(t))&&allies(h,7).length>=1){for(const o of allies(h,7)){o.shield=S.tick+400}HEALA(h,7,.2);ef('nova',h.x,h.y,'#ffe9a0',{max:40,r:7});ef('pillar',h.x,h.y,'#fff3a0',{max:50});ef('ring',h.x,h.y,'#ffd24a',{max:50,r:5});return CD}});
SKR.ladino.push((h,t)=>{if(UL(h)&&(BIG(t)||t.hp>monMax(t)*.5)){for(let i=0;i<5;i++){hit(h,t);ef('cross',t.x+rnd(-.5,.5),t.y-1+rnd(-.4,.4),i%2?'#c9b8ff':'#fff',{max:14+i*3})}ef('vortex',t.x,t.y,'#8a6aff',{max:34,r:2});return CD}});
SKR.druida.push((h,t,g)=>{if(UL(h)&&(g.length>=2||BIG(t)||allies(h,7).some(o=>o.hp<heroMax(o)*.6))){ef('nova',h.x,h.y,'#7ddc8f',{max:44,r:7});ef('spiral',h.x,h.y,'#7ddc8f',{max:60});for(const m of near(h.x,h.y,6)){stun(m,90);hit(h,m);ef('impact',m.x,m.y,'#4a8a3a',{max:14,r:1.4})}HEALA(h,7,.3);return CD}});
SKR.monge.push((h,t)=>{if(UL(h)&&(BIG(t)||t.hp>monMax(t)*.6)){for(let i=0;i<6;i++){hit(h,t);ef('impact',t.x+rnd(-.6,.6),t.y-1+rnd(-.5,.5),'#ffd27a',{max:9+i*2,r:1})}ef('ring',t.x,t.y,'#ffd27a',{max:30,r:3});stun(t,50);return CD}});
SKR.cacador.push((h,t)=>{if(UL(h)&&BIG(t)){for(let i=0;i<6;i++)hit(h,t);ef('bolt',t.x,t.y-1,'#9fe39a',{max:14,x2:h.x,y2:h.y-1.2});ef('beam',t.x,t.y,'#bfe8a0',{max:30});ef('impact',t.x,t.y-1,'#fff',{max:14,r:2});return CD}});
SKR.bardo.push((h,t,g)=>{const al=allies(h,9);if(UL(h)&&al.length>=2&&(g.length>=2||BIG(t))){for(const o of al){o.rage=S.tick+500;o.shield=S.tick+300}ef('notes',h.x,h.y-1,'#ffd9ff',{max:60,r:3.5});ef('nova',h.x,h.y,'#ff9ad0',{max:50,r:9});return CD}});
SKR.bruxo.push((h,t,g)=>{if(UL(h)&&(g.length>=3||BIG(t))){const a=near(t.x,t.y,4).slice(0,6);ef('vortex',t.x,t.y,'#a040ff',{max:50,r:4});for(const m of a){hit(h,m);hit(h,m);ef('soul',m.x,m.y,'#c07aff',{max:36})}h.hp=Math.min(heroMax(h),h.hp+heroMax(h)*.3);ef('heal',h.x,h.y,'#c07aff',{max:30});return CD}});
SKR.cavaleiro.push((h,t,g)=>{if(UL(h)&&(g.length>=2||BIG(t))){SHAKE=Math.max(SHAKE,12);ef('nova',h.x,h.y,'#c0c8d8',{max:30,r:6});ef('ring',h.x,h.y,'#fff',{max:30,r:6});for(const m of near(h.x,h.y,5)){hit(h,m);hit(h,m);stun(m,70)}return CD}});
SKR.xama.push((h,t,g)=>{if(UL(h)&&(g.length>=2||BIG(t))){const a=near(t.x,t.y,5).slice(0,6);let px=h.x,py=h.y-2;for(const m of a){ef('bolt',m.x,m.y-.6,'#9fe0ff',{max:16,x2:px,y2:py});px=m.x;py=m.y-1;hit(h,m);hit(h,m);stun(m,60)}ef('flash',0,0,'#bfe8ff',{max:6});SHAKE=Math.max(SHAKE,6);return CD}});
function skill(h,t){
  const L=SKR[h.cls];if(!L||t.k!=='m')return false;h.skc=h.skc||[0,0];
  const g=near(t.x,t.y,3).filter(m=>(m.z||0)===(t.z||0)),hp=h.hp/heroMax(h);
  for(let i=0;i<L.length;i++){if(h.skc[i]>0)continue;const cd=L[i](h,t,g,hp);if(cd){h.skc[i]=Math.round(cd*(1-.08*TAL(h,'foc')));skfx(h,i);return true}}
  return false}
function monTick(m){
  const mk=MK[m.kind],mx=monMax(m),c0=CAMPS.find(x=>x.id===m.camp)||WBC,c=m.z?{x:c0.rm.cx,y:c0.rm.cy,z:m.z,n:c0.n,id:c0.id}:c0;if(m.cd>0)m.cd--;
  if(m.fleeing){moveTo(m,c.x,c.y,mk.spd*1.4);if(dist(m,c)<2)m.fleeing=false;return}
  if(!m.hunt&&m.grudge&&R()<.0006){const hh=E(m.grudge);if(hh&&hh.alive&&m.lvl>=hh.lvl-1){m.hunt=hh.id;m.huntEnd=S.tick+2400;mem(m,`Parti atrás de ${hh.name} para acertar contas.`);chron('cicatriz',`${mname(m)} deixou ${c.n.replace(/^(as|os|a|o) /,'')} para caçar ${hh.name}.`)}}
  let t=null,bd=99;const ag=m.wb?9:m.hunt?16:5.6;
  if(m.hunt){const hh=E(m.hunt);if(!hh||!hh.alive||S.tick>m.huntEnd){m.hunt=0}else if(inVil(hh)){const a=Math.atan2(m.y-VIL.y,m.x-VIL.x);moveTo(m,VIL.x+Math.cos(a)*(VIL.r+2),VIL.y+Math.sin(a)*(VIL.r+2),mk.spd*.7);return}else t=hh}
  if(!t)for(const h of S.heroes){if(!h.alive||(inVil(h)&&!m.raid))continue;const d=dist(m,h);if(d<ag&&d<bd){bd=d;t=h}}
  if(t){
    const d=dist(m,t);if(d<4)meet(t,m);
    if(m.wb&&d<8&&S.tick>(m.breathAt||0)){m.breathAt=S.tick+230+R()*120|0;dragonBreath(m,t)}
    if(!m.wb&&m.hp<mx*.2&&S.tick>(m.fleeAt||0)&&(m.kills.length||R()<.5)){m.fleeAt=S.tick+900;monFlee(m,t);return}
    if(d>mk.rng){moveTo(m,t.x,t.y,mk.spd);m.state='chase'}else{m.state='fight';if(m.cd<=0)hit(m,t)}return}
  m.state='idle';m.hp=Math.min(mx,m.hp+mx*(m.wb?.0002:.001));if(R()<.0005)talk(m,'idle',{},1);
  if(!m.hunt&&dist(m,c)>12){moveTo(m,c.x,c.y,mk.spd);return}
  if(--m.wt<=0){m.wt=150+R()*200|0;for(let k=0;k<8;k++){m.wx=c.x+rnd(m.z?-7:-4.5,m.z?7:4.5);m.wy=c.y+rnd(m.z?-3:-3.5,m.z?3:3.5);if(m.z||!inOB(m.wx,m.wy))break}}
  moveTo(m,m.wx,m.wy,.35)}
function townTick(){S.cofre=S.cofre||0;S.town=S.town||{};
  for(const h of S.heroes)if(h.alive&&inVil(h)){const keep=120+h.lvl*15,ex=(h.gold||0)-keep;if(ex>40){const d=Math.round(ex*.3);h.gold-=d;S.cofre+=d;S.donated=(S.donated||0)+d}}
  const ks=Object.keys(TOWN).sort((a,b)=>townLv(a)-townLv(b)),k=ks[0];if(townLv(k)>=5)return;const c=townCost(k);
  if(S.cofre>=c){S.cofre-=c;S.town[k]=townLv(k)+1;chron('sagrado',`A vila reformou ${TOWN[k][0].toLowerCase()} com o ouro doado pelos heróis (nível ${S.town[k]}). ${TOWN[k][1]}`);for(const v of S.vill)talk(v,'festa',{},1)}}
function daily(){restock();mentorHelp();townTick();extrasDaily();
  S.favor=Math.min(5,S.favor+1);
  const alive=S.heroes.filter(h=>h.alive).length;
  const cap=Math.min(7,3+Math.floor(S.day/12));if(alive<3||(alive<cap&&S.day%5===0&&R()<.7))recruit();if(S.legends&&S.heroes.length){const nh=S.heroes[S.heroes.length-1];if(nh.lvl===1&&!nh.legacy){nh.legacy=1;nh.lvl=1+Math.min(4,S.legends);nh.hp=heroMax(nh)}}
  for(const m of S.mon)if(m.alive&&!m.wb&&m.lvl<CTGT(CAMPS.find(c=>c.id===m.camp)||{lv:1})-1){m.lvl++;if(m.title)chron('sagrado',`${mname(m)} ficou mais forte (nível ${m.lvl}).`)}
  for(const m of S.mon)if(m.alive&&S.day%10===0&&m.lvl<(CAMPS.find(c=>c.id===m.camp)||{lv:1}).lv+3+Math.min(7,Math.floor(S.day/18))){m.lvl++;if(m.title)chron('sagrado',`${mname(m)} ficou mais forte (nível ${m.lvl}).`)}

  /* chefe mundial */
  {const dr=S.mon.find(m=>m.alive&&m.wb);if(dr){if(S.day>S.wbEnd){dr.alive=false;S.wbNext=S.day+8;chron('evento',`${dr.name} cansou da batalha e voltou a dormir no Pico do Dragão.`)}}
   else if(S.day>=18&&S.day>=(S.wbNext||0)&&S.heroes.filter(h=>h.alive).length>=3)spawnDragon()}
  /* eventos */
  for(const m of S.mon)m.raid=false;
  if(S.day>1&&(S.day-1)%12===0){chron('evento',`Chegou o ${SEAS().toLowerCase()}. ${SEASD[SEAS()]}`)}
  if(S.rev&&!S.rev.done&&S.day>=S.rev.at){const c=CAMPS.find(x=>x.id===S.rev.camp);S.rev.done=1;S.revLast=S.day;if(c){const n=3+Math.min(4,Math.floor(S.day/20)),ang=R()*6.28;for(let i=0;i<n;i++){const m=spawnMon(c,false);m.raid=true;m.lvl+=1;m.hp=monMax(m);if(i===0){m.title='o Vingador';m.name=uname(MN)}m.x=VIL.x+Math.cos(ang+i*.3)*(VIL.r+4);m.y=VIL.y+Math.sin(ang+i*.3)*(VIL.r+4);if(inOB(m.x,m.y)){m.x=VIL.x;m.y=VIL.y-VIL.r-3}}
    chron('vinganca',`Vingança! O bando ${c.n.replace(/^(as|os|a|o) /,'de ')} jura cobrar a morte de seu chefe e ataca a vila com ${n} guerreiros.`);for(const v of S.vill)if(R()<.5)talk(v,'raid',{},1)}}
  if(!S.chain&&S.day>=6&&S.day%10===5){S.chain={s:0,at:S.day+2};chron('evento','O mercador da vila está aflito: a caravana que ele esperava não chegou. Os heróis começam a perguntar por aí.')}
  else if(S.chain&&S.day>=S.chain.at){const ch=S.chain,hs=S.heroes.filter(h=>h.alive);
    if(ch.s===0&&hs.length){const h=pick(hs);chron('evento',`${h.name} encontrou rodas quebradas e sacos rasgados na estrada: a caravana foi emboscada por bandidos.`);mem(h,'Achou os restos da caravana na estrada.');ch.s=1;ch.at=S.day+2}
    else if(ch.s===1){const cs=CAMPS.filter(c=>c.lv<=3+Math.floor(S.day/12)&&!c.t&&c.id!=='floresta'),c=pick(cs.length?cs:CAMPS.slice(0,2)),m=spawnMon(c,true);m.chain=1;m.title='Saqueador da Caravana';chron('evento',`Os rastros levam ${c.n.replace(/^(as|os|a|o) /,m=>({a:'à ',o:'ao ',as:'às ',os:'aos '})[m.trim()]||m)}: ${m.name} guarda o saque da caravana. Quem o derrubar recupera os bens.`);ch.s=2;ch.at=S.day+7}
    else if(ch.s===2){chron('evento','O rastro da caravana esfriou. O saqueador sumiu com os bens.');S.chain=null}}
  if(S.siege){const sg=S.siege,left=S.mon.filter(m=>m.alive&&sg.ids.includes(m.id));if(!left.length){const hs=S.heroes.filter(h=>h.alive);for(const h of hs){h.gold=(h.gold||0)+60+h.lvl*6;h.xp+=h.lvl*8}S.sieges=(S.sieges||0)+1;chron('vitoria',`O cerco foi quebrado! Os defensores da vila repeliram a horda de ${sg.camp}. Cada herói recebeu uma recompensa do tesouro.`);for(const v of S.vill)talk(v,'festa',{},1);S.siege=null}
    else if(S.day>sg.end){for(const m of left)m.raid=false;chron('evento','A horda recuou para seu acampamento, mas não foi destruída.');S.siege=null}}
  else if(S.day>=20&&S.day%17===9&&S.heroes.filter(h=>h.alive).length>=3){const cs=CAMPS.filter(c=>!c.t&&c.lv<=4+Math.floor(S.day/12)),c=pick(cs.length?cs:CAMPS.slice(0,3)),n=8+Math.min(8,Math.floor(S.day/10)),ang=R()*6.28,ids=[];
    for(let i=0;i<n;i++){const m=spawnMon(c,false);m.raid=true;m.lvl+=1;m.hp=monMax(m);if(i<2){m.title=i?'Capitão do Cerco':'Senhor do Cerco';m.lvl+=2;m.hp=monMax(m)}ids.push(m.id);m.x=VIL.x+Math.cos(ang+i*.18)*(VIL.r+5+i%3);m.y=VIL.y+Math.sin(ang+i*.18)*(VIL.r+5+i%3);if(inOB(m.x,m.y)){m.x=VIL.x;m.y=VIL.y-VIL.r-4}}
    S.siege={ids,camp:c.n.replace(/^(as|os|a|o) /,''),end:S.day+3};chron('sagrado',`CERCO À VILA! ${n} guerreiros ${c.n.replace(/^(as|os|a|o) /,'de ')} cercam os portões, liderados pelo Senhor do Cerco. Todos os heróis, às armas!`);for(const v of S.vill)talk(v,'raid',{},1);for(const h of S.heroes)if(h.alive)talk(h,'dragon',{force:1},1)}
  if(S.day>=3&&S.day%11===7){const cs=CAMPS.filter(c=>c.lv<=3+Math.floor(S.day/12)&&!c.boss0).slice(0,6),n=2+Math.min(4,Math.floor(S.day/15));const c=pick(cs.length?cs:CAMPS.slice(0,3));const ang=R()*6.28;
    for(let i=0;i<n;i++){const m=spawnMon(c,false);m.raid=true;m.x=VIL.x+Math.cos(ang+i*.3)*(VIL.r+4);m.y=VIL.y+Math.sin(ang+i*.3)*(VIL.r+4);if(inOB(m.x,m.y)){m.x=VIL.x;m.y=VIL.y-VIL.r-3}}
    chron('evento',`Invasão! ${n} monstros ${c.n.replace(/^(as|os|a|o) /,'de ')} atacam a vila.`);for(const v of S.vill)if(R()<.5)talk(v,'raid',{},1)}
  if(S.day>=2&&S.day%9===4){const hs=S.heroes.filter(h=>h.alive);if(hs.length){const h=pick(hs),it=mkItem(pick(['w','a','h','b','r']),Math.min(4,2+(S.day>25?1:0)+(R()<.3?1:0)),h.cls,'caravana');chron('evento',`Uma caravana de mercadores chegou à vila e presenteou ${h.name}.`);if(!equip(h,it,'Ganhou de uma caravana:'))chron('evento',`${h.name} agradeceu, mas já tinha algo melhor.`);for(const v of S.vill)if(R()<.4)talk(v,'festa',{},1)}}
  if(S.day>=5&&S.day%15===0){chron('evento','Festival do Reino! A vila celebra e os heróis recuperam as forças.');for(const h of S.heroes)if(h.alive){h.hp=Math.min(heroMax(h),h.hp+heroMax(h)*.4);if(inVil(h)){talk(h,'festa',{force:1},1);burst(h.x,h.y-1.5,['#ff6adf','#ffe066','#6ad0ff'][h.id%3],10,.18,.15)}}for(const v of S.vill)talk(v,'festa',{},1);ef('ring',VIL.x,VIL.y,'#ffe066',{max:60,r:8})}

  /* relacionamentos */
  {const hs=S.heroes.filter(h=>h.alive&&!h.retired);
   for(const a of hs)if(!a.spouse)for(const b of hs)if(b.id>a.id&&!b.spouse&&S.day>=10&&(a.bonds[b.id]||0)>=8&&(b.bonds[a.id]||0)>=8){a.spouse=b.id;b.spouse=a.id;mem(a,`Casou-se com ${b.name}.`);mem(b,`Casou-se com ${a.name}.`);chron('amizade',`${a.name} e ${b.name} se casaram numa cerimônia na vila!`);for(const v of S.vill)talk(v,'festa',{},1);ef('ring',VIL.x,VIL.y,'#ff9ad0',{max:60,r:6});break}
   {const G=S.guild||(S.guild={xp:0,lv:1});if(!G.name)G.name='Ordem do Reino';const nl=1+Math.floor(Math.sqrt(G.xp/500));if(nl>G.lv){G.lv=nl;chron('vitoria',`A guilda ${G.name} chegou ao nível ${nl}! Todos os membros ganham +${Math.min(30,3*(nl-1))}% de experiência.`)}
    for(const h of hs){const rk=RANK(h.lvl);if(h.rk&&h.rk!==rk&&RANKS.indexOf(rk)>RANKS.indexOf(h.rk)){mem(h,`Promovido a ${rk} da guilda.`);chron('vitoria',`${h.name} foi promovido a ${rk} na guilda.`)}h.rk=rk}}
   if(S.day>=8&&S.day%13===6&&!(S.plague&&S.plague>S.day)){S.plague=S.day+3;chron('sagrado','Uma praga se espalha pela vila. Por 3 dias, a vida máxima dos heróis cai 15%. Descansem e evitem chefes.');for(const v of S.vill)if(R()<.5)talk(v,'hero',{n:'a praga'},1)}
   for(const h of hs)if(inVil(h)&&h.state!=='fight'){while((h.pot||0)<2&&(h.gold||0)>=Math.round((50+h.lvl*2)*(1-.1*townLv('mercado')))){h.gold-=Math.round((50+h.lvl*2)*(1-.1*townLv('mercado')));h.spent=(h.spent||0)+Math.round((50+h.lvl*2)*(1-.1*townLv('mercado')));h.pot=(h.pot||0)+1;mem(h,'Comprou uma poção de cura no mercado.')}shopBuy(h);consBuy(h);forgeUp(h)}
   if(S.day%7===3){const m=hs.filter(h=>h.lvl>=8&&!h.mentorOf).sort((x,y)=>y.lvl-x.lvl)[0],ap=hs.filter(h=>h.lvl<=4&&!h.mentor).sort((x,y)=>x.lvl-y.lvl)[0];if(m&&ap&&m!==ap){ap.mentor=m.id;m.mentorOf=ap.id;bond(m,ap,3);mem(ap,`${m.name} aceitou me treinar.`);mem(m,`Aceitei ${ap.name} como aprendiz.`);chron('amizade',`${m.name} aceitou ${ap.name} como aprendiz.`)}}
   for(const a of hs)if(a.mentor){const m=E(a.mentor);if(m&&m.alive){a.xp+=m.lvl*4;bond(a,m,.5);if(a.lvl>=m.lvl-2||a.lvl>=9){mem(a,`Terminei meu treinamento com ${m.name}.`);chron('amizade',`${a.name} concluiu o treino com ${m.name}.`);a.mentor=0;m.mentorOf=0}}else a.mentor=0}
   for(const a of hs)if(!a.rival)for(const b of hs)if(b.id>a.id&&!b.rival&&(a.bonds[b.id]||0)<=-2&&(b.bonds[a.id]||0)<=-2){a.rival=b.id;b.rival=a.id;mem(a,`${b.name} virou meu rival.`);mem(b,`${a.name} virou meu rival.`);chron('amizade',`${a.name} e ${b.name} tornaram-se rivais.`);break}
   for(const a of hs)if(a.rival){const b=E(a.rival);if(b&&b.alive&&a.state==='fight')a.xp+=a.lvl*1.5}
   for(const h of hs)if(ageOf(h)>=52&&h.lvl>=14&&inVil(h)&&hs.length>3){h.retired=true;h.alive=false;h.state='retired';S.legends=(S.legends||0)+1;hallAdd(h,'aposentou-se como lenda');mem(h,'Aposentou-se como lenda do reino.');chron('vitoria',`${h.name}, nível ${h.lvl}, aposentou-se como lenda aos ${ageOf(h)} anos. Seus feitos serão contados para sempre.`);for(const v of S.vill){mem(v,`${h.name} se aposentou como lenda.`);talk(v,'hero',{n:h.name},1)}ef('pillar',h.x,h.y,'#ffe066',{max:80});break}}
  /* expedição */
  {const hs=S.heroes.filter(h=>h.alive);if(S.exp){const party=hs.filter(h=>h.exp),boss=S.mon.find(m=>m.alive&&m.camp===S.exp.camp&&m.boss),cn=CAMPS.find(c=>c.id===S.exp.camp).n;
    const done=!boss,fail=!party.length||S.day>S.exp.end;if(done||fail){for(const h of hs)h.exp=false;if(done&&party.length){for(const h of party){h.xp+=h.lvl*25;const it=mkItem(pick(['w','a','h','b','r']),4,h.cls,'expedição');equip(h,it,'Recebeu como espólio da expedição:');mem(h,`Voltei da expedição para ${cn}, vitorioso.`)}chron('vitoria',`A expedição para ${cn} foi vitoriosa! ${party.map(h=>h.name).join(', ')} voltam com espólios lendários.`)}else chron('evento',`A expedição para ${cn} fracassou${party.length?'':' — nenhum herói resistiu'}.`);S.exp=null}}
   else if(S.day>=8&&S.day%6===2){const rest=hs.filter(h=>h.state!=='fight'&&h.state!=='flee'&&h.hp>heroMax(h)*.7).sort((a,b)=>b.lvl-a.lvl).slice(0,4);if(rest.length>=3){const avg=rest.reduce((a,h)=>a+h.lvl,0)/rest.length,cs=CAMPS.filter(c=>c.lv>=3&&c.lv<=avg+2&&c.boss&&S.mon.some(m=>m.alive&&m.camp===c.id&&m.boss)).sort((a,b)=>b.lv-a.lv);if(cs.length){const c=cs[0];S.exp={camp:c.id,end:S.day+5};for(const h of rest){h.exp=true;h.tgt=0}chron('evento',`Expedição! ${rest.map(h=>h.name).join(', ')} partem para ${c.n}, atrás do chefe.`);for(const h of rest)talk(h,'depart',{k:'o chefe'},1)}}}}
  S.mon=S.mon.filter(m=>m.alive||S.tick-m.deadAt<DAY);
  const dead=S.heroes.filter(h=>!h.alive);if(dead.length>50)S.heroes=S.heroes.filter(h=>h.alive||dead.indexOf(h)>=dead.length-50);
  idx()}
function separate(){
  const a=[];for(const h of S.heroes)if(h.alive)a.push(h);for(const m of S.mon)if(m.alive)a.push(m);for(const v of S.vill)a.push(v);
  for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d<1.1&&d>.001&&(p.z||0)===(q.z||0)){if(p.state==='fight'&&q.state==='fight'&&d>.7)continue;const f=(1.1-d)*.06,ux=dx/d,uy=dy/d;p.x=cl(p.x-ux*f,1,W-1);p.y=cl(p.y-uy*f,p.z?H+1:1.5,p.z?HW-1:H-1);q.x=cl(q.x+ux*f,1,W-1);q.y=cl(q.y+uy*f,q.z?H+1:1.5,q.z?HW-1:H-1)}}
  for(const e of a)solid(e)}
const TUT=[['Um reino que joga sozinho','Os heróis caçam, descansam, fazem amizades e morrem sozinhos. Você assiste, escolhe a velocidade e guia só se quiser.'],['Toque em um herói','Toque em qualquer herói, monstro ou aldeão no mapa para ver a Ficha: classe, habilidades, talentos, memórias e o que ele sente.'],['As abas','Diário conta tudo o que acontece. Heróis lista a guilda. Cemitério guarda os mortos. Feitos tem conquistas, facções, estação e a Crônica do reino.'],['Velocidade e save','Use 1×, 4× e 16× no topo. O jogo salva sozinho. Em Créditos você muda a dificuldade, exporta o save e liga o modo daltônico.']];
function showTut(i){let d=document.getElementById('tut');if(!d){d=document.createElement('div');d.id='tut';d.style.cssText='position:fixed;inset:0;background:rgba(10,7,5,.82);display:flex;align-items:center;justify-content:center;z-index:60;padding:16px';document.body.appendChild(d)}
  const t=TUT[i];d.innerHTML=`<div class="itemdesc" style="max-width:420px;width:100%;padding:18px"><small>${i+1} de ${TUT.length}</small><h3 style="margin:4px 0 8px">${t[0]}</h3><p class="sub" style="font-size:15px;line-height:1.5">${t[1]}</p><div style="display:flex;gap:8px;margin-top:12px"><button id="tutskip" style="flex:1">Pular</button><button id="tutnext" style="flex:2" class="on">${i<TUT.length-1?'Próximo':'Começar'}</button></div></div>`;
  d.querySelector('#tutskip').onclick=()=>{d.remove();try{localStorage.setItem('cdr-tut','1')}catch(e){}};d.querySelector('#tutnext').onclick=()=>{if(i<TUT.length-1)showTut(i+1);else{d.remove();try{localStorage.setItem('cdr-tut','1')}catch(e){}}}}
function awaySim(){if(!S||!S.savedAt)return null;const sec=(Date.now()-S.savedAt)/1000,days=Math.min(3,Math.floor(sec/90));if(days<1)return null;const l0=S.log.length,g0=S.graves.length,d0=S.day,lv0=S.heroes.reduce((a,h)=>a+h.lvl,0);for(let i=0;i<days*DAY;i++)step();const nl=S.log.slice(0,Math.max(0,S.log.length-l0+(S.log.length>=4000?4000:0))).slice(0,400);
  return{days,from:d0,to:S.day,deaths:S.graves.length-g0,lvls:S.heroes.reduce((a,h)=>a+h.lvl,0)-lv0,bosses:nl.filter(l=>/derrubou o chefe/.test(l.t)).length,loot:nl.filter(l=>l.c==='saque').length,feats:nl.filter(l=>/Feito desbloqueado/.test(l.t)).length,top:nl.filter(l=>['vitoria','sagrado','morte','evento'].includes(l.c)).slice(0,5).map(l=>l.t)}}
function showAway(a){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(10,7,5,.8);display:flex;align-items:center;justify-content:center;z-index:50;padding:16px';d.innerHTML=`<div class="itemdesc" style="max-width:440px;width:100%;padding:16px"><b style="font-size:18px">Enquanto você esteve fora</b><small>O reino seguiu por ${a.days} dia${a.days>1?'s':''} (dia ${a.from} → ${a.to}).</small><ul><li>${a.deaths} herói${a.deaths===1?'':'s'} caíram</li><li>${a.bosses} chefe${a.bosses===1?'':'s'} derrubado${a.bosses===1?'':'s'}</li><li>${a.loot} achado${a.loot===1?'':'s'} de equipamento</li><li>+${Math.max(0,a.lvls)} níveis ganhos no total</li>${a.feats?`<li>${a.feats} feito${a.feats>1?'s':''} desbloqueado${a.feats>1?'s':''}</li>`:''}</ul>${a.top.length?'<small>Destaques:</small><ul>'+a.top.map(t=>`<li>${esc(t)}</li>`).join('')+'</ul>':''}<button id="awayok" style="width:100%;margin-top:8px">Continuar</button></div>`;document.body.appendChild(d);d.querySelector('#awayok').onclick=()=>d.remove()}
function step(){
  S.tick++;if(S.tick%DAY===0){S.day++;daily();checkFeats()}
  for(const h of S.heroes)if(h.alive)heroTick(h);
  for(const m of S.mon)if(m.alive)monTick(m);
  for(const v of S.vill)villTick(v);
  if(S.tick%2===0)separate();
  if(S.tick%250===0)abyssTick();
  if(S.tick%26===0&&EF.length<60)for(const m of S.mon)if(m.alive&&(m.boss||m.wb||m.title)&&S.heroes.some(h=>h.alive&&dist(h,m)<14))ef('aura',m.x,m.y,m.wb?'#ff6a1a':m.boss?'#ff3a3a':'#c07aff',{max:30,r:m.wb?3:m.boss?1.9:1.3});
  if(S.tick%250===0)for(const c of CAMPS){if(c.deep)continue;const al=S.mon.filter(m=>m.alive&&m.camp===c.id);if(!al.some(m=>m.boss)&&(!c.bossT||S.tick-c.bossT>DAY*3)){spawnMon(c,true);c.bossT=S.tick;chron('chegada',`Um chefe surgiu ${c.n.replace(/^(as|os|a|o) /,(m,x)=>({a:'na ',o:'no ',as:'nas ',os:'nos '})[x])}.`)}else if(al.length<c.cnt)spawnMon(c)}}

/* ---------- ações divinas ---------- */
function god(act,id){
  const e=E(id);if(!e||!e.alive||S.favor<1)return;S.favor--;
  if(e.k==='h'){
    if(act==='bless'){burst(e.x,e.y-1,'#fff1a8',22,.12,.1);e.hp=heroMax(e);e.faith++;e.xp+=e.lvl*6;mem(e,'Uma luz divina o envolveu e curou seus ferimentos. Sentiu que os deuses o observam.');say(e,'Os deuses me protegem!');chron('sagrado',`Uma luz divina envolveu ${e.name}.`);levelCheck(e)}
    if(act==='gift'){e.gift=Math.min(e.gift+1,4);e.faith++;mem(e,'Encontrou uma arma lendária deixada por uma força misteriosa.');say(e,'Esta lâmina... não é de ninguém daqui.');chron('sagrado',`${e.name} encontrou um equipamento lendário.`)}
    if(act==='punish'){e.hp=Math.max(1,e.hp*.5);e.faith-=2;mem(e,'Foi castigado pelos deuses sem motivo algum. Não esqueceu.');say(e,'Por quê?! O que eu fiz?!');chron('sagrado',`Um raio atingiu ${e.name} sem aviso.`)}}
  else{
    if(act==='buff'){e.lvl++;e.hp=monMax(e);mem(e,'Recebeu um poder sombrio vindo do além.');chron('sagrado',`Uma energia sombria percorreu ${mname(e)}.`)}
    if(act==='weak'){e.hp=Math.max(1,e.hp*.5);mem(e,'Foi enfraquecido por uma força invisível.');chron('sagrado',`${mname(e)} foi enfraquecido por uma força invisível.`)}
    if(act==='smite'){PROJ.push({kind:'bolt',sx:e.x,sy:e.y-9,ex:e.x,ey:e.y-1,t:0,dur:8,b:null});SHAKE=14;dieFx(e,'m_'+e.kind,1);e.alive=false;e.deadAt=S.tick;chron('sagrado',`${mname(e)} foi fulminado por um raio.`)}}}

/* ---------- desenho ---------- */
function resize(){
  const st=$('stage'),cs=getComputedStyle(st),w=st.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),h=st.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),dpr=Math.min(2,devicePixelRatio||1);
  cv.style.width=w+'px';cv.style.height=h+'px';cv.width=Math.max(10,Math.round(w*dpr));cv.height=Math.max(10,Math.round(h*dpr));sc=Math.min(cv.width/W,cv.height/H)}
function segDist(px,py,a,b){const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,t=cl(((px-a.x)*dx+(py-a.y)*dy)/l,0,1);return Math.hypot(px-a.x-t*dx,py-a.y-t*dy)}
/* ---------- som: sintetizado no navegador (WebAudio), sem arquivos ---------- */
const SND=(()=>{let ac=null,mute=false,last={};try{mute=localStorage.getItem('cdr-mute')==='1'}catch(e){}
  const ctx=()=>{if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}if(ac.state==='suspended')ac.resume().catch(()=>{});return ac};
  const tone=(f0,f1,d,type,v,t0)=>{const a=ctx();if(!a)return;const t=a.currentTime+(t0||0),o=a.createOscillator(),g=a.createGain(),lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800;o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v*.8,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(lp);lp.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)};
  const thud=(d,v,f,t0)=>{const a=ctx();if(!a)return;const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const s=a.createBufferSource(),f1=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f1.type='lowpass';f1.frequency.value=f;g.gain.value=v;s.connect(f1);f1.connect(g);g.connect(a.destination);s.start(a.currentTime+(t0||0))};
  const bell=(f,d,v,t0)=>{tone(f,f,d,'sine',v,t0);tone(f*2.01,f*2.01,d*.6,'sine',v*.35,t0)};
  const defs={crit:()=>{thud(.14,.22,500);tone(150,60,.16,'sine',.12)},hurt:()=>{tone(150,70,.14,'sine',.07)},
    die:()=>{tone(200,60,.4,'sine',.1);thud(.25,.12,300)},lvl:()=>{[523,659,784,1047].forEach((f,i)=>bell(f,.5,.07,i*.11))},loot:()=>{bell(1175,.3,.05);bell(1568,.35,.04,.08)},rare:()=>{[784,988,1175,1568].forEach((f,i)=>bell(f,.8,.07,i*.12))},
    boss:()=>{tone(90,40,1,'sine',.18);thud(.7,.2,250);[392,523,659].forEach((f,i)=>bell(f,.7,.06,.4+i*.14))},dragon:()=>{tone(60,28,1.5,'sine',.22);thud(1.2,.18,180)},breath:()=>{thud(.9,.2,700);tone(110,55,.8,'sine',.08)},heal:()=>{bell(880,.45,.04);bell(1320,.45,.03,.1)},ui:()=>{tone(600,480,.07,'sine',.04)}};
  return{play(k){if(mute||!defs[k])return;const n=performance.now();if(last[k]&&n-last[k]<(k==='hit'||k==='arrow'||k==='magic'?70:120))return;last[k]=n;try{defs[k]()}catch(e){}},get mute(){return mute},toggle(){mute=!mute;try{localStorage.setItem('cdr-mute',mute?'1':'0')}catch(e){}if(!mute){ctx();defs.ui()}return mute}}})();
const PART=[],PROJ=[],DYING=[],PICK=[],EF=[],DYN=[];let SHAKE=0;
/* efeitos com texturas do Kenney Particle Pack (CC0): atlas assets/fx.png, tingido por cor e desenhado em modo aditivo */
const FXN=["circle_01", "circle_02", "circle_03", "circle_04", "circle_05", "dirt_01", "dirt_02", "dirt_03", "fire_01", "fire_02", "flame_01", "flame_02", "flame_03", "flame_04", "flame_05", "flame_06", "flare_01", "light_01", "light_02", "light_03", "magic_01", "magic_02", "magic_03", "magic_04", "magic_05", "muzzle_01", "muzzle_02", "muzzle_03", "muzzle_04", "muzzle_05", "scorch_01", "scorch_02", "scorch_03", "scratch_01", "slash_01", "slash_02", "slash_03", "slash_04", "smoke_01", "smoke_02", "smoke_03", "smoke_04", "smoke_05", "smoke_06", "smoke_07", "smoke_08", "smoke_09", "spark_01", "spark_02", "spark_03", "spark_04", "spark_05", "spark_06", "spark_07", "star_01", "star_02", "star_03", "star_04", "star_05", "star_06", "star_07", "star_08", "star_09", "trace_01", "trace_02", "trace_03", "trace_04", "trace_05", "trace_06", "trace_07", "twirl_01", "twirl_02", "twirl_03"],FXI={};FXN.forEach((n,i)=>FXI[n]=i);const FXC={};
function ftint(n,col){const k=n+'|'+col;if(FXC[k])return FXC[k];const im=IMG.fx,i=FXI[n],c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.drawImage(im,(i%12)*96,((i/12)|0)*96,96,96,0,0,96,96);if(col&&col!=='#fff'){x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,96,96)}FXC[k]=c;return c}
function fxd(g,n,col,x,y,w,h,rot,al){if(!IMG.fx||FXI[n]===undefined)return;g.save();g.translate(x,y);if(rot)g.rotate(rot);const c=ftint(n,col),a2=Math.max(0,Math.min(1,al));if(g.globalCompositeOperation==='lighter'&&col&&col!=='#fff'){g.globalCompositeOperation='source-over';g.globalAlpha=a2*.55;g.drawImage(c,-w/2,-h/2,w,h);g.globalCompositeOperation='lighter'}g.globalAlpha=a2;g.drawImage(c,-w/2,-h/2,w,h);if(g.globalCompositeOperation==='lighter'){g.globalAlpha=a2*.7;g.drawImage(c,-w/2,-h/2,w,h)}g.restore()}
const fxh=(f,n)=>Math.abs(Math.sin(f.x*12.9+f.y*78.2+n*37.7)*43758.5)%1;
function fxTex(g,f,k,a,x,y){if(!IMG.fx)return false;const sc2=sc*2.7;g.globalCompositeOperation=(f.type==='smoke'||f.type==='dust')?'source-over':'lighter';
  switch(f.type){
  case'impact':{const r=sc2*(1.4+k*(f.r||1.1)*2.2);fxd(g,'flare_01',f.c,x,y,r*2.4,r*2.4,0,a);fxd(g,'star_0'+(1+Math.floor(fxh(f,1)*4)*2%9||1),f.c,x,y,r*1.9,r*1.9,fxh(f,2)*3+k,a);fxd(g,'muzzle_0'+(1+Math.floor(fxh(f,3)*5)),'#fff',x,y,r*1.1,r*1.1,fxh(f,4)*6,a*(1-k)*.9);return true}
  case'slash':{const n='slash_0'+(1+Math.floor(fxh(f,5)*4)),r=sc2*(3.4+k*1.8);fxd(g,n,f.c,x,y,r,r,(f.ang||0)+.5+k*.4,a);fxd(g,n,'#fff',x,y,r*.8,r*.8,(f.ang||0)+.5+k*.4,a*.8);fxd(g,'spark_0'+(1+Math.floor(fxh(f,6)*7)),f.c,x,y,r*.9,r*.9,fxh(f,7)*6,a*.6);return true}
  case'star':{const r=sc2*(2.2+k*3);fxd(g,['star_01','star_02','star_04','star_05','star_06'][Math.floor(fxh(f,8)*5)],f.c,x,y,r,r,k*2+fxh(f,9)*6,a);fxd(g,'star_04','#fff',x,y,r*.55,r*.55,k*-2,a);return true}
  case'ring':{const r=sc2*(.8+k*(f.r||2.2)*3.6);g.save();g.translate(x,y);g.scale(1,.42);fxd(g,'circle_02',f.c,0,0,r,r,0,a*.9);fxd(g,'circle_01',f.c,0,0,r*.9,r*.9,0,a*.4);g.restore();return true}
  case'nova':{const r=sc2*(.8+k*(f.r||4)*3.2);g.save();g.translate(x,y);g.scale(1,.45);fxd(g,'circle_05',f.c,0,0,r*1.1,r*1.1,0,a*.55);fxd(g,'circle_03',f.c,0,0,r,r,k*1.2,a*.9);fxd(g,'magic_0'+(1+Math.floor(fxh(f,10)*5)),f.c,0,0,r*.7,r*.7,k*3,a*.7);g.restore();return true}
  case'cross':{const r=sc2*(3.4+k*2);fxd(g,'scratch_01',f.c,x,y,r,r,.4,a);fxd(g,'scratch_01','#fff',x,y,r*.8,r*.8,-.5,a);fxd(g,'flare_01',f.c,x,y,r*.7,r*.7,0,a*.7);return true}
  case'meteor':{const fall=.45;if(k<fall){const q=k/fall,mx=x+sc2*(1-q)*5,my=y-sc2*(1-q)*9,ang=Math.atan2(9,-5)+Math.PI/2;fxd(g,'flame_05',f.c,mx-sc2*(1-q)*.0,my,sc2*2.2,sc2*5,Math.atan2(-9,5)-Math.PI/2+Math.PI,1);fxd(g,'flare_01','#fff',mx,my,sc2*2.4,sc2*2.4,0,1);fxd(g,'smoke_03','#553322',mx+sc2*.8,my-sc2*1.5,sc2*2.5,sc2*2.5,q*3,.5)}else{const q=(k-fall)/(1-fall),r=sc2*(1.4+q*(f.r||3)*3);fxd(g,'flare_01',f.c,x,y,r*1.6,r*1.1,0,1-q);fxd(g,'smoke_0'+(1+Math.floor(fxh(f,11)*6)),f.c,x,y-sc2*q,r*1.3,r*.9,q*2,(1-q)*.8);fxd(g,'star_08','#fff',x,y,r*1.2,r*.8,q*2,1-q);fxd(g,'dirt_02','#a07a50',x,y,r*1.6,r*.7,0,(1-q)*.9)}return true}
  case'bolt':{return false}
  case'circle':{const q=Math.min(1,k*4),r=sc2*(f.r||3)*(.5+.5*q)*2;g.save();g.translate(x,y);g.scale(1,.42);fxd(g,'magic_0'+(1+Math.floor(fxh(f,12)*5)),f.c,0,0,r,r,k*2.5,a*.9*Math.min(1,q*2));fxd(g,'circle_02',f.c,0,0,r*1.05,r*1.05,0,a*.7);fxd(g,'circle_05',f.c,0,0,r*.9,r*.9,0,a*.35);g.restore();fxd(g,'flare_01','#fff',x,y-sc2*.6,sc2*1.4*a,sc2*1.4*a,0,a*.8);return true}
  case'aura':{const r=sc2*(f.r||1.8)*3.2;g.save();g.translate(x,y);g.scale(1,.4);fxd(g,'circle_05',f.c,0,0,r,r,0,a*.8);g.restore();for(let i=0;i<3;i++){const fy=y-k*sc2*(1.5+i*.5),fx=x+Math.sin(k*5+i*2.1)*sc2*.6;fxd(g,'flame_0'+(1+(i*2+Math.floor(fxh(f,13)*2))%6),f.c,fx,fy,sc2*(1.6-k*.5),sc2*(2.6-k),0,a*.9)}return true}
  case'flame':{for(let i=0;i<4;i++){const fx=x+Math.sin(i*1.7+f.x)*sc2*(.8+k),fy=y-k*sc2*(1+i*.3);fxd(g,'flame_0'+(1+(i*2+1)%6),f.c||'#ff8a2a',fx,fy,sc2*(1.8-k),sc2*(2.8-k*1.3),0,a)}fxd(g,'flare_01','#ffd27a',x,y,sc2*3*(1-k*.4),sc2*2*(1-k*.4),0,a);return true}
  case'smoke':{for(let i=0;i<3;i++){const q=k+i*.08;fxd(g,'smoke_0'+(1+(i*3+Math.floor(fxh(f,14)*3))%9),f.c,x+Math.sin(i*2+f.x)*sc2*(.4+k),y-q*sc2*(1.4+i*.5),sc2*(2+q*3),sc2*(1.7+q*2.4),q*1.5+i,a*.95)}return true}
  case'sparks':{for(let i=0;i<7;i++){const an=i*.9+fxh(f,15)*6,d=sc2*(.4+k*(f.r||2)*(.6+(i%3)*.3));fxd(g,'spark_0'+(1+i%7),f.c,x+Math.cos(an)*d,y+Math.sin(an)*d*.7-k*sc2*.5,sc2*(1-k*.6),sc2*(1-k*.6),an,a)}fxd(g,'star_04','#fff',x,y,sc2*1.6*(1-k*.5),sc2*1.6*(1-k*.5),k*3,a);return true}
  case'dust':{fxd(g,'smoke_0'+(1+Math.floor(fxh(f,16)*9)),'#a89878',x,y-k*sc2*.6,sc2*(1+k*1.8),sc2*(.8+k*1.2),k*2,a*.45);return true}
  case'rain':{for(let i=0;i<6;i++){const ax=(Math.sin(i*31.7+f.x)*.5)*(f.r||4)*sc2*2,ay=(Math.cos(i*17.3+f.y)*.5)*(f.r||4)*sc2*.6;fxd(g,'muzzle_0'+(1+i%5),f.c,x+ax,y+ay,sc2*1.1,sc2*1.1,i,Math.max(0,Math.sin(Math.min(1,k*1.6+i*.07)*3.14))*.7)}g.save();g.translate(x,y);g.scale(1,.4);fxd(g,'circle_05',f.c,0,0,sc2*(f.r||4)*2,sc2*(f.r||4)*2,0,a*.35);g.restore();return false}
  case'vortex':{g.save();g.translate(x,y);g.scale(1,.42);const r=sc2*(f.r||3)*2*(1-k*.3);fxd(g,'twirl_0'+(1+Math.floor(fxh(f,17)*3)),f.c,0,0,r,r,k*-8,a*.9);fxd(g,'twirl_02',f.c,0,0,r*.6,r*.6,k*10,a*.7);g.restore();return false}
  case'spiral':{g.save();g.translate(x,y);g.scale(1,.42);const r=sc2*2.4;fxd(g,'twirl_01',f.c,0,0,r,r,k*6,a*.8);g.restore();return false}
  case'pillar':{fxd(g,'flare_01',f.c,x,y,sc2*3*a,sc2*1.6*a,0,a);fxd(g,'light_02','#fff',x,y-sc2*2.5,sc2*1.6,sc2*6*(1-k*.3),0,a*.4);return false}
  case'heal':{for(let i=0;i<4;i++){const yy=y-k*sc2*2.4-i*sc2*.4,xx=x+Math.sin(k*6+i*1.7)*sc2*.7;fxd(g,'star_04',f.c,xx,yy,sc2*.9,sc2*.9,k*3+i,a*(.6+.4*Math.sin(k*20+i)))}return false}
  case'beam':{fxd(g,'flare_01',f.c,x,y,sc2*2.6*a,sc2*1.4*a,0,a);return false}
  case'soul':{fxd(g,'light_01','#e8f4ff',x+Math.sin(k*9+f.x)*sc2*.4,y-k*sc2*3.2,sc2*1.6,sc2*1.6,0,a*.5);return false}
  case'notes':{fxd(g,'flare_01',f.c,x,y-sc2*.5,sc2*3.5*a,sc2*2*a,0,a*.6);for(let i=0;i<3;i++)fxd(g,'star_0'+(2+i),f.c,x+Math.cos(i*2.1+k*4)*sc2*1.6,y-sc2*(.6+k*2)-i*sc2*.4,sc2*.9,sc2*.9,k*4,a*.8);return false}
  }return false}
function ef(type,x,y,c,o){if(EF.length<100)EF.push(Object.assign({type,x,y,c,t:0,max:30},o||{}))}
const RAINY=()=>S&&(((S.day*7+3)%6===0)||((S.day*11+5)%13===0))&&(S.tick%DAY)/DAY>.15&&(S.tick%DAY)/DAY<.9;
let RAINP=[];
function burst(x,y,c,n,sp,up){if(PART.length>420)return;for(let i=0;i<n;i++){const a=R()*6.283,v=(.3+R())*sp;PART.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(up||0),ttl:16+R()*14|0,max:30,c,s:.1+R()*.14})}}
function shoot(a,b,kind){if(PROJ.length<24)PROJ.push({kind,sx:a.x,sy:a.y-1.4,ex:b.x,ey:b.y-1.3,t:0,dur:kind==='arrow'?11:15,b})}
function hurtFx(b,c,n){b.hurt=7;burst(b.x,b.y-1.3,c,n||6,.16)}
function dieFx(e,look,sc0){ef('smoke',e.x,e.y,e.k==='h'?'#b0b0c0':'#8a7a6a',{max:42});ef('sparks',e.x,e.y-.6,'#fff1c0',{max:20,r:1.6});if(DYING.length<30)DYING.push({look,x:e.x,y:e.y,dir:e.dir===undefined?2:e.dir,z:sc0||1,t:0});burst(e.x,e.y-.6,'#cfc7b0',10,.1,.02)}
const IMG={};const LAKES=[{x:55,y:35.5,rx:4.5,ry:2.4},{x:65,y:61,rx:4,ry:2},{x:86,y:47,rx:2,ry:3},{x:43.2,y:49,rx:2.2,ry:3},{x:81,y:60.6,rx:5,ry:2.1,sw:1},{x:41,y:40,rx:3.5,ry:2.2},{x:50,y:22,rx:4,ry:2.2},{x:86,y:23,rx:3,ry:2},{x:94,y:64,rx:4,ry:2.4},{x:22,y:64,rx:3,ry:2},{x:107,y:40,rx:2.2,ry:3},{x:74,y:74,rx:4,ry:2},{x:44,y:76,rx:3.2,ry:1.8},{x:20,y:40,rx:3,ry:2},{x:40,y:10,rx:3.5,ry:2},{x:90,y:8,rx:3,ry:2},{x:108,y:62,rx:3.5,ry:2},{x:74,y:92,rx:3.5,ry:1.8},{x:26,y:90,rx:3,ry:1.8},{x:100,y:84,rx:3,ry:2},{x:48,y:6,rx:3,ry:1.6},{x:8,y:60,rx:2,ry:3},{x:105,y:19,rx:3,ry:1.7,lava:1,keep:1},{x:118,y:17,rx:3.2,ry:1.8,lava:1,keep:1},{x:96,y:15,rx:3.5,ry:1.9,ice:1,keep:1},{x:80,y:4.5,rx:3,ry:1.5,ice:1,keep:1},{x:52,y:82,rx:3,ry:1.6,sw:1,keep:1},{x:66,y:93,rx:3,ry:1.5,sw:1,keep:1}];
const RIV=y=>75.5+1.6*Math.sin((y-32)/4.5+.8),RHW=1.35,BRIDGES=[8.5,24.5,42.5,53.5,70.5,88.5],isBridge=(x,y)=>BRIDGES.some(b=>Math.abs(y-b)<1.5);
const OB=[];const inOB=(x,y)=>OB.some(r=>x>r[0]&&x<r[0]+r[2]&&y>r[1]&&y<r[1]+r[3]);
function solid(e){if(e.y>=H)return;for(const r of OB){if(e.x>r[0]&&e.x<r[0]+r[2]&&e.y>r[1]&&e.y<r[1]+r[3]){const dl=e.x-r[0],dr=r[0]+r[2]-e.x,dt=e.y-r[1],db=r[1]+r[3]-e.y,m=Math.min(dl,dr,dt,db);if(m===db)e.y=r[1]+r[3]+.05;else if(m===dl)e.x=r[0]-.05;else if(m===dr)e.x=r[0]+r[2]+.05;else e.y=r[1]-.05}}
  for(const L of LAKES){const dx=e.x-L.x,dy=e.y-L.y,d=Math.hypot(dx/L.rx,dy/L.ry);if(d<.97&&d>.001){e.x=L.x+dx/d*L.rx;e.y=L.y+dy/d*L.ry}}
  if(!isBridge(e.x,e.y)){const c=RIV(e.y),dx=e.x-c;if(Math.abs(dx)<RHW)e.x=c+(dx<0?-RHW:RHW)}}
function route(e,x,y){const a=e.x-RIV(e.y),b=x-RIV(y);if(a*b>=0&&Math.abs(a)>RHW+.2)return[x,y];if(a*b>=0&&Math.abs(b)>RHW+.2&&isBridge(e.x,e.y))return[x,y];
  let best=BRIDGES[0],bd=1e9;for(const by of BRIDGES){const d=Math.abs(e.y-by)+Math.abs(y-by);if(d<bd){bd=d;best=by}}
  const sa=a<0?-1:1,sb=b<0?-1:1,rx=RIV(best);
  if(sa===sb)return[x,y];
  if(Math.abs(e.y-best)<1.3&&Math.abs(e.x-rx)<RHW+3.2)return[rx+sb*3.2,best];
  return[rx+sa*3,best]}
const SPRQ=(()=>{try{const q=new URLSearchParams(location.search).get('q');if(q)return Math.min(1,Math.max(.4,+q))}catch(e){}return(navigator.deviceMemory||4)>=8?1:.75})();
function loadImg(k,src){return new Promise(r=>{const i=new Image();i.onload=()=>{let o=i;if(SPRQ<1&&/^[hmv]_/.test(k)){const cs=Math.round(128*SPRQ),c=document.createElement('canvas');c.width=Math.round(i.width/128)*cs;c.height=Math.round(i.height/128)*cs;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);c.cs=cs;o=c}IMG[k]=o;r()};i.onerror=()=>r();i.src=src.replace(/\.png$/,'.webp')})}
const LOOKT=[0,1,2,2,3,4,4],ATKN={cacador:13,bardo:6,bruxo:7,cavaleiro:6,xama:7,guerreiro:6,clerigo:6,ladino:6,arqueiro:13,maga:7,barbaro:6,paladino:6,druida:7,monge:6},MATK={esqueleto_arq:13,goblin_arq:13,orc_arq:13,bandido_arq:13,cultista:7,esqueleto_mago:7,orc_xama:7,goblin_xama:7,bruxa:7,necromante:7};
function heroLook(h){return`h_${SPRC[h.cls]||h.cls}_${LOOKT[Math.min(7,tier(h))-1]}_${h.id%6}`}
function T(g,img,c,r,x,y,w,h){g.drawImage(img,c*16,r*16,16,16,x,y,w||16,h||16)}
const TREES=[];
const LPW=[0xbfe3f2,0x2a6296,0x4a90c4,0x3a7db4,0xd8c48a,0xcdb97e],LPS=[0x7d9a6a,0x2c4a3a,0x3a5c46,0x335341,0x6b6a4a,0x5d5c42],LPL=[0xffc15a,0xc2380f,0xe8661c,0xd8541a,0x3a2a26,0x2c201d],LPI=[0xffffff,0xaed4ea,0xcfe8f5,0xc2e0f0,0xf2f8fc,0xe2eef6];
const BIOS={cripta:{c:[76,74,98],r:15,k:'undead'},tumulo:{c:[68,64,92],r:16,k:'undead'},catacumbas:{c:[72,70,92],r:15,k:'undead'},masmorra:{c:[84,82,100],r:11,k:'undead'},mina:{c:[132,124,112],r:13,k:'rock'},caverna:{c:[122,114,102],r:12,k:'rock'},gruta:{c:[110,104,100],r:13,k:'rock'},pantano:{c:[74,96,54],r:14,k:'swamp'},ninho:{c:[66,90,62],r:14,k:'swamp'},floresta:{c:[40,88,50],r:14,k:'dark'},toca:{c:[36,76,52],r:14,k:'dark'},forja:{c:[78,60,54],r:16,k:'lava'},geleira:{c:[228,238,246],r:17,k:'ice'},covil:{c:[196,156,104],r:15,k:'canyon'},templo:{c:[74,52,100],r:15,k:'temple'}};
function buildTerrain(){
  terr=document.createElement('canvas');terr.width=W*16;terr.height=H*16;const g=terr.getContext('2d');g.imageSmoothingEnabled=false;const tw=IMG.town,dg=IMG.dungeon;if(!tw)return;
  DYN.length=0;const BRIDGE_Q=[],sN=7.3,hh=(i,j)=>{const h=Math.sin(i*127.1+j*311.7+sN)*43758.5453;return h-Math.floor(h)};
  const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return hh(i,j)*(1-u)*(1-v)+hh(i+1,j)*u*(1-v)+hh(i,j+1)*(1-u)*v+hh(i+1,j+1)*u*v};
  const vx=Math.round(VIL.x),vy=Math.round(VIL.y);
  const SEG=[],ptsFor=c=>{if(c.x>RIV(c.y)){const B=BRIDGES.reduce((q,b)=>Math.abs(b-c.y)<Math.abs(q-c.y)?b:q),rx=RIV(B);return[{x:VIL.x,y:VIL.y},{x:rx-3.5,y:B},{x:rx+3.5,y:B},c]}const mx=(VIL.x+c.x)/2+(hh(c.x,1)-.5)*6,my=(VIL.y+c.y)/2+(hh(c.y,2)-.5)*6;return[{x:VIL.x,y:VIL.y},{x:mx,y:my},c]};
  for(const c of CAMPS){const p=ptsFor(c);for(let i=0;i<p.length-1;i++)SEG.push([p[i],p[i+1]])}
  for(let i=LAKES.length-1;i>=0;i--){const L=LAKES[i],m=Math.max(L.rx,L.ry)+1.8;if(!L.keep&&(SEG.some(([a,b])=>segDist(L.x,L.y,a,b)<m)||CAMPS.some(c=>Math.hypot(c.x-L.x,c.y-L.y)<m+4)||Math.hypot(L.x-VIL.x,L.y-VIL.y)<m+VIL.r+2))LAKES.splice(i,1)}
  const doors=[[-9.75,-3.4],[-4.75,-3.4],[4.5,-3.4],[-13.75,3.8]];
  const SB=SEG.map(([a,b])=>[Math.min(a.x,b.x)-2.4,Math.max(a.x,b.x)+2.4,Math.min(a.y,b.y)-2.4,Math.max(a.y,b.y)+2.4]);
  const roadD=(x,y)=>{let d=Math.hypot(x-VIL.x,y-VIL.y)/5.3;for(let i=0;i<SEG.length;i++){const q=SB[i];if(x<q[0]||x>q[1]||y<q[2]||y>q[3])continue;d=Math.min(d,segDist(x,y,SEG[i][0],SEG[i][1])/1.05)}for(const c of CAMPS){if(Math.abs(x-c.x)<8&&Math.abs(y-c.y)<8)d=Math.min(d,Math.hypot(x-c.x,y-c.y)/2.8)}for(const[dx,dy]of doors)d=Math.min(d,Math.hypot(x-VIL.x-dx,y-VIL.y-dy)/1.6);return d+(vn(x*1.1,y*1.1)-.5)*.3};
  const BIO=CAMPS.filter(c=>BIOS[c.id]).map(c=>({...BIOS[c.id],x:c.x,y:c.y,id:c.id}));
  const bAt=(x,y)=>{let bw=0,b=null;for(const B of BIO){const dd=Math.hypot(x-B.x,y-B.y)/B.r+(vn(x*.7,y*.7)-.5)*.5;if(dd<1){const w=Math.min(1,(1-dd)*2.4);if(w>bw){bw=w;b=B}}}return{w:bw,b}};
  const dirt=Array.from({length:H},()=>new Uint8Array(W));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)dirt[y][x]=roadD(x+.5,y+.5)<1?1:0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const r=hh(x,y),bw0=bAt(x+.5,y+.5).w;T(g,tw,(r<.045&&bw0<.2)?2:r<.55?0:1,0,x*16,y*16)}
  for(let i=0;i<7800;i++){const px=hh(i,5)*W*16,py=hh(i,9)*H*16;g.fillStyle=vn(px/90,py/90)>.55?'rgba(20,70,25,.55)':'rgba(240,255,200,.28)';g.fillRect(px|0,py|0,1,2);g.fillRect((px|0)+2,(py|0)+1,1,2)}
  const dt=document.createElement('canvas');dt.width=dt.height=16;dt.getContext('2d').drawImage(tw,16,32,16,16,0,0,16,16);const dtd=dt.getContext('2d').getImageData(0,0,16,16).data;
  const id=g.getImageData(0,0,W*16,H*16),px=id.data,set=(i,hex,a)=>{px[i]=hex>>16&255;px[i+1]=hex>>8&255;px[i+2]=hex&255;px[i+3]=a===undefined?255:a};
  const hp=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
  const GX=W*4+2,GY=H*4+2,gN=new Float32Array(GX*GY),gR=new Float32Array(GX*GY),gT=new Float32Array(GX*GY),gBw=new Float32Array(GX*GY),gB0=new Float32Array(GX*GY),gB1=new Float32Array(GX*GY),gB2=new Float32Array(GX*GY);
  for(let gy=0;gy<GY;gy++)for(let gx=0;gx<GX;gx++){const x=gx/4,y=gy/4,k=gy*GX+gx,n=vn(x*1.4,y*1.4)-.5;gN[k]=n;gT[k]=vn(x/17+9,y/17+3);gR[k]=roadD(x,y);
    let bw=0,tw0=0,c0=0,c1=0,c2=0;for(const B of BIO){const dx=x-B.x,dy=y-B.y;if(dx*dx+dy*dy>B.r*B.r*1.5)continue;const dd=Math.sqrt(dx*dx+dy*dy)/B.r+n*.45;if(dd<1){const w=Math.min(1,(1-dd)*2.4);tw0+=w;c0+=B.c[0]*w;c1+=B.c[1]*w;c2+=B.c[2]*w;if(w>bw)bw=w}}
    if(bw>0){gBw[k]=bw;gB0[k]=c0/tw0;gB1[k]=c1/tw0;gB2[k]=c2/tw0}}
  const LC=Array.from({length:W*H},()=>null);LAKES.forEach((L,li)=>{for(let y=Math.max(0,Math.floor(L.y-L.ry*1.6-1));y<=Math.min(H-1,Math.ceil(L.y+L.ry*1.6+1));y++)for(let x=Math.max(0,Math.floor(L.x-L.rx*1.6-1));x<=Math.min(W-1,Math.ceil(L.x+L.rx*1.6+1));x++)(LC[y*W+x]=LC[y*W+x]||[]).push(L)});
  const WP=W*16,HP=H*16;
  for(let py=0;py<HP;py++){const wy=(py+.5)/16,rv=RIV(wy),brg=isBridge(0,wy),v=(py+.5)/4,gy=v|0,ty=v-gy,by4=Math.floor(py/4);
   for(let pxx=0;pxx<WP;pxx++){
    const wx=(pxx+.5)/16,i=(py*WP+pxx)*4,chk=(pxx+py)&1,u=(pxx+.5)/4,gx=u|0,tx=u-gx,k=gy*GX+gx;
    const lc=LC[(py>>4)*W+(pxx>>4)],dx0=wx-VIL.x,dy0=wy-VIL.y,nearV=dx0*dx0+dy0*dy0<18.5,nearR=Math.abs(wx-rv)<RHW*1.4;
    const n=(nearV||nearR||lc)?(gN[k]*(1-tx)+gN[k+1]*tx)*(1-ty)+(gN[k+GX]*(1-tx)+gN[k+GX+1]*tx)*ty:0;
    {const bz=gT[k],f=.9+bz*.2,yl=Math.max(0,bz-.55)*.5;px[i]=px[i]*f*(1+yl);px[i+1]=px[i+1]*f;px[i+2]=px[i+2]*f*(1-yl)*(1.04-bz*.08)}
    {const bw=gBw[k];if(bw>0){const l=.55+.45*Math.min(1.4,(px[i]*.3+px[i+1]*.59+px[i+2]*.11)/100),q=bw*.92;px[i]+=(gB0[k]*l-px[i])*q;px[i+1]+=(gB1[k]*l-px[i+1])*q;px[i+2]+=(gB2[k]*l-px[i+2])*q}}
    {if(nearV){const dp=Math.sqrt(dx0*dx0+dy0*dy0)+n*.9;if(dp<3.7){const sh=Math.floor((by4%2?pxx+2:pxx)/5),r=hp(sh,by4),ed=(py%4===0)||((by4%2?pxx+2:pxx)%5===0);set(i,ed?0x6f6a60:(r<.33?0xa59f90:r<.66?0x9a9486:0xafa999));continue}}}
    const rd=(gR[k]<1.6||gR[k+1]<1.6||gR[k+GX]<1.6||gR[k+GX+1]<1.6)?(gR[k]*(1-tx)+gR[k+1]*tx)*(1-ty)+(gR[k+GX]*(1-tx)+gR[k+GX+1]*tx)*ty:9;
    if(rd<1.12){
      if(rd<1&&!(Math.abs(wx-rv)<RHW+.5&&!brg)){const kk=((py&15)*16+(pxx&15))*4,f=rd>.9?.78:1;px[i]=dtd[kk]*f;px[i+1]=dtd[kk+1]*f;px[i+2]=dtd[kk+2]*f;px[i+3]=255;continue}
      if(rd>=1&&hp(pxx,py)<.35){px[i]=px[i]*.8;px[i+1]=px[i+1]*.78;px[i+2]=px[i+2]*.7}}
    if(nearR){const dr=Math.abs(wx-rv)/RHW+n*.3;if(dr<1){const dd=dr<.55?0x2a6296:(chk&&n>0?0x4a90c4:0x3a7db4);set(i,dr>.86?0xbfe3f2:dd);continue}else if(dr<1.2){set(i,(chk||n>.1)?0xd8c48a:0xcdb97e);continue}else if(dr<1.3&&hp(pxx,py)<.5){set(i,0xcdb97e);continue}}
    if(lc)for(const L of lc){const d=Math.hypot((wx-L.x)/L.rx,(wy-L.y)/L.ry)+n*.38,P=L.lava?LPL:L.ice?LPI:L.sw?LPS:LPW;if(d<1){set(i,d>.88?P[0]:d<.5?P[1]:(chk&&n>-.05?P[2]:P[3]));if(L.sw&&hp(pxx>>2,py>>2)<.04)set(i,0x5f8f45);if(L.lava&&hp(pxx>>1,py>>1)<.05)set(i,0xffd27a);break}
      else if(d<1.17){set(i,(chk||n>.08)?P[4]:P[5]);break}else if(d<1.25&&hp(pxx,py)<.45&&!L.sw){set(i,P[5]);break}}
   }}
  g.putImageData(id,0,0);
  for(const by of BRIDGES){const rx=RIV(by),x0=Math.round((rx-RHW-.9)*16),w=Math.round((RHW*2+1.8)*16),y0=Math.round((by-1.15)*16),h=Math.round(2.3*16);BRIDGE_Q.push([x0,y0,w,h])}
  // pedras
  const ROCKS=[];
  for(let i=0;i<500;i++){const x=hh(i,21)*W,y=hh(i,22)*H;if(dirt[y|0][x|0]||LAKES.some(L=>Math.hypot((x-L.x)/(L.rx+.6),(y-L.y)/(L.ry+.6))<1)||Math.abs(x-RIV(y))<RHW+1)continue;ROCKS.push([x*16|0,y*16|0,6+Math.floor(hh(i,23)*13),i])}
  // cemiterio
  {const x0=(GV.x-3.7)*16,y0=(GV.y-2.5)*16,w=7.4*16,h=5.4*16;
   for(let j=0;j<h;j+=2)for(let i=0;i<w;i+=2){const e=Math.min(i,j,w-i,h-j);if(e<5&&hh(i+x0,j+y0)<.5-e*.08)continue;const v=hh(i*3+x0,j*3+y0);g.fillStyle=v<.3?'#4d6b40':v<.6?'#557547':'#5d7d4d';g.fillRect(x0+i,y0+j,2,2)}
   g.fillStyle='#8a7a5a';g.fillRect(x0+w/2-6,y0,12,h);for(let j=0;j<h;j+=3){g.fillStyle=hh(j,5)<.5?'#9a8a68':'#7a6a4c';g.fillRect(x0+w/2-6+(j%2)*2,y0+j,4,2)}
   const post=(x,y,tall)=>{g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-2,y+1,9,3);g.fillStyle='#2b2624';g.fillRect(x,y-(tall?14:9),4,(tall?14:9)+2);g.fillStyle='#4a423e';g.fillRect(x,y-(tall?14:9),2,(tall?14:9)+2);g.fillStyle='#2b2624';g.fillRect(x-1,y-(tall?16:11),6,3)};
   const bar=(xa,ya,xb,yb)=>{g.fillStyle='#2b2624';if(ya===yb){g.fillRect(xa,ya-6,xb-xa,2);g.fillRect(xa,ya-2,xb-xa,2)}else{g.fillRect(xa+1,ya,2,yb-ya)}};
   const gx0=x0+w/2-14,gx1=x0+w/2+14,yb=y0+h;
   bar(x0,y0,gx0,y0);bar(gx1,y0,x0+w,y0);bar(x0,yb,x0+w,yb);g.fillStyle='#2b2624';g.fillRect(x0+1,y0-4,2,h+4);g.fillRect(x0+w-3,y0-4,2,h+4);
   for(let x=x0;x<=x0+w;x+=16){if(x>gx0-2&&x<gx1+2)continue;post(x,y0,0);post(x,yb,0)}
   for(let y=y0+16;y<yb;y+=16){post(x0,y,0);post(x0+w-3,y,0)}
   post(gx0,y0,1);post(gx1,y0,1);g.fillStyle='#2b2624';g.fillRect(gx0,y0-20,gx1-gx0+4,3);g.fillStyle='#d8c48a';g.fillRect(gx0+8,y0-17,gx1-gx0-12,5)}
  // estruturas em escala 1.5x
  OB.length=0;const occ=[],U=24,P2=(c,r,w,h,x,y,img)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)T(g,img||tw,c+i,r+j,Math.round(x*16+i*U),Math.round(y*16+j*U),U,U)};
  const shadow=(x,y,w,h)=>{g.fillStyle='rgba(0,0,0,.34)';g.fillRect(x*16+4,(y+h)*16-6,w*16+6,12);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x*16+w*16,(y+.8)*16,8,h*16-10)};
  const base=(x,y,w)=>{const X=x*16,Y=(y+1.5+2*1.5)*16-5,Wd=w*16;g.fillStyle='#55504c';g.fillRect(X-2,Y,Wd+4,6);g.fillStyle='#7d7872';g.fillRect(X-2,Y,Wd+4,3);for(let i=0;i<Wd;i+=7){g.fillStyle='#413d3a';g.fillRect(X+i,Y+3,1,3)}};
  const step=(cx,y)=>{const X=cx*16,Y=(y+1.5+2*1.5)*16;g.fillStyle='#6c655e';g.fillRect(X-14,Y+1,28,5);g.fillStyle='#8f877d';g.fillRect(X-14,Y+1,28,2);g.fillStyle='#a8895a';g.fillRect(X-9,Y+6,18,12);g.fillStyle='#8f6f45';g.fillRect(X-9,Y+14,18,4)};

  /* ---- casas e pedras desenhadas à mão (pixel a pixel) ---- */
  const RP={terra:['#7e2f24','#a8402f','#c4573f','#e6805a'],ard:['#3f4a66','#52617f','#6b7ca3','#93a5cf'],palha:['#7a5c22','#a8832f','#cfa94c','#ecd48a'],musgo:['#2f5a38','#3e7648','#55a05f','#86cf8e']};
  const WPAL={creme:['#a89a78','#cbbd98','#e6d8b8','#f6ecd2'],azul:['#7f8ea6','#a2b0c6','#c2cde0','#e0e8f4'],ocre:['#a07a48','#c49a60','#e0b878','#f3d49a'],rosa:['#a67e72','#c89d90','#e6bcae','#f6d8cc']};
  const rc=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
  const HOUSE=(px,py,st)=>{const r=RP[['terra','ard','palha','terra','musgo'][st%5]],w=WPAL[['creme','azul','ocre','rosa','creme'][(st>>1)%4]],L='#2a1812';
    rc(px+8,py+60,64,10,'rgba(0,0,0,.28)');
    // paredes
    for(let y=30;y<66;y++){for(let x=6;x<66;x++){const k=x<14?3:x>56?0:x>46?1:2;rc(px+x,py+y,1,1,w[k===3?3:k])}}
    for(let y=30;y<36;y++)rc(px+6,py+y,60,1,'rgba(40,20,10,'+(.5-(y-30)*.08)+')');
    // fundação em pedra
    for(let y=60;y<67;y++)for(let x=4;x<68;x+=6){const o=((y-60)>>1)%2?3:0,v=hash2(x+y,st)<.5?'#8b857c':'#767068';rc(px+x-o,py+y,5,1,v);rc(px+x-o+5,py+y,1,1,'#4a4640')}
    rc(px+4,py+66,64,1,'#3a3632');
    // vigas de madeira
    const T1='#5a3a22',T2='#7a5230';rc(px+6,py+30,3,36,T1);rc(px+63,py+30,3,36,T1);rc(px+6,py+46,60,2,T1);rc(px+6,py+47,60,1,T2);rc(px+34,py+30,3,17,T1);
    for(let i=0;i<6;i++){rc(px+9+i,py+36+i*2-0,1,1,T1)}
    // porta
    rc(px+28,py+42,14,24,'#2a1812');for(let y=0;y<24;y++){const arch=y<5?Math.max(0,5-y):0;rc(px+29+arch,py+43+y,12-arch*2,1,y<4?'#6a3f20':'#7e4c27')}
    for(let x=31;x<41;x+=3)rc(px+x,py+46,1,19,'#5a3318');rc(px+38,py+55,2,2,'#e8c44a');rc(px+27,py+41,16,2,T1);
    rc(px+25,py+66,20,3,'#8f877d');rc(px+25,py+66,20,1,'#b3aa9c');
    // lanterna
    rc(px+44,py+44,3,5,'#3a2a1a');rc(px+45,py+45,1,3,'#ffd36a');
    // janelas
    for(const wx of[12,50]){rc(px+wx-1,py+35,14,14,'#2a1812');rc(px+wx,py+36,12,12,'#3a2a1a');rc(px+wx+1,py+37,10,10,'#ffd98a');rc(px+wx+1,py+37,10,3,'#fff0b8');rc(px+wx+5,py+37,1,10,'#5a3a22');rc(px+wx+1,py+41,10,1,'#5a3a22');
      rc(px+wx-4,py+36,3,12,st%2?'#a8402f':'#3f6b4a');rc(px+wx+13,py+36,3,12,st%2?'#a8402f':'#3f6b4a');rc(px+wx-2,py+48,16,2,'#8f877d');
      rc(px+wx-1,py+50,14,4,'#5a3a22');for(let i=0;i<5;i++)rc(px+wx+i*3,py+49-(i%2),2,2,['#e8546a','#ffd24a','#fff','#c06aff','#ff9a4a'][(i+wx+st)%5])}
    // telhado
    for(let y=2;y<31;y++){const t=(y-2)/28,lx=Math.round(9-t*12),rx=Math.round(63+t*12),row=(y-2)>>2;for(let x=lx;x<=rx;x++){const o=(row%2)*3,sx=(x+o)%6,tone=x<lx+(rx-lx)*.35?3:x>lx+(rx-lx)*.78?0:2;let col=r[tone===3?3:tone===2?2:0];
        if(((y-2)%4)===3)col=r[0];else if(((y-2)%4)===0&&tone>0)col=r[3];if(sx===5)col=r[1];rc(px+x,py+y,1,1,col)}
      rc(px+lx-1,py+y,1,1,L);rc(px+rx+1,py+y,1,1,L)}
    rc(px+7,py+31,59,1,L);rc(px+9,py+1,55,1,L);rc(px+9,py+2,55,2,r[3]);
    // chaminé
    rc(px+49,py-8,9,16,'#6e665c');rc(px+49,py-8,3,16,'#8d857a');rc(px+55,py-8,3,16,'#4e4842');rc(px+47,py-10,13,3,'#3e3a36');rc(px+47,py-10,13,1,'#7a736a');
    for(let i=0;i<3;i++){g.fillStyle='rgba(235,235,240,'+(.38-i*.1)+')';g.fillRect(px+50+i*2,py-14-i*5,5-i,4)}
    rc(px+47,py+31,19,0,L)};
  const hash2=(a,b)=>{const h=Math.sin(a*12.9898+b*78.233)*43758.5453;return h-Math.floor(h)};
  const BOULDER=(X,Y,s,pal,seed)=>{const w=s/2,h=s*.36;g.fillStyle='rgba(0,0,0,.28)';g.fillRect(X-w-1,Y+h-2,s+3,4);const j=[];for(let k=0;k<8;k++)j.push(.9+hash2(seed,k)*.28);
    for(let dy=-h*1.05;dy<=h;dy++)for(let dx=-w*1.1;dx<=w*1.1;dx++){const nx=dx/w,ny=dy/h,an=Math.atan2(ny,nx)/6.2832*8+8,i0=Math.floor(an)%8,i1=(i0+1)%8,f=an-Math.floor(an),rr=j[i0]*(1-f)+j[i1]*f,d=Math.hypot(nx,ny)/rr;if(d>1)continue;
      const lit=-(nx*.55+ny*.85)+(hash2(Math.floor(dx/3)+seed,Math.floor(dy/3))-.5)*.35;let c=lit>.55?pal[3]:lit>.1?pal[2]:lit>-.35?pal[1]:pal[0];if(d>.86&&(ny>-.2||nx>.4))c=pal[0];else if(d>.9)c=pal[1];rc(X+dx,Y+dy,1,1,c)}
    if(s>10){rc(X-w*.3,Y-h*.4,Math.max(2,s*.14),1,pal[3]);const cx=X+w*.1,cy=Y-h*.1;rc(cx,cy,1,3,pal[0]);rc(cx+1,cy+3,1,2,pal[0])}
    if(seed%3===0&&s>10){for(let m=0;m<5;m++)rc(X-w*.7+m*2,Y-h*.8+((m*3)%3),2,1,'#6a9a4a')}};
  const STALL=(px,py,c1)=>{const c2='#f2ead6',L='#2a1812';rc(px+2,py+34,54,6,'rgba(0,0,0,.3)');
    rc(px+3,py+12,3,26,'#5a3a22');rc(px+51,py+12,3,26,'#5a3a22');rc(px+3,py+12,1,26,'#7a5230');rc(px+51,py+12,1,26,'#7a5230');
    for(let x=0;x<56;x++){const stripe=((x>>3)%2)?c1:c2;for(let y=0;y<14;y++)rc(px+x,py+y,1,1,y<2?'rgba(255,255,255,.35)':stripe);const sc2=((x>>3)%2)?c1:c2;const scal=Math.round(Math.abs(Math.sin((x%8)/8*Math.PI))*3);rc(px+x,py+14,1,scal+1,sc2);rc(px+x,py+14+scal+1,1,1,L)}
    rc(px,py,56,1,L);rc(px,py,1,15,L);rc(px+55,py,1,15,L);
    rc(px+2,py+26,52,12,'#7a4e2a');for(let y=26;y<38;y+=4)rc(px+2,py+y,52,1,'#5a3a1c');rc(px+2,py+26,52,2,'#a8743e');
    for(let i=0;i<7;i++){const gc=['#e8453a','#ffd24a','#6bbf4a','#e8873a','#a85ac8','#f2ead6','#4a8ae0'][(i+px)%7];rc(px+6+i*7,py+22-(i%2),5,4,gc);rc(px+6+i*7,py+22-(i%2),5,1,'rgba(255,255,255,.4)')}
    rc(px+2,py+38,52,1,L)};
  const CASTLE=(px,py)=>{const L='#17131f',B=['#3a3750','#4a4766','#5a5780','#7774a0'];rc(px+4,py+60,70,12,'rgba(0,0,0,.35)');
    const brick=(x0,y0,w,h)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=((y>>2)%2)*4,v=hash2(((x+o)>>3)+x0,(y>>2)+y0);const edge=(y%4===3)||((x+o)%8===7);rc(px+x0+x,py+y0+y,1,1,edge?B[0]:v<.3?B[1]:v<.75?B[2]:B[1])}};
    brick(14,20,44,46);for(let y=20;y<66;y++)rc(px+14,py+y,2,1,B[3]);
    for(const tx of[0,54]){brick(tx,6,18,60);rc(px+tx,py+6,18,1,L);for(let x=0;x<18;x++)for(let y=0;y<10;y++){const t=y/10,hw=9*(1-t*.9);if(Math.abs(x-9)<hw)rc(px+tx+x,py-6+y,1,1,y%3===0?'#6a1f3a':'#8a2a4a')}
      for(let i=0;i<6;i++)rc(px+tx+i*3+0,py+2,2,4,B[2]);rc(px+tx+8,py+20,2,6,'#0a0810');rc(px+tx+4,py+40,2,6,'#0a0810');rc(px+tx+12,py+40,2,6,'#0a0810')}
    for(let i=0;i<8;i++){rc(px+14+i*6,py+14,4,7,B[2]);rc(px+14+i*6,py+14,4,1,B[3])}
    for(let x=0;x<14;x++)for(let y=0;y<24;y++){const arch=y<7?Math.round(7-Math.sqrt(Math.max(0,49-(y-7)*(y-7)))):0;if(x>=arch&&x<14-arch)rc(px+29+x-arch+(arch?0:0),py+42+y,1,1,y>6&&(x%3===1)?'#5a4a3a':'#0a0810')}
    rc(px+27,py+40,18,2,B[3]);for(const ax of[22,48])rc(px+ax,py+30,2,7,'#0a0810');
    rc(px+35,py+4,1,14,'#4a2f1a');rc(px+36,py+4,9,6,'#b0283e');rc(px+36,py+4,9,1,'#d85068');rc(px+36,py+9,9,1,'#6a1a28')};
  const TOWER=(px,py)=>{const B=['#3a3750','#4a4766','#5a5780','#7774a0'],L='#17131f';rc(px+2,py+36,44,10,'rgba(0,0,0,.35)');
    for(let y=8;y<44;y++)for(let x=8;x<40;x++){const o=((y>>2)%2)*4,v=hash2(((x+o)>>3),(y>>2)),e=(y%4===3)||((x+o)%8===7);rc(px+x,py+y,1,1,e?B[0]:x<16?B[3]:x>32?B[1]:B[2])}
    for(let y=0;y<10;y++){const t=y/10,hw=16*(1-t*.85);for(let x=0;x<48;x++)if(Math.abs(x-24)<hw)rc(px+x,py-2+y,1,1,y%3===0?'#6a1f3a':'#8a2a4a')}
    rc(px+19,py+24,10,20,'#0a0810');rc(px+22,py+14,4,8,'#0a0810')};

  const BARREL=(px,py)=>{rc(px+1,py+14,13,3,'rgba(0,0,0,.3)');for(let y=0;y<14;y++){const bulge=Math.round(Math.sin(y/13*Math.PI)*1.4);for(let x=-bulge;x<13+bulge;x++){const xx=x+1,t=xx<4?'#b07a45':xx>9?'#6a4426':'#8f5e33';rc(px+x,py+y+1,1,1,(x+bulge)%4===0?'#5a3a1c':t)}}
    rc(px,py+4,14,2,'#3a3a44');rc(px,py+11,14,2,'#3a3a44');rc(px,py+4,14,1,'#7a7a88');rc(px,py+11,14,1,'#7a7a88');rc(px+2,py,10,3,'#c89558');rc(px+2,py,10,1,'#e0b278');rc(px+1,py+1,12,1,'#2a1812')};
  const SIGN=(px,py)=>{rc(px+6,py+22,12,3,'rgba(0,0,0,.3)');rc(px+10,py+8,4,16,'#5a3a22');rc(px+10,py+8,1,16,'#7a5230');
    rc(px+1,py+2,22,9,'#2a1812');rc(px+2,py+3,20,7,'#b88a52');rc(px+2,py+3,20,2,'#d8aa6c');rc(px+4,py+6,12,1,'#5a3a1c');rc(px+4,py+8,8,1,'#5a3a1c');rc(px+19,py+5,3,3,'#8f6a3c')};
  const WELL=(px,py)=>{rc(px-2,py+38,34,5,'rgba(0,0,0,.3)');
    for(let y=22;y<38;y++)for(let x=2;x<28;x++){const o=((y>>2)%2)*4,e=(y%4===3)||((x+o)%8===7);rc(px+x,py+y,1,1,e?'#5a554e':x<10?'#b9b2a6':x>20?'#7d776e':'#9a9488')}
    rc(px+2,py+22,26,2,'#cfc8bc');rc(px+4,py+24,22,3,'#12253a');rc(px+6,py+25,10,1,'#2a5a8a');
    rc(px+3,py+2,3,34,'#5a3a22');rc(px+24,py+2,3,34,'#5a3a22');rc(px+3,py+2,1,34,'#7a5230');
    for(let y=0;y<12;y++){const hw=Math.round(17-y*.9);for(let x=15-hw;x<=15+hw;x++)rc(px+x,py+y-6+4,1,1,y%3===0?'#7e2f24':(x<15?'#c4573f':'#a8402f'))}
    rc(px+10,py+2,10,2,'#e6805a');rc(px+14,py+10,2,13,'#d8c89a');rc(px+11,py+22,8,5,'#8f5e33');rc(px+11,py+22,8,1,'#c89558')};
  const FARM=(px,py,w,h)=>{const cols=['#e8873a','#d8453a','#c06aff','#6bbf4a','#ffd24a'];
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)rc(px+x,py+y,1,1,(y%16)<11?((x+y)%5?'#6b4a2c':'#5a3c22'):'#7e5a36');
    for(let r=0;r<3;r++)for(let i=0;i<w/8;i++){const cx=px+i*8+4,cy=py+r*16+6,cc=cols[(i+r*2)%5];rc(cx-3,cy,6,2,'#2f7a38');rc(cx-2,cy-2,4,3,'#4aa650');rc(cx-1,cy-3,2,2,cc);rc(cx-3,cy+2,6,1,'rgba(0,0,0,.2)')}
    for(const fy of[-6,h-1]){rc(px,py+fy+2,w,2,'#7a5230');for(let x=0;x<w;x+=8){rc(px+x,py+fy-3,3,10,'#8f6a3c');rc(px+x,py+fy-3,1,10,'#b08850');rc(px+x,py+fy-4,3,1,'#5a3a22')}}};
  const BRIDGE=(x0,y0,w,h)=>{rc(x0-4,y0+h-3,w+8,14,'rgba(8,24,52,.45)');
    for(let k=0;k<w;k+=6){const tone=['#9a6c44','#8a5e3a','#a8794c','#80552f'][(k/6|0)%4];rc(x0+k,y0,5,h,tone);rc(x0+k,y0,1,h,'#b88a58');rc(x0+k+5,y0,1,h,'#4a2e18');rc(x0+k+1,y0+3,1,1,'#3a2410');rc(x0+k+1,y0+h-4,1,1,'#3a2410')}
    for(const ry of[y0-5,y0+h-3]){rc(x0-2,ry+4,w+4,3,'rgba(0,0,0,.35)');rc(x0-2,ry,w+4,4,'#6a4426');rc(x0-2,ry,w+4,1,'#b88a58')}
    for(let k=0;k<=w;k+=14)for(const ry of[y0-8,y0+h-6]){rc(x0+k-1,ry,4,10,'#4a2e18');rc(x0+k-1,ry,1,10,'#7a5230');rc(x0+k-1,ry-1,4,1,'#c89558')}
    for(const ex of[x0-6,x0+w+1]){rc(ex,y0-6,6,h+12,'#7d7872');rc(ex,y0-6,6,2,'#a8a29a');rc(ex+5,y0-6,1,h+12,'#4a4640')}};
  const HX=(px,py,k)=>{const L='#2a1812';
    if(k==='taverna'){rc(px+66,py+34,2,16,'#5a3a22');rc(px+66,py+34,12,2,'#5a3a22');rc(px+70,py+36,10,9,'#7a4e2a');rc(px+70,py+36,10,2,'#a8743e');rc(px+72,py+38,6,6,'#f2ead6');rc(px+73,py+39,4,4,'#e8b64a');rc(px+78,py+39,3,3,'#f2ead6');
      for(const[bx,by]of[[-6,56],[-1,58]]){rc(px+bx,py+by,9,10,'#7a4e2a');rc(px+bx,py+by+2,9,1,'#3a2a1a');rc(px+bx,py+by+7,9,1,'#3a2a1a');rc(px+bx,py+by,9,1,'#a8743e')}
      rc(px+2,py+50,8,2,'#fff');rc(px+4,py+46,4,5,'#ffd24a')}
    else if(k==='capela'){rc(px+30,py-22,5,24,'#8f877d');rc(px+30,py-22,2,24,'#b3aa9c');rc(px+24,py-14,17,4,'#8f877d');rc(px+24,py-14,17,1,'#c9c1b3');rc(px+31,py-30,3,10,'#e8c44a');rc(px+28,py-27,9,3,'#e8c44a');
      rc(px+26,py-6,13,10,'#6a6258');rc(px+28,py-4,9,8,'#2a1f14');rc(px+31,py-2,3,5,'#e8c44a');rc(px+29,py+66,1,0,L)}
    else if(k==='forja'){rc(px-8,py+50,10,6,'#3a3632');rc(px-8,py+50,10,2,'#6a6258');rc(px-4,py+56,2,8,'#3a3632');rc(px-10,py+46,14,4,'#4a4a52');rc(px-9,py+45,12,2,'#8a8a96');
      rc(px+50,py+30,12,2,'#17110f');for(let i=0;i<4;i++){rc(px+52+i*2,py-18-i*6,6-i,4,'rgba(60,55,55,'+(.55-i*.12)+')')}
      rc(px+44,py+44,3,5,'#ff7a1a');rc(px+12,py+36,12,12,'#ff8a2a');rc(px+13,py+37,10,3,'#ffd36a');rc(px+66,py+50,8,14,'#2a2321');rc(px+67,py+51,6,4,'#ff6a1a')}};
  let HN2=0;const house=(x,y,grey,kind)=>{OB.push([x-.2,y+.1,4.9,4.6]);const px=Math.round(x*16)+3,py=Math.round(y*16);HOUSE(px,py,HN2++*3+(grey?1:0));if(kind)HX(px,py,kind);occ.push([x-1,y-1,6.5,6.5])};
  const hs=[[-12,-8.5,1,'taverna'],[-7,-8.5,0,'capela'],[2,-8.5,1,'forja'],[-16,-1,0]];for(const[hx,hy,gr,kd]of hs){house(vx+hx,vy+hy,gr,kd)}
  {const PG=['#3e4047','#5d6068','#82868f','#aeb2bb'];for(const[rx,ry,rs,ri]of ROCKS)BOULDER(rx,ry,rs,PG,ri)}
  for(const q of BRIDGE_Q)BRIDGE(...q);
  // jardins e bushes junto das casas
  for(const[hx,hy]of hs){const x=vx+hx,y=vy+hy;T(g,tw,5,0,(x-1)*16,(y+3.6)*16,20,20);T(g,tw,5,0,(x+4.6)*16,(y+3.6)*16,20,20);T(g,tw,2,0,(x+1)*16,(y+4.6)*16);T(g,tw,2,0,(x+3)*16,(y+4.7)*16);BARREL(Math.round((x-.3)*16),Math.round((y+3)*16))}
  // poço
  OB.push([vx-.9,vy-3.2,1.8,2.6]);WELL(Math.round((vx-.95)*16),Math.round((vy-3.9)*16));occ.push([vx-2,vy-4,4,5]);
  // barracas
  for(const sx of[-8.5,4.5]){const x=vx+sx,y=vy+.5;OB.push([x,y-1.4,3.5,2.6]);STALL(Math.round(x*16),Math.round((y-1.4)*16),sx<0?'#c4382e':'#3a6ab8');occ.push([x-1,y-2.5,5.5,5.5])}
  // horta
  FARM((vx-4)*16,(vy+6)*16,128,48);occ.push([vx-5,vy+5,10,5]);
  SIGN((vx+6)*16,(vy-3)*16);SIGN((vx-10)*16,(vy+1)*16);
  // acampamentos
  const CP=id=>CAMPS.find(c=>c.id===id);
  const cr=CP('cripta');if(dg)for(let i=0;i<12;i++){const gx=(cr.x-5+(i%6)*1.8)*16,gy=(cr.y+3.6+Math.floor(i/6)*1.8)*16;g.fillStyle='rgba(0,0,0,.25)';g.fillRect(gx+1,gy+17,18,3);T(g,dg,4+(i%2),5,Math.round(gx),Math.round(gy),20,20)}
  const ca=CP('castelo'),cx1=Math.round(ca.x),cy1=Math.round(ca.y);OB.push([cx1-3,cy1-6,4.5,4.5],[cx1+1.5,cy1-4.5,3,3]);CASTLE(Math.round((cx1-3)*16),Math.round((cy1-6)*16));TOWER(Math.round((cx1+1.5)*16),Math.round((cy1-4.5)*16));occ.push([cx1-5,cy1-8,11,9]);
  const bd=CP('bandidos'),bx=Math.round(bd.x),by=Math.round(bd.y);house(bx-5,by-1,0);house(bx+1,by-1,1);occ.push([bx-6,by-2,13,8]);
  const fo=CP('floresta'),fx=Math.round(fo.x),fy=Math.round(fo.y);house(fx-6,fy-3,0);house(fx+1.5,fy-1,0);occ.push([fx-7,fy-4,14,8]);
  const swc=CP('pantano');for(let i=0;i<14;i++)T(g,tw,5,2,Math.round(swc.x+(hh(i,7)-.5)*12)*16,Math.round(swc.y-2+hh(i,8)*3)*16,20,20);
  const mound=(cx,cy,rw,rh,pal)=>{const rc2=pal||['#3e3a38','#66605c','#837c76','#a59d94'];g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(cx*16,(cy+rh*.85)*16,rw*16*1.05,rh*16*.4,0,0,7);g.fill();
    const n=Math.round(rw*rh*3.2),pts=[];for(let k=0;k<n;k++){const a=hh(cx*13+k,cy)*6.283,rr=Math.sqrt(hh(cy*5+k,cx));pts.push([cx*16+Math.cos(a)*rr*rw*16*.85,cy*16+Math.sin(a)*rr*rh*16*.8,10+Math.floor(hh(k,cx+cy)*14)*(rw>2?1.2:1),k])}
    pts.sort((p,q)=>p[1]-q[1]);for(const[px,py,sz,k]of pts)BOULDER(Math.round(px),Math.round(py),Math.round(sz),rc2,k)};
  const arch=(cx,by,w,h,col)=>{const H2=h*16;for(let j=0;j<H2;j+=2){const t=1-j/H2,hw=w*8*Math.sqrt(1-t*t);g.fillStyle=col;g.fillRect(cx*16-hw,by*16-H2+j,hw*2,2)}};
  const flame=(x,y,fc)=>{g.fillStyle=fc?'rgba(170,90,255,.28)':'rgba(255,170,60,.2)';g.beginPath();g.arc(x,y-4,18,0,7);g.fill();g.fillStyle='#5a3a22';g.fillRect(x-2,y,4,10);g.fillStyle=fc||'#ff9d2e';g.fillRect(x-3,y-6,6,6);g.fillStyle=fc?'#e6c8ff':'#ffe27a';g.fillRect(x-1,y-4,3,4)};
  const cave=c=>{const cx=Math.round(c.x),by=Math.round(c.y)-1.6;
    const pl=c.id==='geleira'?['#6b87a6','#93b2cf','#c4dcee','#f4faff']:c.id==='forja'?['#2a2321','#473a36','#6b4a3a','#9a5a3a']:c.id==='gruta'?['#3d3a45','#5a5666','#77728a','#98929f']:null;
    mound(cx-4.6,by-.4,2.4,1.5,pl);mound(cx+4.6,by-.6,2.6,1.7,pl);mound(cx-1.6,by-3.2,2.6,1.7,pl);mound(cx+2,by-3.4,2.6,1.5,pl);mound(cx,by-1.6,3.9,2.4,pl);
    arch(cx,by+.1,3.2,2.6,c.id==='geleira'?'#e8f4ff':'#bdb3a4');arch(cx,by+.1,2.6,2.3,'#0b0807');arch(cx,by+.1,1.6,1.4,c.id==='forja'?'#d8480f':c.id==='geleira'?'#10304a':'#1f120c');
    if(c.id==='forja'){g.fillStyle='rgba(255,120,30,.22)';g.beginPath();g.arc(cx*16,by*16-10,46,0,7);g.fill()}
    if(c.id==='mina'){g.fillStyle='#6a4426';g.fillRect(cx*16-26,by*16-34,5,36);g.fillRect(cx*16+21,by*16-34,5,36);g.fillRect(cx*16-30,by*16-40,60,6);g.fillStyle='#4a2e18';g.fillRect(cx*16-30,by*16-36,60,2)}
    g.fillStyle='rgba(0,0,0,.3)';g.fillRect(cx*16-40,by*16+4,80,6);
    OB.push([cx-3.8,by-3.6,7.6,3.6],[cx-7,by-1.7,4.6,1.6],[cx+2.4,by-1.9,5,1.7],[cx-4.2,by-4.9,8.6,1.4]);occ.push([cx-8,by-6,16,8])};
  const dung=c=>{const cx=Math.round(c.x),by=Math.round(c.y)-1.6,bk=c.id==='templo'?['#4a3b66','#57467a','#3d3156']:c.id==='catacumbas'||c.id==='tumulo'?['#4a4a56','#575764','#3e3e4a']:['#6e6962','#7a756d','#656059'];
    g.fillStyle='rgba(0,0,0,.3)';g.fillRect(cx*16-46,by*16-2,98,12);
    const x0=cx*16-44,w=88,y0=by*16-58,h=58;
    for(let y=0;y<h;y+=6)for(let x=0;x<w;x+=11){const o=(y/6)%2?5:0,v=hh(x+y,cx);g.fillStyle=bk[v<.33?0:v<.66?1:2];g.fillRect(x0+x-o+(x-o<0?o:0),y0+y,10,5)}
    g.fillStyle='#4a4641';g.fillRect(x0,y0,w,4);for(let x=0;x<w;x+=14){g.fillStyle='#8d877e';g.fillRect(x0+x,y0-6,9,6);g.fillStyle='#5a5651';g.fillRect(x0+x,y0-1,9,1)}
    for(let k=0;k<10;k++){g.fillStyle=k%2?'#4f7a3e':'#3d6a30';g.fillRect(x0+hh(k,cx)*w,y0+hh(k,c.y)*h*.9,3,6+hh(k,3)*10)}
    arch(cx,by,2.6,2.8,'#aaa296');arch(cx,by,2.1,2.5,'#07050a');arch(cx,by,1.2,1.5,'#14101c');
    g.fillStyle='#d8d2c4';g.fillRect(cx*16-5,y0+4,10,8);g.fillStyle='#111';g.fillRect(cx*16-3,y0+7,2,2);g.fillRect(cx*16+1,y0+7,2,2);
    for(let k=0;k<4;k++){g.fillStyle=k%2?'#b0a99c':'#9a9488';g.fillRect(cx*16-22+k*3,by*16+k*3,44-k*6,3)}
    flame(cx*16-34,by*16-24,c.id==='templo'?'#a35bff':0);flame(cx*16+34,by*16-24,c.id==='templo'?'#a35bff':0);
    g.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<6;i++){g.fillRect((cx-3.5+i*1.2)*16,(by+1.5)*16,12,2)}
    OB.push([cx-2.9,by-3.8,5.8,3.9]);occ.push([cx-5,by-5,10,8])};
  CAMPS.forEach(c=>{if(c.t==='cave')cave(c);else if(c.t==='dungeon')dung(c)});

  /* ---- adereços das regiões de monstros ---- */
  const sh2=(X,Y,w)=>rc(X-w/2,Y-1,w,3,'rgba(0,0,0,.28)');
  const P={
   tent:(X,Y,c)=>{sh2(X,Y,30);for(let y=0;y<22;y++){const hw=Math.round(14*(1-y/23));for(let x=-hw;x<=hw;x++){const st=((x+14)>>2)%2;rc(X+x,Y-22+y,1,1,x<-hw+2?'#fff3':y<3?'#e8ddc4':st?c[0]:c[1])}rc(X-hw-1,Y-22+y,1,1,'#2a1812');rc(X+hw+1,Y-22+y,1,1,'#2a1812')}
     for(let y=0;y<11;y++){const hw=Math.round(4*(1-y/12)+1);rc(X-hw,Y-11+y,hw*2,1,'#1a0f0a')}rc(X-1,Y-26,2,5,'#5a3a22');rc(X+1,Y-26,5,3,c[0])},
   fire:(X,Y,fc)=>{sh2(X,Y,20);for(let i=0;i<8;i++){const a=i/8*6.283;rc(X+Math.cos(a)*8-2,Y-2+Math.sin(a)*3,4,3,i%2?'#6e665c':'#8d857a')}
     rc(X-7,Y-3,14,3,'#4a2f1a');rc(X-6,Y-4,12,2,'#6a4426');rc(X-3,Y-5,6,2,'#2a1812');DYN.push({t:'fire',x:X,y:Y-4,c:fc||['#ff9d2e','#ffe27a','#ff5a14']})},
   brazier:(X,Y,fc)=>{sh2(X,Y,16);rc(X-5,Y-10,2,10,'#3a3a44');rc(X+3,Y-10,2,10,'#3a3a44');rc(X-1,Y-8,2,8,'#3a3a44');rc(X-7,Y-14,14,5,'#4a4a56');rc(X-7,Y-14,14,1,'#8a8a98');rc(X-6,Y-12,12,2,'#1a1a20');DYN.push({t:'fire',x:X,y:Y-14,c:fc||['#ff9d2e','#ffe27a','#ff5a14'],big:1})},
   skullpole:(X,Y)=>{sh2(X,Y,10);rc(X-1,Y-22,3,22,'#5a3a22');rc(X-1,Y-22,1,22,'#7a5230');rc(X-4,Y-30,9,8,'#e8e0c8');rc(X-4,Y-30,9,1,'#fff');rc(X-3,Y-24,7,3,'#cfc7ae');rc(X-3,Y-28,2,3,'#1a1410');rc(X+1,Y-28,2,3,'#1a1410');rc(X-1,Y-25,2,1,'#1a1410');rc(X-3,Y-12,7,2,'#8a8070')},
   bones:(X,Y)=>{sh2(X,Y,18);for(let i=0;i<5;i++){const bx=X-8+hash2(X+i,Y)*14|0,by=Y-3-hash2(i,Y+X)*5|0;rc(bx,by,6,2,'#d8d0b8');rc(bx,by-1,2,1,'#fff');rc(bx+5,by-1,2,4,'#cfc7ae')}rc(X-2,Y-8,7,6,'#e8e0c8');rc(X-1,Y-7,2,2,'#1a1410');rc(X+2,Y-7,2,2,'#1a1410');rc(X,Y-4,3,1,'#1a1410')},
   crate:(X,Y)=>{sh2(X,Y,16);rc(X-7,Y-12,14,12,'#2a1812');rc(X-6,Y-11,12,10,'#a8743e');rc(X-6,Y-11,12,2,'#c89558');rc(X-6,Y-6,12,1,'#6a4426');rc(X-6,Y-11,1,10,'#6a4426');rc(X+5,Y-11,1,10,'#6a4426');rc(X-5,Y-10,10,1,'#6a4426')},
   totem:(X,Y,c)=>{sh2(X,Y,14);rc(X-4,Y-34,9,34,'#2a1812');rc(X-3,Y-33,7,32,'#7a5230');rc(X-3,Y-33,2,32,'#9a6c44');for(let k=0;k<3;k++){const ty=Y-30+k*10;rc(X-3,ty,7,6,c[k%2]);rc(X-2,ty+1,2,2,'#1a1410');rc(X+1,ty+1,2,2,'#1a1410');rc(X-1,ty+4,3,1,'#1a1410')}rc(X-8,Y-30,5,2,'#e8e0c8');rc(X+5,Y-30,5,2,'#e8e0c8');rc(X-9,Y-28,3,6,c[1]);rc(X+7,Y-28,3,6,c[1])},
   sarc:(X,Y)=>{sh2(X,Y,32);rc(X-14,Y-14,28,14,'#2a2630');rc(X-13,Y-13,26,12,'#6a6874');rc(X-13,Y-13,26,3,'#9a98a6');rc(X-13,Y-4,26,3,'#4a4854');rc(X-1,Y-12,2,9,'#2a2630');rc(X-4,Y-9,8,2,'#2a2630');rc(X-14,Y-16,28,3,'#8a8896')},
   candles:(X,Y)=>{for(let i=0;i<4;i++){const cx=X-6+i*4,ch=4+hash2(i,X)*5|0;rc(cx,Y-ch,2,ch,'#e8e0c8');rc(cx,Y-ch-2,2,2,'#ffd36a')}DYN.push({t:'glow',x:X,y:Y-6,c:'255,200,100',r:22})},
   nest:(X,Y)=>{sh2(X,Y,30);for(let i=0;i<26;i++){const a=i/26*6.283;rc(X+Math.cos(a)*12-2,Y-5+Math.sin(a)*4,5,2,i%3?'#7a5a2c':'#5a3e1c')}for(let k=0;k<3;k++){const ex=X-7+k*7,ey=Y-8-(k%2)*2;rc(ex-3,ey-8,7,10,'#d8e8c0');rc(ex-3,ey-8,3,5,'#f4fce8');rc(ex,ey-4,2,2,'#6a9a4a');rc(ex+2,ey-1,2,2,'#6a9a4a');rc(ex-3,ey,7,2,'#a8b890')}},
   crystal:(X,Y,c)=>{sh2(X,Y,18);for(let k=0;k<3;k++){const cx=X-5+k*5,h=12+k%2*8+hash2(k,X)*6|0;for(let y=0;y<h;y++){const hw=Math.max(1,Math.round(3*(1-Math.abs(y-h*.35)/(h*.65))));rc(cx-hw,Y-y,hw*2,1,y>h*.7?c[3]:c[1])}rc(cx-1,Y-h*.6,1,h*.5,c[2]);rc(cx,Y-h,1,2,'#fff')}DYN.push({t:'glint',x:X,y:Y-12,c:c[2]})},
   anvil:(X,Y)=>{sh2(X,Y,22);rc(X-7,Y-5,14,5,'#2a2a32');rc(X-4,Y-9,8,5,'#3a3a44');rc(X-10,Y-13,22,5,'#4a4a56');rc(X-10,Y-13,22,1,'#9a9aaa');rc(X-14,Y-12,5,3,'#3a3a44');rc(X+10,Y-14,6,2,'#ff7a2a');rc(X+9,Y-15,3,1,'#ffe27a')},
   obelisk:(X,Y,c)=>{sh2(X,Y,18);for(let y=0;y<38;y++){const hw=y<6?Math.round(2+y/2):6;rc(X-hw,Y-y,hw*2,1,y>32?'#3a3748':'#2e2c3a');rc(X-hw,Y-y,2,1,'#5a5770');rc(X+hw-2,Y-y,2,1,'#1e1c28')}rc(X-1,Y-26,2,5,c);rc(X-3,Y-18,6,2,c);rc(X-2,Y-12,4,2,c);DYN.push({t:'glow',x:X,y:Y-22,c:c==='#e07aff'?'224,122,255':'120,200,255',r:26})},
   cart:(X,Y)=>{sh2(X,Y,26);rc(X-11,Y-12,22,8,'#2a1812');rc(X-10,Y-11,20,6,'#6a4426');rc(X-10,Y-11,20,2,'#8f6a3c');for(let i=0;i<6;i++)rc(X-8+i*3,Y-15-(i%2)*2,3,4,i%2?'#5a5a66':'#8a8a98');rc(X-7,Y-4,5,5,'#2a2a32');rc(X+3,Y-4,5,5,'#2a2a32');rc(X-6,Y-3,3,3,'#7a7a86');rc(X+4,Y-3,3,3,'#7a7a86');rc(X-18,Y+1,36,2,'#4a3a2a')},
   hay:(X,Y)=>{sh2(X,Y,26);for(let y=0;y<14;y++){const hw=Math.round(11*Math.sqrt(1-Math.pow((y-9)/10,2)));for(let x=-hw;x<=hw;x++)rc(X+x,Y-14+y,1,1,((x+y)%4===0)?'#b8933f':x<-2?'#e0bc58':'#c8a448')}},
   reeds:(X,Y)=>{for(let i=0;i<7;i++){const rx=X-8+i*3,h=14+hash2(i,X)*10|0;rc(rx,Y-h,1,h,'#4a6a2a');rc(rx+1,Y-h+3,1,h-3,'#3a5a20');if(i%2===0){rc(rx-1,Y-h-4,3,6,'#6a4426')}}rc(X-12,Y,24,2,'rgba(30,60,50,.5)')},
   shroom:(X,Y)=>{sh2(X,Y,18);rc(X-2,Y-8,4,8,'#e8e0c8');for(let y=0;y<9;y++){const hw=Math.round(9*Math.sqrt(1-Math.pow((y-9)/9,2)));for(let x=-hw;x<=hw;x++)rc(X+x,Y-17+y,1,1,(x*x+y*y)%11<2?'#fff':'#c4382e')}},
   stakes:(X,Y,n)=>{for(let i=0;i<n;i++){const x=X+i*7,h=18+hash2(i,X)*5|0;rc(x,Y-h,5,h,'#5a3a22');rc(x,Y-h,2,h,'#7a5230');rc(x+1,Y-h-3,3,3,'#7a5230');rc(x+2,Y-h-5,1,2,'#7a5230')}rc(X,Y-10,n*7-2,2,'#3a2410')},
   banner:(X,Y,c)=>{sh2(X,Y,10);rc(X-1,Y-40,3,40,'#4a3a2a');rc(X-1,Y-40,1,40,'#6a5238');rc(X-2,Y-42,5,3,'#c8a84a');DYN.push({t:'flag',x:X+2,y:Y-39,c})}
  };
  const CPR={floresta:['tent:0','tent:1','fire','skullpole','skullpole','crate','bones','shroom','shroom'],
   bandidos:['tent:2','tent:0','tent:2','fire','crate','crate','stakes:4','skullpole','banner:#a8282e','bones'],
   pantano:['totem:G','totem:G','reeds','reeds','reeds','bones','skullpole','fire:G','shroom','reeds'],
   castelo:['banner:#6a2a8a','banner:#6a2a8a','brazier','brazier','stakes:5','bones','crate','skullpole'],
   caverna:['bones','bones','fire','skullpole','crate','crate','tent:1'],
   cripta:['sarc','sarc','candles','candles','bones','brazier:B','skullpole'],
   masmorra:['sarc','candles','brazier','brazier','bones','skullpole','crate'],
   catacumbas:['sarc','sarc','candles','brazier:P','bones','skullpole','obelisk:#8fd0ff'],
   tumulo:['sarc','obelisk:#8fd0ff','obelisk:#8fd0ff','candles','brazier:B','bones','skullpole'],
   mina:['cart','cart','crate','crate','crystal:Y','brazier','anvil','bones'],
   ninho:['nest','nest','nest','bones','reeds','reeds','crystal:G','skullpole'],
   toca:['bones','bones','bones','skullpole','hay','hay','fire','tent:1'],
   gruta:['crystal:T','crystal:T','crystal:T','crystal:T','bones','brazier:T','obelisk:#8fd0ff','skullpole'],
   geleira:['crystal:I','crystal:I','crystal:I','crystal:I','fire:I','bones','skullpole','bones'],
   forja:['anvil','anvil','brazier','brazier','brazier','crate','cart','bones'],
   covil:['bones','bones','bones','skullpole','skullpole','hay','banner:#7a1a1a','brazier','stakes:4'],
   dragao:['bones','bones','bones','bones','skullpole','skullpole','brazier','brazier','crate','crate','banner:#7a1a1a'],
   templo:['obelisk:#e07aff','obelisk:#e07aff','obelisk:#e07aff','brazier:P','brazier:P','banner:#6a2a8a','sarc','candles']};
  const FC={B:['#6ab8ff','#d8f0ff','#2a6ad8'],P:['#c58aff','#f0d8ff','#7a2ad8'],G:['#7aff6a','#e8ffd8','#2aa83a'],T:['#4af0d0','#d8fff4','#10a890'],I:['#8ad8ff','#f0faff','#4a9ae0']};
  const CR={Y:['#a07a28','#e8b64a','#ffe08a','#fff0b0'],G:['#2a8a3a','#5ad66a','#a8f0b0','#e0ffe8'],T:['#10807a','#2ad6c0','#8affee','#e0fff8'],I:['#5a8ac0','#9ad0f4','#d8f0ff','#ffffff']};
  const TENTC={0:['#8a3a2a','#c4573f'],1:['#4a5a3a','#6e8a4a'],2:['#3a4a7a','#5a6ca8']};
  {const lx=WBC.x*16,ly=WBC.y*16,gr=g.createRadialGradient(lx,ly,10,lx,ly,110);gr.addColorStop(0,'rgba(20,8,6,.85)');gr.addColorStop(.7,'rgba(40,16,10,.5)');gr.addColorStop(1,'rgba(40,16,10,0)');g.fillStyle=gr;g.fillRect(lx-112,ly-90,224,180);mound(WBC.x-4,WBC.y-1.6,2.6,1.6,['#2a1c18','#4a3028','#6a463a','#8a5e4c']);mound(WBC.x+4.2,WBC.y-1.4,2.8,1.7,['#2a1c18','#4a3028','#6a463a','#8a5e4c']);mound(WBC.x,WBC.y-3.4,3.4,1.9,['#2a1c18','#4a3028','#6a463a','#8a5e4c'])}
  for(const c of CAMPS.concat([WBC])){const list=CPR[c.id];if(!list)continue;const cx=Math.round(c.x*16),cy=Math.round(c.y*16),out=[];
    list.forEach((it,k)=>{const[nm,arg]=it.split(':');const a=(k/list.length)*6.283+hash2(k,cx)*.5+.4,rr=(c.t?3.2:3.6)+hash2(k,cy)*2.6;let px=cx+Math.cos(a)*rr*16*1.15,py=cy+Math.sin(a)*rr*16*.8+(c.t?14:6);
      if(c.t&&py<cy+8)py=cy+8+hash2(k,5)*20;out.push([Math.round(px),Math.round(py),nm,arg])});
    out.sort((p,q)=>p[1]-q[1]);for(const[px,py,nm,arg]of out){if(roadD(px/16,py/16)<1.3)continue;
      const f=P[nm];if(!f)continue;if(nm==='tent')f(px,py,TENTC[arg]||TENTC[0]);else if(nm==='fire'||nm==='brazier')f(px,py,FC[arg]);else if(nm==='totem')f(px,py,['#6a9a4a','#ffd24a']);else if(nm==='crystal')f(px,py,CR[arg]||CR.Y);else if(nm==='obelisk')f(px,py,arg||'#e07aff');else if(nm==='banner')f(px,py,arg);else if(nm==='stakes')f(px,py,+arg||4);else f(px,py)}}

  const free=(x,y)=>{const xi=Math.min(W-1,Math.max(0,x|0)),yi=Math.min(H-1,Math.max(0,y|0));if(roadD(x,y)<1.5)return false;
    if(LAKES.some(L=>Math.hypot((x-L.x)/(L.rx+1.4),(y-L.y)/(L.ry+1.4))<1))return false;if(Math.abs(x-RIV(y))<RHW+1.6)return false;if(occ.some(([a,b,w,h])=>x>a&&x<a+w&&y>b&&y<b+h))return false;
    if(Math.abs(x-GV.x)<5&&y>GV.y-4&&y<GV.y+3.6)return false;return true};
  for(let i=0;i<W*H/9;i++){const x=hh(i,41)*W,y=hh(i,42)*H;if(!free(x,y)||bAt(x,y).w>.2)continue;const v=hh(i,43);if(v<.45)T(g,tw,5,0,Math.round(x*16),Math.round(y*16),12,12);else if(v<.8){const fx=Math.round(x*16),fy=Math.round(y*16);for(let k=0;k<4;k++){g.fillStyle=['#f2e36b','#f28bb0','#ffffff','#9ec9ff'][(i+k)%4];g.fillRect(fx+hh(i,k)*10,fy+hh(k,i)*8,2,2)}}else T(g,tw,2,0,Math.round(x*16),Math.round(y*16))}
  const deco=(k,X,Y,v,q)=>{const sh=(w)=>{g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X-1,Y+16,w,3)};
    if(k==='undead'){if(v<.4){sh(16);if(dg)T(g,dg,4+(q%2),5,Math.round(X),Math.round(Y),20,20)}else if(v<.7){g.fillStyle='#d8d2c0';g.fillRect(X,Y+8,8,2);g.fillRect(X+2,Y+5,2,3);g.fillRect(X+5,Y+10,6,2)}else{g.fillStyle='rgba(215,215,240,.10)';g.beginPath();g.ellipse(X,Y,34,12,0,0,7);g.fill()}}
    else if(k==='rock'){if(v<.5)mound(X/16,Y/16,.35+v*.5,.25+v*.3);else{const cs=['#7fd6ff','#c18bff','#ff9ad0'][q%3];sh(14);for(let i=0;i<3;i++){const bx=X+i*5-4,hh2=8+hh(q,i)*9;g.fillStyle=cs;g.fillRect(bx,Y+14-hh2,4,hh2);g.fillStyle='#ffffff';g.fillRect(bx,Y+14-hh2,1,hh2*.6)}}}
    else if(k==='swamp'){if(v<.55){for(let i=0;i<4;i++){g.fillStyle='#8a7a3a';g.fillRect(X+i*3,Y+4,1,12);g.fillStyle='#5a3a22';g.fillRect(X+i*3-1,Y+2,3,5)}}else if(v<.8){if(tw)T(g,tw,5,2,Math.round(X),Math.round(Y),16,16)}else{g.fillStyle='rgba(40,60,40,.45)';g.beginPath();g.ellipse(X,Y+8,16,6,0,0,7);g.fill()}}
    else if(k==='dark'){if(v<.5){g.fillStyle='#1f4a2a';for(let i=0;i<4;i++)g.fillRect(X+i*3-4,Y+10-i%2*3,2,8)}else if(v<.8&&tw)T(g,tw,5,2,Math.round(X),Math.round(Y),14,14);else{sh(22);g.fillStyle='#5a3a22';g.fillRect(X,Y+8,22,6);g.fillStyle='#7a5a38';g.fillRect(X,Y+8,22,2)}}
    else if(k==='lava'){if(v<.55){for(let i=0;i<5;i++){g.fillStyle=i%2?'#ffb347':'#ff6a1a';g.fillRect(X+hh(q,i)*18,Y+hh(i,q)*12,2,2)}}else{g.fillStyle='#1c1412';g.fillRect(X,Y+6,18,2);g.fillRect(X+8,Y+3,2,9);g.fillStyle='#ff6a1a';g.fillRect(X+1,Y+7,16,1)}}
    else if(k==='ice'){if(v<.5){sh(14);for(let i=0;i<3;i++){const bx=X+i*5-4,hh2=9+hh(q,i)*10;g.fillStyle='#bfe6ff';g.fillRect(bx,Y+14-hh2,4,hh2);g.fillStyle='#fff';g.fillRect(bx,Y+14-hh2,2,hh2)}}else{g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(X,Y+8,22,7,0,0,7);g.fill()}}
    else if(k==='canyon'){if(v<.4){g.fillStyle='#efe6cf';g.fillRect(X,Y+8,9,2);g.fillRect(X+3,Y+5,2,3);g.fillRect(X+6,Y+10,6,2)}else if(v<.75){g.fillStyle='#9a7a48';for(let i=0;i<4;i++)g.fillRect(X+i*2-2,Y+8-i%2*3,1,8)}else mound(X/16,Y/16,.35+v*.2,.25+v*.15,['#7a5a3a','#97724a','#b58b5a','#d0a572'])}
    else if(k==='temple'){if(v<.45){g.strokeStyle='rgba(190,120,255,.55)';g.lineWidth=2;g.beginPath();g.ellipse(X,Y+8,18,7,0,0,7);g.stroke();g.fillStyle='rgba(190,120,255,.35)';g.fillRect(X-1,Y+4,2,8);g.fillRect(X-6,Y+7,12,2)}else{sh(10);g.fillStyle='#1c1228';g.beginPath();g.moveTo(X,Y-6);g.lineTo(X+6,Y+14);g.lineTo(X-6,Y+14);g.fill();g.fillStyle='#7a4cc0';g.fillRect(X-1,Y-2,2,14)}}};
  for(const B of BIO){const N=Math.round(B.r*B.r*.9);for(let q=0;q<N;q++){const an=hh(q,B.x)*6.283,rr=Math.sqrt(hh(q,B.y+5))*B.r*.95,x=B.x+Math.cos(an)*rr,y=B.y+Math.sin(an)*rr;if(x<2||y<2||x>W-2||y>H-2||!free(x,y))continue;const bb=bAt(x,y);if(bb.b!==B||bb.w<.45)continue;deco(B.k,x*16,y*16,hh(q,B.x*3+B.y),q)}}
  const TF={undead:.7,rock:.25,swamp:.8,dark:1.7,lava:.3,ice:1.15,canyon:.06,temple:.4};
  TREES.length=0;for(let j=0;j<H;j+=.85)for(let i=0;i<W;i+=.85){const x=i+hh(i,j)*.8,y=j+hh(j,i+3)*.8;const edge=Math.min(x,y,W-x,H-y)<2.2,bi=bAt(x,y),bk=bi.w>.45?bi.b.k:null,dens=vn(x/10,y/10)*.65+vn(x/3.6,y/3.6)*.35;let p=edge?.95:Math.max(.015,(dens-.5)*2.6)*(bk?TF[bk]:1);if(bk==='dark'&&!edge)p=Math.max(p,.1);if(hh(x*7,y*7)>p||!free(x,y))continue;const k=hh(x*3,y*5);let v=k<.34?0:k<.5?1:k<.78?2:k<.9?3:4;
    if(bk==='undead'||bk==='lava'||bk==='temple'||bk==='canyon'){if(k<.8)v=5}else if(bk==='ice'){if(k<.85)v=6}else if(bk==='swamp'){if(k<.35)v=5}else if(bk==='dark'){if(k<.8)v=k<.4?0:1}else if(bk==='rock'){if(k<.6)v=k<.3?0:1}
    TREES.push({k:'t',x,y,v,sz:.9+hh(x,y*2)*.35})}
  TREES.sort((a,b)=>a.y-b.y)}
let SNOWP=null;function snowPine(){if(SNOWP)return SNOWP;const c=document.createElement('canvas');c.width=16;c.height=32;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(IMG.town,3*16,0,16,16,0,0,16,16);x.drawImage(IMG.town,3*16,16,16,16,0,16,16,16);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(240,248,255,.78)';x.fillRect(0,0,16,32);x.globalAlpha=.55;x.fillStyle='#5a8a6a';for(let i=0;i<14;i++)x.fillRect((i*7)%16,4+(i*5)%26,2,2);SNOWP=c;return c}
const TRC={};function treeImg(kind,seed){const k=kind+seed;if(TRC[k])return TRC[k];const c=document.createElement('canvas');c.width=32;c.height=48;const q=c.getContext('2d');const px=(x,y,w,h,col)=>{q.fillStyle=col;q.fillRect(x,y,w,h)};const hr=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233+seed*7.1)*43758.5453;return v-Math.floor(v)};
  const P=kind===0?[['#17361f','#245c33','#38873f','#63b856'],['#3a2210']]:[['#2a3a14','#436a1f','#6b9a2c','#a5cc4a'],['#4a2c14']];
  px(13,38,6,8,'#2a170b');px(14,38,3,8,'#6a4220');px(13,44,6,2,'#2a170b');px(12,45,8,1,'#2a170b');px(10,46,14,2,'rgba(0,0,0,.25)');
  const L=P[0];
  if(kind===0){for(let r=0;r<4;r++){const y0=4+r*9,w=8+r*3;for(let y=0;y<11;y++){const half=Math.round((y/10)*w);for(let x=-half;x<=half;x++){const nx=x/(half||1),sh=x<-half*.2?3:x>half*.4?0:2,j=hr(x+r*9,y+r*3)>.82?1:0;px(16+x,y0+y,1,1,L[Math.max(0,Math.min(3,sh-j+(y<3?1:0)))])}px(16-half-1,y0+y,1,1,'#0e2214');px(16+half+1,y0+y,1,1,'#0e2214')}}}
  else{const B=[[16,18,12],[9,24,9],[23,24,9],[16,28,10],[12,12,8],[20,12,8]];for(const[cx,cy,rr]of B)for(let y=-rr;y<=rr;y++)for(let x=-rr;x<=rr;x++){const d=Math.hypot(x,y*1.05);if(d>rr)continue;const lit=-(x*.5+y*.85)/rr+(hr(x+cx,y+cy)-.5)*.5;let col=lit>.45?L[3]:lit>.0?L[2]:lit>-.45?L[1]:L[0];if(d>rr-1.1&&(y>0||x>0))col=L[0];px(cx+x,cy+y,1,1,col)}for(let i=0;i<14;i++){const x=6+hr(i,1)*20|0,y=8+hr(i,2)*22|0;px(x,y,1,1,L[3])}px(16,36,1,1,'#0e1a08')}
  return TRC[k]=c}
function drawTree(g,t){const tw=IMG.town;if(!tw)return;if(t.v<2){const X=t.x*sc,Y=t.y*sc,u=sc*1.7*t.sz,im=treeImg(t.v?1:0,(Math.round(t.x*7+t.y*3))%4);g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(X,Y,u*.42,u*.16,0,0,7);g.fill();const sw=Math.sin(performance.now()/1400+t.x)*.012;g.save();g.translate(X,Y-u*.1);g.rotate(sw);g.imageSmoothingEnabled=false;g.drawImage(im,-u*.62,-u*1.9,u*1.24,u*1.86);g.restore();return}
const X=t.x*sc,Y=t.y*sc,u=sc*1.7*t.sz;g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(X,Y,u*.42,u*.16,0,0,7);g.fill();
  const sp=(c,r,dx,dy,w,h)=>g.drawImage(tw,c*16,r*16,16,16,dx,dy,w,h);
  if(t.v<2){const c=t.v?3:4;sp(c,0,X-u/2,Y-2*u,u,u);sp(c,1,X-u/2,Y-u,u,u)}else if(t.v===2){sp(4,2,X-u*.45,Y-u*.9,u*.9,u*.9)}else if(t.v===3){sp(3,2,X-u*.45,Y-u*.9,u*.9,u*.9)}else if(t.v===5){g.strokeStyle='#2b1d16';g.lineCap='round';g.lineWidth=Math.max(2,u*.09);g.beginPath();g.moveTo(X,Y);g.lineTo(X,Y-u*1.05);g.moveTo(X,Y-u*.55);g.lineTo(X-u*.32,Y-u*.9);g.moveTo(X,Y-u*.75);g.lineTo(X+u*.3,Y-u*1.15);g.moveTo(X,Y-u*.9);g.lineTo(X-u*.12,Y-u*1.3);g.moveTo(X-u*.2,Y-u*.75);g.lineTo(X-u*.45,Y-u*.78);g.stroke();g.strokeStyle='#4a3326';g.lineWidth=Math.max(1,u*.03);g.beginPath();g.moveTo(X+u*.03,Y);g.lineTo(X+u*.03,Y-u*1);g.stroke()}else if(t.v===6){const im=snowPine();g.drawImage(im,0,0,16,32,X-u/2,Y-2*u,u,2*u)}else sp(5,0,X-u*.4,Y-u*.75,u*.8,u*.8)}
const REQ={},USED={};function ensure(n){if(!REQ[n]){REQ[n]=1;loadImg(n,`assets/spr/${n}.png`)}return IMG[n]}
/* libera folhas de sprite sem uso (cada uma ocupa ~7 MB decodificada) para não estourar a memória em celulares e navegadores leves */
setInterval(()=>{const now=performance.now(),ks=Object.keys(IMG).filter(k=>/^[hmv]_/.test(k));if(ks.length<=36)return;ks.sort((x,y)=>(USED[x]||0)-(USED[y]||0));for(const k of ks.slice(0,ks.length-36)){if(now-(USED[k]||0)>3000){delete IMG[k];delete REQ[k]}}},2500);
const BORN=new WeakMap();
function drawSpr(g,name,e,scale,flash){
  const im=IMG[name]||ensure(name);if(!im)return false;const Q=im.cs||128;USED[name]=performance.now();const D=sc*4.6*scale,mv=e.lw!==e.walk;e.lw=e.walk;
  const dir=e.dir===undefined?2:e.dir;let row,fr;
  if(e.atkT>0){const n=e.k==='h'?ATKN[e.cls]:(MATK[e.kind]||6),p=1-e.atkT/22;row=4+dir;fr=Math.min(n-1,Math.floor(p*n))}
  else{row=dir;fr=mv?1+Math.floor((e.sd||0)*7.5)%8:0}
  if(e.atkT>0)e.atkT--;
  if(!(fr>=0)||(fr+1)*Q>im.width)fr=0;if(!(row>=0)||(row+1)*Q>im.height)row=Math.min(3,Math.max(0,dir|0));
  const T=performance.now()/1000,ph=(e.id||0)*1.7;let ox=0,oy=0,rot=0,sx=1,sy=1,src=im,fl=false;
  let bn=BORN.get(e);if(bn===undefined){bn=performance.now();BORN.set(e,bn)}const age=(performance.now()-bn)/1000;
  if(e.hurt>0){const k=e.hurt/7;e.hurt--;ox=(e.kdx||0)*sc*.34*k+(e.hurt%2?1:-1)*sc*.025;oy=-Math.sin(k*Math.PI)*sc*.1;rot=(e.kdx||0)*.14*k;sx=1+.12*k;sy=1-.12*k;
    if(!FLASH){FLASH=document.createElement('canvas');FLASH.width=FLASH.height=Q}const f=FLASH.getContext('2d');f.globalCompositeOperation='source-over';f.clearRect(0,0,Q,Q);f.drawImage(im,fr*Q,row*Q,Q,Q,0,0,Q,Q);f.globalCompositeOperation='source-atop';f.fillStyle='rgba(255,70,70,.55)';f.fillRect(0,0,Q,Q);src=FLASH;fl=true}
  else if(e.atkT>0){const p=1-e.atkT/22,lunge=Math.sin(Math.min(1,p*1.7)*Math.PI)*(p<.65?1:.35),dv=[[0,-1],[-1,0],[0,1],[1,0]][dir];ox=dv[0]*sc*.3*lunge;oy=dv[1]*sc*.22*lunge;sy=1-.07*lunge;sx=1+.07*lunge}
  else if(mv){if(R()<.045)PART.push({x:e.x+rnd(-.15,.15),y:e.y-.05,vx:rnd(-.01,.01),vy:-.012,ttl:16,max:16,c:'#b8a888',s:.1});const w=(e.sd||0)*7.5*Math.PI*.5;oy=-Math.abs(Math.sin(w))*sc*.09;rot=Math.sin(w)*.04*(e.fx||1)}
  else{const b=Math.sin(T*2.1+ph);sy=1+b*.02;sx=1-b*.012}
  let al=1;if(age<.45){const k=age/.45;al=k;sy*=.75+.25*k;oy-=(1-k)*sc*.25}
  g.save();if(al<1)g.globalAlpha=al;g.translate(e.x*sc+ox,e.y*sc+oy);if(rot)g.rotate(rot);g.scale(Math.min(1.4,Math.max(.6,sx||1)),Math.min(1.4,Math.max(.6,sy||1)));
  if(fl)g.drawImage(src,0,0,Q,Q,-D/2,-D*.7,D,D);else g.drawImage(src,fr*Q,row*Q,Q,Q,-D/2,-D*.7,D,D);g.restore();return true}
function drawHero(g,h){
  const x=h.x*sc,y=h.y*sc;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y,sc*.5,sc*.2,0,0,7);g.fill();
  if(TINT[h.cls])g.filter=TINT[h.cls];drawSpr(g,heroLook(h),h,1);if(TINT[h.cls])g.filter='none';if(h.hp<heroMax(h)*.98||sel===h.id)bar(g,x,y-sc*2.9,sc*.17,h.hp/heroMax(h),'#7ddc8f')}
function drawVill(g,v){const x=v.x*sc,y=v.y*sc;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y,sc*.45,sc*.18,0,0,7);g.fill();drawSpr(g,'v_'+v.look,v,.95)}
const MSCALE={troll:1.25,minotauro:1.3,goblin:.85,lobo:.9,ogro:1.4,troll_gelo:1.35,lobo_branco:.95,goblin_xama:.85,minotauro_chefe:1.5,lagarto_chefe:1.35,cavaleiro_negro:1.15,lobisomem:1.15,goblin_chefe:1.05,orc_berserker:1.15,necromante:1.05,dragao:1};
  let DOFF=null;
function drawDragon(g,m){const t=performance.now()/1000,x=m.x*sc,y=m.y*sc,u=sc/16;if(!DOFF){DOFF=document.createElement('canvas');DOFF.width=120;DOFF.height=80}
  const o=DOFF.getContext('2d');o.clearRect(0,0,120,80);o.lineJoin='round';o.lineCap='round';
  const fl=Math.sin(t*3.2+m.id),walk=(m.sd||0)*4,att=m.atkT>0?Math.sin((1-m.atkT/22)*Math.PI):0,br=m.breath>0?1:0;if(m.breath>0)m.breath--;if(m.atkT>0)m.atkT--;
  const PW=(WBV[m.vr]||WBV.fire).P,R1=PW[0],R2=PW[1],R3=PW[2],BE=PW[3],OL=PW[4];
  // asa de trás
  const wing=(dx,sh)=>{o.fillStyle=sh?'#4a0c0c':R3;o.strokeStyle=OL;o.lineWidth=1.4;o.beginPath();o.moveTo(50+dx,38);o.lineTo(26+dx,10+fl*10);o.lineTo(40+dx,20+fl*6);o.lineTo(44+dx,4+fl*12);o.lineTo(56+dx,18+fl*5);o.lineTo(70+dx,10+fl*9);o.lineTo(62+dx,38);o.closePath();o.fill();o.stroke();o.strokeStyle=R2;o.lineWidth=1;o.beginPath();o.moveTo(50+dx,38);o.lineTo(44+dx,4+fl*12);o.moveTo(52+dx,38);o.lineTo(26+dx,10+fl*10);o.moveTo(58+dx,38);o.lineTo(70+dx,10+fl*9);o.stroke()};
  wing(-4,1);
  // cauda
  for(let i=0;i<16;i++){const tx=38-i*2.4,ty=47+Math.sin(t*2.4-i*.45)*(i*.32)+i*.2,r=7-i*.38;o.fillStyle=i%2?R1:'#7a1818';o.strokeStyle=OL;o.lineWidth=1;o.beginPath();o.arc(tx,ty,Math.max(1.5,r),0,7);o.fill();if(i<14){o.fillStyle=R3;o.beginPath();o.moveTo(tx-1.5,ty-r);o.lineTo(tx,ty-r-3);o.lineTo(tx+1.5,ty-r);o.fill()}}
  // patas traseira
  const lg=(lx,ph)=>{const s2=Math.sin(walk+ph)*3;o.fillStyle=R3;o.strokeStyle=OL;o.lineWidth=1;o.fillRect(lx-3,50,7,10+s2*.3);o.strokeRect(lx-3,50,7,10+s2*.3);o.fillStyle='#d8d0b0';o.fillRect(lx-4+s2*.2,60,3,2);o.fillRect(lx,60,3,2);o.fillRect(lx+3,60,3,2)};
  lg(40,0);lg(62,Math.PI);
  // corpo
  o.fillStyle=R1;o.strokeStyle=OL;o.lineWidth=1.6;o.beginPath();o.ellipse(52,42,19,12,0,0,7);o.fill();o.stroke();
  o.fillStyle=BE;o.beginPath();o.ellipse(54,47,15,6,0,0,3.14);o.fill();for(let i=0;i<6;i++){o.strokeStyle='#a87a38';o.lineWidth=.8;o.beginPath();o.moveTo(41+i*5,43);o.lineTo(41+i*5,52);o.stroke()}
  o.fillStyle=R3;for(let i=0;i<8;i++){const sx=36+i*4.2,sy=32+Math.abs(i-3.5)*.9;o.beginPath();o.moveTo(sx-2,sy+1);o.lineTo(sx,sy-4);o.lineTo(sx+2,sy+1);o.fill()}
  wing(8,0);
  // pescoço e cabeça
  const hx=84+att*5+br*2,hy=24-br*2-att*2;o.strokeStyle=OL;o.lineWidth=11;o.beginPath();o.moveTo(64,38);o.quadraticCurveTo(74,30,hx-4,hy+1);o.stroke();o.strokeStyle=R1;o.lineWidth=8.6;o.beginPath();o.moveTo(64,38);o.quadraticCurveTo(74,30,hx-4,hy+1);o.stroke();o.strokeStyle=BE;o.lineWidth=3;o.beginPath();o.moveTo(65,41);o.quadraticCurveTo(74,34,hx-4,hy+4);o.stroke();
  o.fillStyle=R1;o.strokeStyle=OL;o.lineWidth=1.4;o.beginPath();o.moveTo(hx-8,hy-5);o.lineTo(hx+8,hy-3);o.lineTo(hx+15,hy+1);o.lineTo(hx+14,hy+4);o.lineTo(hx-7,hy+5);o.closePath();o.fill();o.stroke();
  const jaw=br?7:att?5:2;o.fillStyle=R3;o.beginPath();o.moveTo(hx-6,hy+4);o.lineTo(hx+13,hy+4+jaw*.4);o.lineTo(hx+10,hy+7+jaw);o.lineTo(hx-6,hy+7);o.closePath();o.fill();o.stroke();
  if(br||att){o.fillStyle=br?'#ffb040':'#e8d8c0';o.fillRect(hx+3,hy+4,9,Math.max(1,jaw*.5));if(br){o.fillStyle='#ffe27a';o.beginPath();o.arc(hx+14,hy+5,4+Math.sin(t*30),0,7);o.fill()}}
  o.fillStyle='#d8d0b0';for(let i=0;i<4;i++)o.fillRect(hx+2+i*3,hy+3,1.5,2);
  o.fillStyle='#e8e0c0';o.strokeStyle=OL;o.beginPath();o.moveTo(hx-6,hy-4);o.lineTo(hx-14,hy-13);o.lineTo(hx-3,hy-6);o.fill();o.stroke();o.beginPath();o.moveTo(hx-1,hy-5);o.lineTo(hx-7,hy-14);o.lineTo(hx+3,hy-5);o.fill();o.stroke();
  o.fillStyle='#ffe040';o.beginPath();o.ellipse(hx+4,hy-1,3,2.2,0,0,7);o.fill();o.fillStyle='#000';o.fillRect(hx+4,hy-2,1.5,3);
  if(!br&&R()<.15)PART.push({x:m.x+(m.fx||1)*2.4,y:m.y-1.9,vx:(m.fx||1)*.015,vy:-.05,ttl:30,max:30,c:'#6a6a70',s:.18});
  if(m.hurt>0){m.hurt--;o.globalCompositeOperation='source-atop';o.fillStyle='rgba(255,90,90,.5)';o.fillRect(0,0,120,80);o.globalCompositeOperation='source-over'}
  const sz=1.45,W2=120*u*sz,H2=80*u*sz,bob=Math.sin(t*3.2+m.id)*sc*.08;
  g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(x,y+sc*.1,sc*3.2,sc*.9,0,0,7);g.fill();
  if(m.title){g.strokeStyle='rgba(224,96,90,.85)';g.lineWidth=Math.max(1.5,sc*.1);g.beginPath();g.ellipse(x,y,sc*3.6,sc*1.1,0,0,7);g.stroke()}
  g.save();g.imageSmoothingEnabled=false;g.translate(x,y+bob);g.scale((m.fx||1)*1,1);g.drawImage(DOFF,-W2*.5,-H2*.82,W2,H2);g.restore()}
function drawMon(g,m){if(m.kind==='dragao'){drawDragon(g,m);const x=m.x*sc,y=m.y*sc;bar(g,x,y-sc*5.4,sc*.5,m.hp/monMax(m),'#ffb347');return}
  const x=m.x*sc,y=m.y*sc,z=(MSCALE[m.kind]||(/chefe/.test(m.kind)?1.3:1))*(m.boss?1.15:1);
  if(m.title){g.strokeStyle='rgba(224,96,90,.85)';g.lineWidth=Math.max(1.5,sc*.1);g.beginPath();g.ellipse(x,y,sc*.8*z,sc*.32*z,0,0,7);g.stroke()}
  if(m.boss||m.title){const tt=performance.now()/1000,pl=.5+.5*Math.sin(tt*3+m.id),r0=sc*(1.5+pl*.35)*z;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,0,x,y,r0);const ac=m.boss?'255,170,40':'255,70,60';gr.addColorStop(0,`rgba(${ac},${.28+pl*.14})`);gr.addColorStop(1,`rgba(${ac},0)`);g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r0,r0*.45,0,0,7);g.fill();if(m.boss&&R()<.25)PART.push({x:m.x+rnd(-.7,.7),y:m.y-rnd(0,.8),vx:0,vy:-.04,ttl:26,max:26,c:'#ffd24a',s:.12});g.restore()}
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y,sc*.5*z,sc*.2,0,0,7);g.fill();
  drawSpr(g,'m_'+m.kind,m,z);
  if(m.scars.length){g.fillStyle='#c0392b';g.fillRect(x-sc*.05,y-sc*2.2*z,sc*.1,sc*.4)}
  if(m.hp<monMax(m)*.98||sel===m.id||m.boss)bar(g,x,y-sc*2.9*z,sc*.17,m.hp/monMax(m),m.boss?'#ffb347':'#e0605a')}
function bar(g,x,y,p,v,col){if(OPT.cb&&CBM[col])col=CBM[col];const w=7*p;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x-w/2,y,w,Math.max(2,p*.9));g.fillStyle=col;g.fillRect(x-w/2,y,w*cl(v,0,1),Math.max(2,p*.9))}
let LB=null;
function label(g,text,x,y,col,size){size/=ZZ;g.font=`800 ${size}px Nunito,sans-serif`;g.textAlign='center';
  if(LB){const w=g.measureText(text).width+4/ZZ;for(let t=0;t<6;t++){const hit=LB.some(r=>Math.abs(r.x-x)<(r.w+w)/2&&Math.abs(r.y-y)<size*1.05);if(!hit)break;y+=size*1.05}LB.push({x,y,w})}
g.lineWidth=3/ZZ;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(text,x,y);g.fillStyle=col;g.fillText(text,x,y)}
function bubble(g,e,t,a){
  const k=1/ZZ,fz=Math.max(12,Math.round(sc*.8))*k;g.font=`700 ${fz}px Nunito,sans-serif`;g.textAlign='left';const lines=[];let cur='';for(const w of t.split(' ')){if(g.measureText(cur+' '+w).width>sc*9*k*1.6&&cur){lines.push(cur);cur=w}else cur=cur?cur+' '+w:w}lines.push(cur);
  const lh=fz*1.25,w=Math.max(...lines.map(l=>g.measureText(l).width))+14*k,h=lines.length*lh+10*k;let x=e.x*sc-w/2,y=e.y*sc-sc*3.1-h;x=cl(x,VX0*sc+4*k,(VX0+VW)*sc-w-4*k);y=Math.max(VY0*sc+4*k,y);
  g.globalAlpha=a;g.fillStyle='#fff8e6';g.beginPath();g.roundRect(x,y,w,h,8*k);g.fill();g.beginPath();g.moveTo(e.x*sc-5*k,y+h);g.lineTo(e.x*sc+5*k,y+h);g.lineTo(e.x*sc,y+h+8*k);g.fill();
  g.fillStyle='#2a1d0a';lines.forEach((l,i)=>g.fillText(l,x+7*k,y+5*k+lh*(i+.8)));g.globalAlpha=1}
let CLIPR=null;
function camera(){
  let t=E(sel);if(!t||!t.alive){t=S.heroes.filter(h=>h.alive&&h.state==='fight')[0]||S.mon.filter(m=>m.alive&&m.state==='fight')[0]||S.heroes.find(h=>h.alive)}
  if(t&&follow){const zz=t.z||0;if(zz!==camZ){camZ=zz;camX=t.x;camY=t.y}camX+=(t.x-camX)*.06;camY+=(t.y-camY)*.06}
  const z=follow?Math.max(Math.max(1,Math.round(sc*ZT*(t&&t.z?1.7:1)/16))*16,8*Math.ceil(cv.height/H/8))/sc:Math.max(1,cv.height/(H*sc)*0+1);ZZ=z;VW=cv.width/(sc*z);VH=cv.height/(sc*z);
  CLIPR=null;
  if(follow&&t&&t.z){const r=campZ(t.z).rm,zf=Math.min(cv.width/(sc*(r.w+1.5)),cv.height/(sc*(r.h+1.5)));ZZ=zf;VW=cv.width/(sc*zf);VH=cv.height/(sc*zf);VX0=r.x0+r.w/2-VW/2;VY0=r.y0+r.h/2-VH/2;CLIPR=[r.x0-.2,r.y0-.2,r.w+.4,r.h+.4];return}
  VX0=VW>=W?(W-VW)/2:cl(camX-VW/2,0,W-VW);{const inz=follow&&t&&t.z;if(inz){const lo=H,hi=HW;VY0=VH>=hi-lo?(lo+hi-VH)/2:cl(camY-VH/2,lo,hi-VH)}else VY0=VH>=H?(H-VH)/2:cl(camY-VH/2,0,H-VH)}}
function updEffects(){
  for(const p of PART){p.x+=p.vx*.5;p.y+=p.vy*.5;p.vy+=.012;p.ttl--}for(let i=PART.length-1;i>=0;i--)if(PART[i].ttl<=0)PART.splice(i,1);
  for(const q of PROJ){q.t++;if(q.t===q.dur){if(q.b){const c=q.kind==='orb'?'#c9a0ff':q.kind==='dark'?'#ff6adf':q.kind==='holy'?'#fff1a8':'#ffe08a';if(q.kind!=='holy'||q.b.hurt!==undefined)hurtFx(q.b,q.kind==='holy'?'#9cf0b0':q.b.k==='h'?'#ff7a6a':c,q.kind==='orb'||q.kind==='dark'?10:6)}else burst(q.ex,q.ey,'#fff6c0',26,.25)}}
  for(let i=PROJ.length-1;i>=0;i--)if(PROJ[i].t>PROJ[i].dur+1)PROJ.splice(i,1);
  for(const d of DYING)d.t++;for(let i=DYING.length-1;i>=0;i--)if(DYING[i].t>70)DYING.splice(i,1);
  for(const k of PICK)k.t++;for(let i=PICK.length-1;i>=0;i--)if(PICK[i].t>170)PICK.splice(i,1);
  for(const f of EF)f.t++;for(let i=EF.length-1;i>=0;i--)if(EF[i].t>EF[i].max)EF.splice(i,1);
  if(SHAKE>0)SHAKE--}
let FLASH=null;
const LEAF=Array.from({length:30},(_,i)=>({a:i*1.618,b:i*2.399,c:i%3}));
function drawAmbient(g,dk){const t=performance.now()/1000;g.save();
  // folhas e pólen à deriva (dia)
  if(dk<.25&&!RAINY()){for(let i=0;i<LEAF.length;i++){const L=LEAF[i],fx=((L.a*13+t*(.5+L.c*.25)+Math.sin(t*.7+L.b)*1.5)%VW+VW)%VW,fy=((L.b*9+t*(.9+L.c*.3))%VH+VH)%VH,x=(VX0+fx)*sc,y=(VY0+fy)*sc,r=t*2+L.a;
    if(L.c===0){g.fillStyle=['#e8a33a','#c4612a','#8cc04a'][i%3];g.save();g.translate(x,y);g.rotate(r);g.fillRect(-sc*.1,-sc*.06,sc*.2,sc*.12);g.restore()}else{g.globalAlpha=.55;g.fillStyle='#fff6c0';g.fillRect(x,y,Math.max(1.5,sc*.07),Math.max(1.5,sc*.07));g.globalAlpha=1}}}
  // fumaça das chaminés
  for(const[hx,hy]of[[-12,-8.5],[-7,-8.5],[2,-8.5]]){const bx=VIL.x+hx+3.4,by=VIL.y+hy-.4;if(bx<VX0-2||bx>VX0+VW+2||by<VY0-4||by>VY0+VH+2)continue;for(let i=0;i<5;i++){const k=((t*.35+i*.2+hx)%1+1)%1,x=(bx+Math.sin(t+i+hx)*.25+k*.7)*sc,y=(by-k*2.6)*sc;g.globalAlpha=(1-k)*.38;g.fillStyle=dk>.2?'#8a93a8':'#e6e6ec';g.beginPath();g.arc(x,y,sc*(.12+k*.3),0,7);g.fill()}}
  g.globalAlpha=1;
  // raios de sol (manhã/tarde)
  const ph=(S.tick%DAY)/DAY;if((ph>.08&&ph<.3||ph>.7&&ph<.88)&&!RAINY()){g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=(VX0+VW*(.1+i*.2)+Math.sin(t*.2+i)*1.5)*sc,w=sc*(2+i%2*1.5);const gr=g.createLinearGradient(x,VY0*sc,x-sc*5,(VY0+VH)*sc);gr.addColorStop(0,'rgba(255,236,170,.10)');gr.addColorStop(1,'rgba(255,236,170,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x,VY0*sc);g.lineTo(x+w,VY0*sc);g.lineTo(x+w-sc*5,(VY0+VH)*sc);g.lineTo(x-sc*5,(VY0+VH)*sc);g.fill()}g.globalCompositeOperation='source-over'}
  // auras de heróis conforme conjuntos/cores dos itens
  for(const h of S.heroes)if(h.alive&&!h.z&&h.gear){const si=setInfo(h);if(si.sum<6&&h.lvl<12)continue;const lvl=si.t+si.lt+(h.lvl>=18?1:0),pl=.5+.5*Math.sin(t*2.4+h.id),x=h.x*sc,y=h.y*sc,col=si.col||'#e8e0cc',c2=si.col2;
    if(x<(VX0-2)*sc||x>(VX0+VW+2)*sc)continue;g.globalCompositeOperation='lighter';
    const r0=sc*(1.0+lvl*.22+pl*.1),gr=g.createRadialGradient(x,y,0,x,y,r0);gr.addColorStop(0,col+'55');gr.addColorStop(.6,col+'22');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r0,r0*.42,0,0,7);g.fill();
    g.strokeStyle=col;g.globalAlpha=.35+pl*.3;g.lineWidth=Math.max(1,sc*.07);g.beginPath();g.ellipse(x,y,r0*.8,r0*.33,0,0,7);g.stroke();
    if(lvl>=1){g.globalAlpha=.8;const n=3+lvl*2;for(let i=0;i<n;i++){const an=t*(1.2+lvl*.2)+i*6.283/n,rr=r0*.78;g.fillStyle=i%2?c2:col;g.fillRect(x+Math.cos(an)*rr-1.5,y+Math.sin(an)*rr*.42-sc*.35*(.5+.5*Math.sin(t*3+i))-1.5,Math.max(2,sc*.1),Math.max(2,sc*.1))}}
    if(lvl>=3){g.globalAlpha=.25+pl*.15;const gr2=g.createLinearGradient(0,y-sc*3.2,0,y);gr2.addColorStop(0,col+'00');gr2.addColorStop(1,col+'88');g.fillStyle=gr2;g.fillRect(x-sc*.45,y-sc*3.2,sc*.9,sc*3.2)}
    g.globalAlpha=1;g.globalCompositeOperation='source-over';if(R()<.03+lvl*.012)PART.push({x:h.x+rnd(-.5,.5),y:h.y-rnd(0,.4),vx:0,vy:-.04,ttl:36,max:36,c:col,s:.1})}
  g.restore()}
function drawEffects(g){
  for(const d of DYING){const im=IMG[d.look];if(!im)continue;const D=sc*4.6*d.z,k=Math.min(1,d.t/18),al=d.t<40?1:Math.max(0,1-(d.t-40)/30);g.save();g.globalAlpha=al;g.translate(d.x*sc,d.y*sc-D*.0);g.rotate(k*1.45*(d.dir===3?-1:1));{const Q=im.cs||128;g.drawImage(im,0,d.dir*Q,Q,Q,-D/2,-D*.7,D,D)};g.restore()}
  for(const q of PROJ){const k=Math.min(1,q.t/q.dur),x=q.sx+(q.ex-q.sx)*k,y=q.sy+(q.ey-q.sy)*k-Math.sin(k*Math.PI)*(q.kind==='arrow'?.5:.15);
    if(q.kind==='arrow'){const ang=Math.atan2(q.ey-q.sy-Math.cos(k*Math.PI)*.5*Math.PI/ (q.dur/ q.dur)*0,q.ex-q.sx);g.save();g.translate(x*sc,y*sc);g.rotate(ang);g.fillStyle='#e8d8a0';g.fillRect(-sc*.7,-sc*.04,sc*.8,sc*.08);g.fillStyle='#cfd2dc';g.fillRect(sc*.1,-sc*.09,sc*.22,sc*.18);g.restore();g.save();g.globalCompositeOperation='lighter';fxd(g,'trace_06','#fff6c0',x*sc-Math.cos(ang)*sc*.6,y*sc-Math.sin(ang)*sc*.6,sc*1.4,sc*.5,ang,.5);g.restore()}
    else if(q.kind==='bolt'){g.strokeStyle='#fff';g.lineWidth=Math.max(2,sc*.2);g.shadowColor='#bfe0ff';g.shadowBlur=sc;g.beginPath();let px=q.ex,py=q.sy;g.moveTo(px*sc,py*sc);for(let i=1;i<=6;i++){px=q.ex+(R()-.5)*1.2*(i<6?1:0);py=q.sy+(q.ey-q.sy)*i/6;g.lineTo(px*sc,py*sc)}g.stroke();g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.35)';g.fillRect(VX0*sc,VY0*sc,VW*sc,VH*sc)}
    else{const col=q.kind==='orb'?'#c9a0ff':q.kind==='dark'?'#ff6adf':'#fff1a8';for(let i=1;i<=4;i++){const kk=Math.max(0,k-i*.05);g.globalAlpha=.5-i*.1;g.fillStyle=col;g.beginPath();g.arc((q.sx+(q.ex-q.sx)*kk)*sc,(q.sy+(q.ey-q.sy)*kk-Math.sin(kk*Math.PI)*.15)*sc,sc*(.28-i*.04),0,7);g.fill()}g.globalAlpha=1;g.shadowColor=col;g.shadowBlur=sc*.8;g.fillStyle=col;g.beginPath();g.arc(x*sc,y*sc,sc*.3,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x*sc,y*sc,sc*.13,0,7);g.fill();g.shadowBlur=0;g.save();g.globalCompositeOperation='lighter';fxd(g,'flare_01',col,x*sc,y*sc,sc*2.2,sc*2.2,0,.85);fxd(g,'twirl_03',col,x*sc,y*sc,sc*1.4,sc*1.4,k*12,.6);for(let i=1;i<=3;i++){const kk=Math.max(0,k-i*.07);fxd(g,'spark_0'+(1+i),col,(q.sx+(q.ex-q.sx)*kk)*sc,(q.sy+(q.ey-q.sy)*kk-Math.sin(kk*Math.PI)*.15)*sc,sc*(1-i*.2),sc*(1-i*.2),i,.5-i*.12)}g.restore()}}
  for(const k of PICK){const h=k.h;if(!h.alive)continue;const c=RARC[k.it.p-1],a=k.t<20?k.t/20:k.t>130?Math.max(0,1-(k.t-130)/40):1,x=h.x*sc,y=h.y*sc-sc*(2.6+Math.min(k.t,30)*.012)-Math.sin(k.t/9)*sc*.08,r=sc*(.75+.12*Math.sin(k.t/5));
    g.save();g.globalAlpha=a*.9;const gr=g.createRadialGradient(x,y,0,x,y,r*2.2);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.2,0,7);g.fill();
    g.globalAlpha=a;g.fillStyle='rgba(20,14,10,.85)';g.strokeStyle=c;g.lineWidth=Math.max(1.5,sc*.07);g.beginPath();g.arc(x,y,sc*.46,0,7);g.fill();g.stroke();
    g.font=Math.round(sc*.58)+'px serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText({w:'⚔️',a:'🛡️',h:'⛑️',b:'👢',r:'💍'}[k.it.s],x,y+sc*.03);
    for(let i=0;i<4;i++){const an=k.t/14+i*1.57,rr=sc*.62;g.fillStyle='#fff';g.globalAlpha=a*(.5+.5*Math.sin(k.t/3+i));g.fillRect(x+Math.cos(an)*rr-1,y+Math.sin(an)*rr-1,3,3)}
    g.globalAlpha=a*.35;g.fillStyle=c;g.beginPath();g.ellipse(h.x*sc,h.y*sc,sc*.7,sc*.25,0,0,7);g.fill();g.restore()}

  {const t=performance.now()/1000;for(const d of DYN){if(d.x/16<VX0-3||d.x/16>VX0+VW+3||d.y/16<VY0-3||d.y/16>VY0+VH+4)continue;const X=d.x/16*sc,Y=d.y/16*sc,u=sc/16;
    if(d.t==='fire'){const k=d.big?1.35:1,f1=Math.sin(t*9+d.x)*.5+.5,f2=Math.sin(t*13+d.y)*.5+.5;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(X,Y-4*u,0,X,Y-4*u,32*u*k);gr.addColorStop(0,d.c[2]+'66');gr.addColorStop(1,d.c[2]+'00');g.fillStyle=gr;g.fillRect(X-34*u*k,Y-38*u*k,68*u*k,68*u*k);g.restore();
      for(let i=0;i<3;i++){const h=(9+i*-2+f1*5+(i===1?f2*3:0))*u*k,w=(5-i)*u*k,ox2=(i-1)*3.2*u*k;g.fillStyle=d.c[i===2?1:i===1?0:2];g.beginPath();g.moveTo(X+ox2-w,Y);g.quadraticCurveTo(X+ox2-w*.6,Y-h*.55,X+ox2+(f2-.5)*3*u,Y-h);g.quadraticCurveTo(X+ox2+w*.6,Y-h*.55,X+ox2+w,Y);g.fill()}
      if(R()<.06)PART.push({x:d.x/16+rnd(-.3,.3),y:d.y/16-.6,vx:rnd(-.02,.02),vy:-.06-R()*.05,ttl:30,max:30,c:d.c[1],s:.1})}
    else if(d.t==='glow'){g.save();g.globalCompositeOperation='lighter';const a=.28+.1*Math.sin(t*3+d.x),gr=g.createRadialGradient(X,Y,0,X,Y,d.r*u);gr.addColorStop(0,`rgba(${d.c},${a})`);gr.addColorStop(1,`rgba(${d.c},0)`);g.fillStyle=gr;g.fillRect(X-d.r*u,Y-d.r*u,d.r*2*u,d.r*2*u);g.restore()}
    else if(d.t==='flag'){g.fillStyle=d.c;g.beginPath();g.moveTo(X,Y);for(let i=0;i<=8;i++)g.lineTo(X+i*2.2*u,Y+Math.sin(t*4+i*.7+d.x)*2*u*(i/8)+0);for(let i=8;i>=0;i--)g.lineTo(X+i*2.2*u,Y+11*u+Math.sin(t*4+i*.7+d.x)*2*u*(i/8));g.fill();g.fillStyle='rgba(255,255,255,.18)';g.fillRect(X,Y,18*u,2*u)}
    else if(d.t==='glint'){const a=Math.max(0,Math.sin(t*2.2+d.x*.37));if(a>.6){g.fillStyle=`rgba(255,255,255,${(a-.6)*2.2})`;const q=(a-.5)*5*u;g.fillRect(X-q/2,Y-.5*u,q,u);g.fillRect(X-.5*u,Y-q/2,u,q)}}}}
  for(const f of EF){const k=f.t/f.max,a=1-k;g.save();const x=f.x*sc,y=f.y*sc;
    if(fxTex(g,f,k,a,x,y)){}
    else if(f.type==='impact'){g.globalCompositeOperation='lighter';g.globalAlpha=a;const r=sc*(.2+k*(f.r||1.1));const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'#fff');gr.addColorStop(.4,f.c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=f.c;g.lineWidth=Math.max(1.5,sc*.1*a);for(let i=0;i<7;i++){const an=i*.9+f.x*3,r0=sc*(.3+k*.9),r1=r0+sc*(.5*a+.1);g.beginPath();g.moveTo(x+Math.cos(an)*r0,y+Math.sin(an)*r0*.8);g.lineTo(x+Math.cos(an)*r1,y+Math.sin(an)*r1*.8);g.stroke()}}
    else if(f.type==='spiral'){g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const kk=((k*1.4+i/14)%1),an=kk*12+i*.45,rr=sc*(.9-kk*.5),yy=y-kk*sc*4.2;g.globalAlpha=Math.sin(kk*3.14)*a;g.fillStyle=f.c;g.fillRect(x+Math.cos(an)*rr-2,yy+Math.sin(an)*rr*.35-2,Math.max(2,sc*.12),Math.max(2,sc*.12))}}
    else if(f.type==='flash'){g.setTransform(1,0,0,1,0,0);g.globalAlpha=a*.55;g.fillStyle=f.c;g.fillRect(0,0,cv.width,cv.height)}
    else if(f.type==='ring'){g.globalAlpha=a*.8;g.strokeStyle=f.c;g.lineWidth=Math.max(2,sc*.18*a);g.beginPath();g.ellipse(x,y,sc*(.4+k*(f.r||2.2)),sc*(.15+k*(f.r||2.2)*.38),0,0,7);g.stroke()}
    else if(f.type==='pillar'){const w=sc*.9*(1-k*.4);g.globalAlpha=a*.8;const gr=g.createLinearGradient(0,y-sc*7,0,y);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,f.c);g.fillStyle=gr;g.fillRect(x-w/2,y-sc*7,w,sc*7);g.globalAlpha=a;g.fillStyle='#fff';g.fillRect(x-w*.15,y-sc*7*(.4+.6*(1-k)),w*.3,sc*7*(.4+.6*(1-k)))}
    else if(f.type==='slash'){g.globalAlpha=a;g.strokeStyle=f.c;g.lineWidth=Math.max(2,sc*.22*a);g.lineCap='round';const an=f.ang||0,r=sc*(.8+k*.5);g.beginPath();g.arc(x,y,r,an-.9+k*.5,an+.2+k*1.1);g.stroke();g.strokeStyle='#fff';g.lineWidth=Math.max(1,sc*.07);g.beginPath();g.arc(x,y,r*.98,an-.7+k*.5,an+.1+k*1.1);g.stroke()}
    else if(f.type==='bolt'){g.globalCompositeOperation='lighter';const x2=(f.x2!==undefined?f.x2:f.x)*sc,y2=(f.y2!==undefined?f.y2:f.y-7)*sc,sg=Math.floor(f.t/2);const seg=9,pts=[];for(let i=0;i<=seg;i++){const q=i/seg,jx=i&&i<seg?(Math.sin(sg*12.9+i*78.2+f.x*3)*43758.5%1)*sc*.9-sc*.45:0;pts.push([x2+(x-x2)*q+jx,y2+(y-y2)*q])}fxd(g,'flare_01',f.c,x,y,sc*3.2*a,sc*2*a,0,a);fxd(g,'flare_01',f.c,x2,y2,sc*2.4*a,sc*1.8*a,0,a*.8);fxd(g,'spark_0'+(1+Math.floor(fxh(f,18)*7)),'#fff',x,y,sc*2,sc*2,sg,a*.7);g.globalAlpha=a;for(const[w,c]of[[sc*.32,f.c],[sc*.1,'#fff']]){g.strokeStyle=c;g.lineWidth=Math.max(1.5,w*a);g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}}
    else if(f.type==='meteor'){g.globalCompositeOperation='lighter';const fall=.45;if(k<fall){const q=k/fall,mx=x+sc*(1-q)*5,my=y-sc*(1-q)*9;g.globalAlpha=.9;for(let i=0;i<8;i++){const q2=Math.max(0,q-i*.03),tx=x+sc*(1-q2)*5,ty=y-sc*(1-q2)*9;g.fillStyle=i?f.c:'#fff';g.beginPath();g.arc(tx,ty,sc*(.55-i*.05),0,7);g.globalAlpha=.9-i*.1;g.fill()}}else{const q=(k-fall)/(1-fall);g.globalAlpha=1-q;const r=sc*(.4+q*(f.r||3));const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'#fff');gr.addColorStop(.35,f.c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r,r*.6,0,0,7);g.fill()}}
    else if(f.type==='nova'){g.globalCompositeOperation='lighter';const r=sc*(.3+k*(f.r||4));g.globalAlpha=a*.85;const gr=g.createRadialGradient(x,y,r*.2,x,y,r);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.7,f.c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r,r*.45,0,0,7);g.fill()}
    else if(f.type==='notes'){g.globalAlpha=a;g.fillStyle=f.c;g.font=`bold ${Math.round(sc*.9)}px serif`;g.textAlign='center';for(let i=0;i<6;i++){const q=(k*1.2+i/6)%1,an=i*1.05;g.globalAlpha=Math.sin(q*3.14)*a;g.fillText(i%2?'♪':'♫',x+Math.cos(an+k*3)*sc*(1+q*(f.r||2.5)),y-q*sc*3.5)}}
    else if(f.type==='rain'){g.globalCompositeOperation='lighter';g.strokeStyle=f.c;g.lineWidth=Math.max(1.5,sc*.07);g.globalAlpha=a;for(let i=0;i<22;i++){const ax=(Math.sin(i*91.7+f.x)*.5)*(f.r||4)*sc*2,ay=(Math.cos(i*47.3+f.y)*.5)*(f.r||4)*sc,q=(k*2+i*.137)%1,py=y+ay-(1-q)*sc*7;g.beginPath();g.moveTo(x+ax-sc*.15*(1-q),py-sc*.9);g.lineTo(x+ax,py);g.stroke()}}
    else if(f.type==='vortex'){g.globalCompositeOperation='lighter';for(let i=0;i<24;i++){const q=((k*1.3+i/24)%1),an=q*10+i,rr=sc*(f.r||3)*(1-q);g.globalAlpha=Math.sin(q*3.14)*a;g.fillStyle=f.c;g.fillRect(x+Math.cos(an)*rr-2,y+Math.sin(an)*rr*.4-q*sc*.8-2,Math.max(2,sc*.14),Math.max(2,sc*.14))}}
    else if(f.type==='cross'){g.globalAlpha=a;g.strokeStyle=f.c;g.lineWidth=Math.max(2,sc*.2*a);g.lineCap='round';const r=sc*(.7+k*.9);g.beginPath();g.moveTo(x-r,y-r*.8);g.lineTo(x+r,y+r*.8);g.moveTo(x+r,y-r*.8);g.lineTo(x-r,y+r*.8);g.stroke();g.strokeStyle='#fff';g.lineWidth=Math.max(1,sc*.06);g.stroke()}
    else if(f.type==='star'){g.globalAlpha=a;g.strokeStyle=f.c;g.lineWidth=Math.max(2,sc*.12);g.beginPath();for(let i=0;i<8;i++){const an=i*.785+.3,r0=sc*(.2+k*.3),r1=sc*(.5+k*1.1)*(i%2?.6:1);g.moveTo(x+Math.cos(an)*r0,y+Math.sin(an)*r0);g.lineTo(x+Math.cos(an)*r1,y+Math.sin(an)*r1)}g.stroke()}
    else if(f.type==='soul'){const yy=y-k*sc*3.2,xx=x+Math.sin(k*9+f.x)*sc*.4;g.globalAlpha=a*.75;g.fillStyle='#e8f4ff';g.shadowColor='#bfe0ff';g.shadowBlur=sc*.6;g.beginPath();g.ellipse(xx,yy,sc*.2,sc*.34,0,0,7);g.fill();g.beginPath();g.moveTo(xx-sc*.14,yy+sc*.2);g.quadraticCurveTo(xx,yy+sc*(.9+k),xx+sc*.14,yy+sc*.2);g.fill();g.fillStyle='#223';g.globalAlpha=a;g.fillRect(xx-sc*.1,yy-sc*.08,sc*.05,sc*.08);g.fillRect(xx+sc*.05,yy-sc*.08,sc*.05,sc*.08)}
    else if(f.type==='flame'){const L=sc*(f.len||7)*Math.min(1,k*3+.15),an=f.ang;g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const w=.5-i*.07,fl=Math.sin(f.t*.9+i)*.08;g.globalAlpha=a*(.35+i*.1);g.fillStyle=(f.fl||['#a82a0a','#ff5a14','#ff9a2a','#ffd24a','#fff3b0'])[i];g.beginPath();g.moveTo(x,y);g.arc(x,y,L*(1-i*.12),an-w+fl,an+w+fl);g.closePath();g.fill()}g.globalCompositeOperation='source-over'}
    else if(f.type==='beam'){g.globalAlpha=a*.7;const gr=g.createLinearGradient(0,y-sc*5,0,y);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,f.c);g.fillStyle=gr;g.fillRect(x-sc*.25,y-sc*5,sc*.5,sc*5)}
    else if(f.type==='dust'){g.globalAlpha=a*.5;g.fillStyle=f.c;g.beginPath();g.arc(x+k*sc*(f.vx||0),y-k*sc*.5,sc*(.1+k*.2),0,7);g.fill()}
    else if(f.type==='heal'){g.globalAlpha=a;g.fillStyle=f.c;for(let i=0;i<5;i++){const yy=y-k*sc*2.2-i*sc*.25,xx=x+Math.sin(k*7+i*1.9)*sc*.55;g.fillRect(xx-1,yy-1,Math.max(2,sc*.12),Math.max(2,sc*.12))}}
    g.restore()}
  if(SEAS()==='Inverno'&&!RAINY()&&!CLIPR){const n=Math.min(110,VW*VH/14|0),t0=performance.now()/1000;g.save();g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<n;i++){const fx=((i*37.7+t0*(2+i%3)*.6+Math.sin(t0+i)*1.2)%VW+VW)%VW,fy=((i*53.3+t0*(2.5+i%4*.5))%VH+VH)%VH;g.fillRect((VX0+fx)*sc,(VY0+fy)*sc,Math.max(1,sc*.1),Math.max(1,sc*.1))}g.restore()}
  if(RAINY()&&!CLIPR){const n=Math.min(160,VW*VH/9|0);g.save();g.strokeStyle='rgba(180,205,255,.55)';g.lineWidth=Math.max(1,sc*.05);g.beginPath();const t0=performance.now()/1000;for(let i=0;i<n;i++){const sx=((i*53.7+t0*9)%VW),sy=((i*91.3+t0*38+i*i)%VH);g.moveTo((VX0+sx)*sc,(VY0+sy)*sc);g.lineTo((VX0+sx-.25)*sc,(VY0+sy+.8)*sc)}g.stroke();g.restore()}
  for(const p of PART){g.globalAlpha=Math.max(0,p.ttl/p.max);g.fillStyle=p.c;g.fillRect(p.x*sc,p.y*sc,sc*p.s,sc*p.s)}g.globalAlpha=1;if(!CLIPR&&VY0+VH<=H){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=SEASC[SEAS()];g.fillRect(0,0,cv.width,cv.height);g.restore()}}
function draw(){
  const g=cx;g.setTransform(1,0,0,1,0,0);g.fillStyle='#0d0a08';g.fillRect(0,0,cv.width,cv.height);camera();{const sx=SHAKE>0?(R()-.5)*SHAKE*.7:0,sy=SHAKE>0?(R()-.5)*SHAKE*.7:0;g.setTransform(ZZ,0,0,ZZ,-VX0*sc*ZZ+sx,-VY0*sc*ZZ+sy)}
  if(CLIPR){g.save();g.beginPath();g.rect(CLIPR[0]*sc,CLIPR[1]*sc,CLIPR[2]*sc,CLIPR[3]*sc);g.clip()}
  g.imageSmoothingEnabled=false;if(terr)g.drawImage(terr,0,0,W*sc,H*sc);if(terrU&&VY0+VH>H)g.drawImage(terrU,0,H*sc,W*sc,IH*sc);
  g.imageSmoothingEnabled=false;for(let n=Math.max(0,S.graves.length-30);n<S.graves.length;n++){const gr=S.graves[n],sl=n%30,x=(GV.x+[-2.7,-1.8,-.9,.9,1.8,2.7][sl%6])*sc,y=(GV.y-1.2+Math.floor(sl/6)*.9)*sc;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-sc*.32,y-sc*.06,sc*.64,sc*.12);if(IMG.dungeon)g.drawImage(IMG.dungeon,(4+(n%2))*16,5*16,16,16,x-sc*.4,y-sc*.8,sc*.8,sc*.8);if(sel===gr.id){g.strokeStyle='#e8b64a';g.lineWidth=2;g.strokeRect(x-sc*.55,y-sc*1.05,sc*1.1,sc*1.1)}}
  const all=[...S.mon.filter(m=>m.alive),...S.heroes.filter(h=>h.alive),...S.vill];const vis=TREES.filter(t=>t.x>VX0-2&&t.x<VX0+VW+2&&t.y>VY0&&t.y<VY0+VH+4);const all0=all.concat(vis).sort((a,b)=>a.y-b.y);
  for(const e of all0){if(e.k==='t'){drawTree(g,e);continue}
    if(sel===e.id){g.strokeStyle='#e8b64a';g.lineWidth=2;g.setLineDash([5,4]);g.beginPath();g.ellipse(e.x*sc,e.y*sc,sc*.8,sc*.32,0,0,7);g.stroke();g.setLineDash([])}
    e.k==='h'?drawHero(g,e):e.k==='v'?drawVill(g,e):drawMon(g,e)}
  const fs=Math.max(9,Math.round(sc*.5));
  LB=[];for(const e of all){const ly=e.y*sc+sc*.8,on=sel===e.id;if(e.k==='v'){if(on)label(g,e.name+' · '+e.role,e.x*sc,ly,'#bfe3c8',fs)}else if(e.k==='h')label(g,e.name+(on?' · Nv '+e.lvl:''),e.x*sc,ly,'#f0e4cc',fs);else if(on||e.title||e.boss||e.state==='fight')label(g,(on?mname(e):e.title?e.name:(e.boss?'Chefe ':'')+kn(e.kind))+' · Nv '+e.lvl,e.x*sc,ly,e.title||e.boss?'#ff9a8a':'#d8c8b0',fs)}
  drawEffects(g);
  LB=null;for(const b of FX){if(b.bx!==undefined){g.strokeStyle=b.c;g.lineWidth=2;g.beginPath();g.moveTo(b.bx*sc,b.by*sc);g.lineTo(b.ex*sc,b.ey*sc);g.stroke()}else{label(g,b.t,b.x*sc,(b.y-(40-b.ttl)*.03)*sc,b.c,Math.max(13,Math.round(sc*.9)))}}
  for(const b of BUB){const e=E(b.id);if(e&&e.alive&&b.w<=0)bubble(g,e,b.t,Math.min(1,b.ttl/30))}
  {const t=performance.now()/1000;g.fillStyle='rgba(255,255,255,.55)';for(const L of LAKES)for(let i=0;i<9;i++){const ang=i*2.4+L.x,rr=.2+((i*37)%10)/12,px=L.x+Math.cos(ang)*L.rx*rr*.9,py=L.y+Math.sin(ang)*L.ry*rr*.9,a=Math.max(0,Math.sin(t*1.7+i*1.3+L.x));if(a>.55)g.fillRect(px*sc,py*sc,sc*.35,sc*.08)}}
  const ph=(S.tick%DAY)/DAY,dk=.4*Math.pow(1-Math.sin(Math.PI*ph),1.6);drawAmbient(g,dk);g.fillStyle=`rgba(10,18,60,${dk})`;g.fillRect(0,0,W*sc,H*sc);if(dk>.12){const t=performance.now()/1000;for(let i=0;i<34;i++){const fx=(i*7.31+Math.sin(t*.3+i)*1.2)%W,fy=(i*5.17+Math.cos(t*.25+i*2)*1.2)%H,a=(.5+.5*Math.sin(t*2+i))*Math.min(1,dk*3);g.fillStyle=`rgba(255,235,120,${a})`;g.fillRect(fx*sc,fy*sc,sc*.14,sc*.14)}}
  if(dk>.1){const gl=(x,y,r)=>{const q=g.createRadialGradient(x*sc,y*sc,0,x*sc,y*sc,r*sc);q.addColorStop(0,`rgba(255,200,100,${dk*(1+.15*Math.sin(performance.now()/90+x*3))})`);q.addColorStop(1,'rgba(255,200,100,0)');g.fillStyle=q;g.fillRect((x-r)*sc,(y-r)*sc,2*r*sc,2*r*sc)};gl(VIL.x,VIL.y,5);for(const c of CAMPS)gl(c.x,c.y,3.2)}if(CLIPR){g.restore();g.strokeStyle='#e8b64a';g.lineWidth=3;g.strokeRect(CLIPR[0]*sc,CLIPR[1]*sc,CLIPR[2]*sc,CLIPR[3]*sc)}}

/* ---------- interface ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function names(map,pos){return Object.entries(map).filter(([id,v])=>pos?v>=3:v<=-3).sort((a,b)=>pos?b[1]-a[1]:a[1]-b[1]).slice(0,5).map(([id,v])=>{const e=E(+id);return`<span class="chip ${pos?'g':'r'}">${esc(nmn(+id))}${e&&!e.alive?' †':''} ${v>0?'+':''}${Math.round(v)}</span>`}).join('')}
function ficha(){
  const e=E(sel);if(!e)return'<p class="empty">Toque num herói ou monstro no mapa para ver tudo o que ele lembra.</p>';
  const h=e.k==='h',all=e.mem.slice().reverse(),mems=(MEMALL?all:all.slice(0,120)).map(m=>`<li><span class="d">Dia ${m.d}</span>${esc(m.t)}</li>`).join('')+(!MEMALL&&all.length>120?`<li><button class="row" id="memall">Mostrar todas as ${all.length} lembranças</button></li>`:'');
  let top;
  if(e.k==='v'){top=`<h2>${esc(e.name)}</h2><p class="sub">Aldeão · ${esc(e.role)}</p><p class="sub">Também lembra de tudo o que vê na vila.</p>`}
  else if(h){
    const mx=heroMax(e),rv=E(e.revenge),fr=names(e.bonds,true),ri=names(e.bonds,false),gr=S.graves.find(x=>x.id===e.id);
    top=`<h2>${esc(e.name)}${e.alive?'':' †'}</h2><p class="sub">${CLSN[e.cls]} · nível ${e.lvl} · ${ageOf(e)} anos · equipamento grau ${tier(e)}</p><p class="sub">Agora: ${!e.alive?'morto':e.state==='rest'?'descansando n'+(ST[e.stn]||ST[0]).n:e.state==='fight'?'em combate':e.state==='flee'?'fugindo para a vila':'a caminho de uma caçada'}</p>${heroStats(e)}<h3>Equipamento</h3><div class="chips">${['w','a','h','b','r'].map(k=>e.gear&&e.gear[k]?`<span class="chip${ISL()==='g'+k?' on':''}" data-it="g${k}" style="color:${RARC[e.gear[k].p-1]}">${esc(itemTxt(e.gear[k]))}</span>`:'').join('')||'<span class="chip">sem equipamento</span>'}</div>${ISL()[0]==='g'&&e.gear&&e.gear[ISL()[1]]?itemDesc(e.gear[ISL()[1]]):'<p class="sub">Toque num item para ver o que ele faz.</p>'}
    <div class="chips"><span class="chip y${ISL()==='tT'?' on':''}" data-it="tT">${esc(e.trait)}</span><span class="chip ${e.faith>0?'g':e.faith<0?'r':''}${ISL()==='tF'?' on':''}" data-it="tF">fé ${e.faith>0?'+':''}${e.faith}</span>${e.titles.map((t,i)=>`<span class="chip y${ISL()==='tt'+i?' on':''}" data-it="tt${i}">${esc(t)}</span>`).join('')}${rv&&rv.alive?`<span class="chip r${ISL()==='tV'?' on':''}" data-it="tV">vingança: ${esc(mname(rv))}</span>`:''}</div>${ISL()[0]==='t'?tagDesc(ISL(),e):'<p class="sub">Toque num traço, título ou fé para ver o que significa.</p>'}
    ${e.alive?`<div class="bar"><i id="fHp" style="width:${Math.round(e.hp/mx*100)}%;background:#7ddc8f"></i></div>`:`<p class="sub">Morreu no dia ${gr?gr.day:'?'}, derrotado por ${esc(gr?gr.killer:'?')}. “${esc(gr?gr.epi:'')}”</p>`}
    ${fr?`<h3>Amigos</h3><div class="chips">${fr}</div>`:''}${ri?`<h3>Rancores</h3><div class="chips">${ri}</div>`:''}`}
  else{
    const gr=E(e.grudge),mx=monMax(e);
    top=`<h2>${esc(mname(e))}${e.alive?'':' †'}</h2><p class="sub">${e.boss?'<b style="color:var(--gold)">Chefe</b> · ':''}${esc(kn(e.kind))} · nível ${e.lvl} · drop ${Math.round(dropChance(e)*100)}%</p>${(e.loot||[]).length?`<div class="chips">${e.loot.map((i,ix)=>`<span class="chip${ISL()==='l'+ix?' on':''}" data-it="l${ix}" style="color:${RARC[i.p-1]}">carrega ${esc(itemTxt(i))}</span>`).join('')}</div>${ISL()[0]==='l'&&e.loot&&e.loot[+ISL().slice(1)]?itemDesc(e.loot[+ISL().slice(1)]):''}`:''}
    <div class="chips">${e.kills.length?`<span class="chip r${ISL()==='mK'?' on':''}" data-it="mK">${e.kills.length} morte${e.kills.length>1?'s':''}: ${esc(e.kills.map(k=>k.name).join(', '))}</span>`:''}${e.scars.map((s,i)=>`<span class="chip y${ISL()==='ms'+i?' on':''}" data-it="ms${i}">${esc(s)}</span>`).join('')}${gr&&gr.alive?`<span class="chip r${ISL()==='mG'?' on':''}" data-it="mG">odeia ${esc(gr.name)}</span>`:''}</div>${ISL()[0]==='m'?tagDesc(ISL(),e):''}
    ${e.alive?`<div class="bar"><i id="fHp" style="width:${Math.round(e.hp/mx*100)}%;background:#e0605a"></i></div>`:''}`}
  const dis=S.favor<1||!e.alive?'disabled':'';
  const acts=!e.alive||e.k==='v'?'':h?`<button class="act" data-a="bless" ${dis}>Abençoar</button><button class="act" data-a="gift" ${dis}>Dar equipamento</button><button class="act" data-a="punish" ${dis}>Castigar</button>`:`<button class="act" data-a="buff" ${dis}>Fortalecer</button><button class="act" data-a="weak" ${dis}>Enfraquecer</button><button class="act" data-a="smite" ${dis}>Fulminar</button>`;
  return `${top}${acts?`<div class="acts">${acts}</div><p class="sub">Cada ação custa 1 de favor divino (+1 por dia). Ele vai lembrar do que você fez.</p>`:''}<h3>O que ele lembra (${e.mem.length})</h3><ol class="mem">${mems}</ol>`}
const ageOf=h=>(h.age0||(18+((h.id*7)%13)))+Math.floor((S.day-(h.born||0))/4);
function herois(){
  const hs=S.heroes.filter(h=>h.alive).map(h=>`<button class="row" data-sel="${h.id}"><span>${esc(h.name)} <small>${CLSN[h.cls]} nv ${h.lvl} · ${ageOf(h)} anos · ${RANK(h.lvl)}</small></span><small>${h.state==='rest'?'descansa':h.state==='flee'?'foge':h.state==='fight'?'luta':'a caminho'} · ${h.mem.length} lembranças</small></button>`).join('')||'<p class="empty">Ninguém vivo. Novos aventureiros chegam amanhã.</p>';
  const ms=S.mon.filter(m=>m.alive&&(m.title||m.scars.length)).map(m=>`<button class="row" data-sel="${m.id}"><span>${esc(mname(m))} <small>nv ${m.lvl}</small></span><small>${m.kills.length} mortes${m.scars.length?' · cicatriz':''}</small></button>`).join('')||'<p class="empty">Nenhum monstro temido ainda.</p>';
  const G=S.guild||{xp:0,lv:1},nx=500*G.lv*G.lv,pv=500*(G.lv-1)*(G.lv-1),pc=Math.min(100,Math.round((G.xp-pv)/(nx-pv)*100));
  const gld=`<h3>Guilda · ${esc(G.name||'Ordem do Reino')}</h3><div class="itemdesc"><b>Nível ${G.lv}</b> — bônus de +${Math.min(30,3*(G.lv-1))}% de experiência para todos. Heróis fortes escoltam e ensinam os novatos.<div style="height:6px;background:#0006;border-radius:3px;margin-top:6px"><div style="height:6px;width:${pc}%;background:#e8b64a;border-radius:3px"></div></div><small>${Math.floor(G.xp)} / ${nx} pontos · ${RANKS.slice().reverse().map(r=>r+' '+S.heroes.filter(h=>h.alive&&RANK(h.lvl)===r).length).join(' · ')}</small></div>`;
  const shop=`<h3>Mercado · estoque do dia</h3>`+((S.shop||[]).length?(S.shop||[]).map(it=>`<div class="itemdesc" style="margin:5px 0;display:flex;justify-content:space-between;gap:8px;align-items:center"><span style="color:${RARC[it.p-1]}"><b>${esc(itemTxt(it))}</b> <small>${esc(SLN[it.s])}</small></span><small style="color:var(--gold);white-space:nowrap">${it.price} ouro</small></div>`).join('')+`<small class="dim">Os heróis compram sozinhos o que melhora o equipamento e cabe no bolso. Itens não vendidos ficam 2 dias. ${S.bought||0} compra${(S.bought||0)===1?'':'s'} até agora.</small>`:'<p class="sub">O mercador reabastece a cada dia.</p>');
  return `${gld}<h3>Aventureiros</h3>${hs}${shop}<button id="recruit" ${S.heroes.filter(h=>h.alive).length>=7?'disabled':''}>Chamar novo herói</button><h3>Monstros temidos</h3>${ms}`}
function cemiterio(){return S.graves.length?S.graves.slice().reverse().map(g=>{const h=E(g.id);return`<button class="row" data-sel="${g.id}"><span>† ${esc(nmn(g.id))} <small>${h?CLSN[h.cls]+' nv '+h.lvl:''}</small></span><small>dia ${g.day} · ${esc(g.killer)}</small></button>${g.cause?`<p class="sub" style="margin:-4px 0 2px 4px">Causa: ${esc(g.cause)}</p>`:''}<p class="sub" style="margin:-2px 0 10px 4px">“${esc(g.epi)}”</p>`}).join(''):'<p class="empty">Nenhuma tumba ainda. Dê tempo.</p>'}
const CRED={"authors": ["AntumDeluge", "Benjamin K. Smith (BenCreating)", "Bluecarrot16", "Daniel Eddeland (daneeklu)", "Durrani", "Eliza Wyatt (ElizaWy)", "ElizaWy", "Evert", "JaidynReiman", "Joe White", "Johannes Sjölund (wulax)", "Mandi Paugh", "Manuel Riecke (MrBeast)", "Marcel van de Steeg (MadMarcel)", "Matthew Krohn (Makrohn)", "Matthew Krohn (makrohn)", "Michael Whitlock (bigbeargames)", "MuffinElZangano", "Napsio", "Napsio (Vitruvian Studio)", "Nila122", "Page", "Pierre Vigier (pvigier)", "Radomir Dopieralski", "Sander Frenken (castelonia)", "Shaun Williams", "Stephen Challener (Redshrike)", "TheraHedwig", "Tracy", "Tuomo Untinen (reemax)", "William.Thompsonj", "William.Thomsponj", "Zi Ye", "bluecarrot16", "kcilds/Rocetti/Eredah"], "licenses": ["CC-BY 3.0", "CC-BY 3.0+", "CC-BY 4.0", "CC-BY-SA 3.0", "CC-BY-SA 4.0", "CC0", "GPL 2.0", "GPL 3.0", "OGA-BY 3.0", "OGA-BY 3.0+"], "files": 695, "nomatch": 21};
const FEATS=[
 {id:'sangue',n:'Primeiro sangue',d:'Um herói derrota seu primeiro monstro.',f:()=>S.heroes.find(h=>h.kills>0)},
 {id:'chefe1',n:'Quebra-chefe',d:'Derrube o primeiro chefe de acampamento.',f:()=>(S.bossKills||0)>=1&&'o reino'},
 {id:'chefe10',n:'Flagelo dos Chefes',d:'Derrube 10 chefes. Cada acampamento passa a temer a vila.',f:()=>(S.bossKills||0)>=10&&'o reino'},
 {id:'dia30',n:'Um mês de crônica',d:'Sobreviva 30 dias como reino.',f:()=>S.day>=30&&'o reino'},
 {id:'dia100',n:'Cem dias',d:'O reino chega ao dia 100.',f:()=>S.day>=100&&'o reino'},
 {id:'n10',n:'Veterano de guerra',d:'Um herói chega ao nível 10.',f:()=>S.heroes.find(h=>h.lvl>=10)},
 {id:'n20',n:'Herói de lendas',d:'Um herói chega ao nível 20.',f:()=>S.heroes.find(h=>h.lvl>=20)},
 {id:'n30',n:'Semideus',d:'Um herói chega ao nível 30.',f:()=>S.heroes.find(h=>h.lvl>=30)},
 {id:'dragao',n:'Matador de Dragão',d:'Derrube o dragão ancião do Pico. Dá mitos, títulos e uma relíquia mítica.',f:()=>S.heroes.find(h=>h.titles.includes('Matador de Dragão'))},
 {id:'lenda',n:'Entrar para a lenda',d:'Um herói nível 14 ou mais se aposenta na vila e vira lenda.',f:()=>(S.legends||0)>=1&&'o reino'},
 {id:'conj',n:'Panóplia',d:'Complete um conjunto de 3 ou mais peças do mesmo elemento (bônus de ataque e defesa).',f:()=>S.heroes.find(h=>setInfo(h).t>=2)},
 {id:'rara',n:'Brilho divino',d:'Equipe um item lendário ou mítico (raridade 5 ou 6).',f:()=>S.heroes.find(h=>Object.values(h.gear||{}).some(i=>i.p>=5))},
 {id:'pk',n:'Encantado',d:'Equipe um item com propriedade mágica ✦.',f:()=>S.heroes.find(h=>Object.values(h.gear||{}).some(i=>i.pk&&i.pk.length))},
 {id:'casal',n:'Amor em tempos sombrios',d:'Dois heróis se casam.',f:()=>S.heroes.find(h=>h.spouse)},
 {id:'cem',n:'Memória viva',d:'Um herói acumula 100 lembranças.',f:()=>S.heroes.find(h=>h.mem.length>=100)},
 {id:'tumba10',n:'Cemitério cheio',d:'10 heróis já caíram. A vila os lembra.',f:()=>S.graves.length>=10&&'o reino'},
 {id:'guilda5',n:'Guilda reconhecida',d:'A guilda chega ao nível 5 (+12% de XP para todos).',f:()=>S.guild&&S.guild.lv>=5&&'o reino'},
 {id:'temido',n:'Nêmesis',d:'Um monstro mata 3 heróis e vira lenda do mal (título "o Terror de ...").',f:()=>S.mon.find(m=>m.kills&&m.kills.length>=3)&&'um monstro'}];
const GOALS=[{t:'kills',n:'Derrotar 40 monstros',v:h=>h.kills,max:40},{t:'boss',n:'Derrubar 3 chefes',v:h=>h.bossK||0,max:3},{t:'gold',n:'Juntar 800 de ouro (ou gastá-lo na forja)',v:h=>(h.gold||0)+(h.spent||0),max:800},{t:'lvl',n:'Chegar ao nível 15',v:h=>h.lvl,max:15},{t:'gear',n:'Equipar um item +5 ou melhor',v:h=>Math.max(0,...Object.values(h.gear||{}).map(i=>i.p)),max:5},{t:'friend',n:'Ter 3 amigos fiéis',v:h=>Object.values(h.bonds).filter(v=>v>=5).length,max:3}],GT={ganancioso:'gold',corajoso:'boss',leal:'friend',orgulhoso:'lvl',covarde:'gear'};
function checkGoals(){for(const h of S.heroes)if(h.alive){if(!h.goal){const t=GT[h.trait]||GOALS[h.id%GOALS.length].t;h.goal={t,d:S.day}}const g=GOALS.find(x=>x.t===h.goal.t);if(g&&!h.goal.done&&g.v(h)>=g.max){h.goal.done=S.day;h.faith=Math.min(3,h.faith+1);h.xp+=h.lvl*30;mem(h,`Realizei meu sonho: ${g.n.toLowerCase()}.`);chron('vitoria',`${h.name} realizou seu sonho: ${g.n.toLowerCase()}! Ganhou +1 de fé e experiência.`)}}}
function checkFeats(){checkGoals();{const hs=S.heroes.filter(h=>h.alive);S.hist=S.hist||[];S.hist.push({d:S.day,avg:hs.length?hs.reduce((a,h)=>a+h.lvl,0)/hs.length:0,top:Math.max(0,...hs.map(h=>h.lvl)),g:S.graves.length,b:S.bossKills||0});if(S.hist.length>400)S.hist.shift()}S.feats=S.feats||{};for(const f of FEATS)if(!S.feats[f.id]){let r=false;try{r=f.f()}catch(e){}if(r){S.feats[f.id]={day:S.day,by:typeof r==='object'?r.name:'o reino'};chron('sagrado',`Feito desbloqueado: ${f.n}. ${f.d}${typeof r==='object'?' Por '+r.name+'.':''}`);SND.play('rare')}}}
function feitos(){S.feats=S.feats||{};const n=FEATS.filter(f=>S.feats[f.id]).length;return`<h3>Feitos (${n}/${FEATS.length})</h3><div style="height:6px;background:#0006;border-radius:3px"><div style="height:6px;width:${Math.round(n/FEATS.length*100)}%;background:#e8b64a;border-radius:3px"></div></div>`+FEATS.map(f=>{const o=S.feats[f.id];return`<div class="itemdesc" style="margin:8px 0;${o?'':'opacity:.55'}"><b style="color:${o?'#e8b64a':'#b3a58b'}">${o?'★':'☆'} ${esc(f.n)}</b><small>${o?'Dia '+o.day+(o.by&&o.by!=='o reino'?' · '+esc(o.by):''):'Ainda não conquistado'}</small><div>${esc(f.d)}</div></div>`}).join('')+timeline()+extrasHtml()+facHtml()+townHtml()+balHtml()+story()+hallHtml()}
function spark(arr,col,w,h,mx){const m=mx||Math.max(1,...arr);if(arr.length<2)return'';const pts=arr.map((v,i)=>`${(i/(arr.length-1)*w).toFixed(1)},${(h-v/m*h).toFixed(1)}`).join(' ');return`<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`}
function timeline(){const H=S.hist||[];if(H.length<3)return'<h3>Linha do tempo</h3><p class="sub">Disponível após alguns dias de crônica.</p>';return`<h3>Linha do tempo</h3><div class="itemdesc"><small>Nível do melhor herói (dourado), nível médio (azul) e mortes acumuladas (vermelho) · dia ${H[0].d} a ${H[H.length-1].d}</small>${spark(H.map(x=>x.top),'#e8b64a',300,60)}${spark(H.map(x=>x.avg),'#7aa8ff',300,60,Math.max(1,...H.map(x=>x.top)))}${spark(H.map(x=>x.g),'#e0605a',300,40)}</div>`}
function story(){const hs=S.heroes.filter(h=>h.alive),top=hs.slice().sort((a,b)=>b.lvl-a.lvl)[0],gr=S.graves,L=[];
  L.push(`Passaram-se ${S.day} dias desde que três aventureiros se reuniram na taverna. Hoje ${hs.length} herói${hs.length===1?'':'s'} defende${hs.length===1?'':'m'} a vila, e ${gr.length} já repousa${gr.length===1?'':'m'} no cemitério.`);
  if(top)L.push(`O mais forte é ${top.name}, ${CLSN[top.cls].toLowerCase()} de nível ${top.lvl}${top.titles.length?', conhecido como '+top.titles.slice(0,2).join(' e '):''}${top.spouse&&E(top.spouse)?', casado com '+E(top.spouse).name:''}.`);
  if(S.bossKills)L.push(`O reino derrubou ${S.bossKills} chefe${S.bossKills>1?'s':''} de acampamento${S.dragonsKilled?` e ${S.dragonsKilled} dragão${S.dragonsKilled>1?'s':''}`:''}.`);
  if(gr.length){const g=gr[0];L.push(`A primeira a cair foi ${nmn(g.id)}, no dia ${g.day}, ${g.cause?g.cause.replace(/\.$/,''):'em combate'}.`)}
  const nem=S.mon.filter(m=>m.alive).sort((a,b)=>b.kills.length-a.kills.length)[0];if(nem&&nem.kills.length)L.push(`O vilão mais temido é ${mname(nem)}, que já tirou ${nem.kills.length} vida${nem.kills.length>1?'s':''}.`);
  const nf=Object.keys(S.feats||{}).length;if(nf)L.push(`${nf} feito${nf>1?'s':''} entraram para a história${S.guild?`, e a guilda ${S.guild.name||'do reino'} está no nível ${S.guild.lv}`:''}.`);
  return`<h3>Crônica do reino</h3><div class="itemdesc"><div id="storytxt">${L.map(esc).join(' ')}</div><button id="copystory" style="margin-top:8px">Copiar texto</button></div>`}
function hallGet(){try{return JSON.parse(localStorage.getItem('cdr-hall')||'[]')}catch(e){return[]}}
function hallAdd(h,why){try{const a=hallGet();a.push({n:h.name,c:CLSN[h.cls],l:h.lvl,w:why,t:(h.titles||[]).slice(0,2).join(', '),d:S.day});localStorage.setItem('cdr-hall',JSON.stringify(a.slice(-30)))}catch(e){}}
function hallHtml(){const a=hallGet();return`<h3>Salão da Fama</h3>`+(a.length?a.slice().reverse().map(x=>`<div class="itemdesc" style="margin:6px 0"><b>${esc(x.n)}</b> <small>${esc(x.c)} nv ${x.l} · ${esc(x.w)}${x.t?' · '+esc(x.t):''} (dia ${x.d})</small></div>`).join(''):'<p class="sub">Heróis que se aposentam como lenda, matam um dragão ou terminam um reino entram aqui e permanecem em reinos futuros.</p>')}
const VERSION='v53';
function balHtml(){const rows={},add=(c,f)=>{const r=rows[c]||(rows[c]={n:0,m:0,k:0,l:0});f(r)};
  for(const h of S.heroes)if(h.alive)add(h.cls,r=>{r.n++;r.k+=h.kills;r.l+=h.lvl});
  for(const g of S.graves)if(g.cls)add(g.cls,r=>{r.n++;r.m++;r.k+=g.kills||0;r.l+=g.lvl||0});
  const ks=Object.keys(rows).sort((a,b)=>rows[b].n-rows[a].n);if(!ks.length)return'';
  const tr=ks.map(c=>{const r=rows[c];return`<tr><td>${esc(CLSN[c]||c)}</td><td>${r.n}</td><td>${r.m}</td><td>${Math.round(r.m/r.n*100)}%</td><td>${(r.k/r.n).toFixed(1)}</td><td>${(r.l/r.n).toFixed(1)}</td></tr>`}).join('');
  const hs=S.heroes.filter(h=>h.alive),avg=hs.length?(hs.reduce((a,h)=>a+h.lvl,0)/hs.length).toFixed(1):0,rec=S.graves.filter(g=>g.day>S.day-10).length;
  return`<h3>Painel de equilíbrio</h3><div class="itemdesc"><small>Dia ${S.day} · nível médio ${avg} · ${rec} morte${rec===1?'':'s'} nos últimos 10 dias · ${S.skUse||0} habilidades usadas · ${S.potUse||0} poções · ${S.sieges||0} cerco${(S.sieges||0)===1?'':'s'} vencido${(S.sieges||0)===1?'':'s'}</small><table class="bal"><tr><th>Classe</th><th>Heróis</th><th>Mortos</th><th>Mortalidade</th><th>Abates/herói</th><th>Nível médio</th></tr>${tr}</table><small>Uma classe com mortalidade muito acima das outras, ou abates muito abaixo, indica desequilíbrio.</small></div>`}
function townHtml(){const ks=Object.keys(TOWN);return`<h3>Reforma da vila</h3><div class="itemdesc"><small>Cofre do reino: <b style="color:var(--gold)">${S.cofre||0} ouro</b> · ${S.donated||0} doados pelos heróis. Heróis com ouro sobrando doam 30% do excedente.</small>${ks.map(k=>`<div style="margin-top:6px"><b>${TOWN[k][0]}</b> <small>nível ${townLv(k)}/5${townLv(k)<5?' · próximo: '+townCost(k)+' ouro':' · máximo'}<br>${esc(TOWN[k][1])}</small></div>`).join('')}</div>`}
function facHtml(){const fk=S.fk||{},ks=Object.keys(fk);let h=`<h3>Facções e estação</h3><div class="itemdesc"><b>${SEAS()}</b> <small>· dia ${S.day}. ${esc(SEASD[SEAS()])}</small></div>`;
  if(!ks.length)return h+'<p class="sub">Nenhum chefe caiu ainda. Quando cair, o bando jura vingança e volta dias depois para atacar a vila.</p>';
  h+=ks.map(id=>{const c=CAMPS.find(x=>x.id===id);return c?`<div class="itemdesc" style="margin:6px 0"><b>${esc(c.n.replace(/^./,x=>x.toUpperCase()))}</b> <small>· ${fk[id]} chefe${fk[id]>1?'s':''} derrubado${fk[id]>1?'s':''}${S.rev&&S.rev.camp===id&&!S.rev.done?' · <b>vingança a caminho</b>':''}</small></div>`:''}).join('');
  if(S.chain)h+=`<div class="itemdesc"><b>Caravana desaparecida</b> <small>· ${['procurando rastros','seguindo a pista','caçando o saqueador'][S.chain.s]}</small></div>`;
  if(S.chainsDone)h+=`<small class="dim">Caravanas recuperadas: ${S.chainsDone}</small>`;return h}
function creditos(){return`<small style="opacity:.6">Crônicas do Reino ${VERSION}</small><h3>Acessibilidade</h3><p class="sub"><span class="chip${OPT.cb?' on':''}" data-opt="cb" style="cursor:pointer">Modo daltônico (azul/laranja)</span> <span class="chip${OPT.big?' on':''}" data-opt="big" style="cursor:pointer">Texto grande</span> <span class="chip" data-opt="tut" style="cursor:pointer">Rever tutorial</span></p><h3>Seu reino</h3><p class="sub"><b>Dificuldade:</b> ${[0,1,2].map(i=>`<span class="chip${(S.diff===undefined?1:S.diff)===i?' on':''}" data-diff="${i}" style="cursor:pointer">${['Tranquilo','Normal','Brutal'][i]}</span>`).join(' ')}<br><small>Tranquilo: monstros 15% mais fracos, mais drops, heróis com +12% de vida. Brutal: monstros 15% mais fortes, menos drops, heróis com −8% de vida.</small></p><p class="sub">Exporte o save para um arquivo e importe depois (ou em outro aparelho). Importar substitui o reino atual.</p><div class="chips"><button id="expsave">Exportar save</button><label class="chip" style="cursor:pointer">Importar save<input id="impsave" type="file" accept="application/json,.json" hidden></label></div><h3>Créditos da arte</h3><p class="sub">Personagens: <b>Universal LPC Spritesheet Character Generator</b> (Liberated Pixel Cup e colaboradores), camadas recoloridas e combinadas por script próprio. Licenças das peças: ${CRED.licenses.join(', ')}. Se redistribuir, mantenha estes créditos e a licença (CC-BY-SA / GPL exigem compartilhar igual).</p><p class="sub">Terreno, tumbas e efeitos de partículas: <b>Kenney</b> (Tiny Town, Tiny Dungeon e Particle Pack, CC0, kenney.nl; Particle Pack obtido em github.com/Calinou/kenney-particle-pack).</p><h3>Artistas (${CRED.authors.length})</h3><p class="sub">${CRED.authors.map(esc).join(' · ')}</p><p class="sub">Lista detalhada por arquivo: CREDITS.csv do repositório LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator (${CRED.files} arquivos usados aqui).</p>`}
let DF='todos',DQ='';const DFG={todos:null,chefes:l=>/chefe|Feito|dragão|DRAGÃO/i.test(l.t),mortes:l=>l.c==='morte'||l.c==='vinganca'||/morreu|caiu/i.test(l.t),saque:l=>l.c==='saque',amizade:l=>l.c==='amizade',eventos:l=>l.c==='evento'||l.c==='sagrado'};
function diario(){const f=DFG[DF],q=DQ.toLowerCase();const L=S.log.filter(l=>(!f||f(l))&&(!q||l.t.toLowerCase().includes(q))).slice(0,150);
  return`<div class="chips">${Object.keys(DFG).map(k=>`<span class="chip${DF===k?' on':''}" data-df="${k}" style="cursor:pointer">${k}</span>`).join('')}</div><input id="dq" type="search" placeholder="Buscar no diário (nome, monstro, item...)" value="${esc(DQ)}" style="width:100%;margin:6px 0;padding:8px 10px;border-radius:8px;border:1px solid var(--edge);background:var(--bg);color:var(--ink);font:inherit"><ul class="log">${L.map(l=>`<li class="t-${l.c}"><span class="d">Dia ${l.d}</span>${esc(l.t)}</li>`).join('')||'<li class="sub">Nada encontrado.</li>'}</ul>`}
function panel(force){
  const sig=tab+'|'+sel+'|'+S.log.length+'|'+S.favor+'|'+(E(sel)?E(sel).mem.length+'|'+E(sel).faith+'|'+E(sel).alive:'')+'|'+S.graves.length+'|'+S.heroes.filter(h=>h.alive).length+'|'+S.mon.filter(m=>m.title).length;
  if(!force&&sig===lastSig){const e=E(sel),f=$('fHp');if(f&&e&&e.alive)f.style.width=Math.round(e.hp/(e.k==='h'?heroMax(e):monMax(e))*100)+'%';return}
  if(!force&&document.activeElement&&document.activeElement.id==='dq')return;
  lastSig=sig;const p=$('panel'),top=p.scrollTop;
  p.innerHTML=tab==='diario'?diario():tab==='ficha'?ficha():tab==='herois'?herois():tab==='creditos'?creditos():tab==='feitos'?feitos():cemiterio();
  p.scrollTop=top}
function openSide(v){document.querySelector('.side').classList.toggle('open',v)}
function setTab(t){tab=t;document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));panel(true)}
function header(){$('kDay').textContent=S.day;$('kHer').textContent=S.heroes.filter(h=>h.alive).length;$('kGrv').textContent=S.graves.length;$('kNem').textContent=S.mon.filter(m=>m.alive&&m.title).length;$('kFav').textContent='●'.repeat(S.favor)+'○'.repeat(5-S.favor)}
const PTR=new Map();let pinch0=0,zt0=1;
cv.addEventListener('pointermove',ev=>{if(!PTR.has(ev.pointerId))return;PTR.set(ev.pointerId,[ev.clientX,ev.clientY]);if(PTR.size===2){const [a,b]=[...PTR.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(!pinch0){pinch0=d;zt0=ZT}else{ZT=cl(zt0*d/pinch0,.6,4);}}});
const pend=ev=>{PTR.delete(ev.pointerId);if(PTR.size<2)pinch0=0};cv.addEventListener('pointerup',pend);cv.addEventListener('pointercancel',pend);
cv.addEventListener('wheel',ev=>{ev.preventDefault();ZT=cl(ZT*(ev.deltaY<0?1.12:1/1.12),.6,4)},{passive:false});
cv.addEventListener('pointerdown',ev=>{PTR.set(ev.pointerId,[ev.clientX,ev.clientY]);if(PTR.size>1)return;
  const r=cv.getBoundingClientRect(),x=VX0+(ev.clientX-r.left)/r.width*VW,y=VY0+(ev.clientY-r.top)/r.height*VH;let best=0,bd=2.6;
  for(const e of [...S.mon,...S.heroes,...S.vill]){if(!e.alive)continue;const d=Math.hypot(e.x-x,e.y-.8-y);if(d<bd){bd=d;best=e.id}}
  if(best){sel=best;follow=true;syncCam();setTab('ficha');openSide(true)}});


/* ---------- interiores ---------- */
let terrU=null;
const UPAL={abismo:['#2a1f3a','#352748','#1f1630','#120c1c','#a040ff'],geleira:['#6f8fa8','#86a6bd','#9fc0d4','#2a3c52','#bfe6ff'],forja:['#3a2b2a','#4a3532','#2a1c1c','#17100f','#ff6a1a'],gruta:['#4b4638','#5a5444','#3a3528','#1e1b14','#5ad6c0'],caverna:['#5a4a38','#6b5a46','#463828','#1f1812','#ffd27a'],mina:['#5c4c3a','#6e5c48','#473a2b','#1d1610','#e8b64a'],ninho:['#4a5a3a','#5a6c46','#36432a','#161d10','#9be36a'],toca:['#52483c','#625648','#3b3228','#1a140f','#ffd27a'],
 masmorra:['#585a64','#6a6c78','#40424c','#17181d','#ffb347'],cripta:['#4e5058','#5e6068','#383a42','#141519','#8fd0ff'],tumulo:['#44444c','#55555e','#2e2e36','#101015','#9a8cff'],catacumbas:['#4a424c','#5a525c','#342d36','#130f15','#ff9a4a'],templo:['#5a4670','#6b5684','#3e2f52','#150f1f','#e07aff'],covil:['#5a3c34','#6c4a40','#402a24','#170f0d','#ff7a3a']};
function buildUnder(){
  terrU=document.createElement('canvas');terrU.width=W*16;terrU.height=IH*16;const g=terrU.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#08070a';g.fillRect(0,0,W*16,IH*16);
  const hn=(a,b)=>{let h=(a*374761393+b*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
  for(const c of ZC){const r=c.rm,P=UPAL[c.id]||UPAL.caverna,dun=c.t==='dungeon',ox=r.x0*16,oy=(r.y0-H)*16,rw=r.w*16,rh=r.h*16;
    for(let ty=0;ty<r.h;ty++)for(let tx=0;tx<r.w;tx++){const x=ox+tx*16,y=oy+ty*16,n=hn(tx+r.k*31,ty+7);
      if(ty<2||tx<1||tx>=r.w-1){g.fillStyle=P[3];g.fillRect(x,y,16,16);g.fillStyle=n<.5?P[2]:P[3];g.fillRect(x+1,y+1,14,6);continue}
      g.fillStyle=n<.33?P[0]:n<.8?P[1]:P[2];g.fillRect(x,y,16,16);
      if(dun){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x,y+15,16,1);g.fillRect(x+((ty%2)?8:0),y,1,16);if(n>.9){g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+3,y+3,9,9)}}
      else{for(let i=0;i<4;i++){const px=hn(tx*7+i,ty*3+r.k)*14|0,py=hn(tx*5+i,ty*11+r.k)*14|0;g.fillStyle=hn(i,tx+ty)<.5?'rgba(0,0,0,.18)':'rgba(255,255,255,.07)';g.fillRect(x+px,y+py,2,2)}}}
    // sombra nas bordas
    const gr=g.createLinearGradient(0,oy+32,0,oy+68);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(ox+16,oy+32,rw-32,36);
    // tema por sala
    if(c.id==='forja'||c.id==='covil'){for(let i=0;i<5;i++){const lx=ox+(3+hn(i,r.k)*16|0)*16,ly=oy+(4+hn(i,9)*7|0)*16,lw=(2+hn(i,3)*2|0)*16;g.fillStyle='#1a0a05';g.fillRect(lx-2,ly-2,lw+4,36);g.fillStyle='#ff5a14';g.fillRect(lx,ly,lw,32);g.fillStyle='#ffb347';g.fillRect(lx+3,ly+4,lw-8,10)}}
    if(c.id==='geleira'){for(let i=0;i<9;i++){const cx=ox+(2+hn(i,4)*19|0)*16+8,cy=oy+(3+hn(i,8)*9|0)*16+8;g.fillStyle='#d8f2ff';g.beginPath();g.moveTo(cx,cy-14);g.lineTo(cx+6,cy+6);g.lineTo(cx-6,cy+6);g.fill();g.fillStyle='#7fb8e0';g.beginPath();g.moveTo(cx,cy-14);g.lineTo(cx+6,cy+6);g.lineTo(cx,cy+6);g.fill()}}
    if(c.id==='ninho'||c.id==='gruta'){for(let i=0;i<5;i++){const lx=ox+(3+hn(i,r.k)*17|0)*16,ly=oy+(5+hn(i,9)*7|0)*16;g.fillStyle=c.id==='ninho'?'#2e4a28':'#14323a';g.beginPath();g.ellipse(lx+16,ly+8,28,12,0,0,7);g.fill();g.fillStyle=c.id==='ninho'?'#4a7a3a':'#2aa6a0';g.beginPath();g.ellipse(lx+16,ly+6,22,8,0,0,7);g.fill()}}
    // pilares e tochas
    for(const px of [3,19])for(const py of [5,9]){const x=ox+px*16,y=oy+py*16;g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x-1,y+22,20,6);g.fillStyle=dun?'#7d808c':'#6f6252';g.fillRect(x,y-8,16,30);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(x+2,y-8,3,30);g.fillStyle=P[3];g.fillRect(x+13,y-8,3,30);g.fillStyle=dun?'#9a9db0':'#857660';g.fillRect(x-2,y-10,20,4)}
    for(const tx of [2,8,15,21]){const x=ox+tx*16+8,y=oy+26;g.fillStyle='#4a2f1a';g.fillRect(x-2,y,4,9);const gl=g.createRadialGradient(x,y-2,0,x,y-2,60);gl.addColorStop(0,P[4]+'88');gl.addColorStop(1,P[4]+'00');g.fillStyle=gl;g.fillRect(x-60,y-62,120,124);g.fillStyle=P[4];g.fillRect(x-3,y-7,6,8);g.fillStyle='#fff3c0';g.fillRect(x-1,y-4,2,4)}
    // tablado do chefe
    {const x=ox+rw/2-40,y=oy+26;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-4,y+44,88,8);g.fillStyle=P[2];g.fillRect(x,y+4,80,40);g.fillStyle=P[1];g.fillRect(x+4,y+8,72,32);g.strokeStyle=P[4];g.lineWidth=2;g.strokeRect(x+6,y+10,68,28)}
    // escada de saída
    {const x=ox+rw/2-24,y=oy+rh-22;for(let i=0;i<4;i++){g.fillStyle=['#e8e0c8','#c8c0a8','#a8a088','#887f68'][i];g.fillRect(x+i*3,y+i*5,48-i*6,5)}g.fillStyle='#0a0a0a';g.fillRect(x+6,y+22,36,4)}
    // ossos / detalhes
    for(let i=0;i<7;i++){const x=ox+(2+hn(i,r.k)*19|0)*16+hn(i,5)*10,y=oy+(4+hn(i,2)*9|0)*16+hn(i,6)*10;g.fillStyle=dun?'#cfc8b4':'#8a7c66';g.fillRect(x,y,5,2);g.fillRect(x+2,y-2,2,6)}
    g.strokeStyle='#050407';g.lineWidth=4;g.strokeRect(ox+2,oy+2,rw-4,rh-4)}
}
function syncCam(){$('zf').setAttribute('aria-pressed',!follow);$('zf').textContent=follow?'Visão geral':'Seguir ação'}
$('snd').textContent=SND.mute?'🔇':'🔊';$('snd').onclick=()=>{$('snd').textContent=SND.toggle()?'🔇':'🔊'};$('zf').onclick=()=>{follow=!follow;syncCam()};$('zp').onclick=()=>{ZT=Math.min(4.5,ZT*1.25);follow=true;syncCam()};$('zm').onclick=()=>{ZT=Math.max(1.2,ZT/1.25)};
$('panel').addEventListener('pointerdown',ev=>{
  const a=ev.target.closest('.act'),s=ev.target.closest('[data-sel]'),rc=ev.target.closest('#recruit');
  const itc=ev.target.closest('[data-it]');
  if(itc){const nv=ISL()===itc.dataset.it?'':itc.dataset.it;ISELS=sel;ISEL=nv;panel(true)}else if(ev.target.closest('#memall')){MEMALL=true;panel(true)}else if(a){god(a.dataset.a,sel);panel(true);header()}
  else if(s){sel=+s.dataset.sel;setTab('ficha');openSide(true)}
  else if(rc){recruit();panel(true);header()}});
$('tabs').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b){const sd=document.querySelector('.side');const was=sd.classList.contains('open')&&b.dataset.tab===tab;setTab(b.dataset.tab);openSide(!was)}});
document.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{speed=+b.dataset.sp;document.querySelectorAll('[data-sp]').forEach(o=>o.setAttribute('aria-pressed',o===b))});
let rt=0;$('reset').onclick=()=>{const b=$('reset');if(rt){clearTimeout(rt);rt=0;b.textContent='Novo reino';fresh();save();setTab('diario')}else{b.textContent='Apagar tudo? Toque de novo';rt=setTimeout(()=>{rt=0;b.textContent='Novo reino'},3000)}};
let MEMALL=false,SAVED=null;
const idb=()=>new Promise((res,rej)=>{try{const r=indexedDB.open('cronicas-do-reino',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});
async function idbGet(k){try{const d=await idb();return await new Promise((res,rej)=>{const q=d.transaction('s').objectStore('s').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>rej(q.error)})}catch(e){return null}}
async function idbPut(k,v){try{const d=await idb();await new Promise((res,rej)=>{const t=d.transaction('s','readwrite');t.objectStore('s').put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error)})}catch(e){throw e}}
let saving=false;
function save(){if(saving)return;saving=true;let j;try{S.savedAt=Date.now();j=JSON.stringify(S)}catch(e){saving=false;return}
  idbPut(KEY,j).catch(()=>{try{localStorage.setItem(KEY,j)}catch(e){}}).finally(()=>{saving=false})}
function load(){try{const j=JSON.parse(SAVED||localStorage.getItem(KEY)||'null');if(j&&Array.isArray(j.heroes)&&Array.isArray(j.mon)&&j.heroes.length){S=j;if(!S.vill||!S.vill.length){idx();initVill()}else if(S.vill.length<VR.length){idx();initVill(S.vill.length)}idx();return true}}catch(e){}return false}
addEventListener('resize',resize);
window.__inOB=(x,y)=>inOB(x,y);window.__rpg={fxTex,IMGN:()=>Object.keys(IMG).filter(k=>/^[hmv]_/.test(k)).length,spawnDragon,ef,RAINY,get BUB(){return BUB},clr:()=>{BUB.length=0},PICK,equip,mkItem,S:()=>S,step,god,fresh,recruit,E,speed:v=>speed=v,select:id=>{sel=id}};
const jobs=[loadImg('town','assets/town.png'),loadImg('dungeon','assets/dungeon.png'),loadImg('fx','assets/fx.png')];
Promise.all(jobs).then(()=>idbGet(KEY)).then(v=>{SAVED=v}).then(()=>new Promise(r=>setTimeout(r,80))).then(()=>{try{buildTerrain();buildUnder();buildBlk();window.__ready=true;
if(!load())fresh();
applyOpt();const away=awaySim();
resize();try{if(!localStorage.getItem('cdr-tut')&&!away)setTimeout(()=>showTut(0),600)}catch(e){}if(away)setTimeout(()=>showAway(away),300);setTab('diario');document.getElementById('ld')?.remove()}catch(e){const l=document.getElementById('ld');if(l)l.textContent='Erro ao iniciar: '+e.message;throw e}
let fr=0,ACC=0;const SPM={1:.4,4:2,16:8};(function loop(){
  ACC+=SPM[speed]||speed;while(ACC>=1){step();ACC--}
  updEffects();if(FX.length>40)FX.splice(0,FX.length-40);for(const f of FX)f.ttl--;FX=FX.filter(f=>f.ttl>0);for(const b of BUB){if(b.w>0)b.w--;else b.ttl--}BUB=BUB.filter(b=>b.ttl>0);
  draw();if(++fr%10===0){header();panel(false)}if(fr%300===0)save();requestAnimationFrame(loop)})();
});

document.addEventListener('click',ev=>{if(ev.target.id==='copystory'){const t=document.getElementById('storytxt').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{ev.target.textContent='Copiado!'}).catch(()=>{ev.target.textContent='Não foi possível copiar'})}if(ev.target.id==='expsave'){try{const b=new Blob([JSON.stringify(S)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='cronicas-do-reino-dia'+S.day+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}catch(e){alert('Não foi possível exportar.')}}});
document.addEventListener('change',ev=>{if(ev.target.id==='impsave'){const f=ev.target.files&&ev.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result);if(!j||!Array.isArray(j.heroes)||!Array.isArray(j.mon)||!j.heroes.length)throw 0;if(!confirm('Substituir o reino atual pelo save importado (dia '+(j.day||'?')+')?'))return;idbPut(KEY,r.result).catch(()=>{try{localStorage.setItem(KEY,r.result)}catch(e){}}).finally(()=>location.reload())}catch(e){alert('Arquivo de save inválido.')}};r.readAsText(f)}});

document.addEventListener('input',ev=>{if(ev.target.id==='dq'){DQ=ev.target.value;const q=DQ.toLowerCase(),f=DFG[DF];const ul=document.querySelector('#panel .log');if(!ul)return;ul.innerHTML=S.log.filter(l=>(!f||f(l))&&(!q||l.t.toLowerCase().includes(q))).slice(0,150).map(l=>`<li class="t-${l.c}"><span class="d">Dia ${l.d}</span>${esc(l.t)}</li>`).join('')||'<li class="sub">Nada encontrado.</li>'}});
document.addEventListener('click',ev=>{const op=ev.target.closest&&ev.target.closest('[data-opt]');if(op){const k=op.dataset.opt;if(k==='tut'){showTut(0)}else{OPT[k]=!OPT[k];try{localStorage.setItem('cdr-opt',JSON.stringify(OPT))}catch(e){}applyOpt();panel(true)}}const d=ev.target.closest&&ev.target.closest('[data-df]');if(d){DF=d.dataset.df;panel(true)}const df=ev.target.closest&&ev.target.closest('[data-diff]');if(df){S.diff=+df.dataset.diff;save();panel(true)}});

/* ===== Extras v47: consumíveis, reputação, missões, duelos, filhos, compartilhar ===== */
const CONS={eli:['Elixir de força','🧪',60,'+20% de ataque por ~15 s contra chefes e monstros temidos.'],bom:['Bomba','💣',45,'Explode em área contra grupos de 3 ou mais monstros.'],fuga:['Pergaminho de fuga','📜',70,'Teleporta para a vila quando a vida está abaixo de 20% e não há poção.'],pgr:['Poção grande','⚗️',95,'Cura 80% da vida abaixo de 30% (nível 8+).'],ant:['Antídoto','🌿',35,'Protege da praga por todos os dias dela.']};
const repAdd=v=>{S.rep=cl((S.rep===undefined?20:S.rep)+v,0,100)};
function consBuy(h){h.cons=h.cons||{};const mk=1-.1*townLv('mercado'),rp=1-(S.rep===undefined?20:S.rep)/400;
  const want=[['ant',S.plague&&S.plague>S.day&&h.immune!==S.plague?1:0],['pgr',h.lvl>=8?1:0],['fuga',h.lvl>=4?1:0],['eli',h.lvl>=6?1:0],['bom',h.lvl>=3?2:0]];
  for(const[k,cap]of want){const pr=Math.round(CONS[k][2]*(1+h.lvl*.04)*mk*rp);if(k==='ant'&&cap){if((h.gold||0)>=pr){h.gold-=pr;h.spent=(h.spent||0)+pr;h.immune=S.plague;mem(h,'Tomou um antídoto contra a praga.')}continue}
    while((h.cons[k]||0)<cap&&(h.gold||0)>=pr+40){h.gold-=pr;h.spent=(h.spent||0)+pr;h.cons[k]=(h.cons[k]||0)+1;mem(h,`Comprou ${CONS[k][0].toLowerCase()} no mercado.`)}}}
function useCons(h,t){const c=h.cons;if(!c)return false;const mx=heroMax(h);
  if(c.fuga>0&&h.hp<mx*.2&&!(h.pot>0)&&!(c.pgr>0)){c.fuga--;ef('ring',h.x,h.y,'#c9b8ff',{max:30,r:2});h.z=0;h.x=VIL.x+rnd(-2,2);h.y=VIL.y+rnd(-2,2);h.state='rest';h.tgt=0;ef('ring',h.x,h.y,'#c9b8ff',{max:30,r:2});FX.push({x:h.x,y:h.y-2.4,t:'Fuga!',ttl:50,c:'#c9b8ff'});mem(h,'Usou um pergaminho de fuga e voltou à vila com vida.');S.escapes=(S.escapes||0)+1;return true}
  if(c.pgr>0&&h.hp<mx*.3){c.pgr--;h.hp=Math.min(mx,h.hp+mx*.8);FX.push({x:h.x,y:h.y-2.4,t:'Poção grande! +'+Math.round(mx*.8),ttl:50,c:'#ff6ad0'});ef('heal',h.x,h.y,'#ff6ad0',{max:30});S.potUse=(S.potUse||0)+1}
  if(t&&t.k==='m'){if(c.eli>0&&!(h.elx>S.tick)&&(t.boss||t.title||t.wb)){c.eli--;h.elx=S.tick+900;ef('ring',h.x,h.y,'#ffb347',{max:30,r:2});FX.push({x:h.x,y:h.y-2.4,t:'Elixir!',ttl:40,c:'#ffb347'})}
    if(c.bom>0){const g=near(t.x,t.y,2.6).filter(m=>(m.z||0)===(h.z||0));if(g.length>=3){c.bom--;ef('ring',t.x,t.y,'#ff8a3a',{max:24,r:2.6});burst(t.x,t.y-1,'#ff8a3a',30,.2,.08);SHAKE=Math.max(SHAKE,6);for(const m of g.slice(0,6)){hit(h,m);hit(h,m)}S.bombs=(S.bombs||0)+1}}}
  return false}
const QK=['goblin','lobo','orc','esqueleto','zumbi','lagarto','bandido'];
function questKill(m,h){const q=S.quest;if(!q||m.boss||m.wb||m.kind!==q.k)return;q.n++;if(q.n>=q.need){h.gold=(h.gold||0)+q.rew;repAdd(2);S.questsDone=(S.questsDone||0)+1;chron('vitoria',`Missão da vila cumprida: ${q.need} ${kn(q.k)}s derrotados. ${h.name} deu o golpe final e recebeu ${q.rew} de ouro. A reputação do reino sobe.`);S.quest=null}}
function villageVisit(h){const pc=()=>Math.round((50+h.lvl*2)*(1-.1*townLv('mercado')));while((h.pot||0)<2&&(h.gold||0)>=pc()){const c=pc();h.gold-=c;h.spent=(h.spent||0)+c;h.pot=(h.pot||0)+1;mem(h,'Comprou uma poção de cura no mercado.')}
  shopBuy(h);consBuy(h);forgeUp(h);const keep=120+h.lvl*15,ex=(h.gold||0)-keep;if(ex>40){const d=Math.round(ex*.6);h.gold-=d;S.cofre=(S.cofre||0)+d;S.donated=(S.donated||0)+d}}
function abyssTick(){const c=campZ('abismo');if(!c)return;const A=S.abyss=S.abyss||{floor:0,wait:0,clears:0,best:0};const al=S.mon.filter(m=>m.alive&&m.camp==='abismo');if(al.length)return;
  if(A.floor===0){if(S.day<A.wait||S.day<12)return;A.floor=1}else if(A.floor<=3){A.floor++}
  if(A.floor>3){A.floor=0;A.wait=S.day+6;return}
  const f=A.floor,base=c.lv+Math.min(8,Math.floor(S.day/15));c.guard=1;const lv0=c.lv;c.lv=base+f*2;
  if(f<3){const n=3+f;for(let i=0;i<n;i++)spawnMon(c,false)}else{c.guard=0;const b=spawnMon(c,true);b.name='Malgrath, Senhor do Abismo';b.abyss=1;b.lvl+=4;b.hp=monMax(b)}
  c.guard=0;c.lv=lv0;A.best=Math.max(A.best,f);
  chron('evento',f===1?'Os portões do Abismo Esquecido se abrem. Três andares de horrores aguardam quem ousar descer.':f===2?'O segundo andar do Abismo desperta: criaturas mais fortes surgem das trevas.':'No fundo do Abismo, Malgrath, o Senhor do Abismo, ergue-se em seu trono. É o último andar.');
  S.mon.filter(m=>m.camp==='abismo'&&m.alive).forEach(m=>{if(!m.abyss)m.fl=f});ef('ring',c.x,c.y,'#a040ff',{max:50,r:5})}
function abyssWin(m,h){const A=S.abyss;A.clears=(A.clears||0)+1;A.floor=0;A.wait=S.day+6;repAdd(5);const ps=S.heroes.filter(o=>o.alive&&dist(o,m)<12);for(const o of ps){const it=mkItem(pick(['w','a','h','b','r']),Math.min(9,6+(R()<.4?1:0)),o.cls,'o Abismo');it.set='Tesouro do Abismo';it.n=itemName(it);if(!equip(o,it,'Saqueou do Abismo:'))o.gold=(o.gold||0)+it.p*60;hallAdd(o,'venceu o Abismo Esquecido')}chron('vitoria',`${h.name} desferiu o golpe final em Malgrath, Senhor do Abismo${ps.length>1?', com '+ps.filter(o=>o!==h).map(o=>o.name).join(' e '):''}. O Abismo Esquecido foi conquistado pela ${A.clears}ª vez; os portões se fecham por 6 dias.`);SHAKE=Math.max(SHAKE,16);ef('flash',0,0,'#c080ff',{max:12})}
function extrasDaily(){
  if(S.rep===undefined)S.rep=20;
  const hs=S.heroes.filter(h=>h.alive&&!h.retired);
  for(const h of hs){const ex=(h.gold||0)-(400+h.lvl*30);if(ex>0){const t=Math.round(ex*.12);h.gold-=t;S.cofre=(S.cofre||0)+t;S.taxed=(S.taxed||0)+t}}
  if(S.quest&&S.day>S.quest.exp){chron('evento',`A missão da vila expirou: faltaram ${S.quest.need-S.quest.n} ${kn(S.quest.k)}s. A reputação cai um pouco.`);repAdd(-1);S.quest=null}
  if(!S.quest&&S.day>=3){const ks=[...new Set(S.mon.filter(m=>m.alive&&!m.boss&&!m.wb&&!m.z&&MK[m.kind]).map(m=>m.kind))];const k=ks.length?pick(ks):pick(QK);if(MK[k]){const need=4+(R()*4|0);S.quest={k,need,n:0,exp:S.day+7,rew:Math.round(40+S.day*1.5+need*6)};chron('evento',`Cartaz na vila: derrotar ${need} ${kn(k)}s em 7 dias. Recompensa: ${S.quest.rew} de ouro.`)}}
  const cap=Math.min(7,3+Math.floor(S.day/12));if(S.rep>=40&&hs.length<cap&&R()<.15)recruit();
  if(!(S.hist2=S.hist2||[]).length||S.hist2[S.hist2.length-1].d!==S.day){S.hist2.push({d:S.day,rep:Math.round(S.rep),gold:Math.round(hs.reduce((a,h)=>a+(h.gold||0),0)),pop:hs.length});if(S.hist2.length>300)S.hist2.shift()}
  for(const a of hs)if(a.rival&&a.id<a.rival){const b=E(a.rival);if(b&&b.alive&&inVil(a)&&inVil(b)&&a.state!=='fight'&&b.state!=='fight'&&R()<.35){const sa=heroAtk(a)*heroMax(a),sb=heroAtk(b)*heroMax(b)*(.85+R()*.3),w=sa*(.85+R()*.3)>=sb?a:b,l=w===a?b:a;w.xp+=8*l.lvl;w.hp=Math.max(w.hp,heroMax(w)*.5);l.hp=Math.max(1,heroMax(l)*.4);S.duels=(S.duels||0)+1;mem(w,`Venci ${l.name} num duelo na praça.`);mem(l,`Perdi um duelo para ${w.name}.`);chron('vinganca',`${a.name} e ${b.name} se enfrentaram num duelo na praça. ${w.name} venceu.`);if(R()<.25){a.rival=b.rival=0;bond(a,b,4);bond(b,a,4);chron('amizade',`Depois do duelo, ${a.name} e ${b.name} fizeram as pazes.`)}levelCheck(w)}}
  if(hs.length<cap+1)for(const a of hs)if(a.spouse&&a.id<a.spouse){const b=E(a.spouse);if(b&&b.alive&&inVil(a)&&inVil(b)&&S.day-(a.kid||-99)>=14&&R()<.12){a.kid=b.kid=S.day;recruit(true);const c=S.heroes[S.heroes.length-1];c.cls=pick([a.cls,b.cls]);c.parents=[a.id,b.id];c.age0=16;c.name=c.name.split(' ')[0];const tk=Object.keys(Object.assign({},a.tal,b.tal));if(tk.length){const k=pick(tk);c.tal={[k]:1}}c.hp=heroMax(c);c.mem=[];mem(c,`Nasci na vila, filho de ${a.name} e ${b.name}.`);mem(a,`Nasceu nosso filho ${c.name}.`);mem(b,`Nasceu nosso filho ${c.name}.`);chron('chegada',`${a.name} e ${b.name} tiveram um filho: ${c.name} (${CLSN[c.cls].toLowerCase()}), que já nasce com herança de talento.`);ef('ring',VIL.x,VIL.y,'#ff9ad0',{max:60,r:6})}}}
function extrasHtml(){const rep=Math.round(S.rep===undefined?20:S.rep),q=S.quest,H2=S.hist2||[];
  const profx=(S.prof&&S.prof.forja)||0;
  return`<h3>Reino e comércio</h3><div class="itemdesc"><small>Reputação do reino: <b style="color:var(--gold)">${rep}/100</b> — a partir de 40 mais forasteiros chegam à taverna, e o mercador cobra até 25% menos. Sobe com chefes, missões e títulos; cai com mortes.</small><div class="pb" style="height:6px;background:#0006;border-radius:3px;margin:5px 0"><i style="display:block;height:6px;width:${rep}%;background:linear-gradient(90deg,#c8902a,#f2d27a);border-radius:3px"></i></div>
  <small>Abismo Esquecido: ${S.abyss&&S.abyss.floor?'andar '+S.abyss.floor+' de 3 em andamento':'portões fechados'} · conquistado ${S.abyss?S.abyss.clears||0:0}×. Três andares com monstros cada vez mais fortes e um chefe final.</small><br><small>Ferreiro: nível <b>${profLv()}</b>/10 (${profx} de experiência; cada nível reduz 2% do custo de reforço). Sucata acumulada: ${S.scrap||0}. Duelos: ${S.duels||0} · missões cumpridas: ${S.questsDone||0} · fugas: ${S.escapes||0} · bombas: ${S.bombs||0}.</small></div>
  <div class="itemdesc"><b>Cartaz da vila</b><small>${q?`derrotar ${q.need} ${esc(kn(q.k))}s (${q.n}/${q.need}) até o dia ${q.exp} · ${q.rew} de ouro`:'nenhuma missão no momento'}</small></div>
  <div class="itemdesc"><b>Consumíveis do mercado</b><small>${Object.keys(CONS).map(k=>CONS[k][1]+' <b>'+CONS[k][0]+'</b>: '+CONS[k][3]).join('<br>')}</small></div>
  ${H2.length>2?`<div class="itemdesc"><small>Reputação (dourado), população (azul) e ouro total dos heróis (verde) · dia ${H2[0].d} a ${H2[H2.length-1].d}</small>${spark(H2.map(x=>x.rep),'#e8b64a',300,40,100)}${spark(H2.map(x=>x.pop),'#7aa8ff',300,40)}${spark(H2.map(x=>x.gold),'#7ddc8f',300,40)}</div>`:''}
  <p class="sub"><button id="sharechron">Compartilhar crônica (imagem)</button></p>`}
function shareChron(){const L=(S.log||[]).slice(0,22).filter(l=>l.c!=='x'),W2=900,LH=26,Hh=120+L.length*LH+40,cv2=document.createElement('canvas');cv2.width=W2;cv2.height=Hh;const x=cv2.getContext('2d');x.fillStyle='#1a1610';x.fillRect(0,0,W2,Hh);x.fillStyle='#e8b64a';x.font='bold 30px serif';x.fillText('Crônicas do Reino',30,50);x.fillStyle='#b3a58b';x.font='16px sans-serif';x.fillText(`Dia ${S.day} · ${S.heroes.filter(h=>h.alive).length} heróis vivos · ${S.graves.length} túmulos · reputação ${Math.round(S.rep||0)}`,30,80);x.font='15px sans-serif';let y=120;for(const l of L){x.fillStyle='#e8b64a';x.fillText('Dia '+l.d,30,y);x.fillStyle='#e8e0cc';let t=l.t;if(t.length>92)t=t.slice(0,89)+'…';x.fillText(t,110,y);y+=LH}
  cv2.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='cronica-'+S.day+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)})}
document.addEventListener('click',ev=>{if(ev.target&&ev.target.id==='sharechron')shareChron()});
}
