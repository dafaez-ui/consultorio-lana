# ESTADO — El Consultorio de Lana
*El misterio de las 12 muelitas doradas* · Última actualización: 2026-11-27

Memoria del proyecto para retomarlo en cualquier sesión. Actualizar al cerrar cada paso.

## Documentos de origen (`material_origen/`)
`LEEME_PRIMERO.md`, `01`–`05`, `Guion_original.pdf` y `referencias/` (8 PNG).
Prevalecen 01–04; la guía 05 (Adviento) es solo metodología (su propuesta de web clínica gratuita NO aplica).
**El PDF es la autoridad del guion.** Verificado el 2026-11-27: `02_CUENTO_COMPLETO.md` coincide palabra por palabra con las 20 páginas del PDF (única diferencia: el PDF omite el `#` en el color turquesa `8FCACB`; usar `#8FCACB`).

## Decisiones confirmadas por la autora (2026-11-27)
- **Dra. Lana (identidad definitiva):** cabello largo, lacio, color miel, raya central; ojos negros brillantes tipo cuenta de amigurumi; nariz pequeña tejida; mejillas rosadas; sonrisa suave bordada; uniforme odontológico azul marino sobre camiseta blanca de manga larga; pendientes pequeños, collar dorado circular y reloj inteligente. 100 % crochet, sin rasgos humanos hiperrealistas ni estilo Pixar. (Autoridad visual: `perfil_dra_y_perez.png`, `dra_brazos_cruzados.png`, `poses_dra_referencia.png`.) Imágenes definitivas de referencia las entregará la autora cuando se necesiten.
- **Pérez:** nunca cambia: cuerpo crema, orejas grandes con interior rosado, ojos negros tipo cuenta, chaleco turquesa, moño rojo, bolso marrón cruzado con una muelita blanca.
- **Cofre mágico:** VIOLETA con detalles dorados. Todas sus versiones idénticas en diseño (cerrado, abierto vacío, parcialmente lleno, lleno con 12 muelitas). La referencia de escena (`cofre_escena_referencia.png`) lo muestra azul marino: usar solo como composición, no como color.
- **Tomi y mamá: APROBADOS el 2026-11-28** mediante hojas de identidad guardadas en `referencias_oficiales/personajes/plantilla_tomi.webp` y `plantilla_mama.webp` (adjuntarlas SIEMPRE como referencia al generar escenas).
  - Tomi: cabello castaño desordenado, suéter mostaza de cuello alto, pantalón beige, zapatos blancos; expresiones contento/curioso/nervioso/sorprendido.
  - Mamá: cabello castaño oscuro ondulado a los hombros, cárdigan **rosa más oscuro (rosa viejo/terracota) aceptado por la autora** aunque el guion dice «rosa empolvado», pantalón crema, zapatos crema.
  - Escala en escenas: Tomi ≈ 65 % de la altura de mamá, cabeza proporcionalmente más grande.
- **Casita:** las versiones puerta cerrada / puerta abierta deben ser exactamente la misma casita (perspectiva, luz, colores, composición). Pérez debe entregarse como **imagen independiente con fondo transparente** para animarlo por código.
- **Consultorio:** ya existe una versión visual aprobada que la autora entregará en la etapa del mapa (probable base: `consultorio_ultima_version.png`). Estilo: crochet mágico, colorido, tonos pastel cálidos, sin exceso de saturación ni de adornos. Objetos interactivos fácilmente identificables; el sillón dental completo y visible.
- **Capítulo 12:** se desbloquea con las 11 primeras muelitas; la 12.ª se obtiene dentro del capítulo (12.04) y permite abrir el cofre. El botón «Siguiente capítulo» se sustituye por una acción especial de apertura del tesoro.
- **Experiencia:** cuento mágico que cobra vida, no app convencional. Incorporar cuando corresponda: apertura animada de la puerta, destellos suaves y partículas, personajes con micro-movimientos, objetos interactivos con animación sutil que inviten a tocar, transiciones cuidadas, animación de cada muelita al unirse a la colección, apertura especial del cofre, efectos sonoros opcionales, opción de reducir movimiento. No sobrecargar; muy intuitivo para niños pequeños.
- **Metodología:** pantalla por pantalla y capítulo por capítulo. NO generar todas las imágenes por adelantado: Claude pide solo las de la etapa en curso con nombre exacto, prompt completo, referencias, composición, dimensiones, relación de aspecto y necesidad de transparencia. Si una animación requiere varias imágenes de la misma escena, indicar qué elementos deben ser idénticos entre ellas.
- **Pendiente (no inventar):** precio, dominio, enlace/checkout Hotmart, palabra mágica definitiva (`lib/lana/config-comercial.ts`, todo `null`).
- **No publicar ni hacer push sin autorización explícita.** No modificar textos educativos sin consultar.

## Inconsistencias del material (resueltas o abiertas)
- Dra. Lana: guion dice «castaño claro con reflejos / ojos marrones»; la guía 03 y la autora confirman miel y ojos negros → **gana 03**.
- Cap. 8: el cierre aparece en página aparte; sin consecuencia.
- Referencias: `consultorio_colorido_referencia.png` (cofre violeta, más saturado) y `consultorio_ultima_version.png` (más pastel, base de composición).
- Abierta: el mapa referencia 9:16; falta confirmar si se desea panorámico en escritorio (decidir en etapa 3).

## Estilo v2 «tejido de verdad» (decisión 2026-11-29)
- La autora quiere imágenes que parezcan **amigurumi real fotografiado** (fibras, puntadas, ropa de punto, hebras en el cabello, luz cálida de estudio, desenfoque suave solo en escenas narrativas; nítido en mapas), no dibujo animado. Candidatas en `referencias_oficiales/estilo_v2_candidato/`. Pedido/prompts: `docs/PILOTO_ESTILO_V2.md`.
- **Prueba piloto superada (2026-11-29):** `perez_saludo_v2` (recorte limpio, 286 KB), `casa_cerrada_v2` y `casa_abierta_v2` (misma geometría; solo difieren puerta e interior y micro-textura) y escena Tomi+mamá (identidad correcta, zonas superior e inferior libres). Pesos tras WebP q82: 183–315 KB. Resolución recibida 941×1672 (9:16 exacto, algo menor que 1080×1920: aceptable).
- Valores v2 por defecto: Pérez con orejas grandes y botones crema; mamá con cabello castaño oscuro ondulado a los hombros y aros de perla pequeños; Tomi sin mochila.
- **Decisión narrativa:** al abrir la puerta de la casita se ve el **consultorio** en miniatura (sillón turquesa, lámpara, cajonera), coherente con el cap. 2. La imagen `casa_abierta_v2` sirve para la introducción y para cap02_p02 (no hace falta un tercer estado). Pérez se coloca delante, a la derecha del arco, para no tapar el interior.
- **Introducción completa en v2 (2026-11-29):** `casa_cerrada_v2`, `casa_abierta_v2`, `perez_saludo_v2`, `intro_cofre_fondo_v2` (cofre violeta abierto y vacío a la derecha, 205 KB) y `perez_preocupado_v2` (233 KB) integrados en `lib/lana/contenido/intro.ts` (picaporte x .513 y .465 w .15 h .085; Pérez saludo delante a la derecha del arco; Pérez preocupado a la izquierda del cofre). Los archivos del estilo anterior se borraron de `public/lana/`; los originales siguen en `entrega_etapa3/lote_a/`.
- **Aviso de coherencia de Pérez preocupado v2:** tiene **pies rosados** y mejillas como discos tejidos, mientras `perez_saludo_v2` tiene pies crema y rubor suave. Aceptado provisionalmente; se puede regenerar para igualarlo.
- **Pendiente en v2:** plantillas de Lana/Tomi/mamá, muelitas, habitación de Tomi y mapa del consultorio.
- Herramienta: `scripts/limpiar-sprite.mjs <entrada> <salida.webp>` limpia personajes con alfa (quita ruido, opacidad ~98 % → 100 %, halos) y recorta.

## Lote E recibido (2026-11-29)
- **Mapa real integrado:** `public/lana/escenas/consultorio_mapa.webp` (941×1672, 315 KB; todo nítido, sin personajes, los 12 objetos reconocibles). Las 12 zonas táctiles están calibradas en `lib/lana/contenido/doce-muelitas.ts` (verificado con superposición). Objetos del carrito (dentadura, vaso de cepillos, espejo, jeringa, aspirador, micromotor) a 65–75 % de la altura; sillón, lámpara, cofre y puerta en la pared.
- **Dra. Lana y Tomi del mapa como capas: INTEGRADOS (2026-11-29).** `personajes/lana_mapa.webp` (740×1953) junto a la puerta (x .165, base .655, ancho .172) y `personajes/tomi_mapa.webp` (780×1940, mano levantada) a la derecha del sillón (x .62, base .66, ancho .119; mide 65 % de Lana). Limpiados con `scripts/limpiar-sprite.mjs`. El sillón queda completo. Si el sprite no existe, su zona se ve provisional.
- **Hojas aprobadas:** `referencias_oficiales/personajes/plantilla_lana.webp` (4 vistas + 4 bustos) y `plantilla_lana_mascarilla.webp` (tapabocas azul claro y guantes turquesa, 2 vistas). Cabello algo más caramelo/cobrizo que «miel»; aceptado como coherente con `dra_lana_foto`. Original del consultorio vacío en `estilo_v2_candidato/consultorio_vacio_original.webp`.
- `cap02_p03.webp` recibida e integrada (`public/lana/cap02/`): Lana saluda a Tomi y a mamá dentro del consultorio, con el carrito de instrumental; **ojo:** su encuadre no coincide exactamente con el mapa (el carrito está ~100 px más abajo), así que sirve como escena propia, no como edición del mapa.
- **Revisión clínica pendiente (odontóloga):** anatomía del aspirador, jeringa triple, micromotor y dentadura del carrito.

## Capítulo 2 programado (2026-11-29)
- Contenido literal en `lib/lana/contenido/cap02.ts`; probado de punta a punta (llave → puerta → casita abierta → Lana → p04 → búsqueda de 3 objetos → muelita 02 → cierre; progreso 1 y 2 sin duplicar).
- **Interacciones nuevas:** `buscar` (tocar objetos; `enOrden`, `avanzarAlTerminar`; opcional, se puede saltar con «Siguiente») y `capas` en una pantalla (personajes decorativos, p. ej. Pérez sobre la casita).
- Pantallas 05 y 06 reutilizan `escenas/consultorio_mapa.webp`: el cepillo y el espejo son los del carrito; la muelita pequeña (`muelita_02`) se coloca por código en el suelo junto a la puerta (x .2, base y .64) y se ilumina en la 06.
- Pérez aparece sobre la casita (p01–p02) con `perez_saludo_v2`.
- **Cap. 2 con todo su arte (2026-11-29):** `cap02_p04.webp` (mamá toma la mano de Tomi; edición correcta de p03, 294 KB) y `objetos/llave_dorada.webp` (607×1199, crochet dorado con lazo turquesa, 117 KB). La llave se coloca en el césped junto a Pérez (x .52, base .25, ancho .09). Pantallas de la casita con `halo: "claro"` (halo blanco más intenso, a pedido de la autora) para que el texto se lea sobre tejado y hojas. Pendiente de aprobación visual de la autora.

## Capítulo 3 en curso (2026-11-30)
- Pedido completo en `docs/LOTE_G_CAPITULO_3.md` (8 imágenes: p01, p02, p05, p04, fondo sin sillón y 3 capas del sillón + completo). Recibida y aprobada: `cap03/cap03_p01.webp` (Pérez astronauta sobre el sillón, Tomi a la izquierda, Lana riendo, sin mamá). Pendiente el resto y programar `cap03.ts` (interacción de botones subir/bajar/reclinar).

- **Decisión de la autora (cap. 3):** los botones del sillón están en el **reposabrazos izquierdo (el del lado del espectador izquierdo)** y por eso la Dra. Lana va a la **izquierda** del sillón en cap03_p02. Un primer intento de p02 en un chat nuevo de ChatGPT salió mal: estilo más de dibujo (caras lisas, gestos exagerados), cámara y proporciones distintas a la base. Se rehace partiendo de cap03_p01 aprobada y con expresiones sutiles.

## Método de poses sueltas (2026-11-30)
- Las ediciones de escenas completas en ChatGPT perdían tejido, cambiaban la cámara o el pelo de Tomi. **Nuevo método:** el fondo (consultorio, casita…) se mantiene y los personajes se piden como **hojas de poses sobre verde croma #00FF00** (3×2, misma escala) que se recortan con `scripts/extraer-poses.mjs <hoja> <salida> <prefijo>` (alfa suave, sin halo verde, sin reescalar). Se componen por código.
- **18 poses integradas** en `public/lana/poses/` (webp con alfa, 30–55 KB c/u). Hojas originales en `referencias_oficiales/hojas_poses/`.
  - **Tomi 01–06:** de pie neutro · de pie nervioso mirando a su izquierda · de pie mirando arriba · sentado de 3/4 · sentado reclinado · de pie con mano levantada.
  - **Lana 01–06:** de frente · perfil señalando a la derecha · 3/4 manos juntas · riendo con mano en la boca · inclinada con mano abierta · con tapabocas y guantes.
  - **Pérez 01–06:** saludando · con casco y puño en alto · con casco flotando · sentado de frente · mostrando bolsito abierto · preocupado con patita en la mejilla.
- Tamaños aproximados (px): Tomi ~240×485 de pie; Lana ~200×497; Pérez ~354×485 (Pérez NO está a escala con Tomi/Lana: escalar por código; Tomi ≈ 65 % de la altura de Lana, Pérez ≈ cabeza de Tomi).
- Cap. 3: las escenas p01/p02/p05 se componen con `cap03_fondo` (consultorio sin sillón) + capas del sillón + estas poses; p01 aprobada tal cual.

## Sillón por capas y fondo del cap. 3 (2026-11-30)
- **Recibidos e integrados:** `public/lana/cap03/cap03_fondo.webp` (consultorio sin sillón; 941×1672; ojo: aquí el mueble de la pared es una encimera continua y las mangueras no están, distinto al mapa) y `public/lana/objetos/sillon/` con `sillon_completo`, `sillon_base`, `sillon_asiento`, `sillon_respaldo` y `sillon_mangueras` (webp con alfa, **todos 890×962 con el mismo recuadro: se superponen sin huecos**). Verificado: apilar base+asiento+respaldo ≈ sillón completo. Script: `scripts/extraer-capas.mjs`. Originales en `referencias_oficiales/`.
- **Prueba de composición aprobada en espíritu:** `docs/previews/cap03_p02_prueba.webp` = fondo + sillón (escala .42, esquina sup. izq. en x 300, y 650) + Tomi sentado `tomi_04` (altura 334 px) + Lana `lana_02` señalando los botones del reposabrazos **izquierdo** (altura 470 px, base y 1085) + Pérez con casco `perez_02` sobre el respaldo (altura 200 px) + dos botones dibujados por código (amarillo y lila) en el reposabrazos cercano.
- **Sillón orientado:** respaldo a la izquierda y asiento hacia la derecha: Tomi sentado mira hacia la derecha/centro; `tomi_04` y `tomi_05` (reclinado) encajan.
- **Pendiente:** programar `cap03.ts` con estas composiciones por capas y la interacción «Tú eres el piloto» (subir, bajar, reclinar con límites; alternativa por toque). p04 (fantasía espacial) sigue sin imagen; p01 = `cap03_p01.webp` aprobada.

## Capítulo 3 programado (2026-11-30)
- Contenido literal en `lib/lana/contenido/cap03.ts`. Probado a 375×812: 6 pantallas en orden; p02 y p05 compuestas por capas sobre `cap03_fondo` con el sillón y las poses sueltas (helper `capa()` en píxeles de 941×1672); progreso 1-2-3 sin duplicar; cierre con «Curiosidad» y secreto de Pérez.
- **Interacción nueva `sillon` («Tú eres el piloto»):** base fija; asiento y respaldo suben/bajan (3 niveles de 1,8 % de la altura); el respaldo se reclina (3 niveles de 7°, pivote 40 % / 66 %); botones Subir, Bajar, Reclinar y Enderezar; en cada tope un mensaje amable («¡Ya está lo más abajo!»…); sin cronómetros ni errores; se puede saltar con «Siguiente»; `aria-label` con el estado; con movimiento reducido la transición se apaga. Botones de reposabrazos: `objetos/boton_amarillo|lila.webp` (generados por código).
- Pantalla 03.03 solo muestra el sillón (sin personajes) para que el niño sea el piloto.
- **Proporciones corregidas (2026-12-01):** Tomi salía demasiado grande dentro de `sillon_con_tomi` (cabeza mayor que la de Lana). Se redujo el sillón+Tomi a escala .36 → (323,685, 300×368) y Lana_02 a 455 px de alto en x 94 (base y 1110); botones 15 px en (350,857) y (369,860). Regla: cabeza de Tomi ≈ 75 % de la de Lana.
- **RESUELTO (2026-12-01): `objetos/sillon/sillon_con_tomi.webp`** (832×1022, 253 KB) — ChatGPT entregó el sillón con Tomi sentado derecho sobre verde (mismo ángulo y escala que `sillon_completo`); recortado con `extraer-capas.mjs` junto al sillón liso (recuadro común left 198, top 78). Colocado en (302,625, 349×429) en p02 y p05. Botones de reposabrazos ahora a la izquierda de la mano de Tomi (334 y 356, y 826–829, 18 px); Lana_02 en x 112. Ya no se usan `tomi_04`/`tomi_05` en el sillón. Original en `referencias_oficiales/hojas_poses/sillon_con_tomi_original.webp`.
- **Pose objetivo de Tomi (2026-12-01):** la autora quiere a Tomi **sentado derecho, espalda pegada al respaldo, mirando al frente, manos en los reposabrazos, piernas hacia delante sobre el asiento** (referencia: `para_chatgpt/referencia_pose_tomi_sentado.png`). Las poses sueltas tomi_04 (inclinado) y tomi_05 (reclinado) no lo logran. Se pide a ChatGPT una pieza `sillon_con_tomi` sobre verde, mismo lienzo y ángulo que `sillon_completo`, para sustituir SILLON + Tomi en p02/p05.
- **Ajuste final p02/p05 (2026-12-01):** a pedido de la autora, Tomi más atrás en el asiento (`TOMI_RECLINADO` en 376,718, giro −9°) y, en p02, Pérez de pie sobre la **encimera de la derecha** (585,632; 93×128), entre la lámpara y el dispensador de jabón, sin tapar la cabeza de la lámpara. Aviso: si la autora ve la versión anterior, recargar con Ctrl+F5 (caché).
- **Tomi con la espalda en el respaldo (2026-12-01):** había un hueco entre su espalda y el respaldo. Las capas de escena aceptan ahora `giro` (grados) y `origen` (transform-origin); Tomi reclinado = `TOMI_RECLINADO` en `cap03.ts`: (396,704, 207×280) girado −9° con origen 18 % / 82 %. Probado también −12° y −15°: con más giro los pies se levantan del asiento.
- **Tomi bien sentado (2026-12-01):** la autora notó que Tomi no estaba sentado en el asiento (pose de silla con las piernas colgando). Ahora usa `tomi_05` (reclinado) en p02 y p05 en (410,700, 207×280): espalda contra el respaldo, cadera sobre el cojín, piernas a lo largo del asiento, pies al final del cojín. `tomi_04` (sentado de silla) NO sirve para este sillón largo e inclinado.
- **Corrección de proporciones (2026-12-01):** la autora vio que en p02 los botones caían sobre el asiento (junto al codo de Tomi) y no sobre el reposabrazos, y que Tomi quedaba demasiado grande. Ahora: botones sobre el reposabrazos (360,822 y 392,827; 20 px), dedo de Lana sobre ellos (Lana_02 h 422 en x 142), Tomi sentado h 283 (≈65 % de Lana), Pérez h 170. p05: Tomi_05 h 280, Lana_05 h 427, Pérez_04 h 130. Regla: Lana ≈ 425 px, Tomi de pie ≈ 275 px en el fondo del cap. 3 (el carrito está ~110 px más arriba que en cap02_p03).
- **Capítulo 3 COMPLETO (2026-12-01):** `cap03/cap03_p04.webp` recibida: ChatGPT entregó escenas completas (sillón volando con Tomi reclinado saludando + Pérez flotando con casco, cielo nocturno tejido, planetas y luna) en vez de solo el fondo. Se usó la segunda versión (cielo despejado arriba) recortada a 9:16 exacto (982→901 px de ancho, sin deformar; 262 KB). La otra queda en `referencias_oficiales/estilo_v2_candidato/cap03_p04_alternativa.webp`. Texto claro sobre fondo oscuro con `halo: "oscuro"` (clase `.texto-sobre-oscuro`). Pendiente de aprobación visual de la autora.

## Capítulo 3 APROBADO por la autora (2026-12-01)
- Aprobadas las pantallas 2 y 5 tras ajustar proporciones. Siguiente: capítulo 4 «Una estrella sobre mi cabeza» (lámpara). Pedido en `docs/LOTE_H_CAPITULO_4.md`: hoja de poses de Pérez (gafas de sol, buscando), fondo sin lámpara y lámpara encendida/apagada sobre verde. Pantallas 04.01 y 04.05 reutilizan arte existente (sillon_con_tomi y mapa).

## Capítulo 4 programado (2026-12-03) — pendiente de aprobación de la autora
- Recibidas: hoja de poses 2 de Pérez (`poses/perez2_01..06`: 01 gafas de sol brazos en jarras, 02 gafas brazos cruzados, 03 agachado buscando, 04 a cuatro patas de perfil, 05 señala arriba, 06 celebra), fondo sin lámpara (`cap04/cap04_fondo.webp`) y lámpara encendida/apagada (`objetos/lampara/`, mismo lienzo; `luz_suave.webp` generada por código). Originales en `referencias_oficiales/cap04` y `hojas_poses`.
- Contenido literal en `lib/lana/contenido/cap04.ts` (04.01–04.05), compuesto por capas; helper compartido en `contenido/composicion.ts`.
- Interacción nueva `interruptor`: botón «Encender/Apagar la luz» o tocar la lámpara; fundido lento sin destellos; se puede avanzar sin usarla.
- `extraer-poses.mjs` ahora asigna cada figura a su celda por el centro (no recorta poses que cruzan el borde).
- 04.05 usa el fondo del cap. 4 con la lámpara encendida, sillón con Tomi, Dra. Lana, Pérez celebrando y la muelita 04 a la derecha de la lámpara (x .725, y .575, w .24), en lugar del mapa. La autora pidió conservar el sillón (2026-12-03): en las escenas del consultorio de un mismo capítulo no deben desaparecer los muebles entre pantallas.
- Corrección de la autora (2026-12-03): 04.04 debe conservar el sillón con Tomi; sillón y doctora corridos 75 px a la izquierda y Pérez más grande bajo la mesa.
- Verificado en móvil 375×812: 5 pantallas, interruptor, recompensa y progreso (4 muelitas); tsc, eslint y 5 tests OK. Sin build de producción desde el cap. 1. Nada publicado.

## Capítulo 4 APROBADO por la autora (2026-12-03)
- Aprobado tras reponer el sillón en 04.04 y 04.05. Siguiente: capítulo 5 «El espejito explorador». Pedido (prompt único + referencias en `para_chatgpt/cap05/`) en `docs/LOTE_I_CAPITULO_5.md`; esperando las 5 imágenes.

## Capítulo 5 en curso (2026-12-07)
- Recibidas 3 de 5 imágenes del Lote I: I1 hoja de poses 2 de la Dra. Lana con el espejo (`hojas_poses/hoja_lana_poses_2.webp` → `public/lana/poses/lana2_01..06`, mismo pelo y uniforme que la hoja aprobada), I2 espejo suelto (`objetos/espejo/espejo_dental.webp`, 400×1447) e I3 Pérez frente al espejo con su reflejo (`cap05/perez_espejo.webp`, una sola imagen Pérez+espejo; la variante con espejo más chico quedó en `referencias_oficiales/cap05/` como alternativa). Originales en `referencias_oficiales/cap05` y `hojas_poses`.
- Observación de arte: en la pose 5 de la doctora solo lleva guante en la mano del espejo; el espejo en mano se ve más chico que el espejo suelto (aceptable, es perspectiva de mano).
- Faltan I4 `cap05_p03.png` (Tomi + mano de la doctora con el espejo) e I5 `cap05_p04.png` (dentadura abierta). Sin programar todavía `cap05.ts`.
- Proceso: este contenedor no tenía `node_modules`; `npm ci` antes de usar los scripts. No hay `.gitignore` que excluya `node_modules` (no commitearlo).

## Guía de bienvenida del mapa (2026-12-07)
- Pedido de la autora: al entrar por primera vez al consultorio debe decir qué hacer. Tarjeta «¡Bienvenido! Toca lo que brilla para empezar. Cada objeto guarda una muelita dorada.» con botón «¡Entendido!» (`guia-mapa` en `Mapa.tsx`/`escenas.css`), arriba para no tapar la puerta del cap. 1. Se muestra solo si `guiaMapaVista` es falso y no hay capítulos completados; al cerrarla se guarda `guiaMapaVista` en el progreso (campo nuevo, sin cambiar la versión del almacén). «Reiniciar progreso» la vuelve a mostrar.
- Vercel (2026-12-07): proyecto `consultorio-lana` conectado a GitHub, variables `LANA_CLAVE` (la pone la autora) y `LANA_COOKIE_SECRET`, protección de Vercel activa. Primer `npm run verificar` completo con build: OK.

## Corrección de la intro y arte completo del cap. 5 (2026-12-07)
- Error narrativo detectado por la autora: en la intro, al abrir la puerta de la casita de Pérez se veía el consultorio. El guion dice que ahí vive Pérez y que el consultorio es el de su amiga; el consultorio se descubre en el cap. 2 (02.02). Ahora la intro usa `escenas/casa_abierta_perez_v2.webp` (interior de Pérez: camita, mesita con vela, estantería; misma casita que `casa_cerrada_v2`, verificado por superposición). `casa_abierta_v2` (consultorio) queda solo para el cap. 2. Esto reemplaza la «decisión narrativa» del 2026-11-29 sobre reutilizar la imagen.
- Cap. 5: recibidas I4 y I5. `cap05/cap05_p03.webp` (941×1672; Tomi en el sillón, mano de la doctora con el espejo; una franja crema en el borde inferior corta el sillón: queda tapada por los controles) y `cap05/cap05_p04.webp` (dentadura; el original venía 982×1602, se escaló al ancho 941 y se completó el tope con el muro reflejado). Con esto el Lote I está completo; falta programar `cap05.ts`.

## Exterior propio del consultorio (2026-12-07)
- La autora pidió que el consultorio por fuera sea distinto de la casita de Pérez. Nuevo edificio: clínica redondeada de lana, paredes crema y celestes, techo lila, cartel con muela sonriente, toldito celeste, puerta turquesa con arco de flores, ventana redonda con cortinas cerradas (sin muebles: el sillón se descubre solo al abrir la puerta, no repetir en la ventana). Archivos: `escenas/consultorio_exterior_cerrado_v2.webp` y `consultorio_exterior_abierto_v2.webp` (941×1672; misma geometría, solo cambia el hueco de la puerta, verificado por diferencia de imágenes). Originales en `referencias_oficiales/cap02/`.
- Cap. 2 (02.01 y 02.02) usa estas dos imágenes; recalibrados: Pérez sobre el césped (x .58, y .12, w .3), llave (sprite x .46, y .16; zona x .43, y .7), puerta (zona x .24, y .38, w .29, h .27). `casa_cerrada_v2` / `casa_abierta_perez_v2` quedan solo para la intro; `casa_abierta_v2` (consultorio en la casita de Pérez) ya no se usa.
- Observación: el texto de 02.01 y 02.02 pasa por encima del cartel de la muela (se lee con el halo claro).

## Capítulo 5 programado (2026-12-07) — pendiente de aprobación de la autora
- Contenido literal en `lib/lana/contenido/cap05.ts` (05.01–05.05), registrado en `contenido/index.ts`. 05.01 y 05.02: consultorio del cap. 4 (fondo + lámpara apagada + sillón con Tomi + botones; no desaparecen muebles), doctora con `lana2_01` (espejo en alto) y Pérez con `cap05/perez_espejo.webp` (Pérez+espejo en una sola imagen, w 250 px, pies en y 1100). 05.03: `cap05_p03`. 05.04: `cap05_p04` con 3 zonas táctiles (muelas del fondo a la izquierda, a la derecha y el fondo de arriba/paladar, con `buscar`; se puede avanzar sin tocarlas). 05.05: misma imagen con la muelita 05 grande sobre la lengua (x .37, y .27, w .26).
- No se implementó «arrastrar el espejo» (el guion permite «o tocar tres zonas»); `espejo_dental.webp` y `lana2_02..06` quedan sin usar por ahora.
- Verificado en móvil 375×812: 5 pantallas, 3 zonas, recompensa, progreso con 5 muelitas; tsc, eslint, 6 tests y build OK.
- Siguiente: capítulo 6 «Viento y gotitas» (jeringa triple). Falta redactar su pedido de imágenes (`docs/LOTE_J_CAPITULO_6.md`).

## Notas de Vercel (2026-12-07)
- Proyecto `consultorio-lana` (equipo `dafaez`). Variables `LANA_CLAVE` y `LANA_COOKIE_SECRET` en **Production y Preview** (las ramas de trabajo se despliegan como Preview; sin `LANA_CLAVE` en Preview nadie puede entrar). La palabra es secreta y solo la autora puede reescribirla.
- La dirección fija de la rama es `consultorio-lana-git-claude-keen-planck-p9kaky-dafaez.vercel.app` y apunta al último despliegue de esa rama. Cuidado: «Redeploy» de un despliegue viejo crea un despliegue nuevo con el código viejo y pisa esa dirección. Para actualizar, basta con subir un commit nuevo.

## Poses de la doctora en el cap. 4 (2026-12-07)
- La autora notó que la Dra. Lana no cambiaba de pose en todo el capítulo de la luz. Ahora: 04.01 de perfil señalando (`lana_02`), 04.02 riendo con la mano en la boca (`lana_04`), 04.03 mano abierta ofreciendo el interruptor (`lana_05`), 04.04 manos juntas explicando (`lana_03`, corrida a la izquierda), 04.05 de frente y contenta (`lana_01`). Misma altura (455 px) y mismos pies (base y 1110) en todas. Pendiente de aprobación de la autora.
- Revisión de los caps. 2 y 3 (2026-12-07): el cap. 2 ya varía (las imágenes 02.03 y 02.04 traen poses distintas; en 02.05–02.06 no aparece). Cap. 3: 03.03 no mostraba a la doctora aunque habla («¡Ahora te toca a ti!»): se añadió `lana_05` a la izquierda del sillón; 03.05 pasó a `lana_03` (manos juntas) para no repetir. Idea pendiente: en 02.05 habla Pérez y tampoco aparece.

## Capítulo 6: pedido listo (2026-12-07)
- Pedido de 5 imágenes en `docs/LOTE_J_CAPITULO_6.md` (hoja de Lana con la jeringa triple, jeringa aislada, hoja de Pérez con paraguas/bigotes al viento, efectos de aire/agua/gotita y fondo de primer plano). Todo por poses sueltas sobre verde + composición por código. Esperando las imágenes de la autora.
- Jeringa triple: la primera prueba salió rara (parecía pipa/garrafa, igual que la del carrito del mapa). La autora aportó una foto real y el diseño definitivo pasa a ser ese (mango cónico, cabezal con 2 botones turquesa/amarillo, tubito fino). El pedido del Lote J se actualizó. La jeringa del carrito de `consultorio_mapa` no coincide; es pequeña y no se toca.
- Recibidas 2 de 5 imágenes del Lote J (2026-12-07): `objetos/jeringa/jeringa_triple.webp` (1323×973; mango crema, cabezal plateado con botones turquesa y amarillo, tubito fino hacia la derecha; fiel a la foto real) y la hoja `hoja_lana_poses_3` → `poses/lana3_01..06` (alturas ~495–503 px; 01 en alto, 02 de perfil extendiendo, 03 explicando, 04 inclinada, 05 con mascarilla y guantes en las dos manos, 06 pulgar arriba). Observación: en 05 y 06 el tubito de la jeringa cruza la cara (queda sobre la boca/mascarilla); usar sobre todo 01–04. Faltan: hoja de Pérez 3, efectos y fondo de primer plano.
- Próxima tanda de retoques: en 02.05 habla Pérez («¿Puedes encontrar un cepillo, un espejo y una pequeña muelita?») y no aparece en pantalla; añadir una pose de Pérez (`perez2_05` señalando arriba, o similar) sobre `consultorio_mapa`.

## Cap. 3, pantalla 03.03 con personajes (2026-12-07)
- La autora notó que en «Tú eres el piloto» el sillón estaba vacío y no aparecían Tomi ni Pérez. El sillón interactivo se mueve por piezas (base, asiento, respaldo) y `sillon_con_tomi` es una sola pieza que no se puede separar, así que Tomi no puede quedar sentado. Solución provisional: Tomi se baja y mira de pie a la derecha (`tomi_01`, 147×296 px) y Pérez con casco sigue en la encimera (`perez_02`, igual que en 03.02).
- Solución definitiva (si la autora la quiere): pedir a ChatGPT las piezas del sillón con Tomi sentado ya separadas (base, asiento+piernas, respaldo+torso+cabeza) sobre verde, mismo lienzo, para que Tomi suba y se recline con el sillón.

## Regla del premio (2026-11-29)
- La muelita que se recoge al final de cada capítulo debe verse **grande** (ancho ≈ .26 del marco; ventana de cierre 150 px). Cap. 1: x .6, y .46, w .26; cap. 2: x .12, y .38, w .26 (la escondida de la p05 sigue pequeña: w .08).

## Mapa: sin recuadros (2026-11-29)
- La autora vio la **cuadrícula provisional** (cajas rosas rayadas 3×4) porque su navegador tenía cargada una versión antigua de la página; con una recarga se ven las zonas reales. Además pidió explícitamente **sin cuadrados**: cada objeto del consultorio es el botón de su capítulo. Ahora no hay recuadros; solo el **siguiente capítulo** tiene un halo dorado suave que late, los demás aparecen al pasar el cursor/foco, y las insignias (número, candado, estrella) son más pequeñas. Las zonas rayadas solo aparecen si falta el sprite de Lana o Tomi.
- Aviso de proceso: no ejecutar `next build` mientras corre `next dev` en la misma carpeta (puede dejar páginas obsoletas).

## Etapas
1. ✅ Análisis, plan y `ESTADO.md`.
2. ✅ Esqueleto Next.js 16 + acceso + rutas + progreso local (verificado: tsc, eslint, 5 tests, build, acceso en navegador).
3. 🟡 Introducción ✅ **completa con arte real (Lote A recibido e integrado 2026-11-27)**. Mapa: código listo con zonas provisionales; faltan Lote B (`consultorio_mapa.webp` aprobado + `dra_lana_mapa.png`) y Lote C (plantillas de Tomi y mamá). Ver `docs/PEDIDO_IMAGENES_ETAPA3.md`.
   - Lote A integrado: `casa_cerrada`, `casa_abierta` (misma casita, idénticas salvo la puerta), `intro_cofre_fondo` (cofre violeta abierto y vacío) en `public/lana/escenas/` (WebP 1080×1920, q82); `perez_saludo` y `perez_preocupado` en `public/lana/personajes/` (WebP con alfa, recortados con el mismo recuadro 938×1370 y manchas sueltas eliminadas). Originales en `entrega_etapa3/lote_a/` (fuera de Git). Script reutilizable: `scripts/procesar-lote-a.mjs`.
   - Calibrado: `ZONA_PICAPORTE` (x .595, y .522, w .155, h .088), `CAPA_PEREZ_SALUDO`, `CAPA_PEREZ_PREOCUPADO` y `PEREZ_RELACION` en `lib/lana/contenido/intro.ts`. Diálogo arriba y controles abajo para no tapar personajes ni cofre.
   - Cofre violeta del Lote A (violeta, bordes y cerradura dorados, muela sonriente en el frente) = **diseño de referencia** para todas las versiones del cofre.
4. ✅ Capítulo 1: **lector programado y probado con marcadores** (2026-11-29); faltan imágenes p02–p06, muelita 01 y los 6 iconos de emoción. Ver `docs/LOTE_D_CAPITULO_1.md`.
   - Código: `components/lana/Lector.tsx` (marco 9:16, texto arriba, controles abajo, barra de puntos, atrás/siguiente, deslizar, flechas del teclado, volver al consultorio), contenido literal en `lib/lana/contenido/cap01.ts`, registro `pantallasDe(id)` en `contenido/index.ts`, estilos `app/lector.css`. Los capítulos sin contenido muestran «llegará pronto».
   - Interacciones nuevas: `revelar` (p03: tocar el cojín cambia a la imagen con Pérez asomando), `eleccion` (p05: 6 emociones, mismo mensaje para todas, no se guarda la elección) y `recompensa` (p06: recoger la muelita, animación y ventana de cierre con «Volver al consultorio» / «Siguiente capítulo» y el secreto de Pérez).
   - Probado: 6 pantallas en orden, revelado del cojín, mensaje común de emociones, recogida de muelita, progreso (1 muelita, 1 capítulo completado), recarga a mitad de capítulo (vuelve a la pantalla 3) y repetición sin duplicar premio («ya estaba en tu colección»). `cap01_p01.webp` = escena piloto aprobada.
   - Pendiente de calibrar con imágenes reales: zona del cojín en p03 (`cap01.ts`), posición de la muelita en p06, tamaño de las opciones de emoción.
   - Decisión narrativa propuesta: mamá fuera de escena en p04–p06 (la autora no la objetó).
   - **Muelitas (2026-11-29):** hoja `muelitas_hoja` recibida y separada con `scripts/extraer-muelitas.mjs` en `public/lana/objetos/muelita_01..12.webp` (281×301, ~26 KB c/u, transparencia). Ya se usan en la pantalla de recompensa, en el cierre del capítulo y en la colección (las no conseguidas, apagadas). Observaciones: el amarillo es más «mantequilla» que dorado miel (#E7C37C) y la lupa (4) y el espejito (5) se parecen; resolución justa (~280 px de ancho). Se puede regenerar más dorada/alta resolución sin tocar código (mismos nombres).
   - **Escenas del capítulo:** `cap01_p01` = escena base aprobada. `cap01_p02` (mamá abraza a Tomi preocupado, misma sala y cámara) fue recibida visualmente pero **el archivo no llegó al disco**: pedir que la reenvíen como archivo. Un primer intento de p03 salió mal (cámara y formato distintos, Tomi de espaldas, Pérez diminuto) y otra imagen enviada era la escena base repetida.
   - **Integradas (2026-11-29):** `cap01_p02` (mamá abraza a Tomi preocupado), `cap01_p03a` (Tomi mira el cojín, mamá recoge bloques) y `objetos/perez_asoma.webp` (1254×964, transparencia limpia). Nota de proceso: las imágenes enviadas mientras Claude trabaja NO se guardan en disco; reenviarlas en un mensaje normal.
   - **Pantalla 3 (01.03) en dos tiempos:** antes de tocar el cojín se ve «De repente, algo se movió… ¡Pssst! ¡Tomi!» (tarjeta estrecha a la izquierda para dejar libre el sofá); al tocar el cojín —o pulsar «Siguiente»— Pérez sube desde detrás del cojín (recorte en `baseY` .362, x .675, w .22) y el texto pasa a «Dos grandes orejas… ¡Soy yo, el Ratoncito Pérez!… Tomi no podía creer…». El texto es literal del guion, solo repartido.
   - **Capítulo 1 con todo el arte (2026-11-29):** integrados `cap01_p04` (Pérez en el sofá muestra su bolsito a Tomi), `cap01_p05` (Pérez sentado mirando al lector), `cap01_p06` (cojín levantado y luz dorada) y los 6 iconos de emoción en `public/lana/emociones/` (400 px, ~50 KB c/u; limpiados con `scripts/limpiar-iconos.mjs`, mismo lienzo y escala). Las opciones de emoción son una sola fila de 6 (para no tapar a Pérez); la muelita 01 se coloca sobre la luz dorada (x .62, y .47, w .2); tarjetas estrechas en p03/p04/p06 para dejar libre el sofá.
   - **Texto del lector rediseñado (2026-11-29, a pedido de la autora: las cajas tapaban personajes):** sin caja; el texto va directo sobre la pared, en navy negrita con halo crema, en **pasos cortos** (`agruparEnPasos`, ≤150 caracteres por paso, sin cortar bloques ni alterar el guion). «Siguiente»/«Atrás» avanzan por pasos y luego por pantallas; en una pantalla con sorpresa (p03) se completan los pasos antes de revelar. Altura del texto ≤27 % (zona segura). La caja de controles de abajo se mantiene (queda sobre la alfombra). Esto vale para todos los capítulos siguientes.
   - Observaciones de arte: los iconos de emoción incluyen el moño rojo; el rubor de Pérez en p04–p06 es más suave que en los sprites; en p04 Pérez del sofá lleva en el bolsito una muelita que parece de ratón/diente (aceptado). Pantallas de capítulo recibidas: 941×1672.
   - Verificado en móvil 375×812: recorrido completo p1–p6 con tarjetas dentro de la zona segura, 6 iconos cargados y mensaje común. **Pendiente de revisión visual por la autora** (el panel de vista previa es estrecho): zona táctil del cojín y posición de la muelita.
   - **Cambio de plan en p03:** Pérez asomando será un sprite aparte `objetos/perez_asoma.png` (PNG transparente, cabeza+orejas+patitas con corte plano abajo) que se animará por código subiendo desde detrás del cojín; ya no se necesita `cap01_p03b`. `cap01_p03a` = edición estricta de la base (misma cámara), Tomi mirando el cojín, sin Pérez. Fallback: usar la escena base en p03.
5. Capítulos 2–12, de uno en uno. **Siguiente: Lote E** (`docs/LOTE_E_LANA_Y_CONSULTORIO.md`): plantilla v2 de la Dra. Lana, consultorio base nítido y escenas/objetos del cap. 2. Capítulo 1 aprobado por la autora (2026-11-29); tests, tsc, eslint y build OK.
6. Cofre final, diploma PDF local, kit e imprimibles.
7. Landing, muestra, legal y configuración comercial.
8. Pruebas y publicación (solo con autorización).

## Estado técnico de la etapa 2
- Next.js 16 App Router, React 19, TypeScript estricto, CSS propio (sin Tailwind por ahora), `next/font` (Fredoka + Nunito), Lucide y `sharp` instalados.
- `proxy.ts` protege `/aventura`, `/consultorio`, `/capitulo/*`, `/familias`. Públicas: `/`, `/entrar`, `/muestra`, `/terminos`, `/privacidad`, `/reembolso`.
- Acceso (`lib/lana/acceso.ts`): palabra en `LANA_CLAVE`, cookie firmada HMAC con `LANA_COOKIE_SECRET` (independiente), HttpOnly, SameSite Lax, Secure en producción; cambiar la clave invalida cookies previas; falla cerrado si falta configuración; comparación sin tildes/mayúsculas. NO es DRM. Los archivos de `public/` son accesibles por URL: si hace falta protección real de contenido premium, servirlo desde rutas autorizadas.
- Progreso (`lib/lana/progreso-logica.ts` + `components/lana/almacen-progreso.ts`): localStorage versionado (`lana:doce-muelitas:v1`), validado, tolerante a bloqueo, sin duplicar premios; reglas de desbloqueo (cap. 12 con 11 muelitas). Tests: `npm test` (node --test).
- Contenido: `lib/lana/contenido/doce-muelitas.ts` tiene los 12 capítulos (metadatos literales del guion). Las pantallas se añaden en etapas 4–5. Zonas del mapa: `null` hasta tener `consultorio_mapa.webp`.
- Marcadores de imagen pendiente: `components/lana/Marcador.tsx` (rosa rayado, claramente identificado).
- `.env.local` contiene valores de PRUEBA (no versionado). `.env.example` documenta las variables.
- `/consultorio` es una lista PROVISIONAL con botones `[dev]` solo en desarrollo.
- `robots: noindex` activo hasta autorización de publicación.

## Estado técnico de la etapa 3
- `/aventura` → `components/lana/Intro.tsx`: INTRO.01 (picaporte → puerta que se abre con luz y destellos) → INTRO.02 (Pérez entra y flota; nombre opcional, guardado solo en localStorage) → INTRO.03 (cofre vacío; «¡Comenzar la aventura!» marca `introVista` y va a `/consultorio`). Botón «anterior» en pasos 2 y 3. Textos literales del guion en `lib/lana/contenido/intro.ts`.
- `/consultorio` → `components/lana/Mapa.tsx`: marco 9:16 sin recortes (`Escena`), 12 hotspots con insignia (número / candado / estrella), siguiente capítulo con pulso, aviso amable si está bloqueado (cap. 12 pide 11 muelitas), contador 0/12, Colección (ventana) y Ajustes (sonido, volumen, narración, reducir movimiento, nombre, reiniciar con confirmación). Botón «Empezar/Continuar». Panel `[solo desarrollo]` para completar capítulos.
- Imágenes: `lib/lana/recursos.ts` comprueba en el servidor si el archivo existe en `public/lana`; si no, muestra marcador rosa «IMAGEN PENDIENTE». Páginas `force-dynamic` para detectar imágenes nuevas sin recompilar.
- Zonas del mapa: provisionales (cuadrícula 3×4, borde rosa) hasta tener `consultorio_mapa.webp`. Dra. Lana (hotspot 2) y Tomi (hotspot 8) se añadirán como capas independientes (`dra_lana_mapa.png`, Tomi tras aprobar su plantilla).
- Movimiento reducido: ajuste propio o preferencia del sistema (`data-motion` en `<html>`, `useReducirMovimiento`).
- Muelita provisional: SVG (`components/lana/iconos.tsx`); sustituir por `muelita_XX.png` en la etapa 4.
- Aviso de proceso: la vista previa integrada de Claude quedó atada a la carpeta del otro proyecto; probar con `npx next dev -p 3108` desde esta carpeta y navegar por URL (no usar `preview_start` por nombre).

## Cómo continuar
`npm run dev` → http://localhost:3000. Verificación completa: `npm run verificar` (tsc + eslint + tests + build).
Carpeta del proyecto: `...\proyecto claude\consultorio de Lana` (el proyecto «Mi dentista en casa» está en `odontologia interactiva` y es independiente: no tocar).

## Incidente 2026-11-27
Por error se instaló en `odontologia interactiva` y se sobrescribieron `package.json`, `tsconfig.json`, `.gitignore`, `.env.example` (y se modificaron `package-lock.json` y `node_modules`) del otro proyecto. La autora los restauró desde el historial de OneDrive. No volver a escribir fuera de esta carpeta.

## Capítulo 6 «Viento y gotitas» (programado)
- `lib/lana/contenido/cap06.ts` (6 pantallas, textos literales del guion). Registrado en `contenido/index.ts`.
- Nueva interacción `efectos` (tipos.ts, Lector.tsx, `.botones-efectos` en lector.css): en 06.04 tres botones (Aire / Agua / Los dos) funden el efecto que sale de la punta de la jeringa. Es opcional; se puede avanzar sin tocarla.
- 06.01–06.03 y 06.05: consultorio del cap. 4 + poses `lana3_01/02/03` y `perez3_01/03/05`; efectos colocados por la punta de `lana3_02` (60+317, 655+153).
- 06.04: `cap06/cap06_fondo.webp` + `jeringa_triple.webp`. 06.06: `gota_grande.webp` + `muelita_06.webp`.
- Imágenes recibidas y no usadas: `perez3_02/04/06`, `lana3_04..06` (5 y 6 cruzan la cara), segundo fondo alternativo.
- Pérez ya está en 02.05 (perez2_05). Pendiente: 03.03 definitivo (opcional).

## Equipo dental completo y poses de Lana 4 (2026-12-07)
- La autora notó que al equipo le faltaba la **platina** (bandeja con mangueras de jeringa, turbina y micromotor) y que el **eyector va a la izquierda del paciente, junto a la salivadera**, no en la platina.
- Recibidas y recortadas: `objetos/equipo/platina.webp` (1099×967; brazo blanco + bandeja + 3 piezas con mangueras propias; la jeringa es la oficial, tubito largo) y `objetos/equipo/salivadera.webp` (517×1438; columna con pila, grifo, vasito y 2 mangueras de aspiración con punta blanca y anillo turquesa/amarillo; abajo las mangueras terminan en «J» colgando: recortar o tapar al componer). Originales en `referencias_oficiales/equipo_dental/` (incluye la primera platina con mangueras unidas, descartada).
- La hoja de Lana con eyector en la mano (manguera cortada colgando) se descartó: parecía una soga. Lana ya no sostiene el eyector; en el cap. 7 el aspirador va aparte en primer plano.
- Hoja `hoja_lana_poses_4b` (manos libres) → `poses/lana4_01..06` (alto ~495–503 px): 01 señala a la izquierda, 02 señala a la derecha, 03 presenta con las dos manos, 04 inclinada mirando, 05 pensando con la mano en el mentón, 06 manos juntas. Mismo diseño oficial que lana_05 y lana3 (pelo grueso, escote en V, bolsillos).
- Pendiente: componer platina y salivadera en el consultorio (cap04_fondo y mapa), imágenes 2–5 del Lote K y programar el cap. 7.
- Lote K imagen 1 recibida (`hoja_tomi_perez_7`): `poses/tomi7_01..03` (257–263×~562; Tomi sorprendido, escuchando con la mano en la oreja, riendo; **sentado en un sillón turquesa pequeño propio**, no en el sillón dental) y `poses/perez4_01..03` (orejas erguidas por sorpresa, aplaudiendo, «¡ya sé!»). Los Pérez sirven tal cual; los Tomi traen su propio asiento, así que no encajan sobre `sillon_con_tomi` sin rehacerlos.
- Tomi en el sillón dental para el cap. 7 (2026-12-07): rehechas las 3 poses sobre el sillón (misma cámara). Elegida la versión 2 (`hoja_tomi_sillon_7.webp`; pelo más parecido al sillon_con_tomi original; la otra queda como `_alt`). Recortadas como `objetos/sillon/sillon7_01..03.webp` (505×739): 01 sorprendido, 02 con la mano en la oreja, 03 riendo. Para reemplazar `SILLON_CON_TOMI` en el cap. 7: `capa(..., 348, 685, 251, 368)` (misma altura y misma posición que el original, el sillón queda un poco más angosto). Pérez del cap. 7: `perez4_01..03`.

## Capítulo 7 «El señor Elefante» (programado, 2026-12-07)
- `lib/lana/contenido/cap07.ts` (6 pantallas, textos literales). Registrado en `contenido/index.ts`.
- Interacción nueva `vaciar` (tipos.ts, Lector.tsx): botón «Aspirar el agua»; cada toque o mantener pulsado (cada 0,9 s) baja un nivel del agua con fundido; en el último nivel el vaso queda vacío y el botón se desactiva. Opcional.
- Assets: `cap07/aspirador.webp` (576×996, manguera que entra por arriba; la punta cae dentro del vaso), `cap07/vaso_nivel_0..2.webp` + `vaso_vacio.webp` (904×912) y `vaso_muelita.webp` (sin usar). Los niveles de agua NO eran utilizables tal cual (ChatGPT dio cilindros de frente que no entran en el vaso): el agua se generó por código sobre el vaso (textura de lana de las piezas recibidas recortada a la abertura elíptica del vaso; script de apoyo en la sesión, originales en `referencias_oficiales/cap07/`).
- 07.01/02/05: consultorio + salivadera a la izquierda (`objetos/equipo/salivadera.webp`) + Tomi en `sillon7_01/03/02` + Lana `lana4_01` (señala la salivadera) y `lana4_06` + Pérez `perez4_01` y `perez4_03`. 07.03: Pérez `perez4_02` aplaude junto al vaso. 07.06: vaso vacío + recompensa `muelita_07`.
- La platina (`objetos/equipo/platina.webp`) aún no está compuesta en el consultorio.
- Platina en el consultorio (2026-12-07): `PLATINA` en `composicion.ts` (585,690, 330×290; el brazo toca el respaldo del sillón, la bandeja queda sobre la encimera de la derecha y las mangueras sobre el cofre). Añadida a las escenas del consultorio de los caps. 4 (con `corrida` en 04.04), 5, 6 y 7. La salivadera (solo cap. 7) se corrió del borde: left 38 (antes 8); Lana en 07.02/07.05 a 185/160.
- Platina retocada: color entibiado hacia el crema del mapa (el original blanco rosado queda en `referencias_oficiales/equipo_dental/platina.webp`) y más chica (250×220 en 585,690) para parecerse a la del mapa de inicio.

## Carpeta local actualizada desde la web (2026-12-08)
- Se copiaron los cambios de `github.com/dafaez-ui/consultorio-lana`, rama `claude/keen-planck-p9kaky` (commit fc5833a). La carpeta local no es un repo git: antes de programar aquí o en la web, confirmar cuál está más al día. Respaldo de lo reemplazado: `entrega_etapa3/respaldo_antes_de_web_2026-12-08.tar.gz`.
- Verificado: tsc OK, eslint sin errores (1 aviso: `AIRE_AGUA` sin usar en `cap06.ts`), 6 tests OK, caps. 5–7 recorridos sin imágenes faltantes. Build no ejecutado.
- Siguiente: capítulo 8 (`docs/LOTE_L_CAPITULO_8.md`).

## Platina del inicio en todas las escenas del consultorio (2026-12-08)
- La autora pidió ver en todas las pantallas la lámpara unida a la platina, como en el consultorio del inicio (la platina anterior no le gustó). `objetos/equipo/platina_inicio.webp` se recorta de `consultorio_mapa` con `scripts/recortar-platina.mjs`; posiciones fijas en `contenido/composicion.ts` (`lampara()` y `PLATINA`). Aplicado a caps. 3 (ahora sobre `cap04_fondo`), 4, 5, 6 y 7. La muelita de 04.05 pasó a la izquierda de la lámpara. Respaldo: `entrega_etapa3/respaldo_antes_de_platina_2026-12-08.tar.gz`. Pendiente de aprobación de la autora. Subido a la rama de la web el 2026-12-08 con autorización de la autora.

## Pantalla de la palabra mágica rediseñada (2026-12-08)
- `/entrar` ahora es una escena 9:16 con la casita de Pérez (`casa_cerrada_v2`), Pérez asomándose por el costado derecho (saludo con balanceo suave) y una tarjeta abajo con título «La puerta turquesa», campo y botón «Abrir la puerta». Clave incorrecta: mensaje amable y la tarjeta se sacude un poco. Clave correcta: resplandor dorado sobre la puerta, destellos y pasa al cuento tras ~1,5 s (200 ms con «reducir movimiento»). La acción ya no redirige en el servidor: devuelve el destino y lo abre el cliente (`app/entrar/actions.ts`, `components/lana/FormEntrar.tsx`, estilos al final de `app/escenas.css`). Seguridad y cookie sin cambios.
- Salivadera del cap. 7 pasada a beige con `scripts/teñir-salivadera.mjs` (original blanco en `referencias_oficiales/hojas_poses/salivadera_blanca_original.webp`).
- Probado en móvil 375×812: clave incorrecta y correcta (redirige a `/aventura`). Solo en la carpeta local; sin subir. Pendiente de aprobación de la autora.

## Capítulo 8 «Mi superpoder secreto» programado (2026-12-12)
- Lote L recibido (4 hojas en `referencias_oficiales/hojas_poses`: `hoja_tomi_sillon_8`, `hoja_lana_poses_5`, `hoja_perez_poses_8`, `objetos_cap8`). Recortes: `objetos/sillon/sillon8_01..06`, `poses/lana5_01..06`, `poses/perez5_01..06`, `cap08/obj_01..06` (flor, pluma, nube, capita, estrellitas, mano con destellos).
- `lib/lana/contenido/cap08.ts`: 08.01 Tomi nervioso; 08.02 Lana + Tomi imaginando con nube y capita; 08.03 Tomi, Lana y Pérez con la mano/patita arriba; 08.04 interacción nueva **pausa** (botones «Levanto mi mano» / «Estoy preparado para continuar», fundido de la mano de Tomi); 08.05 primer plano con flor y pluma e interacción nueva **respirar** (opcional, sin tiempos ni retenciones: cada toque alterna oler la flor / soplar la pluma, movimiento lento, apagado con «reducir movimiento»); 08.06 muelita `muelita_08` junto a la mano de Tomi. Textos literales del guion.
- `SALIVADERA` pasó a `composicion.ts` y aparece también en el cap. 8 (el consultorio la conserva desde el cap. 7).
- **Observación:** el sillón de las poses nuevas de Tomi (`sillon8_*`) no es idéntico al de los caps. 4–7 (base crema en vez de durazno, otro cabezal y menos definición). Sin usar aún: Pérez con capita volando y músculos (`perez5_02/03`), Lana oliendo flor/inclinada (`lana5_04/05`), Tomi oliendo/soplando (`sillon8_05/06`), estrellitas y mano con destellos (`cap08/obj_05/06`).
- Probado en móvil/escritorio local: las 6 pantallas, botones de pausa y respiración. Solo en la carpeta local; sin subir.

## Capítulo 8 — personajes rehechos (2026-12-14)
- La autora notó que sillón, Dra. Lana y Tomi del cap. 8 no coincidían con los caps. 2–7. Se rehicieron con las plantillas como referencia: hojas `hoja_tomi_sillon_8b.webp` y `hoja_lana_poses_5b.webp` (en `referencias_oficiales/hojas_poses/`). Sustituyen `sillon8_01..06` y `lana5_01..06` (mismo orden de Tomi; Lana cambió: 1 niega, 2 dedo, 3 mano arriba, 4 inclinada, 5 manos juntas, 6 saluda). `cap08.ts` actualizado. Pedido en `docs/LOTE_L2_CAPITULO_8_REHACER.md`. Pendiente de subir a Vercel.

## Capítulo 9 «Una boca de león» — programado (2026-12-15), solo local
- Poses recibidas y cortadas: `objetos/sillon/sillon9_01..06`, `poses/lana6_01..06` (mascarilla y guantes), `poses/perez9_01..06`, `cap09/obj_01..06` (libreta, lápiz, mascarilla, guantes, pompas; sin usar aún). Hojas en `referencias_oficiales/hojas_poses/`.
- `cap09.ts` registrado en `index.ts`: 09.01–09.06 con textos literales; 09.05 reutiliza `sillon8_03` (Tomi mano arriba); 09.06 con `muelita_09`.
- 09.04: modelo `cap09/dentadura_20.webp` (rehecho: 10 dientes arriba y 10 abajo, comprobado) sobre `cap06_fondo`; 20 zonas con `buscar` + nuevo `contador` (tipos.ts y Lector.tsx): «Dientes contados: N de 20» y «¡Encontraste los 20 dientes de leche!». Zonas verificadas por superposición. Pendiente de revisión de la autora: tamaño táctil de los dientes de arriba (~25 px en móvil de 375).
- tsc OK, eslint 0 errores. No recorrido aún en navegador ni subido a Vercel.

## Sillón unificado en caps. 7–9 (2026-12-16), solo local
- Las poses de Tomi de los caps. 7–9 salían de otras hojas (sillón distinto y más chico). Se rehicieron desde `sillon_con_tomi` (hojas `hoja_sillon_A/B/C.webp`) → `objetos/sillon/tomi_sillon_*.webp`, con el helper `tomiSillon` en `composicion.ts`, mismo tamaño y apoyo que `SILLON_CON_TOMI` (caps. 3–6). Lana y la nube de 08.02 reacomodadas. Los `sillon7_*`, `sillon8_*`, `sillon9_*` quedan sin uso.
- **Abierto:** el sillón del mapa (imagen del consultorio) mide ~365 px de ancho y en los capítulos 300 px (se redujo el 2026-12-01 porque Tomi se veía grande). Decidir si se agranda en los caps. 3–9 (implica recalibrar botones, luz, aire y agua).

## Capítulo 10 «El cepillito bailarín» — programado (2026-12-18), solo local
- Hojas recibidas y cortadas: `hoja_lana_poses_7` → `poses/lana7_01..06` (mascarilla/guantes; micromotor en 1–3), `hoja_perez_poses_10` → `poses/perez10_01..06` (baile), `objetos_cap10` → `cap10/obj_01..06` (micromotor, cepillito, muela, 2 manchas, notas). Hojas en `referencias_oficiales/hojas_poses/`.
- `cap10.ts` registrado: 10.01–10.06 con textos literales; Tomi con `tomiSillon` (curioso, mano_abajo, contento); 10.03 reutiliza `cap09/dentadura_20`; 10.06 con `muelita_10`.
- 10.04: nueva opción `limpiar` en `buscar` (tipos.ts, Lector.tsx, lector.css): 5 manchas superficiales (amarilla/café, sin caries) que se desvanecen al tocarlas; contador «Manchas limpias: N de 5» y «¡Muela limpia!» (textos de la interfaz, no del guion).
- 10.01 «Sonido opcional»: aún sin audio (no hay archivo de sonido); se puede añadir cuando exista.
- tsc OK, eslint 0 errores. Escenas vistas en composición por código; no recorrido en navegador ni subido a Vercel.

## Capítulo 10 — ajustes de la autora (2026-12-18), solo local
- Tomi no miraba a la doctora; 10.02 no gustaba; modelo gigante en 10.03; la doctora miraba a Pérez en 10.05. Nuevas hojas: `hoja_sillon_D` → `objetos/sillon/tomi_sillon_mira_{curioso,modelo,atento,contento}.webp` (Tomi mira a la izquierda; «modelo» sostiene una dentadura chica) y `hoja_lana_poses_8` → `poses/lana8_01..04` (doctora de 3/4 hacia Tomi; escala 0,774 para igualar su altura). `cap10.ts`: 10.01, 10.02, 10.03, 10.05 y 10.06 rehechas con ellas; 10.02 muestra a la doctora con el micromotor y el cepillito ampliado al lado; 10.03 sin la dentadura gigante.
- 10.04: el cepillito (`cepillo` en `buscar`) viaja a cada mancha tocada, la frota y la mancha se desvanece (tipos.ts, Lector.tsx, lector.css). Pendiente probar en el navegador.
- tsc OK, eslint 0 errores. Sin subir a Vercel.

## Capítulo 10 en escenas completas (2026-12-30), solo local
- 10.01, 10.03, 10.05 y 10.06 usan una sola ilustración (`public/lana/cap10/escena_10_0X.webp`); notas y muelita 10 siguen por código. La 10.02 también es escena completa (`escena_10_02.webp`). 10.04 sin cambios.
- tsc OK, eslint de cap10 limpio. Sin probar en navegador y sin subir a Vercel.

## Cartel en el mapa (2026-12-30), solo local
- Cartel tejido `public/lana/objetos/cartel.webp` (hoja `hoja_cartel`), puesto por `components/lana/CartelConsultorio.tsx`; reemplazó al dibujo SVG, que la autora descartó. Sin subir.
- Capítulo 11: recibidas `cap11/escena_11_01..03.webp`; faltan 11.05, 11.06 y el cepillo suelto.

## Capítulo 11 «La misión de las sonrisas» (2027-01-01), solo local
- `lib/lana/contenido/cap11.ts` registrado. Escenas `cap11/escena_11_{01,02,03,05,06}.webp`; 11.05 y 11.06 rehechas con el sillón y el consultorio completo al fondo.
- 11.04: seis zonas sobre `cap09/dentadura_20.webp` con `cap11/cepillo_01.webp`; nueva opción `brillo` en `buscar`. Textos propios (no del guion): «Rincones cepillados», «¡Cepillaste todos los rincones!» y las etiquetas de cada zona.
- La dentadura no muestra la cara interna de todos los dientes («por dentro»): pendiente de que la autora lo confirme.
- tsc OK, eslint sin errores, 6 tests OK. Sin probar en navegador ni subir.
