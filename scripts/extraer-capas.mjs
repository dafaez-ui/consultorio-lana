// Recorta varias capas del MISMO lienzo sobre verde croma, conservando su alineación relativa:
// todas se recortan con el mismo recuadro (el de la unión de todas las piezas) y mantienen el tamaño.
// Alfa suave por «verdez», despill y color de borde tomado del interior (sin halo verde).
// Uso: node scripts/extraer-capas.mjs <carpeta_salida> nombre=archivo [nombre=archivo ...]
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const [, , salida, ...pares] = process.argv;
if (!salida || pares.length === 0) {
  console.error("Uso: node scripts/extraer-capas.mjs <carpeta_salida> nombre=archivo ...");
  process.exit(1);
}
fs.mkdirSync(salida, { recursive: true });
const T0 = 8, T1 = 85;

async function recortarVerde(archivo) {
  const { data, info } = await sharp(archivo).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const rgba = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    const v = g - Math.max(r, b);
    const a = 1 - Math.min(1, Math.max(0, (v - T0) / (T1 - T0)));
    rgba[i * 4] = r; rgba[i * 4 + 1] = a > 0 && v > 0 ? Math.max(r, b) : g; rgba[i * 4 + 2] = b; rgba[i * 4 + 3] = Math.round(a * 255);
  }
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
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const k = (y + dy) * W + x + dx; if (solido[k]) { sr += copia[k * 4]; sg += copia[k * 4 + 1]; sb += copia[k * 4 + 2]; n++; } }
    if (n) { rgba[i * 4] = sr / n; rgba[i * 4 + 1] = sg / n; rgba[i * 4 + 2] = sb / n; }
  }
  // componente mayor (quita motas) conservando bordes parciales cercanos
  const lab = new Int32Array(W * H), pila = new Int32Array(W * H);
  const areas = [0]; let n = 0;
  for (let i = 0; i < W * H; i++) {
    if (lab[i] || rgba[i * 4 + 3] <= 40) continue;
    n++; let t = 0, c = 0; pila[t++] = i; lab[i] = n;
    while (t) { const p = pila[--t]; c++; const x = p % W, y = (p - x) / W;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const q = ny * W + nx; if (!lab[q] && rgba[q * 4 + 3] > 40) { lab[q] = n; pila[t++] = q; } } }
    areas[n] = c;
  }
  const mayor = Math.max(...areas);
  const buenos = new Set(areas.map((a, i) => (i > 0 && a >= mayor * 0.01 ? i : -1)).filter((i) => i > 0));
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    let ok = buenos.has(lab[i]);
    if (!ok && rgba[i * 4 + 3] > 0) for (let dy = -2; dy <= 2 && !ok; dy++) for (let dx = -2; dx <= 2; dx++) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < W && ny < H && buenos.has(lab[ny * W + nx])) { ok = true; break; } }
    if (!ok) rgba[i * 4 + 3] = 0;
    else if (rgba[i * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  return { rgba, W, H, caja: [x0, y0, x1, y1] };
}

const piezas = [];
for (const par of pares) {
  const [nombre, archivo] = par.split("=");
  piezas.push({ nombre, ...(await recortarVerde(archivo)) });
}
// recuadro común = unión de las cajas (todas las piezas conservan su posición relativa)
const m = 8;
const L = Math.max(0, Math.min(...piezas.map((p) => p.caja[0])) - m), T = Math.max(0, Math.min(...piezas.map((p) => p.caja[1])) - m);
const R = Math.min(piezas[0].W - 1, Math.max(...piezas.map((p) => p.caja[2])) + m), B = Math.min(piezas[0].H - 1, Math.max(...piezas.map((p) => p.caja[3])) + m);
const region = { left: L, top: T, width: R - L + 1, height: B - T + 1 };
console.log("recuadro común", region);
for (const p of piezas) {
  const f = path.join(salida, `${p.nombre}.webp`);
  await sharp(p.rgba, { raw: { width: p.W, height: p.H, channels: 4 } }).extract(region).webp({ quality: 92, alphaQuality: 100, effort: 5 }).toFile(f);
  console.log(p.nombre, `${region.width}×${region.height}`, Math.round(fs.statSync(f).size / 1024) + " KB");
}
