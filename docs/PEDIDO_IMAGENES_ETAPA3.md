# Pedido de imágenes — Etapa 3 (Introducción y mapa)

Solo se piden las imágenes de esta etapa. Mientras no lleguen, la web muestra marcadores rosa rayado con el nombre del archivo.

## Cómo entregarlas
- Pon cada archivo con el **nombre exacto** indicado, en una carpeta `entrega_etapa3/` (o en un zip) y pásamelo.
- Yo las convierto a WebP optimizado (calidad ~82) y conservo tus originales; no hace falta que las optimices.
- Escenas: **9:16 vertical**, idealmente 1080×1920 px o más (misma proporción exacta, sin bordes ni marcos).
- Personajes: **PNG con transparencia real**. Si tu generador no entrega alfa, pídelo sobre **fondo liso verde croma #00FF00**, sin sombras ni suelo, y yo hago el recorte (revisaré los bordes; si salen sucios te lo diré).
- **Sin texto dentro de las imágenes** de las escenas narrativas (los diálogos son HTML).

## Bloque de estilo común (pégalo al inicio de CADA prompt)
> Miniatura de cuento hecha completamente en crochet / amigurumi artesanal: puntadas de lana visibles, texturas de hilo de algodón y lana, luz cálida suave, aspecto de diorama de juguete tejido. Paleta pastel cálida y alegre, poco saturada: crema #F4EBDD, turquesa #8FCACB, azul marino #173B65, rosa empolvado #DDB3A4, miel #E7C37C y lila pastel. Sin texto, sin letras, sin logotipos ni marcas de agua. Nada de plástico, nada de estilo Pixar o 3D liso, sin piel humana realista, sin estética clínica fría. Composición limpia, sin sobrecargar de adornos.

## Bloque Pérez (pégalo en los prompts donde aparezca)
> Ratoncito Pérez: ratón amigurumi de lana color crema, orejas grandes y redondas con interior rosado en espiral, ojos negros brillantes tipo cuenta, naricita rosada, bigotes finos, chaleco turquesa con botones crema, moño rojo, bolsito marrón cruzado con una muelita blanca sonriente bordada, cola rosada larga y curva, patitas rosadas. Diseño idéntico al de la imagen de referencia adjunta.

---

## LOTE A — Introducción (prioridad 1)

**Adjunta como referencia en todos:** `casita_referencia_a.png`, `casita_referencia_b.png`, `perfil_dra_y_perez.png`.

### A1. `casa_cerrada.webp` — INTRO.01
- 9:16, 1080×1920. Fondo completo. **Sin Pérez.**
- Encuadre: como `casita_referencia_b.png`: casita de crochet con techo rojo tejido, chimenea, ventanas redondas luminosas, cartelito de muela sonriente sobre la puerta, farol encendido, macetas con flores, caminito de piedras tejidas, hojas del árbol arriba a la izquierda.
- Puerta turquesa **cerrada**, con arco marrón, ventanita enrejada y **picaporte dorado bien visible y grande** (será el botón que toca el niño). Dejar el picaporte en el tercio derecho de la puerta, sin tapar.
- Todo el cuarto inferior de la imagen con césped y piedras, **despejado** (ahí irá un texto en HTML).
- Prompt: *[Bloque de estilo]* + «Casita de crochet con una pequeña puerta turquesa cerrada, vista frontal ligeramente desde abajo, tal como en la imagen de referencia B, pero **sin el ratón** y sin ningún personaje. Picaporte dorado redondo grande y bien visible. Ambiente cálido de media tarde, farol encendido. Formato vertical 9:16. Sin cartel ni texto: la placa sobre la puerta lleva solo una muelita sonriente tejida.»

### A2. `casa_abierta.webp` — INTRO.01 → INTRO.02
- **Debe ser EXACTAMENTE la misma casita que A1**: misma perspectiva, encuadre, iluminación, colores, plantas, piedras, farol, hojas, posición del cartel. **Solo cambia la puerta**, que está abierta (hoja girada hacia el lado derecho, vista como en `casita_referencia_a.png`), mostrando el interior cálido (estantes con frascos, lamparita encendida, madera).
- **Sin Pérez** (la entrada debe quedar libre: él aparecerá como capa aparte).
- **Cómo conseguir que sea idéntica:** genera primero A1 y luego, en el MISMO chat y con A1 adjunta, pide: «Usa esta imagen exacta y modifica únicamente la puerta: ábrela hacia la derecha mostrando el interior cálido. No cambies nada más: mismo encuadre, mismos colores, mismas plantas, misma luz. Sin personajes.» (Si tu herramienta tiene "editar imagen", úsala.)

### A3. `perez_saludo.png` — INTRO.02 (PNG transparente)
- Lienzo vertical 4:5 (p. ej. 1024×1280), **fondo transparente** (o verde croma #00FF00).
- Pérez de cuerpo entero, de pie, ligeramente de tres cuartos, mirando al lector, sonriendo con la boca abierta, **patita derecha (la del lector, izquierda de la imagen) saludando**, bolsito bien visible con la muelita. Pies apoyados en la parte baja del lienzo, **sin suelo ni sombra proyectada**. Margen del 4 % por los lados, nada recortado (orejas y cola completas).
- Misma escala/estilo de la imagen `casita_referencia_a.png`.
- Prompt: *[Bloque de estilo] + [Bloque Pérez]* + «De cuerpo entero, de pie, saludando alegremente con una patita levantada, sonriente y amable, mirando de frente. Fondo liso verde croma #00FF00, sin suelo ni sombras.»

### A4. `intro_cofre_fondo.webp` — INTRO.03 (fondo)
- 9:16, 1080×1920. **Sin personajes.**
- Interior acogedor de la casita de Pérez (referencia de ambiente: `cofre_escena_referencia.png`): paredes de crochet crema, ventana redonda con vista nocturna suave, guirnalda de estrellitas, farol, estantes con frascos de muelitas, alfombra redonda turquesa y crema.
- **El cofre violeta con detalles dorados, abierto y VACÍO**, en el tercio derecho, sobre la alfombra, con el interior visible y vacío. **Diseño del cofre idéntico al cofre de `consultorio_ultima_version.png`** (violeta, esquinas y bordes dorados, cerradura dorada, muela sonriente pequeña en el frente). OJO: la referencia `cofre_escena_referencia.png` lo muestra azul marino: **solo se usa por la composición, NO por el color**.
- Deja libre el tercio izquierdo-centro, a la altura de la alfombra, para colocar a Pérez como capa. Parte inferior despejada para el texto.
- Prompt: *[Bloque de estilo]* + «Interior acogedor de una casita de ratón de crochet con luz cálida y estrellitas luminosas colgando. A la derecha, sobre una alfombra redonda turquesa y crema, un cofre del tesoro violeta con bordes y cerradura dorados, abierto y completamente vacío por dentro. Sin personajes. Zona izquierda y centro despejadas. Formato vertical 9:16. Referencias adjuntas: composición de la imagen B, diseño y color del cofre de la imagen C.»

### A5. `perez_preocupado.png` — INTRO.03 (PNG transparente)
- Igual que A3 (mismo lienzo 4:5, mismo tamaño aparente, mismo diseño) pero **preocupado**: cejitas hacia arriba, boquita en «o», **una patita sobre la mejilla**, mirada hacia abajo-derecha (hacia el cofre). Pose parecida a la de `cofre_escena_referencia.png`.
- Fondo transparente o verde croma. Sin suelo ni sombra.
- **Debe conservar idéntico a A3:** proporciones, colores, chaleco, moño, bolsito, cola, orejas.

---

## LOTE B — Mapa del consultorio (prioridad 2; puedes entregarlo cuando tengas la versión aprobada)

### B1. `consultorio_mapa.webp`
- Me pasarás la **versión visual aprobada** del consultorio. Condiciones que revisaré:
  - 9:16, 1080×1920 o más. **Sin personajes** (Lana y Tomi irán como capas).
  - Sillón dental **completo y visible**; tonos pastel cálidos, sin sobresaturación, sin exceso de adornos.
  - Las **12 zonas** deben ser fáciles de identificar: puerta, (zona de Dra. Lana), sillón, lámpara, **espejo dental individual**, **jeringa triple**, **aspirador**, (zona de Tomi), dentadura, **cepillo de profilaxis (micromotor)**, cepillo dental con vasito, cofre violeta.
- Observación sobre la última versión que tengo (`consultorio_ultima_version.png`): ya se ven puerta, lámpara, sillón, jeringa triple (en la bandeja de la derecha), dentadura, vasito con cepillos y cofre violeta. **Faltan o no se distinguen:** el espejo dental individual (solo hay un espejo ovalado de pared), el aspirador y el cepillo/micromotor de profilaxis. Sugiero colocarlos sobre bandejitas en la mesa del primer plano (como en `consultorio_colorido_referencia.png`).
- El cartel de la pared dice «El Consultorio de Lana» (texto dentro de la imagen). Dime si lo quieres **conservar** (es marca) o **sin texto** para evitar errores de letra.

### B2. `dra_lana_mapa.png` (PNG transparente) — hotspot 02
- Dra. Lana de **cuerpo entero**, de pie, sonriendo y saludando; identidad definitiva (ver referencias `perfil_dra_y_perez.png`, `dra_brazos_cruzados.png`, `poses_dra_referencia.png`): cabello largo lacio color miel con raya central, ojos negros tipo cuenta, nariz tejida pequeña, mejillas rosadas, sonrisa bordada, uniforme azul marino sobre camiseta blanca de manga larga, pendientes pequeños, collar dorado circular, reloj inteligente, zapatos blancos. Lienzo 2:3 (1024×1536), fondo transparente/verde croma. **Se pedirá cuando entregues el mapa**, para ajustar la escala.

---

## LOTE C — Plantillas de personajes (necesarias antes del capítulo 1; Tomi aparece también en el mapa)
No son arte final: son **hojas de identidad para que apruebes** el diseño antes de generar escenas.

### C1. `plantilla_tomi.png`
- Lienzo horizontal 3:2 (1536×1024), fondo liso crema claro.
- Tomi, niño de **5 años**, amigurumi: cabello castaño, suéter mostaza, pantalón beige, zapatos blancos; ojos negros tipo cuenta, nariz pequeña tejida, mejillas rosadas, sonrisa bordada suave (mismo lenguaje de rostro que la Dra. Lana, pero más infantil: cabeza grande, cuerpo pequeño).
- Hoja con: **vista frontal, tres cuartos, perfil y espalda** de cuerpo entero + fila de **4 expresiones** (contento, curioso, nervioso, sorprendido) en busto.
- Prompt: *[Bloque de estilo]* + «Hoja de diseño de personaje (character sheet) de Tomi, niño de 5 años de crochet: … [datos anteriores]. Vistas frontal, tres cuartos, perfil y espalda, más cuatro expresiones. Fondo liso crema. Sin texto ni rótulos. Mismo estilo de tejido y proporciones infantiles que el Ratoncito Pérez y la Dra. Lana de las imágenes de referencia.»

### C2. `plantilla_mama.png`
- Igual formato. Mamá de Tomi: cabello castaño oscuro, cárdigan rosa empolvado, pantalón crema; adulta amable; mismo lenguaje de rostro crochet que la Dra. Lana, **claramente distinta** de ella (otro peinado: castaño oscuro recogido o a la altura de los hombros).
- Vistas: frontal, tres cuartos, perfil y espalda + 4 expresiones (cariñosa, sonriente, preocupada con ternura, orgullosa).

---

## Orden sugerido
1. **Lote A** → con esto cierro la introducción completa y animada (puerta que se abre, Pérez que aparece, cofre vacío).
2. **Lote B1** → hotspots reales del mapa.
3. **Lote C** → aprobación de Tomi y mamá, y luego B2 y las escenas del capítulo 1.
