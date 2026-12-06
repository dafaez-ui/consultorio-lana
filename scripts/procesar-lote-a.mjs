// Procesa el Lote A: escenas -> WebP optimizado; Pérez -> limpia manchas sueltas, recorta ambos con el mismo
// recuadro (misma escala) y guarda WebP con alfa. Los originales NO se tocan (quedan en entrega_etapa3/).
// Uso: node scripts/procesar-lote-a.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const raiz = process.cwd();
const origen = path.join(raiz, "entrega_etapa3", "lote_a");
const destino = path.join(raiz, "public", "lana");
fs.mkdirSync(path.join(destino, "escenas"), { recursive: true });
fs.mkdirSync(path.join(destino, "personajes"), { recursive: true });

for (const f of ["casa_cerrada", "casa_abierta", "intro_cofre_fondo"]) {
  await sharp(path.join(origen, `${f}.webp`)).webp({ quality: 82, effort: 5 }).toFile(path.join(destino, "escenas", `${f}.webp`));
}

/** Conserva solo el componente conexo más grande de alfa > umbral (quita manchas sueltas). */
async function limpiar(archivo) {
  const { data, info } = await sharp(path.join(origen, archivo)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const etiqueta = new Int32Array(w * h);
  const tamanos = [0];
  let n = 0;
  const pila = new Int32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    if (etiqueta[i] || data[i * 4 + 3] <= 12) continue;
    n++;
    let tope = 0;
    pila[tope++] = i;
    etiqueta[i] = n;
    let cuenta = 0;
    while (tope) {
      const p = pila[--tope];
      cuenta++;
      const x = p % w, y = (p - x) / w;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const q = ny * w + nx;
          if (!etiqueta[q] && data[q * 4 + 3] > 12) {
            etiqueta[q] = n;
            pila[tope++] = q;
          }
        }
    }
    tamanos[n] = cuenta;
  }
  let mayor = 1;
  for (let k = 1; k <= n; k++) if (tamanos[k] > tamanos[mayor]) mayor = k;
  let minX = w, minY = h, maxX = 0, maxY = 0, quitados = 0;
  for (let i = 0; i < w * h; i++) {
    if (etiqueta[i] === mayor) {
      const x = i % w, y = (i - x) / w;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    } else if (data[i * 4 + 3] > 0) {
      data[i * 4 + 3] = 0;
      quitados++;
    }
  }
  console.log(archivo, "componentes:", n, "píxeles sueltos quitados:", quitados);
  return { data, w, h, caja: { minX, minY, maxX, maxY } };
}

const a = await limpiar("perez_saludo.png");
const b = await limpiar("perez_preocupado.png");
const m = 24; // margen común
const minX = Math.max(0, Math.min(a.caja.minX, b.caja.minX) - m);
const minY = Math.max(0, Math.min(a.caja.minY, b.caja.minY) - m);
const maxX = Math.min(a.w - 1, Math.max(a.caja.maxX, b.caja.maxX) + m);
const maxY = Math.min(a.h - 1, Math.max(a.caja.maxY, b.caja.maxY) + m);
const region = { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
console.log("recuadro común", region, "relación", (region.width / region.height).toFixed(4));

for (const [nombre, img] of [["perez_saludo", a], ["perez_preocupado", b]]) {
  await sharp(img.data, { raw: { width: img.w, height: img.h, channels: 4 } })
    .extract(region)
    .webp({ quality: 90, alphaQuality: 100, effort: 5 })
    .toFile(path.join(destino, "personajes", `${nombre}.webp`));
}
fs.writeFileSync(path.join(destino, "personajes", "perez_relacion.json"), JSON.stringify({ ancho: region.width, alto: region.height }));
console.log("Listo.");
