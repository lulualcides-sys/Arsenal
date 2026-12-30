// Reel 9:16 de teste, gerado para o EffectCraft (script no estilo After Effects)
var W = 1080, H = 1920, FPS = 30;
var cenas = [
  ["PARE DE PEDIR", "\"faz um vídeo viral\""],
  ["DIGA", "pra QUEM é o vídeo"],
  ["DIGA", "o que a pessoa GANHA"],
  ["UMA IDEIA", "por vídeo"],
  ["SALVA", "pra usar no próximo"]
];
var D = 2, total = cenas.length * D;
var comp = app.project.items.addComp("Reel", W, H, 1, total, FPS);
var bg = comp.layers.addSolid([0.05, 0.02, 0.01], "fundo", W, H, 1);
var seed = 7;
function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
var luz = bg.property("ADBE Effect Parade").addProperty("ADBE Ramp");
luz.property("Start of Ramp").setValue([W / 2, H + 100]);
luz.property("Start Color").setValue([1, 0.42, 0.05, 1]);
luz.property("End of Ramp").setValue([W / 2, H * 0.3]);
luz.property("End Color").setValue([0.04, 0.015, 0.01, 1]);
luz.property("Ramp Shape").setValue(2);
for (var i = 0; i < 220; i++) {
  var s = comp.layers.addSolid([1, 0.55, 0.15], "risco " + i, 5, 40 + Math.floor(rnd() * 120), 1);
  var x = rnd() * W, y = rnd() * H;
  var p = s.property("ADBE Transform Group").property("ADBE Position");
  var v = 500 + rnd() * 700, y0 = y - rnd() * v * total;
  p.setValueAtTime(0, [x, y0]);
  p.setValueAtTime(total, [x, y0 + v * total]);
  s.property("ADBE Transform Group").property("ADBE Opacity").setValue(20 + rnd() * 50);
}
function texto(str, size, cor, y, t0) {
  var l = comp.layers.addText(str);
  var tp = l.property("ADBE Text Properties").property("ADBE Text Document");
  var d = tp.value;
  d.fontSize = size; d.fauxBold = true; d.fillColor = cor; d.justification = ParagraphJustification.CENTER_JUSTIFY;
  tp.setValue(d);
  l.inPoint = t0; l.outPoint = t0 + D;
  var tr = l.property("ADBE Transform Group");
  tr.property("ADBE Position").setValue([W / 2, y]);
  var sc = tr.property("ADBE Scale");
  sc.setValueAtTime(t0, [40, 40]);
  sc.setValueAtTime(t0 + 0.2, [112, 112]);
  sc.setValueAtTime(t0 + 0.35, [100, 100]);
  sc.setValueAtTime(t0 + D, [106, 106]);
  var op = tr.property("ADBE Opacity");
  op.setValueAtTime(t0, 0); op.setValueAtTime(t0 + 0.15, 100);
}
for (var c = 0; c < cenas.length; c++) {
  texto(cenas[c][0], cenas[c][0].length > 10 ? 115 : 170, [1, 0.6, 0.1], 860, c * D);
  texto(cenas[c][1], 74, [1, 1, 1], 1040, c * D + 0.25);
}
