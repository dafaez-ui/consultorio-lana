// Recorta la platina (con su soporte) de la imagen del consultorio del inicio, para usarla en todas las escenas.
import sharp from "sharp";
const O = { x: 470, y: 560 }; // los puntos se midieron sobre un recorte ampliado x2 desde este origen
const caja = { left: 604, top: 682, width: 142, height: 296 };
const pts = (l) => l.map(([x, y]) => `${O.x + x / 2 - caja.left},${O.y + y / 2 - caja.top}`).join(" ");
const bandeja = [[272,345],[286,310],[305,282],[335,262],[370,254],[450,256],[505,262],[540,272],[548,330],[522,352],[496,358],[492,400],[466,414],[446,414],[447,520],[443,640],[430,694],[398,698],[362,694],[326,684],[302,652],[296,500],[290,392],[270,378]];
const pie = [[452,400],[484,400],[472,560],[468,700],[470,792],[488,806],[486,830],[418,832],[416,806],[438,792],[442,560]];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${caja.width}" height="${caja.height}"><defs><filter id="f"><feGaussianBlur stdDeviation="1.2"/></filter></defs><g fill="#fff" filter="url(#f)"><polygon points="${pts(bandeja)}"/><polygon points="${pts(pie)}"/></g></svg>`;
const mascara = await sharp(Buffer.from(svg)).ensureAlpha().png().toBuffer();
const base = await sharp("public/lana/escenas/consultorio_mapa.webp").extract(caja).ensureAlpha().png().toBuffer();
await sharp(base).composite([{ input: mascara, blend: "dest-in" }]).webp({ quality: 94, alphaQuality: 100 }).toFile("public/lana/objetos/equipo/platina_inicio.webp");
console.log("ok");
