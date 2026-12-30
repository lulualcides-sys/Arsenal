import torch, time
from diffusers import AutoPipelineForText2Image, DPMSolverSinglestepScheduler
torch.set_num_threads(4)
p = AutoPipelineForText2Image.from_pretrained("Lykon/dreamshaper-xl-v2-turbo", torch_dtype=torch.bfloat16, variant="fp16")
p.scheduler = DPMSolverSinglestepScheduler.from_config(p.scheduler.config, use_karras_sigmas=True)
boy = "young Brazilian man, warm brown skin, short black curly hair, scar on left eyebrow, mustard yellow hoodie"
jobs = {'a1': ('3d animated movie still, Pixar style character, stylized big eyes, young Brazilian man, warm brown skin, short black curly hair, scar on left eyebrow, mustard yellow hoodie, sitting in a night city bus, terrified face, wide open eyes, sweating, blue night light, horror mood', 768, 1344),'m1': ('3d animated movie still, Pixar style character, stylized big eyes, creepy old bus driver monster, huge wide grin with too many teeth, glowing yellow eyes, pale skin, blue driver cap, looking back over his shoulder at camera, hands on steering wheel, night bus, blue moonlight, horror', 768, 1344),'m2': ('3d animated movie still, Pixar style character, stylized big eyes, wide shot inside a dark night bus, scared passengers sitting still, at the front a tall creepy driver with glowing yellow eyes and very long neck turning his head backwards, horror', 768, 1344)}
for n,(t,w,h) in jobs.items():
    s = time.time()
    p(t, negative_prompt="text, watermark, blurry, deformed, extra fingers", width=w, height=h, num_inference_steps=7, guidance_scale=2.0, generator=torch.Generator().manual_seed(7)).images[0].save(f"gen/{n}.png")
    print(n, round(time.time()-s), "s", flush=True)
