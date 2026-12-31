import torch, torchaudio as ta, soundfile as sf, time
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
torch.set_num_threads(4); m=ChatterboxMultilingualTTS.from_pretrained(device="cpu")
falas=["O motorista do meu ônibus, não é gente.","E todo mundo sabe.","Ele só não pode descobrir que a gente sabe.","No farol, ele conta os passageiros com a língua.","Tá boa a viagem, meu filho?"]
for i,t in enumerate(falas):
    ini=time.time(); torch.manual_seed(11)
    mon=i==4
    w=m.generate(t,language_id="pt",audio_prompt_path="nat/ref_m.wav" if mon else "nat/ref_a.wav",exaggeration=.65 if mon else .45,cfg_weight=.4 if mon else .5,temperature=.7)
    sf.write(f"nat/f{i}.wav",w.squeeze().numpy(),m.sr); print(i,round(w.shape[-1]/m.sr,2),"s em",round(time.time()-ini),"s",flush=True)
