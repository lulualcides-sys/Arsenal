import wave, json, subprocess, numpy as np
from piper import PiperVoice, SynthesisConfig
SR=22050; V="../vozes/pt_BR-%s-medium.onnx"
narr=PiperVoice.load(V%"cadu"); monstro=PiperVoice.load(V%"jeff")
def fala(voz,texto,**k):
    with wave.open("f.wav","wb") as w: voz.synthesize_wav(texto,w,syn_config=SynthesisConfig(**k))
    with wave.open("f.wav") as w: return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
# frases inteiras (entonacao natural); os tempos de cada legenda vem do reconhecimento de fala
from faster_whisper import WhisperModel
ouvido=WhisperModel('small',compute_type='int8')
def tratar(a,extra=""):
    with wave.open("t.wav","wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a,-1,1)*32767).astype(np.int16).tobytes())
    raw=subprocess.run(["ffmpeg","-v","error","-i","t.wav","-af",extra+"highpass=f=70,equalizer=f=180:t=q:w=1:g=2,equalizer=f=6500:t=q:w=1.5:g=-4,acompressor=threshold=0.2:ratio=2:attack=8:release=120,aecho=0.85:0.9:28:0.08","-f","s16le","-ac","1","-"],capture_output=True,check=True).stdout
    b=np.frombuffer(raw,np.int16).astype(float)/32768; return b/np.abs(b).max()*.82
def cortes(a,partes):
    if len(partes)==1: return [(0,len(a)/SR)]
    x=np.interp(np.arange(0,len(a),SR/16000),np.arange(len(a)),a).astype(np.float32)
    ws=[w for s in ouvido.transcribe(x,language='pt',word_timestamps=True)[0] for w in s.words]
    k=len(partes[0].split()); c=(ws[k-1].end+ws[k].start)/2 if len(ws)>k else len(a)/SR*len(partes[0])/sum(map(len,partes))
    return [(0,c),(c,len(a)/SR)]
narrador=PiperVoice.load("../pt_BR-faber-medium.onnx")
import sys
KOKORO=None
if 'kokoro' in sys.argv:
    from kokoro_onnx import Kokoro
    KOKORO=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
grupos=[("A",["O motorista do meu ônibus","não é gente."],.35),("A",["E todo mundo sabe."],.5),("A",["Ele só não pode descobrir","que a gente sabe."],.55),("A",["No farol, ele conta","os passageiros com a língua."],.9),("M",["Tá boa a viagem, meu filho?"],1.3)]
def nivel(a,db=-16):
    ativo=a[np.abs(a)>.02]; return np.clip(a*10**(db/20)/(np.sqrt((ativo**2).mean())+1e-9),-.95,.95)
def aparar(a):
    i=np.where(np.abs(a)>.008)[0]; return a[i[0]:i[-1]+1]
def narrar(txt):
    subprocess.run([sys.executable,'-I','voz.py',txt,'n.mp3'],check=True)
    raw=subprocess.run(['ffmpeg','-v','error','-i','n.mp3','-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return nivel(aparar(np.frombuffer(raw,np.int16).astype(float)/32768))
def resmungo():
    # fala de monstro sem palavras: um grunhido por silaba, subindo no fim (pergunta)
    r=np.random.default_rng(11); partes=[]
    for dur,f0,f1,form in [(.2,88,80,650),(.2,96,84,420),(.09,80,78,700),(.13,84,90,320),(.11,92,86,700),(.24,86,66,500),(.16,78,74,380),(.17,90,100,300),(.55,104,150,420)]:
        u=np.arange(int(dur*SR))/SR; f=np.linspace(f0,f1,len(u))*(1+.05*np.sin(2*np.pi*11*u))
        fase=np.cumsum(f)/SR; fonte=((fase%1)-.5)+.5*(((fase*.5)%1)-.5)+r.standard_normal(len(u))*.12
        esp=np.fft.rfft(fonte); hz=np.fft.rfftfreq(len(u),1/SR)
        esp*=np.exp(-((hz-form)/260)**2)+.6*np.exp(-((hz-form*2.3)/420)**2)+.35/(1+(hz/220)**2)
        a=np.fft.irfft(esp,len(u))*np.minimum(1,u/.025)*np.minimum(1,(dur-u)/.05)
        partes+=[a/(np.abs(a).max()+1e-9),np.zeros(int(.045*SR))]
    a=np.concatenate(partes); eco=np.zeros(len(a)+int(.2*SR)); eco[:len(a)]+=a; k=int(.07*SR); eco[k:k+len(a)]+=a*.25
    return nivel(eco,-14)
def ler(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.int16).astype(float)/32768
# os audios aprovados, sem nenhum tratamento
from faster_whisper import WhisperModel
nar,mot=ler('am2/narrador.mp3'),ler('am2/motorista.mp3')
r16=subprocess.run(['ffmpeg','-v','error','-i','am2/narrador.mp3','-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
W=[w for sg in WhisperModel('small',compute_type='int8').transcribe(np.frombuffer(r16,np.int16).astype(np.float32)/32768,language='pt',word_timestamps=True)[0] for w in sg.words]
frases=[f for q,ps,_ in grupos[:-1] for f in ps]
contas=[len(f.split()) for f in frases]; print('palavras',len(W),sum(contas))
tot=sum(contas); ini=[]; k=0
for c in contas: ini.append(W[round(k*len(W)/tot)].start); k+=c
ini.append(len(nar)/SR)
t=.35; pos=[]
for n_,f in enumerate(frases):
    a0=0 if n_==0 else ini[n_]-.04; a1=ini[n_+1]-.04 if n_<len(frases)-1 else len(nar)/SR
    pos.append((t+a0,t+a1,f,'A',nar[int(a0*SR):int(a1*SR)]))
t+=len(nar)/SR+.3
pos.append((t,t+len(mot)/SR,grupos[-1][1][0],'M',mot)); t+=len(mot)/SR+1.0
fim=t; n=int((fim+.3)*SR); voz=np.zeros(n)
for ini,_,_,_,a in pos: i=int(ini*SR); voz[i:i+len(a)]+=a[:n-i]
# emocao de cada trecho: (tremor 0..1, volume, altura)
EMO=[(0,1,1)]*8
assert len(pos)==len(EMO)
def reagir(a,tremor,vol,alt):
    n_=int(len(a)/alt); u=np.arange(n_)/SR
    onda=np.sin(2*np.pi*7.2*u+1.3*np.sin(2*np.pi*2.1*u))
    a=np.interp(np.arange(n_)*alt+onda*tremor*.0028*SR,np.arange(len(a)),a)   # voz tremida (altura)
    return np.clip(a*(1+onda*.32*tremor)*vol,-.97,.97)                         # voz tremida (forca)
pos=[(i0,i0+len(b)/SR,tx,q,b) for (i0,i1,tx,q,a),e in zip(pos,EMO) for b in [reagir(a,*e)]]
voz=np.zeros(n)
for ini,_,_,_,a in pos: i=int(ini*SR); voz[i:i+len(a)]+=a[:n-i]
T=[p[0] for p in pos]; x=np.arange(n)/SR; rng=np.random.default_rng(3)
def grave(sig,k): 
    c=np.cumsum(np.insert(sig,0,0)); out=(c[k:]-c[:-k])/k; return np.concatenate([out,np.zeros(n)])[:n]
# motor do onibus e musica de fundo
motor=(((x*47+.3*np.sin(x*7))%1)-.5)*.6+grave(rng.standard_normal(n),90)*3
motor=grave(motor,12)*.075*(1+.15*np.sin(x*9))
musica=(np.sin(2*np.pi*55*x)+np.sin(2*np.pi*58.3*x)+.6*np.sin(2*np.pi*77.8*x)+.25*np.sin(2*np.pi*440.5*x)*(np.sin(x*.9)**8))*.016*(0.7+.3*np.sin(x*.7))
sfx=np.zeros(n)
def poe(ini,s):
    i=int(ini*SR)
    if i<n: sfx[i:i+len(s)]+=s[:n-i]
def tt(d): return np.arange(int(d*SR))/SR
def boom(): u=tt(.9); return np.sin(2*np.pi*np.cumsum(90*np.exp(-u*3)+30)/SR)*np.exp(-u*4)*.22
def batida(): u=tt(.18); return np.sin(2*np.pi*58*u)*np.exp(-u*28)*.3
def chiado(d=.22): u=tt(d); return rng.standard_normal(len(u))*(np.sin(2*np.pi*120*u)>0)*np.exp(-u*9)*.07
def slurp():
    u=tt(1.3); r=rng.standard_normal(len(u)); f=260+520*np.sin(np.pi*u/1.3)+90*np.sin(u*38)
    c=np.cumsum(np.insert(r,0,0)); r=(c[14:]-c[:-14])/14; r=np.concatenate([r,np.zeros(13)])
    return (r*np.sin(2*np.pi*np.cumsum(f)/SR)*3+np.sin(2*np.pi*np.cumsum(f*.5)/SR)*.25)*np.sin(np.pi*u/1.3)*(.6+.4*np.abs(np.sin(u*23)))*.17
poe(0,boom()); poe(T[2]-.12,boom()*.6); poe(T[3]-.12,boom()*.5)
for b in np.arange(T[3],T[5]-.3,.85): poe(b,batida()); poe(b+.2,batida()*.7)
poe(T[5]-.1,boom()); poe(T[6]-.1,slurp())
luzes=[round(T[2]-.25,2),round(T[5]-.45,2),round(T[7]-.45,2)]
for l in luzes: poe(l,chiado(.3))
poe(T[7]-.35,boom()*.8)
# susto na respiracao antes das falas de medo
def puxar(d=.42): u=tt(d); r=rng.standard_normal(len(u)); c=np.cumsum(np.insert(r,0,0)); r=(c[6:]-c[:-6])/6; r=np.concatenate([r,np.zeros(5)]); return r*(u/d)**2*.2

env=np.sqrt(grave(voz**2,800)); duck=1-.45*np.clip(env*8,0,1)
fundo=((motor+musica)*duck+sfx*(1-.25*np.clip(env*8,0,1)))*.6
mix=np.clip(voz+fundo,-.99,.99)
with wave.open("voz.wav","wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes())
boca=[]
for q in range(int((fim+.3)*15)+1):
    s=voz[int(q/15*SR):int((q/15+1/15)*SR)]; boca.append(round(float(min(1,np.sqrt((s**2).mean())*5)) if len(s) else 0,2))
json.dump({"t":[[round(a,3),round(b,3),f,q,e[0]] for (a,b,f,q,_),e in zip(pos,EMO)],"fim":round(fim,3),"boca":boca,"luzes":luzes},open("tempos.json","w"),ensure_ascii=False)
def h(v): return "0:00:%05.2f"%v
ass="[Script Info]\nPlayResX: 1080\nPlayResY: 1920\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV\nStyle: a,DejaVu Sans Mono,84,&H00FFFFFF,&H00000000,-1,1,9,3,8,60,60,170\nStyle: m,DejaVu Sans Mono,84,&H005C5CFF,&H00000000,-1,1,9,3,8,60,60,170\n[Events]\nFormat: Start,End,Style,Text\n"
for ix_,(a,b,f,q,_) in enumerate(pos):
    tr=EMO[ix_][0]
    w=f.upper().split(); g=[" ".join(w[i:i+2]) for i in range(0,len(w),2)]; tot=sum(map(len,g)); y=a
    for s in g:
        d=(b-a)*len(s)/tot
        if tr<.5: ass+=f"Dialogue: {h(y)},{h(y+d)},{'m' if q=='M' else 'a'},{s}\n"
        else:
            z=y
            while z<y+d-.01:
                dx,dy=rng.integers(-int(16*tr),int(16*tr)+1,2); ass+=f"Dialogue: {h(z)},{h(min(z+.066,y+d))},a,{{\\pos({540+dx},{170+dy})}}{s}\n"; z+=.066
        y+=d
open("l.ass","w").write(ass)
db=lambda s: round(20*np.log10(np.sqrt((s**2).mean())+1e-9),1)
print("duracao",round(fim,2),"voz dB",db(voz[env>.03]),"fundo dB",db(fundo),"pico",round(float(np.abs(mix).max()),2))
