"""Monta narracao (voz aprovada), efeitos, legenda e tempos de um episodio.
Uso: python ep_audio.py roteiro.md pasta "sfx;sfx;..." (um grupo por cena: nome@segundos,...)"""
import asyncio,json,re,subprocess,sys,wave,os
import numpy as np, edge_tts, edge_tts.communicate as C
if os.path.exists('/root/.ccr/ca-bundle.crt'): C.SSL_CTX.load_verify_locations('/root/.ccr/ca-bundle.crt')
SR=24000
roteiro,dirr,marcas=sys.argv[1:4]; os.makedirs(dirr,exist_ok=True)
linhas=[l.split('|') for l in open(roteiro) if re.match(r'\| \d',l) and len(l.split('|'))>=6]
col=4 if 'Tempo' in open(roteiro).read() else 3
# roteiro com coluna "Quem": cada linha tem um falante, com voz propria e cortes rapidos
elenco='| Quem |' in open(roteiro).read()
quem_=[c[2].strip() for c in linhas] if elenco else []
if elenco: col=3
_V=dict(antonio='pt-BR-AntonioNeural',francisca='pt-BR-FranciscaNeural',thalita='pt-BR-ThalitaMultilingualNeural',andrew='en-US-AndrewMultilingualNeural',
  brian='en-US-BrianMultilingualNeural',william='en-AU-WilliamMultilingualNeural',ava='en-US-AvaMultilingualNeural',emma='en-US-EmmaMultilingualNeural')
VOZES={q:(_V[v],'+0%','+0Hz') for q,v in dict(narrador='antonio',alcides='andrew',seguranca='william',jefferson='william',mae='francisca',capivara='francisca',
  primo='brian',ex='thalita',gerente='william',velha='francisca',motoboy='brian',palhaco='william',noiva='thalita',pirata='william',surfista='brian',et='ava',galinha='thalita',coruja='francisca',todos='antonio').items()}
falas=[c[col].strip() for c in linhas]
async def falar_(txt,dst,voz='pt-BR-AntonioNeural',rate='+0%',pitch='+0Hz'):
    pal=[]
    with open(dst,'wb') as f:
        async for ch in edge_tts.Communicate(txt,voz,rate=rate,pitch=pitch,boundary='WordBoundary').stream():
            if ch['type']=='audio': f.write(ch['data'])
            elif ch['type']=='WordBoundary': pal.append((ch['offset']/1e7,(ch['offset']+ch['duration'])/1e7,ch['text']))
    return pal
async def falar(*a,**k):  # o servico as vezes derruba a conexao: tenta de novo
    for n in range(4):
        try: return await falar_(*a,**k)
        except edge_tts.exceptions.EdgeTTSException:
            if n==3: raise
            await asyncio.sleep(3*(n+1))
def ler(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.int16).astype(float)/32768
rng=np.random.default_rng(5)
def tt(d): return np.arange(int(d*SR))/SR
def media(r,k): c=np.cumsum(np.insert(r,0,0)); o=(c[k:]-c[:-k])/k; return np.concatenate([o,np.zeros(k-1)])
def boom(): u=tt(.9); return np.sin(2*np.pi*np.cumsum(90*np.exp(-u*3)+30)/SR)*np.exp(-u*4)*.22
def tic():
    a=np.zeros(int(1.6*SR))
    for i in range(6): u=tt(.03); j=int(i*.27*SR); a[j:j+len(u)]+=np.sin(2*np.pi*(1800 if i%2 else 1300)*u)*np.exp(-u*160)*.2
    return a
def coro(): u=tt(2.2); return sum(np.sin(2*np.pi*f*u+np.sin(u*5)) for f in (98,103.8,146.8))*.04*np.sin(np.pi*u/2.2)
def brilho(): u=tt(1.0); return sum(np.sin(2*np.pi*f*u)*np.exp(-u*(3+i)) for i,f in enumerate((1568,2093,2637)))*.04
def rosnado(): u=tt(1.0); r=media(rng.standard_normal(len(u)),60); return (r*4+((u*62)%1-.5)*.5)*np.sin(np.pi*u/1.0)*(.6+.4*np.sin(u*90))*.22
def arrulho():
    u=tt(1.1); f=420+90*np.sin(u*6); return np.sin(2*np.pi*np.cumsum(f)/SR)*(.5+.5*np.sin(u*75))*np.sin(np.pi*u/1.1)*.14
def bicada():
    a=np.zeros(int(.9*SR))
    for i in range(4): u=tt(.05); j=int(i*.2*SR); a[j:j+len(u)]+=rng.standard_normal(len(u))*np.exp(-u*120)*.25
    return a
def batidas():
    a=np.zeros(int(1.8*SR))
    for i in range(3): u=tt(.3); j=int(i*.55*SR); a[j:j+len(u)]+=np.sin(2*np.pi*65*u)*np.exp(-u*16)*.45
    return a
def passos():
    a=np.zeros(int(2.4*SR))
    for i in range(10): u=tt(.08); j=int(i*.22*SR); a[j:j+len(u)]+=media(rng.standard_normal(len(u)),8)*np.exp(-u*50)*.6
    return a
def prato():
    u=tt(1.0); r=rng.standard_normal(len(u)); r=r-media(r,6)[:len(u)]; a=r*np.exp(-u*9)*.22
    for f in (2300,3100,4400): a=a+np.sin(2*np.pi*f*u)*np.exp(-u*12)*.05
    return a
def vaia(): u=tt(1.8); return media(rng.standard_normal(len(u)),14)*np.sin(np.pi*u/1.8)*(1+.3*np.sin(u*20))*.22
def fogos():
    a=np.zeros(int(2.2*SR))
    for i in range(4): u=tt(.5); j=int(i*.42*SR); a[j:j+len(u)]+=media(rng.standard_normal(len(u)),5)*np.exp(-u*9)*.25
    return a
def rebobina(): return fogos()[::-1]
def caixaR(): u=tt(.7); return (np.sin(2*np.pi*1245*u)+np.sin(2*np.pi*1660*u))*np.exp(-u*7)*.07
def subida(): u=tt(2.2); return np.sin(2*np.pi*np.cumsum(80+120*u)/SR)*(u/2.2)**2*.12
def asas():
    u=tt(1.4); return media(rng.standard_normal(len(u)),10)*(np.sin(2*np.pi*11*u)>0)*np.exp(-u*2)*.35
def risada():
    a=np.zeros(int(1.5*SR))
    for i in range(6): u=tt(.14); j=int(i*.2*SR); f=170-i*9; a[j:j+len(u)]+=(((u*f)%1)-.5)*np.sin(np.pi*u/.14)*.2
    return media(a,6)
SFX=dict(boom=boom,tic=tic,coro=coro,brilho=brilho,rosnado=rosnado,arrulho=arrulho,bicada=bicada,batidas=batidas,passos=passos,vaia=vaia,fogos=fogos,rebobina=rebobina,caixa=caixaR,subida=subida,asas=asas,risada=risada,prato=prato)
aqui=os.path.dirname(os.path.abspath(__file__))
dial=json.load(open(sys.argv[4])) if len(sys.argv)>4 else []
timbre=json.load(open(os.path.join(aqui,'vozes.json'))) if dial else {}
t=.3; cenas=[]; vozes=[]; legendas=[]; ditas=[]; ditos=[]
for i,txt in enumerate(falas):
    # VOZDIR: falas ja gravadas por outro gerador ({i}.wav + {i}.json com os tempos das palavras)
    pronto=os.path.join(os.environ.get('VOZDIR','/nao'),f'{i}.wav')
    if os.path.exists(pronto): a=ler(pronto); pal=json.load(open(pronto[:-3]+'json'))
    else: pal=asyncio.run(falar(txt,f'{dirr}/f{i}.mp3',*(VOZES[quem_[i]] if elenco else ()))); a=ler(f'{dirr}/f{i}.mp3')
    if elenco:  # tira o silencio das pontas para a fala entrar seca
        u_=np.where(np.abs(a)>.01)[0]; c0=max(0,u_[0]-240); a=a[c0:u_[-1]+720]; pal=[(max(0,p[0]-c0/SR),max(0,p[1]-c0/SR),p[2]) for p in pal]
        if quem_[i]=='todos' and not os.path.exists(pronto):
            for n_,v_ in enumerate(('velha','palhaco','pirata','noiva','motoboy')):
                try: asyncio.run(falar(txt,f'{dirr}/c{i}_{n_}.mp3',*VOZES[v_]))
                except edge_tts.exceptions.EdgeTTSException: print('coro sem',v_); continue
                b_=ler(f'{dirr}/c{i}_{n_}.mp3'); u2=np.where(np.abs(b_)>.01)[0]; b_=b_[max(0,u2[0]-600):u2[-1]+1800]
                vozes.append((t+.012*n_,b_*.2))
                if len(b_)>len(a): a=np.pad(a,(0,len(b_)-len(a)))
        if quem_[i]!='narrador': ditas.append([round(t,3),round(t+len(a)/SR,3),quem_[i]])
    vozes.append((t,a)); fim=t+len(a)/SR
    # legendas em grupos de ate 3 palavras, no tempo real da fala
    orig=txt.split()
    tempos=[pal[min(len(pal)-1,round(k*len(pal)/len(orig)))][0] for k in range(len(orig))]
    k=0
    while k<len(orig):
        g=[orig[k]]
        while len(g)<3 and k+len(g)<len(orig) and not re.search(r'[.!?:,]$',g[-1]) and len(' '.join(g+[orig[k+len(g)]]))<=18: g.append(orig[k+len(g)])
        a0=t+tempos[k]; k+=len(g); a1=t+(tempos[k] if k<len(orig) else len(a)/SR)
        c_={'aluno':'{\\c&H00FFD060&}','ladrao':'{\\c&H00FFC070&}','geladeira':'{\\c&H00FFE8A0&}','cachorro':'{\\c&H0060B0FF&}','jessica':'{\\c&H00FFA0E0&}','suspeito':'{\\c&H0040D0FF&}','alcides':'{\\c&H0040D0FF&}','capivara':'{\\c&H0080B0FF&}','jefferson':'{\\c&H0070E080&}','seguranca':'{\\c&H0070E080&}','mae':'{\\c&H00C090FF&}'}.get(quem_[i],'') if elenco else ''
        legendas.append((a0,a1,c_+' '.join(g).upper()))
    extra=3.0 if 'batidas' in marcas.split(';')[i] else 0
    if os.environ.get('PAUSAS'): extra=float(os.environ['PAUSAS'].split(',')[i])
    ini_cena=t-(.04 if elenco else .15) if i else 0
    for j,(quem,fala) in enumerate(dial[i] if i<len(dial) else []):
        fim+=.25; voz_,rate,pitch=timbre[quem]
        asyncio.run(falar(fala,f'{dirr}/d{i}_{j}.mp3',voz_,rate,pitch)); b=ler(f'{dirr}/d{i}_{j}.mp3')
        usados=np.where(np.abs(b)>.01)[0]; b=b[max(0,usados[0]-600):usados[-1]+1800]
        vozes.append((fim,b)); dur=len(b)/SR; ditas.append([round(fim,3),round(fim+dur,3),quem]); ditos.append((fim,fim+dur,quem,fala.upper())); fim+=dur
    if elenco: cenas.append([ini_cena,fim+.02+extra]); t=fim+.05+extra
    else: cenas.append([ini_cena,fim+.65+extra]); t=fim+.8+extra
fim=cenas[-1][1]+.6; cenas[-1][1]=fim; n=int(fim*SR)
voz=np.zeros(n); sfx=np.zeros(n)
for ini,a in vozes: i=int(ini*SR); voz[i:i+len(a)]+=a[:n-i]
for i,grupo in enumerate(marcas.split(';')):
    for m in filter(None,grupo.split(',')):
        nome,off=m.split('@'); s=SFX[nome](); j=int((cenas[i][0]+float(off))*SR); sfx[j:j+len(s)]+=s[:max(0,n-j)]
x=np.arange(n)/SR
musica=(np.sin(2*np.pi*55*x)+np.sin(2*np.pi*58.3*x)+.6*np.sin(2*np.pi*77.8*x))*.012*(.7+.3*np.sin(x*.7))
if os.environ.get('MUSICA')=='caixinha':
    # caixinha de musica em tom menor que para de repente na cena indicada e volta grave no fim
    musica=np.zeros(n); corte=cenas[int(os.environ.get('CORTE','3'))][0]
    def nota(ini,f,dur,vol):
        u=tt(dur); s=(np.sin(2*np.pi*f*u)+.35*np.sin(4*np.pi*f*u)+.12*np.sin(2*np.pi*5.4*f*u))*np.exp(-u*2.6)*np.minimum(1,u*200)*vol
        j=int(ini*SR); musica[j:j+len(s)]+=s[:max(0,n-j)]
    mel=[440,523.3,659.3,523.3,493.9,587.3,698.5,587.3,440,523.3,659.3,880,830.6,659.3,493.9,415.3]
    k=0; q=.6
    while q<corte-.2: nota(q,mel[k%16],1.6,.05); nota(q,mel[k%16]/4,1.6,.025) if k%4==0 else None; k+=1; q+=.46
    musica[int(corte*SR):]=0
    for q,f in ((cenas[-1][0]+1.7,220),(cenas[-1][0]+1.7,261.6),(cenas[-1][0]+1.7,329.6)): nota(q,f,3.0,.07)
if os.environ.get('MUSICA')=='alegre':
    # batida leve em tom maior; para na cena da surpresa e volta na seguinte
    musica=np.zeros(n); c_=int(os.environ.get('CORTE','5')); para=cenas[c_][0]; volta=cenas[c_+1][0] if c_+1<len(cenas) else fim
    def nota(ini,f,dur,vol,dec=7):
        u=tt(dur); s=(np.sin(2*np.pi*f*u)+.25*np.sin(4*np.pi*f*u))*np.exp(-u*dec)*np.minimum(1,u*300)*vol
        j=int(ini*SR); musica[j:j+len(s)]+=s[:max(0,n-j)]
    mel=[523.3,659.3,784,659.3,587.3,698.5,880,698.5,493.9,587.3,784,587.3,523.3,659.3,784,1046.5]
    baixo=[130.8,146.8,98,130.8]; k=0; q=.2
    while q<fim-.4:
        if not (para-.2<q<volta):
            nota(q,mel[k%16],.5,.032)
            if k%2==0: nota(q,baixo[(k//4)%4],.45,.055,9)
        k+=1; q+=.27
if os.environ.get('DANCA'):
    # batidao 130 bpm (tamborzao) a partir da cena indicada; silencio na cena anterior
    d_=int(os.environ['DANCA']); ini=cenas[d_][0]
    musica[int(cenas[d_-1][0]*SR):]=0
    baile=np.zeros(n); rng=np.random.default_rng(7); p16=60/130/4
    def poe(q,s):
        j=int(q*SR); m=max(0,min(len(s),n-j)); baile[j:j+m]+=s[:m]
    def serra(f,u,h=8): return sum(np.sin(2*np.pi*f*k*u)/k for k in range(1,h))
    u=tt(.3); bumbo=np.tanh(3*np.sin(2*np.pi*(52*u+95/30*(1-np.exp(-u*30)))))*np.exp(-u*11)*.42
    u=tt(.16); palma=rng.standard_normal(len(u))*(np.exp(-u*28)+.6*np.exp(-np.abs(u-.012)*300))*.13
    u=tt(.05); chim=np.diff(rng.standard_normal(len(u)+1))*np.exp(-u*80)*.06
    notas=[55,55,65.4,49]
    mel=[[880,0,880,0,1046.5,0,880,0,784,0,659.3,0,784,0,0,0],[880,880,0,1046.5,0,1318.5,0,1174.7,0,1046.5,0,880,784,0,659.3,0]]
    k=0; q=ini
    while q<fim-.15:
        s16=k%16; bar=k//16; raiz=notas[bar%4]
        if s16 in (0,3,6,10,12): poe(q,bumbo)
        if s16 in (4,12) or (bar%4==3 and s16 in (14,15)): poe(q,palma)
        if s16%2==0 or bar%2: poe(q,chim*(1.6 if s16%4==2 else 1))
        if s16 in (0,3,6,8,11,14):
            u=tt(.17); f=raiz*(2 if s16 in (6,14) else 1); poe(q,np.tanh(2*serra(f,u,6))*np.exp(-u*9)*.2)
        if s16 in (2,7,10):
            u=tt(.14); poe(q,sum(serra(raiz*m,u,5) for m in (4,4.76,6))*np.exp(-u*18)*.035)
        f=mel[(bar//2)%2][s16]
        if f:
            u=tt(.16); poe(q,np.tanh(3*np.sin(2*np.pi*f*u+.4*np.sin(2*np.pi*6*u)))*np.exp(-u*11)*np.minimum(1,u*400)*.11)
        if bar%4==3 and s16==8:
            u=tt(.45); poe(q,np.sin(2*np.pi*(900*u+1400*u*u))*np.minimum(1,u*40)*np.exp(-u*3)*.07)
        k+=1; q+=p16
    musica=musica+np.tanh(baile*1.3)*.95
env=np.sqrt(np.maximum(media(voz**2,1200)[:n],0)); duck=1-.55*np.clip(env*8,0,1)
mix=np.clip(voz*1.25+(musica+sfx)*duck,-.98,.98)
with wave.open(f'{dirr}/voz.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes())
boca=[round(float(min(1,np.sqrt((voz[int(q/15*SR):int((q+1)/15*SR)]**2).mean()+1e-12)*6)),2) for q in range(int(fim*15))]
json.dump({'t':cenas,'fim':fim,'boca':boca,'falas':ditas},open(f'{dirr}/tempos.json','w'))
def h(v): return '%d:%02d:%05.2f'%(0,int(v//60),v%60)
ass='[Script Info]\nPlayResX: 1080\nPlayResY: 1920\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV\nStyle: a,DejaVu Sans Mono,78,&H00FFFFFF,&H00000000,-1,1,9,3,8,40,40,150\n[Events]\nFormat: Start,End,Style,Text\n'
cor={'reflexo':'&H00FFE080&','vovo':'&H00E0A0FF&','careca':'&H0070E080&','cacheada':'&H00C080FF&','cida':'&H00FFD070&','executivo':'&H00FFA060&','jeff':'&H0060D0FF&','jovem':'&H006060FF&'}
ass+=''.join(f'Dialogue: {h(a)},{h(b)},a,{s}\n' for a,b,s in legendas)
ass+=''.join(f'Dialogue: {h(a)},{h(b)},a,{{\\c{cor[q]}}}{s}\n' for a,b,q,s in ditos)
open(f'{dirr}/l.ass','w').write(ass)
print('duracao',round(fim,1),'cenas',len(cenas),'pico',round(float(np.abs(mix).max()),2))
