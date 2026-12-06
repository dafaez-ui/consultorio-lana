// Limpia varios iconos con alfa (mismo lienzo y escala): quita ruido, conserva el objeto principal,
// recorta con el recuadro común y reduce a un ancho fijo. Uso: node scripts/limpiar-iconos.mjs <salida> <ancho> nombre=archivo ...
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const [, , salida, anchoStr, ...pares] = process.argv;
const ancho = Number(anchoStr);
fs.mkdirSync(salida, { recursive: true });
const items = [];
for (const par of pares) {
  const [nombre, archivo] = par.split("=");
  const { data, info } = await sharp(archivo).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info, N = w * h;
  const a = new Uint8Array(N);
  for (let i = 0; i < N; i++) { const v = data[i * 4 + 3]; a[i] = v <= 40 ? 0 : v >= 225 ? 255 : Math.round(((v - 40) / 185) * 255); }
  const lab = new Int32Array(N), pila = new Int32Array(N);
  let n = 0, mejor = 0, mejorN = 0;
  for (let i = 0; i < N; i++) {
    if (a[i] <= 60 || lab[i]) continue;
    n++; let t = 0, c = 0; pila[t++] = i; lab[i] = n;
    while (t) { const p = pila[--t]; c++; const x = p % w, y = (p - x) / w;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue; const k = ny * w + nx; if (a[k] > 60 && !lab[k]) { lab[k] = n; pila[t++] = k; } } }
    if (c > mejorN) { mejorN = c; mejor = n; }
  }
  const out = Buffer.alloc(N * 4); let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; let al = a[i];
    if (al > 0 && lab[i] !== mejor) { let toca = false; for (let dy = -2; dy <= 2 && !toca; dy++) for (let dx = -2; dx <= 2; dx++) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < w && ny < h && lab[ny * w + nx] === mejor) { toca = true; break; } } if (!toca) al = 0; }
    let r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    if (al > 0 && al < 255) { let sr = 0, sg = 0, sb = 0, c = 0; for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue; const k = ny * w + nx; if (a[k] === 255 && lab[k] === mejor) { sr += data[k * 4]; sg += data[k * 4 + 1]; sb += data[k * 4 + 2]; c++; } } if (c) { r = sr / c; g = sg / c; b = sb / c; } }
    out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = al;
    if (al > 0) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  items.push({ nombre, out, w, h, caja: [x0, y0, x1, y1] });
}
const m = 12;
const L = Math.max(0, Math.min(...items.map((i) => i.caja[0])) - m), T = Math.max(0, Math.min(...items.map((i) => i.caja[1])) - m);
const R = Math.min(items[0].w - 1, Math.max(...items.map((i) => i.caja[2])) + m), B = Math.min(items[0].h - 1, Math.max(...items.map((i) => i.caja[3])) + m);
const region = { left: L, top: T, width: R - L + 1, height: B - T + 1 };
console.log("recuadro común", region, "relación", (region.width / region.height).toFixed(4));
for (const it of items) {
  const f = path.join(salida, `${it.nombre}.webp`);
  await sharp(it.out, { raw: { width: it.w, height: it.h, channels: 4 } }).extract(region).resize(ancho).webp({ quality: 90, alphaQuality: 100, effort: 5 }).toFile(f);
  console.log(it.nombre, Math.round(fs.statSync(f).size / 1024) + " KB");
}
