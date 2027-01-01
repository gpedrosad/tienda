# CTR tracking — Idea Madera

Registro de cambios hechos para ganar el clic. Las métricas «antes» salen del encargo (Search Console), no de un pull nuevo de este entorno.


## 2027-01-01 — CTR veladores, perchero Verona y mesa Nido Cruz chica (medir 2027-01-15)

Modelo: claude-opus-5-6 vía Orca. Baseline GSC 28d 2026-12-03..30.

| URL | Query | Impr | Clics | CTR | Pos | Cambio |
|---|---|---|---|---|---|---|
| /collections/veladores | veladores de madera (0/1155 p3,5) | 1909 | 6 | 0,31 % | 7,3 | title + meta |
| /products/perchero-madera-verona | perchero de madera (0/238 p1,4) | 397 | 1 | 0,25 % | 2,3 | seoTitle + seoDescription nuevos |
| /products/mesa-centro-nido-cruz-chica | mesa chica (0/166 p3,3) | 389 | 2 | 0,51 % | 3,8 | title + meta |

## 2026-12-25 — Seguimiento CTR velador / kit pérgola + BOOST puertas correderas

**Baseline GSC 28 días:** 2026-11-26 a 2026-12-23. **Despliegue:** 2026-12-25.

**Revisiones:**
- Parcial a 14 días: 2027-01-08.
- Completa a 28 días: 2027-01-22. Comparar 2026-12-26 a 2027-01-22 contra el baseline.

| Página | Cambio | Clics | Impr. | CTR | Pos. |
|---|---|---|---|---|---|
| /guias/medidas-velador | Title + meta (Block A) | 6 | 2.062 | 0,29% | 7,2 |
| /kit-pergola | Title + meta (Block A) | 46 | 2.564 | 1,79% | 7,5 |
| /puertas-correderas | +2 secciones, +3 FAQs (Block B) | 21 | 1.471 | 1,43% | 11,0 |

### Consultas a vigilar

**/guias/medidas-velador**
- medidas velador: 0/209, posición 22,6
- medidas de un velador de cama: 1/79, posición 4,8
- altura velador: 0/50, posición 5,8
- cuanto mide un velador: 0/39, posición 3,8
- cuanto mide un velador de cama: 0/30, posición 3,6

**/kit-pergola**
- kit pergola: 6/151, posición 6,1
- bases para pergolas: 0/29, posición 8,7
- uniones metalicas para madera: 0/26, posición 10,3
- kit soporte pergola: 0/24, posición 6,6
- soporte para pergola: 0/23, posición 9,8
- uniones para pergolas: 0/18, posición 6,0

**/puertas-correderas**
- puerta corredera interior: 0/155, posición 11,9
- puerta corrediza de madera: 0/30, posición 8,6
- puertas corredizas de madera para interiores: 0/15, posición 8,4
- puerta corredera: 1/185, posición 14,0

### Criterios de evaluación
- **Velador:** CTR de la página sobre 0,29% con posición estable (±1). Primeros clics en las consultas de altura y de «cuánto mide», que hoy están en posición 3 a 7 con 0 clics.
- **Kit pérgola:** CTR sobre 1,79% sin bajar en «kit pergola». Primeros clics en las consultas de soportes, bases y uniones. Comparar en GA4 las conversiones de WhatsApp contra el baseline (2 conversiones / 55 sesiones).
- **Puertas correderas:** posición promedio bajo 11,0 y más impresiones en las consultas de interior y madera. Revisar si aparecen nuevas consultas de cola larga ligadas a las FAQs (espacio al costado, cambiar de bisagras a corredera, envío fuera de Chillán).
- Si el CTR de una página de Block A baja más de 20% con posición estable a los 28 días, evaluar si conviene revertir el snippet.

## 2026-12-23 — Cambios de snippet (medir 2027-01-06)

Modelo: claude-opus-5-5 · Fecha del cambio: 2026-12-23 · Medición a 14 d: 2027-01-06

### /puertas-interiores — REVERSIÓN
- Consulta objetivo: «puerta interior» (28 d: 188 impr / 1 clic / 0,53 % / pos 14,6)
- Antes del cambio del 05/12 (seguimiento previo): 6 clics / 670 impr / 0,90 % / pos 11,5
- Con el snippet del 05/12 (05/12–22/12): 3 clics / 926 impr / 0,32 % / pos 13,9
- Cambio: se restaura el title «Puertas Interiores de Madera a Medida para Dormitorio» y la meta previa al 05/12. H1 sin cambio.
- Criterio: comparar 14 d post-reversión contra 05/12–22/12. Mirar CTR y también la posición de «puerta interior», porque la caída vino por ranking.

### /puertas-exteriores — CTR
- Consultas objetivo: «puerta madera exterior» 0/76 p8,7; «puerta de madera exterior» 0/71 p9,5; «puertas de madera exterior» 0/69 p9,6; «puerta doble» 0/51 p6,2
- Antes (28 d, 25/11–22/12): 1445 impr / 16 clics / 1,11 % / pos 6,5
- Cambio: title «Puertas de Entrada de Madera a Medida | Chillán» → «Puertas de Madera Exterior y de Entrada a Medida | Chillán»; meta con «madera exterior», «entrada principal» y «una o dos hojas»; H1 → «Puertas de madera exterior y de entrada a medida en Chillán».
- Criterio: CTR 14 d > 1,11 % sin pérdida de posición en las consultas de «exterior».

### /guias/medidas-peldanos-escalera — CTR
- Consultas objetivo: «huella y contrahuella» 0/147 p4,1; «contrahuella escalera» 0/129 p7,6; «huella y contrahuella escaleras» 0/93 p5,7; «contrahuella» 0/87 p7,7
- Antes (28 d, 25/11–22/12): 4925 impr / 21 clics / 0,43 % / pos 5,5
- Cambio: title «Huella y contrahuella de escalera: medidas | Idea Madera» → «Huella y contrahuella: cómo medir tu escalera | Idea Madera»; meta sin cifras (cómo medir, cálculo de peldaños, errores frecuentes, tabla). H1 sin cambio.
- Criterio: CTR 14 d > 0,43 % con posición estable (~5,5). Si no mejora, registrar como zero-click estructural y no volver a tocar el snippet sin hipótesis nueva.

## 2026-12-11 — Lote 53: reintento CTR de la guía de medidas de mesa de comedor (medición 14 d)

Search Console (último día 2026-12-10; 09–10/12 pueden no ser finales). 90d (2026-09-12..2026-12-10): 1142 clics / 84.160 impr / CTR 1.36 % / pos 8.2. 7d (2026-12-04..2026-12-10): 134 clics / 11.928 impr / CTR 1.12 % / pos 7.8 vs prev7 (2026-11-27..2026-12-03): 119 clics / 12.690 impr / CTR 0.94 % / pos 8.0. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas entre el 04/12 y el 10/12 (incluida la auditoría técnica del 10/12 y el contenido del 10/12). Hoy se midió a 14 d el lote del 27/11 (antes 13–26/11 vs después 27/11–10/12). Medir 2026-12-25 (14 d).

### `/guias/medidas-mesa-comedor`

Antes: 28d (2026-11-13..2026-12-10): 8 clics / 5152 impr / CTR 0.16 % / pos 7.2; 7d 1/1352 vs prev7 3/1391. Consultas: «altura mesa comedor» 0 clics/155 impr, pos 11.8; «altura de mesa comedor» 1 clic/103 impr, pos 16.8; «altura de una mesa de comedor» 0/43, pos 6.3; «medidas mesa comedor 6 personas» 0/41, pos 5.9.
Consulta objetivo: «altura mesa comedor / cuánto mide una mesa de comedor». Title `Medidas mesa comedor: altura 75 cm y tamaño para 6 personas` → `Altura y medidas de mesa de comedor: tabla por personas`. Meta → «¿Cuánto mide una mesa de comedor? Tabla de largo y ancho según cuántas personas se sientan, mesa rectangular o redonda, altura y circulación.». H1: igual. updatedAt/updatedDate 2026-12-11. Motivo: seis variantes con cifras en title/meta quedaron en 0,1–0,4 %; este snippet prueba la hipótesis de «zero-click» (no da el dato en la SERP y ofrece la tabla y la circulación como motivo de clic). Las cifras siguen intactas en la página. Si a 14 d no supera ~0,40 %, revertir al snippet del 04/11 y no tocar más.
Modelo: claude-opus-5-5. Aplicado 2026-12-11. Medir 2026-12-25 (14 d).

No aplicado: `/guias/medidas-peldanos-escalera` (28d 17/4432, 0,38 %, pos 5,4): el title del 23/11 ya ganó (0,18 → 0,50 % a 14 d); otro cambio reiniciaría una medición positiva. El empuje en peldaños sigue por otras páginas del clúster.

### Mediciones (sin control, no causal)

- L46 (11-27, 14d) `/guias/medidas-mesa-comedor`: 2026-11-13..2026-11-26 4/2409 (CTR 0.17 %, pos 7.6) → 2026-11-27..2026-12-10 4/2743 (CTR 0.15 %, pos 6.8). Sin cambio claro → reintento distinto hoy.
- Contenido 11-26 (14d) `/guias/medidas-velador` (nueva): 0/0 → 4/1113 (CTR 0.36 %, pos 7.4).
- Contenido 11-26 (14d) `/peldanos-a-medida`: 14/587 (2.39 %, pos 8.7) → 8/539 (1.48 %, pos 9.3); su snippet ya se revirtió el 07/12 (se mide el 21/12).


## 2026-12-09 — Lote 52: reversión CTR de la guía de medidas de puertas al snippet del 08/11 (medición 14 d)

Search Console (último día completo 2026-12-08). 90d: 1122 clics / 81.323 impr / CTR 1.38 % / pos 8.2. 7d (2026-12-02..2026-12-08): 133 clics / 12.473 impr / CTR 1.07 % / pos 7.9 vs prev7 (2026-11-25..2026-12-01): 123 clics / 12.219 impr / CTR 1.01 % / pos 7.8. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días (02–08/12). Hoy se midió a 14 d el lote del 25/11 (antes 11–24/11 vs después 25/11–08/12). Medir 2026-12-23 (14 d).

### `/guias/medidas-y-madera-puertas`

Antes: 28d (2026-11-11..2026-12-08): 17 clics / 4708 impr / CTR 0.36 % / pos 4.6; 7d 5/1481 vs prev7 3/1369. Consultas: «medidas de puertas» 0 clics/112 impr, pos 6.6; «medidas de puertas interiores» 0 clics/51 impr, pos 7.6; «medidas puertas» 0 clics/50 impr, pos 5.1; «cuanto mide una puerta» 0 clics/44 impr, pos 5.7.
Consulta objetivo: «medidas de puertas». Title `Medidas de puertas en Chile: 70 a 90 × 200 cm | Idea Madera` → `Medidas de puertas en Chile y qué madera usar | Idea Madera`. Meta → «Hojas de 70, 75, 80 y 90 × 200 cm se ven seguido en Chile. Cómo medir el vano y elegir madera para interior o exterior. Cotiza a medida.». H1: igual. Motivo: Opción (a): revierto literal al snippet del 08/11, que tuvo el mejor CTR medido (0,61 %). Con la posición estable (4,8→4,5), el CTR cayó a 0,28 % con el title actual, que pone las cifras en el título y probablemente resuelve la duda en la SERP sin clic. Un reintento nuevo no tiene evidencia mejor que la versión ya probada.
Modelo: claude-opus-5-5. Aplicado 2026-12-09. Medir 2026-12-23 (14 d).

No aplicado: `/collections/percheros`: Sin una mejora clara del snippet. El CTR bajó de forma continua (1,22 %→0,40 %→0,28 %→0,20 %) a través de dos titles distintos, y la posición cayó de 2,5 a 4,8. Eso apunta a un factor externo y no al texto. Hipótesis: en diciembre, para «perchero(s) de madera» la SERP muestra arriba carruseles de Shopping o fichas gratuitas, anuncios, imágenes y marketplaces, y el resultado orgánico queda bajo el pliegue aunque figure en la posición 2. La canibalización con la ficha Verona es menor (114 impr). Un tercer cambio en menos de un mes solo agregaría ruido. Recomendación: revisar la SERP real en Chile, reforzar los datos estructurados de producto (Product/Offer con el precio existente) para entrar en Shopping o imágenes y re-medir en 14 d. Si no cambia nada, evaluar revertir al title original «Percheros de Madera para Hogar».

### Mediciones (sin control, no causal)

- L25 (11-25, 14d) `/guias/medidas-y-madera-puertas`: 2026-11-11..2026-11-24 9/1858 (CTR 0.48 %, pos 4.8) → 2026-11-25..2026-12-08 8/2850 (CTR 0.28 %, pos 4.5)
- L25 (11-25, 14d) `/puertas-de-madera-con-vidrio`: 2026-11-11..2026-11-24 7/510 (CTR 1.37 %, pos 7.9) → 2026-11-25..2026-12-08 1/687 (CTR 0.15 %, pos 8.7)

Lectura: L25 cerrada (14 d). medidas-y-madera-puertas empeoró (0,48 → 0,28 %, posición estable 4,8 → 4,5): hoy se revierte al snippet del 08/11 (el mejor medido, 0,61 %). puertas-de-madera-con-vidrio 1,37 → 0,15 % (ya revertida el 07/12; se mide el 21/12). primera-evaluacion-fonoaudiologica-infantil 2/156 → 1/158 con caída de posición 6,8 → 8,4 (muestra chica; se deja). agenda-para-psicologos 1/98 → 4/98 (1,02 → 4,08 %) aunque la posición bajó 6,6 → 10,4: se deja.


## 2026-12-07 — Lote 51: reversión CTR de puertas con vidrio, peldaños a medida y cubiertas (test Opus 28 d)

Search Console (último día completo 2026-12-06). 90d: 1088 clics / 78.146 impr / CTR 1.39 % / pos 8.3. 7d (2026-11-30..2026-12-06): 119 clics / 12.804 impr / CTR 0.93 % / pos 7.9 vs prev7 (2026-11-23..2026-11-29): 138 clics / 11.664 impr / CTR 1.18 % / pos 7.8. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días. Hoy se midió a 28 d el test Opus del 08/11 (antes 10/10–06/11 vs después 09/11–06/12); detalle en ctr-tracking/opus-ctr-test-2026-11-08.md. Medir 2026-12-21 (14 d).

### `/puertas-de-madera-con-vidrio`

Antes: 28d (2026-11-09..2026-12-06): 8 clics / 1155 impr / CTR 0.69 % / pos 8.3; 7d 0/345 vs prev7 0/297. Consultas: «puerta de madera con vidrio» 0 clics/82 impr, pos 10.0; «puerta madera con vidrio» 0 clics/53 impr, pos 9.6; «puertas de madera con vidrio» 0 clics/44 impr, pos 9.9; «puertas madera con vidrio» 0 clics/21 impr, pos 10.0.
Consulta objetivo: «puerta de madera con vidrio». Title `Puertas de Madera con Vidrio a Medida | Interior y Entrada` → `Puertas de Madera con Vidrio a Medida | Chile`. Meta → «Puertas de madera con vidrio a medida en Chillán. Cotiza la hoja por WhatsApp con el vano y una foto. El vidrio se confirma. Envío a Chile.». H1: igual. Motivo: (a) REVERTIR: el snippet previo al 08/11 rendía 2,18 % y los dos intentos posteriores empeoraron hasta 0/551 con posición estable. Se restaura literal (title 45 car., meta 139 car.).
Modelo: claude-opus-5-5. Aplicado 2026-12-07. Medir 2026-12-21 (14 d).

### `/peldanos-a-medida`

Antes: 28d (2026-11-09..2026-12-06): 21 clics / 1182 impr / CTR 1.78 % / pos 9.0; 7d 3/289 vs prev7 4/296. Consultas: «peldaños para escaleras» 0 clics/84 impr, pos 11.4; «peldaños de madera para escaleras» 0 clics/61 impr, pos 9.1; «peldaños de madera» 0 clics/54 impr, pos 10.5; «tablones para escaleras» 1 clics/26 impr, pos 10.3.
Consulta objetivo: «peldaños de madera para escaleras». Title `Peldaños para Escaleras: Huellas de Madera a Medida` → `Peldaños de Madera para Escalera a Medida | Chile`. Meta → «Peldaños y huellas de madera para escalera a medida. Cotiza largo, ancho, espesor y cantidad por WhatsApp. Envíos a todo Chile.». H1: igual. Motivo: (a) REVERTIR: el snippet previo tenía CTR 2,96 % frente a 1,78 % después, con posición estable ~9. Se restaura literal el title con «Peldaños de Madera» al inicio (49 car.) y la meta (127 car.).
Modelo: claude-opus-5-5. Aplicado 2026-12-07. Medir 2026-12-21 (14 d).

### `/cubiertas-a-medida`

Antes: 28d (2026-11-09..2026-12-06): 14 clics / 1110 impr / CTR 1.26 % / pos 7.8; 7d 4/277 vs prev7 4/286. Consultas: «mesones de madera» 0 clics/66 impr, pos 9.1; «meson quincho» 0 clics/33 impr, pos 7.1; «madera para meson» 0 clics/27 impr, pos 9.1; «meson para quincho» 0 clics/26 impr, pos 8.3.
Consulta objetivo: «meson para quincho». Title `Mesones de Madera para Quincho y Cubiertas a Medida` → `Mesones para Quincho y Cubiertas de Madera a Medida`. Meta → «Mesones para quincho, barras y cubiertas de madera a medida. Lenga austral, pino premium. Cotiza tu mesón de quincho por WhatsApp con envío a todo Chile.». H1: igual. Motivo: (a) REVERTIR: la aproximación del 23/11 solo subió a 1,42 %, lejos del 2,80 % original con posición idéntica (7,8). Se restaura literal el title (51 car.) y la meta (153 car.) que funcionaban.
Modelo: claude-opus-5-5. Aplicado 2026-12-07. Medir 2026-12-21 (14 d).

### Mediciones (sin control, no causal)

- L23 (11-23, 14d) `/guias/medidas-peldanos-escalera`: 2026-11-09..2026-11-22 3/1669 (CTR 0.18 %, pos 5.3) → 2026-11-23..2026-12-06 13/2614 (CTR 0.5 %, pos 5.3)
- L23 (11-23, 14d) `/cubiertas-a-medida`: 2026-11-09..2026-11-22 6/547 (CTR 1.1 %, pos 7.8) → 2026-11-23..2026-12-06 8/563 (CTR 1.42 %, pos 7.7)
- L23 (11-23, 14d) `/collections/percheros`: 2026-11-09..2026-11-22 2/726 (CTR 0.28 %, pos 2.5) → 2026-11-23..2026-12-06 3/1466 (CTR 0.2 %, pos 4.8)

Lectura: L23 cerrada (14 d). Mejoró: medidas-peldanos-escalera (0,18 → 0,50 %), el-tel-se-cura (1,08 → 2,13 %), pareja-con-adiccion-al-juego (muestra chica): se dejan. cubiertas-a-medida subió poco (1,10 → 1,42 %) y sigue lejos del 2,80 % previo al test: hoy se revierte al snippet original. percheros 0,28 → 0,20 % con caída de posición (2,5 → 4,8): posición y canibalización con la ficha Verona. hitos-del-lenguaje 0,29 → 0,24 % (sin cambio claro; Opus prefiere esperar). agendapp-vs-gendu 0/130 → 0/87 (consultas de marca de la competencia; no se reintenta). como-funciona-la-terapia-psicologica-online 0/15 → 0/32 con caída de posición (problema de posición).


## 2026-12-05 — Lote 50: CTR de puertas interiores y puertas para locales

Search Console (último día completo 2026-12-04). 90d: 1066 clics / 75.156 impr / CTR 1.42 % / pos 8.3. 7d (2026-11-28..2026-12-04): 126 clics / 12.723 impr / CTR 0.99 % / pos 8.0 vs prev7 (2026-11-21..2026-11-27): 126 clics / 10.718 impr / CTR 1.18 % / pos 7.7. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días ni las del test Opus 11-08 (medición 28 d el 2026-12-06). Medir 2026-12-19 (14 d).

### `/puertas-interiores`

Antes: 28d (2026-11-07..2026-12-04): 7 clics / 1136 impr / CTR 0.62 % / pos 11.4; 7d 4/417 vs prev7 2/253. Consultas: «puerta interior» 1 clics/77 impr, pos 12.4; «puertas interiores» 0 clics/43 impr, pos 13.8; «puerta de interior» 0 clics/31 impr, pos 18.4; «puerta dormitorio» 0 clics/29 impr, pos 17.9.
Consulta objetivo: «puerta interior». Title `Puertas Interiores de Madera a Medida para Dormitorio` → `Puertas Interiores de Madera a Medida: Dormitorio y Baño`. Meta → «Puerta interior de madera a medida para dormitorio, habitación o baño, hecha en Chillán. Cotiza por WhatsApp con alto, ancho y foto. Envío a todo Chile.». H1: igual. Motivo: El title suma «baño» («puerta interior baño») sin perder dormitorio ni madera. La meta abre con «puerta interior» literal y agrega «habitación» («puerta habitacion»).
Modelo: claude-opus-5-5. Aplicado 2026-12-05. Medir 2026-12-19 (14 d).

### `/puertas-para-locales`

Antes: 28d (2026-11-07..2026-12-04): 0 clics / 202 impr / CTR 0.00 % / pos 6.4; 7d 0/53 vs prev7 0/60. Consultas: «puerta de negocio» 0 clics/5 impr, pos 7.4; «fabricacion e instalacion de puertas de madera» 0 clics/4 impr, pos 11.8; «puertas para negocio» 0 clics/4 impr, pos 26.8; «puerta para negocio» 0 clics/3 impr, pos 10.0.
Consulta objetivo: «puerta de negocio». Title `Puertas de Madera para Locales | Chillán` → `Puertas de Madera para Negocio, Local u Oficina | Chillán`. Meta → «Puerta de madera a medida para negocio, local, oficina o bodega. Cotiza la hoja por WhatsApp con el vano. Marco y herrajes aparte. Taller en Chillán.». H1: igual. Motivo: En posición 6,4 tiene 0 clics. El title no usaba «negocio» ni «oficina», que son las consultas reales. La meta las nombra todas (negocio, local, oficina, bodega) y mantiene «Marco y herrajes aparte».
Modelo: claude-opus-5-5. Aplicado 2026-12-05. Medir 2026-12-19 (14 d).

### Mediciones (sin control, no causal)

- L21 (11-21, completa 14d) `/kit-pergola`: 2026-11-07..2026-11-20 12/941 (CTR 1.28 %, pos 7.1) → 2026-11-21..2026-12-04 32/1398 (CTR 2.29 %, pos 7.4)
- L21 (11-21, completa 14d) `/guias/elegir-sillas-madera-comedor`: 2026-11-07..2026-11-20 0/380 (CTR 0.0 %, pos 8.5) → 2026-11-21..2026-12-04 3/523 (CTR 0.57 %, pos 9.5)

Lectura: L21 cerrada (14 d completos). Mejoró o se mantiene: kit-pergola, elegir-sillas, cada-cuanto-ir-al-psicologo (se dejan). Sin mejora o peor: dislexia-vs-dislalia (0,07 → 0,12 %, sigue muy bajo), dislalia-vs-disartria (0,23 → 0 %) y cuanto-cobra-un-psicologo (0,42 → 0,18 %): reintento hoy con Opus 5.5. agendapp-vs-agendapro 0 → 0 con caída de posición (7,9 → 11,4): problema de posición, no se reintenta snippet.


## 2026-12-03 — Lote 49: CTR de mesas ratonas y guía de medidas de velador

Search Console (último día completo 2026-12-02). 90d: 1038 clics / 72.126 impr / CTR 1.44 % / pos 8.3. 7d (2026-11-26..2026-12-02): 123 clics / 12.440 impr / CTR 0.99 % / pos 7.8 vs prev7 (2026-11-19..2026-11-25): 129 clics / 10.013 impr / CTR 1.29 % / pos 7.7. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días ni las del test Opus 11-08 (medición 28 d el 2026-12-06). Medir 2026-12-17 (14 d).

### `/mesas-de-centro`

Antes: 28d (2026-11-05..2026-12-02): 2 clics / 510 impr / CTR 0.39 % / pos 5.3; 7d 0/117 vs prev7 2/135. Consultas: «mesa ratona» 0 clics/163 impr, pos 5.9; «mesas de living» 0 clics/24 impr, pos 2.0; «mesas para living» 0 clics/19 impr, pos 3.5; «mesas ratonas» 1 clics/16 impr, pos 3.0.
Consulta objetivo: «mesa ratona». Title `Mesa Ratona de Madera para Living | Chillán` → `Mesa Ratona de Madera a Medida | Envío a todo Chile`. Meta → «Mesa ratona o ratonera de madera para living, a medida: Trípode, Roma, Ferrara y Hairpin, de 40-50 cm de alto. Envío a todo Chile. Cotiza por WhatsApp.». H1: igual. Motivo: Con 0/163 en «mesa ratona», el title cambia «Chillán» (local) por «a medida» y «envío a todo Chile», que le hablan a quien compra en cualquier región. La meta mantiene «ratonera», los modelos reales y los 40-50 cm, y suma envío y WhatsApp.
Modelo: claude-opus-5-5. Aplicado 2026-12-03. Medir 2026-12-17 (14 d).

### `/guias/medidas-velador`

Antes: 28d (2026-11-05..2026-12-02): 1 clics / 555 impr / CTR 0.18 % / pos 6.7; 7d 1/555 vs prev7 0/0. Consultas: «medidas velador» 0 clics/41 impr, pos 30.9; «medidas de un velador de cama» 0 clics/20 impr, pos 5.7; «altura de velador» 0 clics/16 impr, pos 5.2; «altura de veladores de cama» 0 clics/13 impr, pos 3.2.
Consulta objetivo: «altura de veladores de cama». Title `Medidas de Velador: Qué Altura Debe Tener y Cuánto Mide` → `Altura de Velador de Cama y Medidas: Cuánto Mide`. Meta → «¿Cuánto mide un velador de cama? La altura se compara con tu colchón; el ancho y el fondo, con el espacio. Ej.: Lenga Austral, 55 × 38 × 46 cm (referencia).». H1: igual. Motivo: La mayoría de las impresiones en top 5 son de «altura (de) velador (de) cama» y «cuanto mide un velador de cama», así que el title parte con esa frase exacta. La meta abre con la pregunta tal como se busca y agrega una medida real del catálogo como ejemplo concreto.
Modelo: claude-opus-5-5. Aplicado 2026-12-03. Medir 2026-12-17 (14 d).

### Mediciones (sin control, no causal)

- L42 tienda #40 (11-19; 7 d hasta el re-cambio del 27/11) `/guias/medidas-mesa-comedor`: 2026-11-12..2026-11-18 5/1237 (CTR 0.4 %, pos 6.8) → 2026-11-20..2026-11-26 1/1181 (CTR 0.08 %, pos 8.1)
- L21 (11-21, parcial 12d) `/kit-pergola`: 2026-11-09..2026-11-20 10/807 (CTR 1.24 %, pos 7.1) → 2026-11-21..2026-12-02 25/1192 (CTR 2.1 %, pos 7.3)
- L21 (11-21, parcial 12d) `/guias/elegir-sillas-madera-comedor`: 2026-11-09..2026-11-20 0/349 (CTR 0.0 %, pos 8.4) → 2026-11-21..2026-12-02 3/465 (CTR 0.65 %, pos 9.5)

Lectura: L21 sigue parcial (12 d); la medición completa es el 2026-12-05. L42 (medidas-mesa-comedor) empeoró en los 7 d previos al re-cambio del 27/11; el reintento se mide el 2026-12-11.


## 2026-12-01 — Lote 48: CTR de la colección de sitiales

Search Console (último día completo 2026-11-30). 90d: 1030 clics / 68.775 impr / CTR 1.5 % / pos 8.4. 7d (2026-11-24..2026-11-30): 126 clics / 12.089 impr / CTR 1.04 % / pos 7.8 vs prev7 (2026-11-17..2026-11-23): 126 clics / 9.311 impr / CTR 1.35 % / pos 7.7. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días ni las del test Opus 11-08 (medición 28 d el 2026-12-06). Medir 2026-12-15 (14 d).

### `/collections/sitiales`

Antes: 28d (2026-11-03..2026-11-30): 1 clics / 233 impr / CTR 0.43 % / pos 5.5; 7d 1/106 vs prev7 0/91. Consultas: «sitiales de madera» 0 clics/149 impr, pos 4.3; «sitial madera» 0 clics/28 impr, pos 4.2; «sitial de madera» 0 clics/11 impr, pos 4.6; «sitiales madera» 0 clics/4 impr, pos 6.2.
Consulta objetivo: «sitiales de madera». Title `Sitiales y Sillones de Madera | Living Chile | Idea Madera` → `Sitiales de Madera desde $459.990 | Idea Madera`. Meta → «Sitiales de madera desde $459.990: Sitial Hank en nogal o barniz negro, para living, sala de lectura u oficina. Fabricación chilena. Cotiza por WhatsApp.». H1: igual. Motivo: «sitiales de madera» tiene 0 clics en 149 impresiones en posición 4,3 con el snippet sin cambios desde octubre; el nuevo title empieza con la consulta exacta, suma el precio real de products.ts y la meta nombra los dos modelos Hank.
Modelo: claude-opus-5-5. Aplicado 2026-12-01. Medir 2026-12-15 (14 d).

No aplicado: `/mesas-de-centro`: Se editó el 13/11 y los datos posteriores son pocos (0/131 vs 2/134 en 7d, diferencia no significativa). El title ya empieza con «Mesa Ratona de Madera para Living», que calza con «mesa ratona» y «mesas de living», y la meta ya incluye «ratonera» y los modelos. No hay una mejora clara y conviene evitar la rotación de snippets.

### Mediciones (sin control, no causal)

- L17 (11-17) `/products/velador-cubo`: 2026-11-03..2026-11-16 0/47 (CTR 0.0 %, pos 4.3) → 2026-11-18..2026-11-30 1/40 (CTR 2.5 %, pos 6.6)
- L17 (11-17) `/guias/cuidado-muebles-madera`: 2026-11-03..2026-11-16 0/35 (CTR 0.0 %, pos 5.3) → 2026-11-18..2026-11-30 0/36 (CTR 0.0 %, pos 6.8)
- L17 (11-17) `/products/mesa-comedor-cantabria`: 2026-11-03..2026-11-16 0/24 (CTR 0.0 %, pos 4.6) → 2026-11-18..2026-11-30 0/28 (CTR 0.0 %, pos 6.1)
- L21 (11-21, parcial 10d) `/kit-pergola`: 2026-11-11..2026-11-20 8/653 (CTR 1.23 %, pos 7.0) → 2026-11-21..2026-11-30 19/939 (CTR 2.02 %, pos 7.2)
- L21 (11-21, parcial 10d) `/guias/elegir-sillas-madera-comedor`: 2026-11-11..2026-11-20 0/310 (CTR 0.0 %, pos 8.2) → 2026-11-21..2026-11-30 3/410 (CTR 0.73 %, pos 9.6)

Lectura: L17 se cierra (muestras chicas; solo praxias orofaciales empeoró de forma visible y se reintenta hoy). L21 es parcial (10 d) y se mide completo el 2026-12-05.


## 2026-11-29 — Lote 47: guía de medidas de mesa de centro

GSC 28d (2026-11-01..2026-11-28) `/guias/medidas-mesa-de-centro`: 1 clic / 1115 impr / CTR 0.09 % / pos 8.9. Title → `Medidas Mesa de Centro y Altura Mesa Ratona | Guía`; meta nueva con largo/altura separados. Modelo claude-opus-5-5. Aplicado 2026-11-29. Medir 2026-12-13 (14 d).

### Medición 14 d del lote del 2026-11-15 (antes 02/11–14/11, después 16/11–28/11; sin control, no causal)
- `/collections/percheros`: 1/150 (0.67 %, pos 4.5) → 2/1151 (0.17 %, pos 3.5)
- `/products/mesa-comedor-tripode-redonda`: 1/60 (1.67 %, pos 5.7) → 0/60 (0 %, pos 11.0)
- `/guias/cotizar-muebles-a-medida`: 0/20 (0 %, pos 6.0) → 1/23 (4.35 %, pos 11.9)

## 2026-11-27 — Lote 46: CTR de la guía de medidas de mesa de comedor

Search Console (último día 2026-11-26). 90d: 983 clics / 62.689 impr / CTR 1.57 % / pos 8.5. 7d (2026-11-20..2026-11-26): 130 clics / 10.319 impr / CTR 1.26 % / pos 7.7 vs prev7 (2026-11-13..2026-11-19): 111 clics / 9.043 impr / CTR 1.23 % / pos 7.7. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Páginas cambiadas en los últimos 7 días (11-21, 11-23, 11-25, contenido 11-26) no se tocaron. Medir 2026-12-11 (14 d). Test Opus 11-08: 14 d medido el 2026-11-23; re-medición 28 d desde 2026-12-06.

### `/guias/medidas-mesa-comedor`

Antes — 28d (2026-10-30..2026-11-26): 15 clics / 5549 impr / CTR 0.27 % / pos 6.8; 7d 1/1180 vs prev7 3/1228. Consultas: «altura mesa comedor» 0 clics/118 impr, pos 12.9; «medidas mesa de centro» 0 clics/87 impr, pos 37.5; «altura de mesa comedor» 0 clics/71 impr, pos 18.8; «medidas de mesas de comedor» 0 clics/71 impr, pos 32.4.
Consulta objetivo: «altura mesa comedor / medidas mesa comedor / medidas mesa comedor 6 personas». Title `Altura mesa comedor: 75 cm y cuánto mide para 6 personas` → `Medidas mesa comedor: altura 75 cm y tamaño para 6 personas`. Meta → «Altura de una mesa de comedor: 75 cm estándar (silla de 45-48 cm). Para 6 personas, 160 x 90 cm o redonda de Ø 120 cm. Largo y ancho según comensales.». H1: igual. Motivo: El title cubre la intención de tamaño («medidas mesa comedor», «mesa comedor 6 personas») y mantiene la de altura; la meta abre con la consulta exacta «altura de una mesa de comedor» y conserva las cifras existentes.
Modelo: claude-opus-5-5. Aplicado 2026-11-27. Medir 2026-12-11 (14 d).

No aplicado: `/collections/veladores` — Se editó el 26/11, así que casi todos los datos de 28d corresponden al title anterior. El title actual ya contiene «veladores de madera» al inicio y la meta conserva el precio existente. Hay que esperar datos del cambio antes de volver a tocarlo.

### Medición 14 d del lote del 2026-11-13 (antes 31/10–12/11, después 14/11–26/11; sin control, no causal)

- `/mesas-de-centro`: 1/239 (CTR 0.42 %, pos 4.6) → 2/259 (CTR 0.77 %, pos 5.4)
- `/puertas-interiores`: 0/381 (CTR 0.0 %, pos 10.8) → 3/439 (CTR 0.68 %, pos 11.2)
- `/guias/madera-para-meson-quincho`: 1/38 (CTR 2.63 %, pos 6.3) → 0/68 (CTR 0.0 %, pos 6.5)


## 2026-11-25 — Lote 45: retry CTR guía de medidas de puertas y puertas con vidrio (test Opus)

Search Console (último día 2026-11-24). 90d: 957 clics / 59.816 impr / CTR 1.6 % / pos 8.5. 7d (2026-11-18..2026-11-24): 121 clics / 9.669 impr / CTR 1.25 % / pos 7.6 vs prev7 (2026-11-11..2026-11-17): 102 clics / 8.965 impr / CTR 1.14 % / pos 7.9. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Páginas cambiadas en los últimos 7 días no se tocaron (lotes 11-21 y 11-23 congelados). Medir 2026-12-09 (14 d). Test Opus 11-08: medición 14 d ya hecha el 2026-11-23; re-medición 28 d en la primera corrida desde 2026-12-06.

### `/guias/medidas-y-madera-puertas`

Antes — 28d (2026-10-28..2026-11-24): 14 clics / 2797 impr / CTR 0.50 % / pos 4.7; 7d 4/967 vs prev7 5/890. Consultas: «medidas de puertas» 0 clics/78 impr, pos 7.3; «medidas puertas» 0 clics/34 impr, pos 6.8; «ancho de una puerta» 0 clics/28 impr, pos 6.6; «medidas de puertas interiores» 0 clics/25 impr, pos 8.5.
Consulta objetivo: «medidas de puertas». Title `Medidas de puertas en Chile y qué madera usar | Idea Madera` → `Medidas de puertas en Chile: 70 a 90 × 200 cm | Idea Madera`. Meta → «Medidas de puertas: hojas de 70, 75, 80 y 90 cm de ancho × 200 cm de alto se ven seguido en Chile. Cómo medir el vano y qué madera usar. Cotiza a medida.». H1: igual. Motivo: El test mejoró el CTR (0,36 % → 0,61 %), así que se mantiene la consulta exacta al inicio y se agrega la respuesta numérica que ya está en la página (70-90 × 200 cm). Las palabras ancho y alto en la meta cubren «ancho de una puerta» y «altura puerta».
Modelo: claude-opus-5-5. Aplicado 2026-11-25. Medir 2026-12-09 (14 d).

### `/puertas-de-madera-con-vidrio`

Antes — 28d (2026-10-28..2026-11-24): 13 clics / 982 impr / CTR 1.32 % / pos 7.8; 7d 3/270 vs prev7 4/240. Consultas: «puerta de madera con vidrio» 0 clics/99 impr, pos 9.7; «puerta madera con vidrio» 0 clics/37 impr, pos 9.7; «puertas de madera con vidrio» 0 clics/35 impr, pos 9.1; «puertas de madera con vidrio para exterior» 0 clics/15 impr, pos 6.6.
Consulta objetivo: «puerta de madera con vidrio». Title `Puerta de Madera con Vidrio a Medida | Taller en Chillán` → `Puertas de Madera con Vidrio a Medida | Interior y Entrada`. Meta → «Puertas de madera con vidrio a medida para interior o entrada. Envía vano y foto por WhatsApp; el vidrio se confirma al cotizar. Envío a todo Chile.». H1: igual. Motivo: El test bajó el CTR (2,28 % → 1,56 %), así que se vuelve al formato plural del title anterior. «Taller en Chillán», que suena local para búsquedas nacionales, se cambia por «Interior y Entrada» para cubrir «para exterior» y «puerta entrada con vidrio». La meta recupera «Envío a todo Chile».
Modelo: claude-opus-5-5. Aplicado 2026-11-25. Medir 2026-12-09 (14 d).

No aplicado: `/mesas-de-centro` — El último cambio es del 13/11, hace solo 12 días, y los últimos 7 días muestran recuperación (2/136 vs 0/125). El title ya apunta a «mesa ratona» y «living»; conviene esperar datos suficientes antes de volver a tocarlo, y la prioridad son puertas y peldaños.


## 2026-11-23 — Lote 44: retry guía peldaños y cubiertas (test Opus) + snippet de percheros

Search Console (último día 2026-11-22). 90d: 926 clics / 56.987 impr / CTR 1.62 % / pos 8.7. 7d (2026-11-16..2026-11-22): 110 clics / 9.172 impr / CTR 1.2 % / pos 7.6 vs prev7 (2026-11-09..2026-11-15): 108 clics / 8.949 impr / CTR 1.21 % / pos 8.3. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: lotes 2026-11-21 (hasta 11-28), tienda #40 (hasta 11-26) y lotes 11-10 (hasta 11-24). GA4: conector sigue pidiendo reautenticación. Medir el 2026-12-07.

### `/guias/medidas-peldanos-escalera`

Antes — 28d (2026-10-26..2026-11-22): 10 clics / 3635 impr / CTR 0.28 % / pos 5.2; 7d 1/783 vs prev7 2/884. Consultas: «huella y contrahuella» 0 clics/237 impr, pos 4.2; «contrahuella escalera» 1 clics/126 impr, pos 7.1; «huella y contrahuella escaleras» 0 clics/81 impr, pos 5.9; «contrahuella» 0 clics/76 impr, pos 7.7.
Consulta objetivo: «huella y contrahuella / contrahuella escalera / cuanto mide una contrahuella». Title `Huella y contrahuella: medidas de referencia | Idea Madera` → `Huella y contrahuella de escalera: medidas | Idea Madera`. Meta → «¿Cuánto mide una contrahuella? Como referencia, 15 a 18 cm, con huella cerca de 25 a 30 cm (2 contrahuellas + huella: cerca de 63 cm). Cómo medirlas.». H1: igual. Motivo: El test bajó el CTR (0,31→0,18 %, muestra chica). No vuelvo al title anterior tal cual: propongo uno que suma 'escalera' (presente en 'contrahuella escalera', 'huella y contrahuella escalera(s)', 'huella escalera') y retoma 'medidas' del title previo al test. La meta abre con la pregunta literal 'cuánto mide una contrahuella' y conserva todas las cifras existentes; el H1 no se toca porque el fragmento está truncado.
Modelo: claude-opus-5-5. Aplicado 2026-11-23. Medir 2026-12-07 (14 d).

### `/cubiertas-a-medida`

Antes — 28d (2026-10-26..2026-11-22): 16 clics / 1056 impr / CTR 1.52 % / pos 7.8; 7d 4/264 vs prev7 2/283. Consultas: «mesones de madera» 1 clics/66 impr, pos 9.1; «meson para quincho» 0 clics/49 impr, pos 7.1; «meson quincho» 0 clics/35 impr, pos 7.1; «mesones para quinchos» 0 clics/18 impr, pos 6.9.
Consulta objetivo: «mesones de madera / meson para quincho». Title `Mesones y Cubiertas de Madera a Medida para Quincho` → `Mesones de Madera para Quincho y Cubiertas a Medida`. Meta → «Mesones de madera para quincho, cocina o barra, hechos a medida en lenga austral o pino premium. Cotiza tu mesón por WhatsApp con envío a todo Chile.». H1: igual. Motivo: El title pre-test, que abría con 'Mesones para Quincho', tenía mejor CTR (2,41 % vs 1,10 %). Vuelvo a esa estructura e incorporo la consulta principal 'mesones de madera'. La meta abre con 'mesones de madera para quincho' y mantiene maderas, cocina/barra, WhatsApp y envío a todo Chile.
Modelo: claude-opus-5-5. Aplicado 2026-11-23. Medir 2026-12-07 (14 d).

### `/collections/percheros`

Antes — 28d (2026-10-26..2026-11-22): 3 clics / 757 impr / CTR 0.40 % / pos 2.7; 7d 1/514 vs prev7 1/212. Consultas: «percheros de madera» 0 clics/273 impr, pos 2.7; «perchero de madera» 0 clics/259 impr, pos 1.8; «perchero madera» 1 clics/132 impr, pos 2.5; «percheros madera» 0 clics/19 impr, pos 2.5.
Consulta objetivo: «perchero de madera / percheros de madera». Title `Percheros de Madera Artesanales para Recibidor` → `Perchero de Madera Artesanal para Recibidor`. Meta → «Percheros de madera artesanales: modelos Verona y Sofía desde $149.990. Taller en Chillán desde 1993. Cotiza por WhatsApp; envío a todo Chile.». H1: igual. Motivo: La página está en posición 1,8–2,7 con casi 0 clics. El title pasa al singular exacto 'perchero de madera' (pos 1,8) y suma la marca. El plural 'percheros de madera' queda en la meta y el H1. La meta mantiene el precio existente tal cual y agrega como señal de confianza el taller en Chillán desde 1993, un dato del sitio.
Modelo: claude-opus-5-5. Aplicado 2026-11-23. Medir 2026-12-07 (14 d).


### Test CTR Opus 5.5 — medición 14 d (2026-11-23)

Antes 2026-10-24..2026-11-06 vs después 2026-11-09..2026-11-22 (GSC dataState all; el 22/11 puede no estar final: provisional). Total del sitio (8 URLs): 64/5627 (CTR 1.14 %) → 67/6292 (CTR 1.06 %). Sin control A/B: no es causal. Las páginas se descongelan. Re-medición 28 d en la primera corrida desde 2026-12-06.

| URL | Var. | Antes (clics/impr, CTR, pos) | Después | Veredicto |
|---|---|---|---|---|
| `/guias/medidas-peldanos-escalera` | A | 6/1951, 0.31 %, 5.1 | 3/1667, 0.18 %, 5.3 | sin cambio claro |
| `/collections/veladores` | B | 3/721, 0.42 %, 6.2 | 5/471, 1.06 %, 8.9 | mejoró |
| `/guias/medidas-y-madera-puertas` | A | 2/559, 0.36 %, 4.5 | 11/1791, 0.61 %, 4.8 | sin cambio claro |
| `/comedores-nordicos` | A | 0/293, 0.00 %, 17.2 | 2/234, 0.85 %, 16.9 | sin datos suficientes |
| `/puertas-de-madera-con-vidrio` | A | 10/438, 2.28 %, 8.1 | 8/513, 1.56 %, 7.6 | empeoró |
| `/cubiertas-a-medida` | A | 13/540, 2.41 %, 7.9 | 6/547, 1.10 %, 7.8 | empeoró |
| `/puertas-a-medida` | A | 15/527, 2.85 %, 7.4 | 18/472, 3.81 %, 6.9 | mejoró |
| `/peldanos-a-medida` | A | 15/598, 2.51 %, 8.9 | 14/597, 2.35 %, 9.0 | sin cambio claro |

Revertidas/reintentadas por el test: `/cubiertas-a-medida` (13/540 → 6/547, CTR 2,41 → 1,10 %) vuelve a la estructura «Mesones … para Quincho»; `/guias/medidas-peldanos-escalera` (6/1951 → 3/1667) reintento con «contrahuella escalera». En vigilancia sin cambio: `/puertas-de-madera-con-vidrio` (2,28 → 1,56 %), se re-mide a 28 d.

### Medición vencida (cambios 2026-11-09, medir 11-23)

- `/products/silla-kentucky` (cambio 11-09): antes 2026-10-27..2026-11-08 0/88 CTR 0.0 % pos 1.8 → después 2026-11-10..2026-11-22 2/80 CTR 2.5 % pos 1.6. Muestra chica (0 → 2 clics); se mantiene.
- `/puertas-correderas` (cambio 11-09): antes 2026-10-27..2026-11-08 2/230 CTR 0.87 % pos 7.5 → después 2026-11-10..2026-11-22 2/212 CTR 0.94 % pos 8.8. Sin cambio claro (0,87 → 0,94 %); se mantiene.


## 2026-11-21 — Lote 43 (CTR): CTR de guía mesa de centro, kit pérgola y guía de sillas

Search Console (último día 2026-11-20). 90d: 914 clics / 55.011 impr / CTR 1.66 % / pos 8.7. 7d (2026-11-14..2026-11-20): 115 clics / 9.135 impr / CTR 1.26 % / pos 7.5 vs prev7 (2026-11-07..2026-11-13): 103 clics / 8.830 impr / CTR 1.17 % / pos 8.4. Copy: claude-sonnet-5-5 vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (se mide desde 2026-11-22) y lotes 11-09 en adelante. GA4: conector sigue pidiendo reautenticación. Medir el 2026-12-05.

### `/guias/medidas-mesa-de-centro`

Antes — 28d (2026-10-24..2026-11-20): 1 clics / 1145 impr / CTR 0.09 % / pos 7.6; 7d 1/253 vs prev7 0/298. Consultas: «medidas mesa de centro» 0 clics/86 impr, pos 12.6; «mesa ratona» 0 clics/31 impr, pos 6.9; «altura mesa ratona» 0 clics/26 impr, pos 9.1; «altura de mesa ratona» 0 clics/14 impr, pos 8.5.
Consulta objetivo: «medidas mesa de centro». Title `Medidas Mesa de Centro y Mesa Ratona: Largo y Alto` → `Medidas Mesa de Centro: Cuánto Debe Medir y Qué Altura`. Meta → «¿Cuánto debe medir una mesa de centro o mesa ratona? El largo va entre la mitad y dos tercios del sofá; la altura, cerca de la del asiento.». H1: igual. Motivo: El title apunta a «medidas mesa de centro» y «cuánto mide una mesa de centro», y deja «mesa ratona» a la colección. La meta responde en forma de pregunta con los datos que ya existían (largo y altura).
Modelo: claude-sonnet-5-5. Aplicado 2026-11-21. Medir 2026-12-05 (14 d).

### `/kit-pergola`

Antes — 28d (2026-10-24..2026-11-20): 28 clics / 1650 impr / CTR 1.70 % / pos 7.1; 7d 4/461 vs prev7 8/480. Consultas: «kit pergola» 2 clics/145 impr, pos 6.8; «kit de herraje para pergola» 1 clics/39 impr, pos 8.4; «kit pergola madera» 0 clics/38 impr, pos 5.7; «kit herraje pergola» 0 clics/34 impr, pos 7.4.
Consulta objetivo: «kit pergola / kit de herraje para pergola / kit pergola madera». Title `Kit Pérgola 3×3 | Uniones Metálicas, Sin Maderas` → `Kit para Pérgola de Madera: Herrajes y Bases 3×3`. Meta → «Kit de herrajes para pérgola: uniones metálicas y bases para pérgolas 3×3 (75×75 mm). Sin maderas. Atornillar o cementar. Cotiza por WhatsApp.». H1: igual. Motivo: El cambio anterior bajó el CTR. Ahora el title abre con la frase de las consultas («kit para pérgola de madera», «herrajes», «bases») y «sin maderas» pasa a la meta, con los mismos datos de siempre.
Modelo: claude-sonnet-5-5. Aplicado 2026-11-21. Medir 2026-12-05 (14 d).

### `/guias/elegir-sillas-madera-comedor`

Antes — 28d (2026-10-24..2026-11-20): 1 clics / 775 impr / CTR 0.13 % / pos 9.4; 7d 0/250 vs prev7 0/129. Consultas: «medida de silla» 0 clics/73 impr, pos 25.5; «altura mesa comedor» 0 clics/23 impr, pos 12.4; «altura de mesa comedor» 0 clics/12 impr, pos 13.7; «sillas de madera» 0 clics/11 impr, pos 14.7.
Consulta objetivo: «medidas de sillas de comedor de madera / cuanto mide una silla de comedor». Title `Sillas de Madera para Comedor: Medidas y Cantidad` → `Medidas de Sillas de Comedor de Madera y Cuántas Poner`. Meta → «Cuánto mide una silla de comedor: asiento de 45-48 cm y cuántas sillas caben según el largo de la mesa. Revisa la colección o cotiza por WhatsApp.». H1: igual. Motivo: El enfoque anterior no funcionó. El title ahora abre con «medidas de sillas de comedor de madera» y la meta responde «cuánto mide una silla de comedor» con el dato existente de 45-48 cm.
Modelo: claude-sonnet-5-5. Aplicado 2026-11-21. Medir 2026-12-05 (14 d).


### Medición vencida (cambios 2026-11-07, medir 11-21)

- `/kit-pergola` (cambio 11-07): antes 2026-10-24..2026-11-06 16/709 CTR 2.26 % pos 7.2 → después 2026-11-07..2026-11-20 12/941 CTR 1.28 % pos 7.1. Empeoró: reintento hoy con Sonnet.
- `/guias/elegir-sillas-madera-comedor` (cambio 11-07): antes 2026-10-24..2026-11-06 1/396 CTR 0.25 % pos 10.3 → después 2026-11-07..2026-11-20 0/379 CTR 0.0 % pos 8.5. Empeoró (1 → 0 clics): reintento hoy con Sonnet.

Sin datos nuevos: medidas (45-48 cm, 75×75 mm, proporciones del sofá) ya estaban en la página. «Mesa ratona» queda para /mesas-de-centro.

## 2026-11-17 — Lote 41 (CTR): CTR de velador Cubo, guía de cuidado de muebles y mesa Cantabria

Search Console (último día 2026-11-16). 90d: 869 clics / 51.279 impr / CTR 1.69 % / pos 8.8. 7d (2026-11-10..2026-11-16): 102 clics / 8.871 impr / CTR 1.15 % / pos 8.1 vs prev7 (2026-11-03..2026-11-09): 108 clics / 9.340 impr / CTR 1.16 % / pos 7.8. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (hasta 2026-11-22), lotes 11-04 (hasta 11-18), 11-07 (11-21), 11-09/11-10 (11-23/24), 11-13 (11-20) y 11-15 (11-22). GA4: conector sigue pidiendo reautenticación. PageSpeed: HTTP 429. Medir el 2026-12-01.

### `/products/velador-cubo`

Antes — 28d (2026-10-20..2026-11-16): 0 clics / 48 impr / CTR 0.00 % / pos 4.5; 7d 0/39 vs prev7 0/8. Consultas: «veladores de madera para dormitorios» 0 clics/23 impr, pos 2.2; «medidas velador» 0 clics/2 impr, pos 41.0; «habitación» 0 clics/1 impr, pos 1.0; «medidas de velador de cama» 0 clics/1 impr, pos 2.0.
Consulta objetivo: «veladores de madera para dormitorios». Title `Velador Cubo de Madera para Dormitorio | Idea Madera` → `Velador de Madera para Dormitorio Moderno | Cubo 45×45 cm`. Meta → «Velador de madera maciza para dormitorio moderno, medidas 45×45×50 cm y barniz natural. Desde $270.000. Cotiza por WhatsApp con envío a todo Chile.». H1: igual. Motivo: Abre con la consulta principal (pos 2.2, 23 impr) y suma «moderno» y las medidas reales, que responden a las consultas de medidas y de velador moderno.
Aplicado 2026-11-17. Medir 2026-12-01 (14 d).

### `/guias/cuidado-muebles-madera`

Antes — 28d (2026-10-20..2026-11-16): 1 clics / 81 impr / CTR 1.23 % / pos 5.3; 7d 0/18 vs prev7 0/17. Consultas: «como cuidar una mesa de madera» 0 clics/1 impr, pos 11.0; «cuidado de muebles» 0 clics/1 impr, pos 6.0; «encerada» 0 clics/1 impr, pos 1.0.
Consulta objetivo: «como cuidar una mesa de madera». Title `Cuidado y Mantención de Muebles de Madera Maciza | Chile` → `Cómo Cuidar una Mesa y Muebles de Madera | Guía Práctica`. Meta → «Cómo cuidar una mesa de madera y tus muebles de madera maciza: limpieza, barniz, manchas y protección. Guía práctica para que duren años.». H1: igual. Motivo: Usa la formulación «cómo cuidar» de las búsquedas reales y nombra la mesa explícitamente para captar la intención de cuidado de muebles.
Aplicado 2026-11-17. Medir 2026-12-01 (14 d).

### `/products/mesa-comedor-cantabria`

Antes — 28d (2026-10-20..2026-11-16): 0 clics / 33 impr / CTR 0.00 % / pos 4.4; 7d 0/17 vs prev7 0/7. Consultas: «mesa comedor 240» 0 clics/9 impr, pos 3.0; «búscalo en la web» 0 clics/1 impr, pos 2.0; «mesa 240» 0 clics/1 impr, pos 2.0; «mesas largas de madera» 0 clics/1 impr, pos 2.0.
Consulta objetivo: «mesa comedor 240». Title `Mesa de Comedor Cantabria 240×110 cm | Gran Formato` → `Mesa Comedor 240 cm Larga de Madera Maciza | Cantabria`. Meta → «Mesa comedor 240×110×75 cm en madera maciza con barniz natural, más larga que Roma y Trípode. Desde $999.000, cotiza por WhatsApp con envío a todo Chile.». H1: igual. Motivo: Pone al inicio la consulta exacta «mesa comedor 240» (9 impr, pos 3) y agrega «larga de madera» por la consulta «mesas largas de madera».
Aplicado 2026-11-17. Medir 2026-12-01 (14 d).


### Medición vencida: Lote 34 (2026-11-03, medir 11-17)

- `/collections/veladores` (Lote 34): antes 2026-10-20..2026-11-02 2/483 CTR 0.41 % pos 7.3 → después 2026-11-03..2026-11-16 5/680 CTR 0.74 % pos 7.6. Mejora, pero la página entró al test Opus del 11-08: se evalúa con el test el 2026-11-22.
- `/puertas-de-madera-con-vidrio` (Lote 34): antes 2026-10-20..2026-11-02 11/457 CTR 2.41 % pos 8.9 → después 2026-11-03..2026-11-16 7/505 CTR 1.39 % pos 7.3. Baja el CTR con mejor posición; también está en el test Opus 11-08 (title/meta), así que la ventana mezcla los dos cambios. No se revierte hoy: se decide con el test el 2026-11-22.
- `/puertas-exteriores` (Lote 34): antes 2026-10-20..2026-11-02 0/100 CTR 0.0 % pos 7.2 → después 2026-11-03..2026-11-16 5/147 CTR 3.4 % pos 9.1. Mejora (0 → 5 clics). Se mantiene.

Precios citados ($270.000 velador Cubo, $999.000 Cantabria) y medidas salen de `src/data/products.ts`. En fichas, `documentTitle()` recorta la segunda parte del seoTitle y agrega « | Idea Madera»: titles live esperados «Velador de Madera para Dormitorio Moderno | Idea Madera» y «Mesa Comedor 240 cm Larga de Madera Maciza | Idea Madera».

## 2026-11-15 — Lote 40 (CTR): CTR de percheros, mesa redonda trípode y guía de cotizar

Search Console (último día 2026-11-14). 90d: 852 clics / 49.598 impr / CTR 1.72 % / pos 8.9. 7d (2026-11-08..2026-11-14): 104 clics / 8.876 impr / CTR 1.17 % / pos 8.3 vs prev7 (2026-11-01..2026-11-07): 103 clics / 8.820 impr / CTR 1.17 % / pos 7.8. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (hasta 2026-11-22), lotes 11-04/11-07/11-09/11-10 y lo editado el 11-13 (hasta 2026-11-20). GA4: conector sigue pidiendo reautenticación. PageSpeed: HTTP 429 (cuota). Medir el 2026-11-29.

### `/collections/percheros`

Antes — 28d (2026-10-18..2026-11-14): 2 clics / 164 impr / CTR 1.22 % / pos 5.1; 7d 1/130 vs prev7 0/18. Consultas: «percheros de madera» 0 clics/67 impr, pos 3.5; «perchero de madera» 0 clics/20 impr, pos 2.1; «perchero madera» 0 clics/19 impr, pos 2.3; «percheros de madera artesanales» 0 clics/14 impr, pos 9.9.
Consulta objetivo: «percheros de madera». Title `Percheros de Madera para Hogar | Idea Madera` → `Percheros de Madera Artesanales para Recibidor | Idea Madera`. Meta → «Percheros de madera artesanales para recibidor y dormitorio: modelos Verona y Sofía desde $149.990. Cotiza por WhatsApp con envío a todo Chile.». H1: igual. Motivo: Suma «artesanales» y «recibidor», que aparecen en las consultas reales, y agrega al meta los modelos y el precio real desde $149.990 para destacar en posiciones 2-4 sin clics.
Aplicado 2026-11-15. Medir 2026-11-29 (14 d).

### `/products/mesa-comedor-tripode-redonda`

Antes — 28d (2026-10-18..2026-11-14): 1 clics / 108 impr / CTR 0.93 % / pos 5.5; 7d 1/32 vs prev7 0/31. Consultas: «mesa comedor redonda madera» 0 clics/4 impr, pos 6.5; «mesa redonda 140» 0 clics/3 impr, pos 9.7; «mesa redonda 140 cm» 0 clics/3 impr, pos 2.7; «mesa tripode» 0 clics/3 impr, pos 1.0.
Consulta objetivo: «mesa comedor redonda madera». Title `Mesa Comedor Trípode Redonda Ø140 cm | Madera Maciza` → `Mesa de Comedor Redonda de Madera 140 cm | Trípode`. Meta → «Mesa redonda de comedor en madera maciza, Ø140 × 75 cm, patas trípode y barniz natural. Para 6-8 personas. Desde $729.900, cotiza por WhatsApp.». H1: igual. Motivo: Ordena el title según las consultas «mesa de comedor madera redonda», «mesa redonda 140 cm» y «mesa tripode», usa «140 cm» sin Ø para que coincida con la búsqueda y mantiene medidas y precio reales.
Aplicado 2026-11-15. Medir 2026-11-29 (14 d).

### `/guias/cotizar-muebles-a-medida`

Antes — 28d (2026-10-18..2026-11-14): 0 clics / 94 impr / CTR 0.00 % / pos 6.3; 7d 0/10 vs prev7 0/12. Consultas: (anonimizadas).
Consulta objetivo: «cotizar muebles a medida». Title `Cómo Cotizar un Mueble a Medida por WhatsApp | Idea Madera` → `Cotizar Muebles a Medida: Qué Datos Enviar | Idea Madera`. Meta → «Guía para cotizar muebles a medida por WhatsApp: qué información enviar y cómo describir tu proyecto para recibir una propuesta clara en pocas horas.». H1: igual. Motivo: Sin consultas visibles: el title se alinea con la keyword principal en plural y con el beneficio concreto de la guía, y el meta incluye «propuesta clara en pocas horas», dato que ya está en la intro.
Aplicado 2026-11-15. Medir 2026-11-29 (14 d).

Precios citados ($149.990 Verona, $729.900 Trípode redonda) salen de `src/data/products.ts`.

## 2026-11-13 — Lote 39 (CTR)

Search Console (último día 2026-11-12). 90d: 846 clics / 48.337 impr / CTR 1.75 % / pos 8.9. 7d (2026-11-06..2026-11-12): 107 clics / 8.873 impr / CTR 1.21 % / pos 8.3 vs prev7 (2026-10-30..2026-11-05): 106 clics / 8.278 impr / CTR 1.28 % / pos 7.9. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (hasta 2026-11-22) y todo lo editado el 11-04/11-07/11-09/11-10 (ver freeze del run). GA4: conector pide reautenticación. PageSpeed: HTTP 429 (cuota). Medir el 2026-11-27.

### `/mesas-de-centro`

Antes — 28d (2026-10-16..2026-11-12): 1 clics / 379 impr / CTR 0.26 % / pos 6.1; 7d 0/115 vs prev7 1/129. Consultas: «mesa ratona» 1 clics/146 impr, pos 5.0; «mesa ratonera» 0 clics/22 impr, pos 4.2; «mesa ratona de madera» 0 clics/21 impr, pos 4.3; «mesas para living» 0 clics/11 impr, pos 2.5.
Consulta objetivo: «mesa ratona». Title `Mesas Ratonas de Madera y Mesa Ratona | Living Chile` → `Mesa Ratona de Madera para Living | Chillán`. Meta → «Mesa ratona o ratonera de madera para living, altura 40-50 cm ideal para sofá: Trípode, Roma, Ferrara, Hairpin. Fabricación en Chile. Cotiza por WhatsApp.». H1: igual. Motivo: Title más natural (43 car., deja margen para sufijo de marca) con «mesa ratona de madera» y «living» exactos. La meta suma «ratonera» y mantiene altura, modelos y WhatsApp tal cual. H1 no está en el fragmento.
Aplicado 2026-11-13. Medir 2026-11-27 (14 d).

### `/puertas-interiores`

Antes — 28d (2026-10-16..2026-11-12): 2 clics / 525 impr / CTR 0.38 % / pos 11.1; 7d 0/241 vs prev7 0/164. Consultas: «puertas interiores» 1 clics/45 impr, pos 11.4; «puertas para dormitorios» 0 clics/26 impr, pos 16.0; «puertas de madera interior» 0 clics/23 impr, pos 13.6; «puerta de dormitorio» 0 clics/21 impr, pos 15.7.
Consulta objetivo: «puertas interiores». Title `Puertas Interiores de Madera a Medida | Chillán` → `Puertas Interiores de Madera a Medida para Dormitorio` (Grok Bot mantuvo «a Medida» al revisar). Meta → «Puertas interiores de madera a medida para dormitorio, baño o cocina, en Chillán. Cotiza la hoja por WhatsApp con alto, ancho y foto. Envío a todo Chile.». H1: igual. Motivo: Las consultas de dormitorio suman ~93 impr. y no aparecían en el title. Se suman a «puertas interiores de madera» exacto (44 car.). La meta conserva todos los datos y el H1 ya es correcto.
Aplicado 2026-11-13. Medir 2026-11-27 (14 d).

### `/guias/madera-para-meson-quincho`

Antes — 28d (2026-10-16..2026-11-12): 1 clics / 94 impr / CTR 1.06 % / pos 6.3; 7d 0/25 vs prev7 1/15. Consultas: «madera para quincho» 0 clics/8 impr, pos 5.6; «madera para meson» 0 clics/3 impr, pos 10.3; «cincho» 0 clics/1 impr, pos 2.0; «cubierta de cocina» 0 clics/1 impr, pos 5.0.
Consulta objetivo: «madera para quincho». Title `Madera para Mesón de Quincho | Lenga y Pino` → `Madera para Quincho: Mesón en Lenga o Pino`. Meta → «Madera para quincho: tu mesón en lenga austral o pino premium, secos en cámara. Bajo techo o al aire cambia el acabado. Cotiza la cubierta por WhatsApp.». H1: igual. Motivo: Abre title y meta con la consulta principal exacta «madera para quincho» (42 car.) sin cambiar maderas, secado ni acabado. El H1 ya responde la pregunta.
Aplicado 2026-11-13. Medir 2026-11-27 (14 d).

## 2026-11-10 · Lote 38 (aplicado)

### `/escaleras-de-madera`

- **URL:** https://www.ideamadera.cl/escaleras-de-madera
- **Query objetivo:** escalera de madera
- **Antes:** brief 2026-11-10, bloque de oportunidades: 10 clics / 597 impr / CTR 1,68 % / pos 8,0; 7d 3/258 vs prev7 2/174; «escalera de madera» 0/59 pos 10,3
- **Title:** `Escaleras de Madera: Huellas a Medida | Chile` → `Escalera de Madera: Huellas a Medida | Idea Madera`
- **Meta:** `Fabricamos las huellas de madera de tu escalera, no la estructura ni el montaje. Cotiza peldaños a medida por WhatsApp. Envío a todo Chile.` → `Escalera de madera a medida: fabricamos las huellas, no la estructura ni el montaje. Cotiza por WhatsApp. Taller en Chillán, envío a todo Chile.`
- **H1:** Escaleras de madera: fabricamos las huellas → Escalera de madera: huellas a medida
- **Snippet:** el primer párrafo abre con «La escalera de madera que fabricamos es la huella» y enlaza `/peldanos-a-medida`. Sigue sin escalera armada, zancas ni pasamanos.
- **Enlaces:** el hub `/peldanos-a-medida` ya la enlazaba (congelado, sin edición). Nueva ficha en `/guias`.
- **Medir el:** 2026-11-24
- **Resultado:** (pendiente)

### `/products/mesa-tripode-ratona`

- **URL:** https://www.ideamadera.cl/products/mesa-tripode-ratona
- **Query objetivo:** mesa trípode ratona (el modelo). «mesa ratona» sigue con primaria `/mesas-de-centro`, congelada hasta 2026-11-11.
- **Antes:** brief 2026-11-10: 0 clics / 117 impr / CTR 0 % / pos 5,8; 7d 0/17 vs prev7 0/23; en esta URL «mesa ratona» 0/40 pos 8,2
- **Title:** `Mesa Ratona Trípode 100×60×40 cm | Living | Idea Madera` → `Mesa Trípode Ratona de Madera | 100×60×40 | Idea Madera`
- **Meta:** `Mesa ratona Trípode en madera maciza, 100×60×40 cm, patas inclinadas y barniz natural. Desde $399.990, cotiza por WhatsApp con envío a todo Chile.` → `Mesa trípode ratona de madera maciza, 100×60×40 cm, patas inclinadas y barniz natural. $399.990. Cotiza por WhatsApp, envío a todo Chile.`
- **H1:** Mesa ratona trípode → Mesa trípode ratona de madera
- **Snippet:** pitch «Mesa trípode ratona de madera maciza para el living: patas inclinadas, 100 × 60 × 40 cm y barniz natural. Fabricada en Chillán.»
- **Enlaces:** `/mesas-de-centro` ya enlazaba la ficha (congelada, sin edición). La descripción mantiene el enlace al hub y a la guía de medidas. Nueva ficha en `/guias`. El nombre de catálogo no cambia.
- **Medir el:** 2026-11-24
- **Resultado:** (pendiente)

### `/products/mesa-centro-roma`

- **URL:** https://www.ideamadera.cl/products/mesa-centro-roma
- **Query objetivo:** mesa de centro roma
- **Antes:** brief 2026-11-10: 0 clics / 69 impr / CTR 0 % / pos 4,8; 7d 0/13 vs prev7 0/29; «mesa de centro roma» 0/3 pos 2,0
- **Title:** renderizado `Mesa Centro Roma 120×60 cm | Ratona Madera | Idea Madera` (el `seoTitle` guardado era `Mesa Centro Roma 120×60 cm | Ratona Madera Living` y el tope de 60 recortaba «Living») → `Mesa de Centro Roma de Madera | 120×60×45 | Idea Madera`
- **Meta:** `Mesa de centro Roma en madera maciza, 120 × 60 × 45 cm para living. Mesa ratona con barniz natural. Desde $359.990, cotiza por WhatsApp.` → `Mesa de centro Roma de madera maciza, 120×60×45 cm, para el living. No es la mesa de comedor Roma. Desde $359.990. Cotiza por WhatsApp.`
- **H1:** Mesa de centro Roma → Mesa de centro Roma de madera
- **Snippet:** pitch con 120 × 60 × 45 cm, barniz natural y la aclaración de que no es la mesa de comedor Roma.
- **Enlaces:** `/mesas-de-centro` ya enlazaba la ficha. La descripción ahora también enlaza ese hub. Nueva ficha en `/guias`. El nombre de catálogo no cambia.
- **Medir el:** 2026-11-24
- **Resultado:** (pendiente)

## 2026-11-09 · Lote 37 (aplicado)

### `/products/silla-kentucky`

- **URL:** https://www.ideamadera.cl/products/silla-kentucky
- **Query objetivo:** silla kentucky; sillas kentucky
- **Antes:** 28d (10-12..11-08) 1 clic / 171 impr / CTR 0,58 % / pos 2,0; 7d 0/48; «silla kentucky» 0/66 pos 1,0
- **Title:** `Silla Kentucky de madera | Silla de descanso | Idea Madera` → `Silla Kentucky de madera reclinada | Idea Madera`
- **Meta / H1:** sin cambio
- **Medir el:** 2026-11-23
- **Resultado:** (pendiente)

### `/puertas-correderas`

- **URL:** https://www.ideamadera.cl/puertas-correderas
- **Queries objetivo:** corredera de madera; puertas corredizas de madera; puerta corredera de madera
- **Antes:** 28d 2 clics / 268 impr / CTR 0,75 % / pos 7,6; 7d 2/117 vs prev7 0/124
- **Title:** `Puertas Correderas de Madera a Medida | Chillán` → `Puertas Correderas y Corredizas de Madera a Medida | Chillán`
- **Meta:** «Puertas correderas de madera a medida en Chillán. …» → «Puertas correderas y corredizas de madera a medida en Chillán. Referencia de interior con vidrio. Cotiza la hoja por WhatsApp. Herrajes aparte.»
- **H1:** sin cambio
- **Medir el:** 2026-11-23
- **Resultado:** (pendiente)

## 2026-11-08 · CTR test Opus 5.5

Tres snippets (guía de huella y contrahuella, colección de veladores, guía de medidas de puertas). Title y meta nuevos; H1 igual. Registro con URL, query, métricas de antes y el antes/después: [docs/seo/ctr-tracking.md](docs/seo/ctr-tracking.md). Medir el 2026-11-22.

## 2026-11-08 · CTR test Opus 5.5 · batch 2

Cinco snippets: comedores nórdicos, puertas con vidrio, cubiertas, puertas a medida y peldaños a medida. Title y meta nuevos; H1 igual. Registro: [docs/seo/ctr-tracking.md](docs/seo/ctr-tracking.md). Medir el 2026-11-22.

## 2026-11-07 · Lote 36 (aplicado)

### `/kit-pergola`

- **URL:** https://www.ideamadera.cl/kit-pergola
- **Queries objetivo:** kit pergola; kit pergola madera; kit para pergola; uniones para pergolas
- **Antes:** 90d (pull 2026-11-07, last_day 2026-11-06) 27 clics / 1.244 impr / CTR 2,17 % / pos 7,2; 7d 10/409 pos 7,5
- **Title:** `Kit de Uniones Metálicas para Pérgola 3×3 | Sin Maderas` → `Kit Pérgola 3×3 | Uniones Metálicas, Sin Maderas`
- **Meta:** `Kit de uniones metálicas y bases para pérgola de madera 3×3 (75×75 mm), sin maderas. Soportes para atornillar o cementar. Cotiza por WhatsApp.` → `Kit para pérgola de madera: uniones para pérgolas y bases 3×3 (75×75 mm), sin maderas. Atornillar o cementar. Cotiza por WhatsApp.`
- **H1:** sin cambio
- **Medir el:** 2026-11-21
- **Resultado:** (pendiente)

### `/guias/elegir-sillas-madera-comedor`

- **URL:** https://www.ideamadera.cl/guias/elegir-sillas-madera-comedor
- **Queries objetivo:** sillas de madera para comedor; medida de silla; (dejar «altura mesa comedor» a /guias/medidas-mesa-comedor)
- **Antes:** 90d 1 clic / 640 impr / CTR 0,16 % / pos 9,4; cannib «altura mesa comedor» 0/23 pos 12,4
- **Title:** `Sillas de Madera para Comedor | Altura, Ancho y Cantidad` → `Sillas de Madera para Comedor: Medidas y Cantidad`
- **Meta:** hacia medidas de asiento 45-48 cm y cantidad según largo (sin abrir con altura de mesa)
- **H1:** sin cambio
- **Cannib:** enlace markdown en el párrafo de 75 cm → `/guias/medidas-mesa-comedor` como definición primaria
- **Medir el:** 2026-11-21
- **Resultado:** (pendiente)

## 2026-11-04 · `/tiny-house-dlt`

- **URL:** https://www.ideamadera.cl/tiny-house-dlt
- **Queries objetivo:** tiny house de madera, tiny house prefabricada, tiny house en Chile, tiny house madera, cuánto cuesta una tiny house en Chile, permiso de edificación, con ruedas o sobre fundación, qué incluye, cómo cotizar.
- **Antes (página, informe 2026-11-04):**
  - 28 días: 24 impresiones, 0 clics, posición 9.0
  - 90 días: 39 impresiones, 0 clics, posición 7.4
  - Query tiny registrada en 90 días: «tiny house madera» (1 impresión, posición 4). En el SERP de «tiny house clt» el sitio aparecía #2; fuera del top 10 en el resto de las consultas del estudio.
- **Qué cambió:**
  - Title: `Tiny House en DLT en Chile | Cotiza por WhatsApp` → `Tiny House de Madera en Chile | Prefabricada | Idea Madera` (58). «Llave en mano» no entra: la landing no lo dice.
  - Meta con tiny house de madera, prefabricada, Chile, Chillán, Las Trancas y CTA de WhatsApp (154).
  - H1 `Tiny house de madera en Chile`. DLT pasa al subtítulo. H2 nuevos con lo que la página ya decía: qué es, madera y diferencia con el CLT, ruedas o fundación (consúltanos; no hay modelo publicado), cómo cotizar.
  - FAQ y FAQPage: 7 → 10. Precio sin cifras (depende del tamaño y las terminaciones, cotiza por WhatsApp). Permisos sin trámite inventado. Qué incluye, según el alcance que la página ya describía. Plazos solo en los términos que ya estaban (sin días).
  - Enlaces: ítem «Tiny house» en el menú principal (escritorio y móvil) y en el pie. Ancla «tiny house de madera» en la home. Enlace desde cubiertas, puertas, peldaños, kit pérgola y contacto. Sigue en el sitemap.
- **Qué no se hizo, por falta de dato en la landing:** página `/tiny-house-planos-modelos` (no hay planos ni modelos a la venta; Proyecto Refugio y el 3D se declaran como antecedente y geometría conceptual). Bloque de precios, valor por m², «desde $X», kit vs llave en mano, Offer y landings por ciudad.

## 2026-11-04 · `/guias/medidas-mesa-comedor` — Lote 35 (aplicado)

- **URL:** https://www.ideamadera.cl/guias/medidas-mesa-comedor
- **Queries objetivo:** altura mesa comedor; medidas mesa comedor 6 personas
- **Antes:** 7d (2026-10-27..11-02) 1 clic / 1.380 impr / CTR 0,07 % / pos 7,6; 90d (08-05..11-02) 13/4.329 pos 8,1; «altura mesa comedor» 7d 0/43 pos 12,1; «medidas mesa comedor 6 personas» 0/14 pos 7,6
- **Title:** `Medidas de Mesa de Comedor | Personas y Altura 75 cm` → `Medidas Mesa de Comedor: Altura 75 cm y 6 Personas`
- **Meta:** «¿Qué medidas debe tener tu mesa de comedor? Guía con tabla de referencia según personas, altura ideal (75 cm) y espacio de circulación. Cotiza a medida.» → «Altura estándar de una mesa de comedor: 75 cm, con asiento de silla de 45-48 cm. Para 6 personas, 160 x 90 cm o redonda de Ø 120 cm. Tabla y circulación.»
- **H1:** Cómo elegir las medidas de tu mesa de comedor (sin cambio)
- **Enlaces:** + enlace a /guias/elegir-sillas-madera-comedor
- **Medir el:** 2026-11-18 (7d y 14d posteriores vs. el «antes»)
- **Resultado:** (pendiente)

## 2026-11-04 · `/molduras-a-medida` — Lote 35 (aplicado)

- **URL:** https://www.ideamadera.cl/molduras-a-medida
- **Queries objetivo:** molduras de madera; cornisas de madera
- **Antes:** 7d 9 clics / 667 impr / CTR 1,35 % / pos 9,2; 90d 42/1.290; «molduras de madera» 7d 2/250 pos 10,3; «cornisas de madera» 0/75 pos 10,1
- **Title:** `Molduras de Madera a Medida | Chile` → `Molduras y Cornisas de Madera a Medida | Chile`
- **Meta:** «Molduras de madera a medida: cornisas, guardapolvos y marcos de vanos. Taller en Chillán, por metro lineal. Cotiza el perfil por WhatsApp.» → «Molduras y cornisas de madera a medida para interiores: guardapolvos, zócalos y marcos de vanos. Taller en Chillán, por metro lineal. Envíos a todo Chile.»
- **H1:** Molduras de madera a medida para tu proyecto → Molduras y cornisas de madera a medida para tu proyecto
- **Medir el:** 2026-11-18 (7d y 14d posteriores vs. el «antes»)
- **Resultado:** (pendiente)

## 2026-11-04 · `/guias/medidas-mesa-de-centro` — Lote 35 (aplicado)

- **URL:** https://www.ideamadera.cl/guias/medidas-mesa-de-centro
- **Queries objetivo:** mesa ratona; medidas mesa de centro
- **Antes:** 7d 0 clics / 366 impr / CTR 0 % / pos 7,3; «mesa ratona» 7d 0/23 pos 6,3; «medidas mesa de centro» 0/21 pos 10,1
- **Title:** `Medidas de Mesa de Centro y Mesa Ratona | Living` → `Medidas Mesa de Centro y Mesa Ratona: Largo y Alto`
- **Meta:** «Cómo elegir el tamaño de una mesa de centro o mesa ratona según el sofá: largo, altura del asiento y paso. Medidas del catálogo. Cotiza por WhatsApp.» → «Cuánto debe medir una mesa ratona o mesa de centro: largo entre la mitad y dos tercios del sofá, y superficie cerca de la altura del asiento.»
- **H1:** Cómo elegir las medidas de una mesa de centro → … de una mesa de centro o mesa ratona
- **Medir el:** 2026-11-18 (7d y 14d posteriores vs. el «antes»)
- **Resultado:** (pendiente)

## 2026-11-19 · `/guias/medidas-mesa-comedor` — Lote 42 (aplicado, claude-sonnet-5-5)

- **URL:** https://www.ideamadera.cl/guias/medidas-mesa-comedor
- **Queries objetivo:** altura mesa comedor; cuánto mide una mesa de comedor
- **Antes:** 28d (2026-10-22..11-18) 18 clics / 5.898 impr / CTR 0,31 % / pos 6,8; «altura mesa comedor» 0/129 pos 14,1
- **Title:** `Medidas Mesa de Comedor: Altura 75 cm y 6 Personas` → `Altura mesa comedor: 75 cm y cuánto mide para 6 personas`
- **Meta:** abre con «Cuánto mide una mesa de comedor: la altura estándar es 75 cm…»
- **H1:** Cómo elegir las medidas de tu mesa de comedor → Cuánto mide una mesa de comedor: altura y tamaño según personas
- **Medir el:** 2026-12-03
- **Resultado:** (pendiente)
- **Medición 2026-11-18 de Lote 35:** medidas-mesa-comedor 0,21 % → 0,39 % (pos 7,6 → 6,1); medidas-mesa-de-centro 0 clics (pos 7,2 → 7,7); tiny-house-dlt 0/16 (pos 4,6).
