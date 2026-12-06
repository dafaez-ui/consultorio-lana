// Separa las muelitas de una hoja en cuadrícula (fondo liso) y las guarda como WebP con transparencia.
// Quita el fondo por color (conectado al borde de cada celda) y la sombra del suelo en la parte baja.
// Todas se recortan con el mismo recuadro (misma escala).
// Uso: node scripts/extraer-muelitas.mjs <hoja> <carpeta_salida> [columnas=4] [filas=3]
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const [, , hoja, salida, c = "4", f = "3"] = process.argv;
if (!hoja || !salida) {
  console.error("Uso: node scripts/extraer-muelitas.mjs <hoja> <carpeta_salida> [columnas] [filas]");
  process.exit(1);
}
const cols = Number(c), rows = Number(f);
fs.mkdirSync(salida, { recursive: true });

const { data, info } = await sharp(hoja).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const cw = Math.floor(W / cols), ch = Math.floor(H / rows);
const mediana = (v) => v.sort((a, b) => a - b)[Math.floor(v.length / 2)];

const piezas = [];
for (let r = 0; r < rows; r++)
  for (let k = 0; k < cols; k++) {
    const x0 = k * cw, y0 = r * ch, w = cw, h = ch;
    const px = (x, y) => {
      const i = ((y0 + y) * W + (x0 + x)) * 3;
      return [data[i], data[i + 1], data[i + 2]];
    };
    const esq = [px(3, 3), px(w - 4, 3), px(3, h - 4), px(w - 4, h - 4)];
    const bg = [0, 1, 2].map((q) => mediana(esq.map((a) => a[q])));
    const esFondo = (x, y) => {
      const p = px(x, y);
      return Math.abs(p[0] - bg[0]) + Math.abs(p[1] - bg[1]) + Math.abs(p[2] - bg[2]) <= 46 && bg[2] - p[2] < 30;
    };
    const fondo = new Uint8Array(w * h);
    const cola = new Int32Array(w * h);
    let qh = 0, qt = 0;
    const meter = (x, y) => {
      const i = y * w + x;
      if (!fondo[i] && esFondo(x, y)) { fondo[i] = 1; cola[qt++] = i; }
    };
    for (let x = 0; x < w; x++) { meter(x, 0); meter(x, h - 1); }
    for (let y = 0; y < h; y++) { meter(0, y); meter(w - 1, y); }
    while (qh < qt) {
      const p = cola[qh++];
      const x = p % w, y = (p - x) / w;
      if (x > 0) meter(x - 1, y);
      if (x < w - 1) meter(x + 1, y);
      if (y > 0) meter(x, y - 1);
      if (y < h - 1) meter(x, y + 1);
    }
    // caja del objeto y sombra del suelo (zona baja, tono crema poco saturado)
    let minY = h, maxY = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!fondo[y * w + x]) { if (y < minY) minY = y; if (y > maxY) maxY = y; }
    const limite = minY + 0.78 * (maxY - minY);
    for (let y = Math.floor(limite); y < h; y++)
      for (let x = 0; x < w; x++) {
        const p = px(x, y);
        if (!fondo[y * w + x] && p[0] - p[2] <= 96 && p[0] + p[1] + p[2] >= 440) fondo[y * w + x] = 1;
      }
    // quedarse con el componente mayor y erosionar 1 px
    const lab = new Int32Array(w * h), pila = new Int32Array(w * h);
    let mejor = 0, mejorN = 0, n = 0;
    for (let i = 0; i < w * h; i++) {
      if (fondo[i] || lab[i]) continue;
      n++;
      let t = 0, cnt = 0;
      pila[t++] = i; lab[i] = n;
      while (t) {
        const p = pila[--t]; cnt++;
        const x = p % w, y = (p - x) / w;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const q = ny * w + nx;
          if (!fondo[q] && !lab[q]) { lab[q] = n; pila[t++] = q; }
        }
      }
      if (cnt > mejorN) { mejorN = cnt; mejor = n; }
    }
    const out = Buffer.alloc(w * h * 4);
    let bx0 = w, by0 = h, bx1 = 0, by1 = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, p = px(x, y);
      let a = lab[i] === mejor ? 255 : 0;
      if (a && (x === 0 || y === 0 || x === w - 1 || y === h - 1 || lab[i - 1] !== mejor || lab[i + 1] !== mejor || lab[i - w] !== mejor || lab[i + w] !== mejor)) a = 170;
      out[i * 4] = p[0]; out[i * 4 + 1] = p[1]; out[i * 4 + 2] = p[2]; out[i * 4 + 3] = a;
      if (a) { if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y; }
    }
    piezas.push({ n: r * cols + k + 1, out, w, h, caja: [bx0, by0, bx1, by1] });
  }

// Cada muelita se recorta por su propio borde y se centra en un lienzo común (misma escala, centradas).
const m = 8;
const cajas = piezas.map((p) => ({
  left: Math.max(0, p.caja[0] - m),
  top: Math.max(0, p.caja[1] - m),
  width: Math.min(p.w - 1, p.caja[2] + m) - Math.max(0, p.caja[0] - m) + 1,
  height: Math.min(p.h - 1, p.caja[3] + m) - Math.max(0, p.caja[1] - m) + 1,
}));
const region = { width: Math.max(...cajas.map((b) => b.width)), height: Math.max(...cajas.map((b) => b.height)) };
console.log("lienzo común", region, "relación", (region.width / region.height).toFixed(4));

const comp = [];
for (const [idx, p] of piezas.entries()) {
  const b = cajas[idx];
  const nombre = path.join(salida, `muelita_${String(p.n).padStart(2, "0")}.webp`);
  const sinMargen = await sharp(p.out, { raw: { width: p.w, height: p.h, channels: 4 } }).extract(b).png().toBuffer();
  const dx = region.width - b.width, dy = region.height - b.height;
  const base = sharp(sinMargen).extend({
    left: Math.floor(dx / 2), right: dx - Math.floor(dx / 2), top: Math.floor(dy / 2), bottom: dy - Math.floor(dy / 2),
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  });
  await base.clone().webp({ quality: 92, alphaQuality: 100, effort: 5 }).toFile(nombre);
  comp.push({ input: await base.clone().png().toBuffer(), left: ((p.n - 1) % cols) * region.width, top: Math.floor((p.n - 1) / cols) * region.height });
}
await sharp({ create: { width: region.width * cols, height: region.height * rows, channels: 3, background: "#8e6fc4" } })
  .composite(comp)
  .jpeg({ quality: 85 })
  .toFile(path.join(salida, "_control_lila.jpg"));
console.log("Listo en", salida);
