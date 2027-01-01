# uso: gera.py pedidos.json  -> [{"txt":..., "ref":wav, "out":wav, "ex":0.7, "cfg":0.4, "seed":1}]
import json,sys,time,torch,torchaudio
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
torch.set_num_threads(4)
m=ChatterboxMultilingualTTS.from_pretrained(device='cpu')
for p in json.load(open(sys.argv[1])):
    t=time.time(); torch.manual_seed(p.get('seed',1))
    w=m.generate(p['txt'],language_id='pt',audio_prompt_path=p['ref'],exaggeration=p.get('ex',.6),cfg_weight=p.get('cfg',.4),temperature=p.get('temp',.8))
    import soundfile as sf; sf.write(p["out"],w.squeeze().numpy(),m.sr); print(p['out'],round(w.shape[-1]/m.sr,1),'s de audio em',round(time.time()-t),'s',flush=True)
