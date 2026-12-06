// Limpia un personaje/objeto PNG|WebP con alfa real: quita el ruido de píxeles casi invisibles, vuelve opaco el
// cuerpo (el generador suele dejarlo al ~98 %), conserva solo el objeto principal y elimina halos de borde.
// Uso: node scripts/limpiar-sprite.mjs <entrada> <salida.webp>
import sharp from "sharp";

const [, , entrada, salida] = process.argv;
if (!entrada || !salida) {
  console.error("Uso: node scripts/limpiar-sprite.mjs <entrada> <salida.webp>");
  process.exit(1);
}

const { data, info } = await sharp(entrada).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const N = w * h;

// 1) Alfa: <=40 -> 0, >=225 -> 255, rampa en medio.
const a = new Uint8Array(N);
for (let i = 0; i < N; i++) {
  const v = data[i * 4 + 3];
  a[i] = v <= 40 ? 0 : v >= 225 ? 255 : Math.round(((v - 40) / (225 - 40)) * 255);
}

// 2) Componente conexo más grande (alfa > 60).
const lab = new Int32Array(N);
const pila = new Int32Array(N);
let n = 0, mejor = 0, mejorN = 0;
for (let i = 0; i < N; i++) {
  if (a[i] <= 60 || lab[i]) continue;
  n++;
  let t = 0;
  pila[t++] = i;
  lab[i] = n;
  let c = 0;
  while (t) {
    const p = pila[--t];
    c++;
    const x = p % w, y = (p - x) / w;
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const k = ny * w + nx;
        if (a[k] > 60 && !lab[k]) {
          lab[k] = n;
          pila[t++] = k;
        }
      }
  }
  if (c > mejorN) { mejorN = c; mejor = n; }
}

// 3) Bordes sin halo: el color de un píxel semitransparente se toma del interior vecino.
const out = Buffer.alloc(N * 4);
let minX = w, minY = h, maxX = 0, maxY = 0;
for (let y = 0; y < h; y++)
  for (let x = 0; x < w; x++) {
    const i = y * w + x;
    let al = a[i];
    if (al > 0 && lab[i] !== mejor) {
      let toca = false;
      for (let dy = -2; dy <= 2 && !toca; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < w && ny < h && lab[ny * w + nx] === mejor) { toca = true; break; }
        }
      if (!toca) al = 0;
    }
    let r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    if (al > 0 && al < 255) {
      let sr = 0, sg = 0, sb = 0, c = 0;
      for (let dy = -4; dy <= 4; dy++)
        for (let dx = -4; dx <= 4; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const k = ny * w + nx;
          if (a[k] === 255 && lab[k] === mejor) { sr += data[k * 4]; sg += data[k * 4 + 1]; sb += data[k * 4 + 2]; c++; }
        }
      if (c) { r = sr / c; g = sg / c; b = sb / c; }
    }
    out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = al;
    if (al > 0) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

const m = 16;
const region = {
  left: Math.max(0, minX - m),
  top: Math.max(0, minY - m),
  width: Math.min(w - 1, maxX + m) - Math.max(0, minX - m) + 1,
  height: Math.min(h - 1, maxY + m) - Math.max(0, minY - m) + 1,
};
await sharp(out, { raw: { width: w, height: h, channels: 4 } })
  .extract(region)
  .webp({ quality: 90, alphaQuality: 100, effort: 5 })
  .toFile(salida);
console.log(`Listo: ${salida} (${region.width}×${region.height}, relación ${(region.width / region.height).toFixed(4)})`);
