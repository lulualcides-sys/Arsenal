# trilha sintetizada (sem direitos de terceiros): batida grave por palavra, whoosh e pad
import math, random, struct, wave
R, B = 44100, 0.6
beats = [1,1,1,2,1,2,1,2,1,2,3]
acc = [0,0,0,1,0,1,0,1,0,1,1]
n = int(sum(beats) * B * R)
x = [0.06 * math.sin(2*math.pi*55*i/R) + 0.03 * math.sin(2*math.pi*82.4*i/R) for i in range(n)]
rnd = random.Random(1)
t = 0.0
for d, a in zip(beats, acc):
    s = int(t * R); ph = 0.0
    for i in range(int(0.45 * R)):
        if s + i >= n: break
        u = i / R; ph += 2*math.pi*(45 + 110*math.exp(-u*28))/R
        x[s+i] += (0.75 if a else 0.5) * math.sin(ph) * math.exp(-u*9)
    w, lp = int(0.22 * R), 0.0
    for i in range(w):
        j = s - w + i
        if j < 0: continue
        lp += 0.25 * (rnd.uniform(-1,1) - lp)
        x[j] += 0.4 * lp * (i/w)**3
    for k in range(1, d):
        h = int((t + k*B) * R); 
        for i in range(int(0.04*R)):
            x[h+i] += 0.12 * rnd.uniform(-1,1) * math.exp(-i/R*120)
    t += d * B
with wave.open("som-02.wav", "wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(R)
    f.writeframes(b"".join(struct.pack("<h", int(max(-1,min(1,v))*30000)) for v in x))
