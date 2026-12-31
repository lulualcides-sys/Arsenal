import torch, torchaudio as ta, soundfile as sf, time
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
torch.set_num_threads(4); m=ChatterboxMultilingualTTS.from_pretrained(device="cpu")
falas=["Mano... o motorista do meu busão? Não é gente não, véi!","E geral sabe, tá ligado?","Só que ele não pode nem sonhar que a gente sabe... senão, já era.","No farol, o bicho fica contando a galera... com a língua! Com a língua, mano!","E aí, meu filho... tá boa a viagem?"]
for i,t in enumerate(falas):
    ini=time.time(); torch.manual_seed(11)
    mon=i==4
    w=m.generate(t,language_id="pt",audio_prompt_path="nat/ref_m.wav" if mon else "nat/ref_a.wav",exaggeration=.7 if mon else .72,cfg_weight=.35 if mon else .3,temperature=.8)
    sf.write(f"nat2/f{i}.wav",w.squeeze().numpy(),m.sr); print(i,round(w.shape[-1]/m.sr,2),"s em",round(time.time()-ini),"s",flush=True)
