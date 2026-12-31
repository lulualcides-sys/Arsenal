import wave, json, subprocess, numpy as np
from piper import PiperVoice, SynthesisConfig
SR=22050; V="../vozes/pt_BR-%s-medium.onnx"
narr=PiperVoice.load(V%"cadu"); monstro=PiperVoice.load(V%"jeff")
def fala(voz,texto,**k):
    with wave.open("f.wav","wb") as w: voz.synthesize_wav(texto,w,syn_config=SynthesisConfig(**k))
    with wave.open("f.wav") as w: return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
falas=[("A","O motorista do meu ônibus",.08),("A","não é gente.",.4),("A","E todo mundo sabe.",.55),("A","Ele só não pode descobrir",.08),("A","que a gente sabe...",.6),("A","No farol, ele conta",.1),("A","os passageiros com a língua.",.9),("M","Tá boa a viagem, meu filho?",1.3)]
t=.35; pos=[]; 
for quem,txt,pausa in falas:
    if quem=="A": a=fala(narr,txt,length_scale=1.12,noise_scale=.8,noise_w_scale=.95)
    else:
        fala(monstro,txt,length_scale=.95,noise_scale=.9,noise_w_scale=1.0)
        raw=subprocess.run(["ffmpeg","-v","error","-i","f.wav","-af",f"asetrate={SR}*0.74,aresample={SR},atempo=1.12,aecho=0.8:0.6:55:0.3","-f","s16le","-ac","1","-"],capture_output=True,check=True).stdout
        a=np.frombuffer(raw,np.int16).astype(float)/32768
    a=a/np.abs(a).max()*.82; pos.append((t,t+len(a)/SR,txt,quem,a)); t+=len(a)/SR+pausa
fim=t; n=int((fim+.3)*SR); voz=np.zeros(n)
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
env=np.sqrt(grave(voz**2,800)); duck=1-.45*np.clip(env*8,0,1)
fundo=(motor+musica)*duck+sfx*(1-.25*np.clip(env*8,0,1))
mix=np.clip(voz+fundo,-.99,.99)
with wave.open("voz.wav","wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes())
boca=[]
for q in range(int((fim+.3)*15)+1):
    s=voz[int(q/15*SR):int((q/15+1/15)*SR)]; boca.append(round(float(min(1,np.sqrt((s**2).mean())*5)) if len(s) else 0,2))
json.dump({"t":[[round(a,3),round(b,3),f,q] for a,b,f,q,_ in pos],"fim":round(fim,3),"boca":boca,"luzes":luzes},open("tempos.json","w"),ensure_ascii=False)
def h(v): return "0:00:%05.2f"%v
ass="[Script Info]\nPlayResX: 1080\nPlayResY: 1920\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV\nStyle: a,DejaVu Sans Mono,84,&H00FFFFFF,&H00000000,-1,1,9,3,8,60,60,170\nStyle: m,DejaVu Sans Mono,84,&H005C5CFF,&H00000000,-1,1,9,3,8,60,60,170\n[Events]\nFormat: Start,End,Style,Text\n"
for a,b,f,q,_ in pos:
    w=f.upper().split(); g=[" ".join(w[i:i+2]) for i in range(0,len(w),2)]; tot=sum(map(len,g)); y=a
    for s in g:
        d=(b-a)*len(s)/tot; ass+=f"Dialogue: {h(y)},{h(y+d)},{'m' if q=='M' else 'a'},{s}\n"; y+=d
open("l.ass","w").write(ass)
db=lambda s: round(20*np.log10(np.sqrt((s**2).mean())+1e-9),1)
print("duracao",round(fim,2),"voz dB",db(voz[env>.03]),"fundo dB",db(fundo),"pico",round(float(np.abs(mix).max()),2))
