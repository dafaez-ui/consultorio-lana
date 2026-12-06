# LOTE G — Capítulo 3: «El sillón espacial»

Acceso: sillón dental · Recompensa: **Curiosidad** (muelita 03, la estrella). Guion 03.01–03.06.

## Qué reutiliza y qué falta
| Pantalla | Escena | Estado |
|---|---|---|
| 03.01 Una silla muy extraña | `cap03_p01` (Pérez astronauta sobre el sillón) | ⏳ G1 |
| 03.02 Preparados para despegar | `cap03_p02` (Tomi sentado, Lana muestra los botones) | ⏳ G2 |
| 03.03 Tú eres el piloto | `cap03_fondo` (consultorio SIN sillón) + 3 capas del sillón | ⏳ G5 y G6 |
| 03.04 Un viaje imaginario | `cap03_p04` (fantasía espacial de lana) | ⏳ G4 |
| 03.05 ¿Para qué sirve? | `cap03_p05` (Lana junto al sillón, Tomi cómodo) | ⏳ G3 |
| 03.06 La tercera muelita | `escenas/consultorio_mapa` + muelita 03 por código | ✅ no hace falta imagen |

**Adjuntar siempre:** `cap02_p03` (base de encuadre), `consultorio_vacio_original` (= el mapa, sin personajes), `plantilla_lana`, `plantilla_tomi`, `perez_saludo_v2`.

**Reglas:** vertical 9:16, 941×1672; mamá NO aparece en este capítulo; el 28 % superior y el 18 % inferior sin personajes ni objetos importantes; sin texto.

## G1 → `cap03_p01.webp` (edición de `cap02_p03`)
> Edita `cap02_p03` **sin cambiar cámara, sala, sillón, carrito ni luz**. **Quita a mamá** (el suelo donde estaba queda limpio). Tomi se queda de pie a la izquierda del sillón, mirándolo con asombro y curiosidad. El **Ratoncito Pérez v2** (mismo diseño exacto) aparece **de pie sobre el asiento del sillón**, con un **casco de astronauta de cristal transparente** (pequeño, redondo, sin ocultar su cara ni sus orejas) y los brazos levantados, muy contento. La **Dra. Lana**, a la derecha, se ríe con una mano sobre la boca, con su diseño exacto. Sin texto.

## G2 → `cap03_p02.webp` (edición de `cap02_p03`)
> Misma cámara y sala que `cap02_p03`, **sin mamá**. **Tomi está sentado con cuidado en el sillón dental**, con las manos sobre los reposabrazos, tímido pero emocionado. La **Dra. Lana**, de pie al lado del sillón, **le muestra con un dedo los dos botones del reposabrazos**. **Pérez v2 con casco de astronauta** está de pie sobre el respaldo del sillón, con un puño en alto, gritando de alegría. Diseños exactos de los tres. Sin texto.

## G3 → `cap03_p05.webp` (edición de `cap02_p03`)
> Misma cámara y sala, **sin mamá**. **Tomi** descansa **cómodo y sonriente en el sillón, ligeramente reclinado**. La **Dra. Lana** está de pie junto a él, hablándole con calma, con una mano abierta hacia el sillón. **Pérez v2** (sin casco) está sentado en el suelo, sobre la alfombra, mirándolos con curiosidad. Sin texto.

## G4 → `cap03_p04.webp` (escena nueva, fantasía)
Adjuntar además `consultorio_vacio_original` solo por el diseño del sillón.
> Escena imaginaria de miniatura de **amigurumi real**, vertical 9:16, 941×1672. Un **cielo nocturno tejido** en azul marino y lila pastel con **estrellas de hilo dorado**, **planetas de lana** (turquesa con anillo crema, rosa empolvado, lila) y una **luna crema**. En el centro, **el sillón dental turquesa flotando como una nave espacial** (mismo diseño del consultorio) con **Tomi sentado**, sonriendo, con una mano levantada. A la derecha, **Pérez v2 con casco de astronauta flotando**, con las patitas abiertas. Sin la Dra. Lana. El 28 % superior y el 18 % inferior tranquilos (solo cielo estrellado). Sin texto.

## G5 → `cap03_fondo.webp` (edición de `consultorio_vacio_original`)
> Edita el consultorio adjunto: **quita por completo el sillón dental turquesa** (también su reposacabezas, base y mangueras unidas a él), dejando la **alfombra redonda** y el suelo limpios y completos donde estaba. **Todo lo demás idéntico**: puerta, lámpara, ventana, cuadro, cajoneras, lavabo, cofre, carrito con instrumental. Mismo encuadre 9:16, sin personajes.

## G6 → las 3 capas del sillón (PNG, transparencia real)
Para poder subirlo, bajarlo y reclinarlo hay que separar el sillón en piezas. **Las tres con el mismo lienzo 1254×1254 y cada pieza en la misma posición que tendría en el sillón completo** (así encajan al superponerlas).
> Usando **exactamente el sillón dental turquesa del consultorio adjunto** (mismo diseño, misma vista tres cuartos, mismo tejido), genera tres PNG con transparencia real, lienzo cuadrado 1254×1254, sillón centrado y grande. En cada archivo aparece **solo su pieza**, sin sombra ni suelo; completa con tejido lo que queda oculto detrás de otra pieza (así no habrá huecos al moverlas):
> 1. `sillon_base.png`: el **pie y la columna** (base redonda y soporte central).
> 2. `sillon_asiento.png`: el **asiento con los reposabrazos y el apoyapiernas**.
> 3. `sillon_respaldo.png`: el **respaldo y el reposacabezas**, con el borde inferior prolongado un poco hacia abajo (queda tapado por el asiento).
> Además `sillon_completo.png` con las tres piezas juntas, para comprobar que encajan.

**Plan B** si no consigue separarlas bien: solo `sillon_completo.png` y `sillon_base.png`. Yo animo subir/bajar y un reclinado ligero con el sillón completo.

## Orden sugerido
1. **G1, G2, G3 y G4** (las escenas narrativas, el capítulo ya se puede leer).
2. **G5 y G6** (el juego de los botones).
