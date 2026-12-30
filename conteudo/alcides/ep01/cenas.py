# Gera as cenas da parte 1. Uso: python cenas.py referencia_alcides.png pasta_saida [cena ...]
# A referência é a imagem em desenho do Alcides (não uma foto), para manter estilo e rosto.
import sys, time, torch
from pathlib import Path
from diffusers import AutoPipelineForText2Image, DPMSolverSinglestepScheduler
from diffusers.utils import load_image

E = "3d cartoon animated horror-comedy film, Pixar style, night city bus, blue moonlight, "
A = "cute cartoon young man, big head, big eyes, very short black buzz cut, black mustache and goatee, mustard yellow hoodie, "
M = "creepy cartoon bus driver, blue cap, pale grey skin, glowing yellow eyes, "
CENAS = {  # nome: (prompt, peso da referência)
 "c01": (E + M + "huge grin with too many sharp teeth, head twisted backwards looking over his shoulder at camera", 0),
 "c02": (E + A + "sitting frozen on bus seat, terrified, looking down, sweating", 0.4),
 "c03": (E + M + "close-up of long gloved hands holding the steering wheel backwards, one glowing eye in mirror", 0),
 "c04": (E + M + "enormous long pink tongue stretching out of mouth, pointing at passengers", 0),
 "c05": (E + "close-up of a crumpled notebook page with a hand drawn list and warning symbols, held by trembling cartoon hands", 0),
 "c06": (E + "row of cartoon bus passengers with forced scared smiles, sweating", 0),
 "c07": (E + "open bus door at night into pitch black darkness, red emergency light, empty step, eerie", 0),
 "c08": (E + "empty bus seat upholstered with bright red knitted coat fabric with buttons, spotlight, eerie", 0),
 "c09": (E + A + "nervous gulp, sitting beside an empty front seat, a gloved monster hand lifting a bag off it", 0.4),
 "c10": (E + "cartoon transit inspector with clipboard and orange vest stepping into the bus, confident, annoyed", 0),
 "c11": ("3d cartoon animated horror film, pitch black bus interior, only two huge glowing yellow eyes in the dark, silhouette of passengers", 0),
}
ref, saida, escolha = load_image(sys.argv[1]), Path(sys.argv[2]), sys.argv[3:] or list(CENAS)
saida.mkdir(parents=True, exist_ok=True)
torch.set_num_threads(4)
p = AutoPipelineForText2Image.from_pretrained("Lykon/dreamshaper-xl-v2-turbo", torch_dtype=torch.bfloat16, variant="fp16")
p.scheduler = DPMSolverSinglestepScheduler.from_config(p.scheduler.config, use_karras_sigmas=True)
p.load_ip_adapter("h94/IP-Adapter", subfolder="sdxl_models", weight_name="ip-adapter-plus-face_sdxl_vit-h.safetensors", image_encoder_folder="models/image_encoder")
p.image_encoder.to(torch.bfloat16)
for n in escolha:
    texto, peso = CENAS[n]
    p.set_ip_adapter_scale(float(peso)); t = time.time()
    p(texto, ip_adapter_image=ref, negative_prompt="photo, photorealistic, real person, text, letters, watermark, blurry, deformed, extra fingers",
      width=768, height=1344, num_inference_steps=8, guidance_scale=2.5, generator=torch.Generator().manual_seed(21)).images[0].save(saida / f"{n}.png")
    print(n, round(time.time() - t), "s", flush=True)
