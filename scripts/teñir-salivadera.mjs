// Pasa el blanco de la salivadera al beige de la lámpara y la platina (no toca el turquesa, el amarillo ni las mangueras grises).
// Uso: node scripts/teñir-salivadera.mjs <original.webp> <salida.webp>
import sharp from "sharp";
const [, , entrada, salida] = process.argv;
const med = (a) => a.sort((x, y) => x - y)[a.length >> 1];
async function muestra(f, filtro) {
  const { data } = await sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const c = [[], [], []];
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
    if (a > 250 && filtro(r, g, b)) { c[0].push(r); c[1].push(g); c[2].push(b); }
  }
  return c.map(med);
}
const esBlanco = (r, g, b) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx > 175 && (mx - mn) / mx < 0.2; };
const esBeige = (r, g, b) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx > 150 && (mx - mn) / mx > 0.08 && (mx - mn) / mx < 0.4 && r >= g && g >= b; };
const ref = await muestra(entrada, esBlanco);
const dest = await muestra("public/lana/objetos/lampara/lampara_apagada.webp", esBeige);
console.log("blanco actual", ref, "beige de la lámpara", dest);
const k = dest.map((d, i) => d / ref[i]);
const { data, info } = await sharp(entrada).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), s = mx ? (mx - mn) / mx : 0;
  // peso: 1 en blanco/crema claro, 0 en colores saturados (turquesa, amarillo) y en gris oscuro
  const w = Math.max(0, Math.min(1, (0.3 - s) / 0.12)) * Math.max(0, Math.min(1, (mx - 140) / 40));
  for (let c = 0; c < 3; c++) data[i + c] = Math.min(255, Math.round(data[i + c] * (1 + (k[c] - 1) * w)));
}
await sharp(data, { raw: info }).webp({ quality: 94, alphaQuality: 100 }).toFile(salida);
