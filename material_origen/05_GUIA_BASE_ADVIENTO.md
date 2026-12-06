# Cómo se construyó el calendario de Adviento (guía base para otros proyectos)

Esta guía resume cómo está hecha la web del calendario "Nico y el misterio de las 24 estrellas"
(`adviento-nico`) para poder repetir la receta en otro proyecto, por ejemplo la web del consultorio de
ortodoncia. Está escrita para que otra sesión de Claude (o una persona) pueda arrancar sin ver este repo.

## 1. La idea en una frase

Una web **a la que se entra con una "palabra mágica"**, hecha de **pantallas de lectura con ilustraciones**
(deslizar, tocar), **sin base de datos ni cuentas de usuario**. Todo el contenido vive en archivos de texto
dentro del proyecto, y la web se publica sola cada vez que se guarda un cambio en GitHub.

## 2. Herramientas usadas

| Pieza | Qué es | Para qué sirve acá |
|---|---|---|
| Next.js 16 (App Router) + React 19 | El armazón de la web | Páginas, rutas, protección de accesos |
| TypeScript | JavaScript con "revisor" de errores | Evita errores al cargar contenido nuevo |
| CSS propio (más Tailwind v4 de base) | Estilos | Cada pieza tiene su prefijo (`adv-`, `adv-l-`) |
| Lucide | Íconos | Botones y detalles |
| `next/font` (Fraunces + Lora) | Tipografías | Look de cuento |
| `sharp` | Convierte imágenes | PNG de 1024×1536 → WebP liviano (calidad 80) |
| GitHub | Guarda el código | Cada guardado = una versión |
| Vercel | Publica la web | Se actualiza solo al subir a GitHub; dominio propio |
| Vercel Analytics | Visitas | Solo páginas vistas (los eventos son del plan pago) |
| Hotmart | Venta | El acceso se manda por correo con la palabra mágica (solo en el Adviento) |

No usa: base de datos, login con correo/contraseña, servidor propio, inteligencia artificial en vivo.

## 3. Estructura de carpetas (lo importante)

```
app/                      las pantallas (rutas)
  page.tsx                página de inicio (landing / ventas)
  entrar/                 pantalla donde se escribe la palabra mágica
  calendario/             el calendario con las 24 estrellas
  capitulo/[dia]/         un capítulo (se abre según el día)
  muestra/                capítulo de prueba, abierto a todos
  terminos, privacidad, reembolso/   páginas legales
components/adviento/      piezas visuales (Lector, Calendario, Landing, estilos)
lib/adviento/
  contenido/capN.ts       UN ARCHIVO POR CAPÍTULO (texto + imágenes)
  capitulos.ts            lista de capítulos disponibles
  fechas.ts               cuándo se abre cada capítulo
  tipos.ts                la "forma" de un capítulo
  venta-config.ts         precio, enlace de pago, cupón
lib/acceso.ts             la palabra mágica (cómo se valida)
proxy.ts                  el "portero": sin palabra mágica no pasa a /calendario ni /capitulo
public/adviento/capN/     las imágenes de cada capítulo
ESTADO.md                 memoria del proyecto (decisiones y pendientes)
```

## 4. Cómo funciona cada parte

### Contenido: un archivo por capítulo
Cada capítulo (`lib/adviento/contenido/capN.ts`) tiene: título, un listado de imágenes (con texto
alternativo para accesibilidad) y un listado de **páginas**. Cada página = una imagen + unos pocos bloques
de texto (3 a 6 líneas). Los bloques pueden ser: texto normal, una cita destacada, un sobre numerado o un
cupón. Algunos capítulos tienen una parte "Extra" al final. Para sumar un capítulo nuevo: crear el archivo,
convertir las imágenes y agregarlo a `capitulos.ts`. Nada más.

### El lector (la pantalla de lectura)
Componente `Lector.tsx`: pantalla a 375 px (celular primero), imagen arriba y texto abajo, barra de
progreso, flechas y deslizar con el dedo, y teclado. Todo texto se verificó para que no se desborde en
celulares chicos (375×812 y 360×640).

### El acceso con palabra mágica (sin cuentas)
- Una sola palabra para todos, guardada como variable de entorno `ADVIENTO_CLAVE` (nunca en el código).
- Al acertar, el navegador guarda una cookie con la **huella** (hash) de la palabra, no la palabra.
- `proxy.ts` revisa la cookie: si no está, manda a `/entrar`. Si se cambia la palabra, todas las cookies
  viejas dejan de valer (sirve para cortar accesos compartidos).
- La landing, el capítulo de prueba y las páginas legales son públicos.

### Desbloqueo por fecha
`fechas.ts` define cuándo se abre cada capítulo (a las 00:00 de Uruguay). El servidor lo valida, no solo la
pantalla. Para probar en la computadora existe `ADVIENTO_FECHA_SIMULADA` (se ignora en producción).

### Progreso del lector
Se guarda en el propio navegador (`localStorage`): qué capítulos leyó. Sin cuentas, sin servidor.

### Landing (página de ventas)
Estructura fija: gancho, problema, solución, qué incluye, oferta, garantía, preguntas frecuentes, pie legal.
Textos derivados de la ficha del cliente ideal (ver `FICHA-AVATAR` en el proyecto Insieme).

## 5. Método de trabajo que funcionó

1. **Un capítulo por vez:** zip de 30 imágenes numeradas → convertir a WebP → texto copiado LITERAL del PDF
   original → verificar que coincide → recorrer todas las páginas en pantalla de celular → commit local →
   la dueña dice "subilo" → push.
2. **Verificar siempre:** `tsc --noEmit` (tipos), `eslint`, `next build`, y mirar la pantalla.
3. **Memoria en `ESTADO.md`:** cada paso se anota (qué se hizo, qué falta).
4. **Nada se sube sin OK explícito.** Claves y secretos solo en Vercel, nunca en el chat.
5. **Prompts de imágenes:** se entrega un prompt único por capítulo (24 escenas + 6 extra) con estilo,
   personajes fijos y descripción de cada escena; la dueña genera las imágenes y las pasa en un zip.

## 6. Lo que se puede reutilizar tal cual

- El esqueleto: Next.js + estructura de carpetas + `proxy.ts` + `acceso.ts` + `fechas.ts`.
- El **Lector** (para cuentos, instrucciones paso a paso, "cómo cuidar tus brackets").
- El método de contenido por archivos de texto + imágenes WebP.
- El flujo GitHub → Vercel, el `ESTADO.md` y el método de verificación.

## 7. Adaptación sugerida para el consultorio de ortodoncia

Pantalla de inicio con tres entradas: **Niños · Adolescentes · Adultos.**

- **Niños:** cuento ilustrado o historieta (mismo Lector), consejos de higiene en formato corto con
  dibujos, un juego simple (por ejemplo, "cepillado de las 3 zonas" o memoria de objetos) y estrellitas por
  constancia.
- **Adolescentes:** indicaciones en tarjetas cortas (elásticos, higiene con aparato, qué comer y qué evitar,
  qué hacer si algo se despega), tono directo y sin infantilizar.
- **Adultos:** guía clara y ordenada por temas (higiene, molestias normales, cuándo llamar al consultorio).
- **Para todos:** contacto del consultorio / urgencias, y lo que toca en cada etapa del tratamiento.

Cosas que **cambian** respecto al Adviento:
- **Sin palabra mágica para lo básico** (las indicaciones deben ser fáciles de abrir). Se puede mantener un
  QR en el consultorio que abre la web directamente; la palabra mágica solo si hay contenido reservado.
- **Sin ventas ni cupón:** se quita la landing de ventas y Hotmart; la pantalla de inicio es de elección.
- **Contenido de salud:** redactar con la odontóloga (la dueña) como autora; evitar prometer resultados
  ("tendrás una sonrisa perfecta en X meses"); aclarar que las indicaciones **no reemplazan** la consulta.
- **Privacidad:** no pedir datos de pacientes ni fotos en la web; si se quiere guardar progreso, hacerlo en
  el propio dispositivo. Si en el futuro hay datos clínicos, necesita un diseño aparte (Ley 18.331 de
  Uruguay) y consentimiento de padres en menores.
- **Mensaje a los niños:** positivo, sin miedo ni culpa por el cepillado.

## 8. Preguntas para arrancar el proyecto del consultorio

1. ¿Cómo se va a abrir? (QR en el consultorio, enlace por WhatsApp, redes, todos).
2. ¿Con qué nombre/marca del consultorio y qué colores o logo?
3. ¿Quién es el público principal y qué consejos son los más pedidos hoy?
4. ¿Hay indicaciones ya escritas (folletos, PDFs) que se puedan reutilizar?
5. ¿Qué tipo de cuento/historieta querés para niños (personaje, tono)?
6. ¿Qué juego sería el más útil (higiene, elásticos, hábitos)?
7. ¿Dominio propio o dirección de Vercel?
