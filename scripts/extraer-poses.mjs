// Recorta las poses de una hoja sobre fondo verde croma (#00FF00) en cuadrícula y las guarda como WebP con alfa.
// - Alfa suave según cuánto «verde» tiene cada píxel; se elimina el reflejo verde (despill) en los bordes.
// - Cada celda conserva solo sus componentes principales (descarta motas). NO reescala: todas las poses de una
//   hoja salen a la misma escala; el script imprime la altura de cada una para componerlas.
// Uso: node scripts/extraer-poses.mjs <hoja> <carpeta_salida> <prefijo> [columnas=3] [filas=2]
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const [, , hoja, salida, prefijo, c = "3", f = "2"] = process.argv;
if (!hoja || !salida || !prefijo) {
  console.error("Uso: node scripts/extraer-poses.mjs <hoja> <carpeta_salida> <prefijo> [columnas] [filas]");
  process.exit(1);
}
const cols = Number(c), rows = Number(f);
fs.mkdirSync(salida, { recursive: true });

const { data, info } = await sharp(hoja).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;

// 1) Alfa por «verdez»: g - max(r,b). Fondo ≈ 255; piel, lana y turquesa ≈ <= 20.
const T0 = 8, T1 = 85;
const rgba = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
  const v = g - Math.max(r, b);
  let a = 1 - Math.min(1, Math.max(0, (v - T0) / (T1 - T0)));
  let gg = g;
  if (a > 0 && v > 0) gg = Math.max(r, b); // despill: el verde sobrante se limita al nivel de rojo/azul
  rgba[i * 4] = r; rgba[i * 4 + 1] = gg; rgba[i * 4 + 2] = b; rgba[i * 4 + 3] = Math.round(a * 255);
}

// 1b) Sin halo: los píxeles de borde (alfa parcial o a 2 px de él) toman el color medio del interior vecino.
{
  const solido = new Uint8Array(W * H);
  for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) {
    let ok = rgba[(y * W + x) * 4 + 3] >= 250;
    for (let dy = -2; dy <= 2 && ok; dy += 2) for (let dx = -2; dx <= 2; dx += 2) if (rgba[((y + dy) * W + x + dx) * 4 + 3] < 250) { ok = false; break; }
    solido[y * W + x] = ok ? 1 : 0;
  }
  const copia = Buffer.from(rgba);
  for (let y = 4; y < H - 4; y++) for (let x = 4; x < W - 4; x++) {
    const i = y * W + x;
    if (rgba[i * 4 + 3] === 0 || solido[i]) continue;
    let sr = 0, sg = 0, sb = 0, n = 0;
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const k = (y + dy) * W + x + dx;
      if (solido[k]) { sr += copia[k * 4]; sg += copia[k * 4 + 1]; sb += copia[k * 4 + 2]; n++; }
    }
    if (n) { rgba[i * 4] = sr / n; rgba[i * 4 + 1] = sg / n; rgba[i * 4 + 2] = sb / n; }
  }
}

// 2) Componentes conexos (alfa > 40) en TODA la hoja; cada uno va a la celda donde está su centro,
//    así una pose que cruza el borde de su celda no se recorta. Se descartan motas.
const cw = Math.floor(W / cols), ch = Math.floor(H / rows);
const lab = new Int32Array(W * H), pila = new Int32Array(W * H);
const comps = [null];
for (let i = 0; i < W * H; i++) {
  if (lab[i] || rgba[i * 4 + 3] <= 40) continue;
  const n = comps.length;
  let t = 0, cnt = 0, sx = 0, sy = 0;
  pila[t++] = i; lab[i] = n;
  while (t) {
    const p = pila[--t]; const x = p % W, y = (p - x) / W; cnt++; sx += x; sy += y;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const q = ny * W + nx;
      if (!lab[q] && rgba[q * 4 + 3] > 40) { lab[q] = n; pila[t++] = q; }
    }
  }
  comps.push({ cnt, celda: Math.min(rows - 1, Math.floor(sy / cnt / ch)) * cols + Math.min(cols - 1, Math.floor(sx / cnt / cw)) });
}
const poses = [];
for (let celda = 0; celda < rows * cols; celda++) {
  const propios = comps.map((c, i) => (c && c.celda === celda ? i : -1)).filter((i) => i > 0);
  const mayor = Math.max(...propios.map((i) => comps[i].cnt));
  const buenos = new Set(propios.filter((i) => comps[i].cnt >= mayor * 0.015));
  let bx0 = W, by0 = H, bx1 = 0, by1 = 0;
  for (let i = 0; i < W * H; i++) if (buenos.has(lab[i])) { const x = i % W, y = (i - x) / W; if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y; }
  const m = 6;
  const caja = { left: Math.max(0, bx0 - m), top: Math.max(0, by0 - m), width: Math.min(W - 1, bx1 + m) - Math.max(0, bx0 - m) + 1, height: Math.min(H - 1, by1 + m) - Math.max(0, by0 - m) + 1 };
  const out = Buffer.alloc(caja.width * caja.height * 4);
  for (let y = 0; y < caja.height; y++) for (let x = 0; x < caja.width; x++) {
    const gx = caja.left + x, gy = caja.top + y, g = gy * W + gx;
    // los píxeles de borde (alfa parcial) se conservan si están junto a un componente bueno
    let ok = buenos.has(lab[g]);
    if (!ok && rgba[g * 4 + 3] > 0) for (let dy = -2; dy <= 2 && !ok; dy++) for (let dx = -2; dx <= 2; dx++) { const nx = gx + dx, ny = gy + dy; if (nx >= 0 && ny >= 0 && nx < W && ny < H && buenos.has(lab[ny * W + nx])) { ok = true; break; } }
    if (ok) rgba.copy(out, (y * caja.width + x) * 4, g * 4, g * 4 + 4);
  }
  const num = String(celda + 1).padStart(2, "0");
  const nombre = path.join(salida, `${prefijo}_${num}.webp`);
  const buf = await sharp(out, { raw: { width: caja.width, height: caja.height, channels: 4 } }).png().toBuffer();
  await sharp(buf).webp({ quality: 92, alphaQuality: 100, effort: 5 }).toFile(nombre);
  poses.push({ num, caja, buf });
  console.log(`${prefijo}_${num}.webp  ${caja.width}×${caja.height}  (${Math.round(fs.statSync(nombre).size / 1024)} KB)`);
}

// 3) Hoja de control sobre lila para revisar los bordes.
const anchoC = Math.max(...poses.map((p) => p.caja.width)), altoC = Math.max(...poses.map((p) => p.caja.height));
const comp = poses.map((p, i) => ({ input: p.buf, left: (i % cols) * anchoC, top: Math.floor(i / cols) * altoC }));
await sharp({ create: { width: anchoC * cols, height: altoC * rows, channels: 3, background: "#8e6fc4" } })
  .composite(comp)
  .jpeg({ quality: 85 })
  .toFile(path.join(salida, `_control_${prefijo}.jpg`));
