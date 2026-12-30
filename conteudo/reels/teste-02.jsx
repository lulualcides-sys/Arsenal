// Reel 9:16 v2: planeta, estrelas em velocidade, uma palavra por batida (EffectCraft)
var W = 1080, H = 1920, B = 0.6;
// [palavra, batidas, cor]
var P = [["VOCÊ",1],["PEDE",1],["\"VÍDEO",1],["VIRAL\"",2,1],["E A IA",1],["CHUTA.",2,1],["DIGA",1],["PRA QUEM",2,1],["E O QUE",1],["ELE GANHA",2,1],["SALVA",3,1]];
var total = 0; for (var i = 0; i < P.length; i++) total += P[i][1] * B;
var comp = app.project.items.addComp("Reel", W, H, 1, total, 30);
function tr(l, n) { return l.property("ADBE Transform Group").property("ADBE " + n); }
function fx(l, n) { return l.property("ADBE Effect Parade").addProperty(n); }
var seed = 11; function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }

var bg = comp.layers.addSolid([0,0,0], "fundo", W, H, 1);
var g = fx(bg, "ADBE Ramp");
g.property("Start of Ramp").setValue([W/2, 1500]); g.property("Start Color").setValue([0.75,0.24,0.02,1]);
g.property("End of Ramp").setValue([W/2, 200]); g.property("End Color").setValue([0.03,0.008,0.004,1]);
g.property("Ramp Shape").setValue(2);

// riscos radiais saindo do horizonte
var cx = W/2, cy = 820;
for (var i = 0; i < 130; i++) {
  var a = rnd() * Math.PI * 2, dur = 0.7 + rnd() * 0.8, t = -rnd() * dur;
  var s = comp.layers.addSolid([1, 0.75 + rnd()*0.25, 0.55], "risco " + i, 4, 150, 1);
  tr(s, "Rotate Z").setValue(a * 180 / Math.PI + 90);
  var p = tr(s, "Position"), sc = tr(s, "Scale"), o = tr(s, "Opacity");
  for (; t < total; t += dur) {
    p.setValueAtTime(t, [cx + Math.cos(a)*90, cy + Math.sin(a)*90]);
    p.setValueAtTime(t + dur - 0.01, [cx + Math.cos(a)*1500, cy + Math.sin(a)*1500]);
    sc.setValueAtTime(t, [30, 5]); sc.setValueAtTime(t + dur - 0.01, [110, 160]);
    o.setValueAtTime(t, 0); o.setValueAtTime(t + dur - 0.01, 90);
  }
}

// planeta
var pl = comp.layers.addSolid([1,0.5,0.1], "planeta", 2000, 2000, 1);
var fn = fx(pl, "ADBE Fractal Noise");
fn.property("Contrast").setValue(230); fn.property("Brightness").setValue(-25); fn.property("Complexity").setValue(8);
var tn = fx(pl, "ADBE Tint");
tn.property(1).setValue([0.16,0.035,0.005,1]); tn.property(2).setValue([1,0.62,0.18,1]); tn.property(3).setValue(100);
var cs = fx(pl, "CC Sphere");
cs.property("Radius").setValue(950);
var ry = cs.property("Rotation Y"); ry.setValueAtTime(0, 0); ry.setValueAtTime(total, 45);
cs.property("Light Intensity").setValue(130); cs.property("Light Height").setValue(20);
cs.property("Light Direction").setValue(0); cs.property("Ambient").setValue(35);
var gl = fx(pl, "ADBE Glo2");
gl.property("Glow Threshold").setValue(55); gl.property("Glow Radius").setValue(90); gl.property("Glow Intensity").setValue(1.3);
tr(pl, "Position").setValue([W/2, 2320]);
var ps = tr(pl, "Scale"); ps.setValueAtTime(0, [94,94]); ps.setValueAtTime(total, [112,112]);

// palavras
var t = 0;
for (var i = 0; i < P.length; i++) {
  var d = P[i][1] * B, str = P[i][0];
  var l = comp.layers.addText(str);
  var tp = l.property("ADBE Text Properties").property("ADBE Text Document"), v = tp.value;
  v.fontSize = Math.min(330, Math.floor(1450 / str.length)); v.fauxBold = true;
  v.fillColor = P[i][2] ? [1, 0.86, 0.25] : [1,1,1];
  v.justification = ParagraphJustification.CENTER_JUSTIFY; tp.setValue(v);
  l.inPoint = t; l.outPoint = t + d;
  tr(l, "Position").setValue([W/2, 900]);
  var sc = tr(l, "Scale");
  sc.setValueAtTime(t, [260,260]); sc.setValueAtTime(t + 0.13, [94,94]); sc.setValueAtTime(t + 0.2, [100,100]); sc.setValueAtTime(t + d, [109,109]);
  var bl = fx(l, "ADBE Gaussian Blur 2").property("Blurriness");
  bl.setValueAtTime(t, 60); bl.setValueAtTime(t + 0.13, 0);
  var sh = fx(l, "ADBE Drop Shadow");
  sh.property("Opacity").setValue(200); sh.property("Distance").setValue(8); sh.property("Softness").setValue(45);
  var f = comp.layers.addSolid([1,0.9,0.75], "flash " + i, W, H, 1);
  f.inPoint = t; f.outPoint = t + 0.14;
  var fo = tr(f, "Opacity"); fo.setValueAtTime(t, P[i][2] ? 45 : 18); fo.setValueAtTime(t + 0.13, 0);
  t += d;
}
