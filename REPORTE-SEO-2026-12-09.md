# Reporte SEO · Idea Madera (`www.ideamadera.cl`) · 2026-12-09

Auditoría de solo lectura: código del repo (rama `seo-audit-1209`, HEAD `406df42`) contrastado con producción vía `curl`. No se modificó código, no se corrió build, no se leyeron `.env*` ni `data/` con datos personales.

---

## 0. Alcance, método y límites

**Qué se hizo**

- Lectura de `self-learn/seo/*`, `SEO-CHANGELOG.md` (lotes 1–52), `CTR-TRACKING.md`, `docs/seo/ctr-tracking.md`, `SEO_GSC_EXECUTION_PLAN_2026-07-01.md`, `docs/plan-seo-2026-10-17.md`, `CATALOGO.md` y del código SEO: `src/lib/seo.ts`, `product-seo.ts`, `collection-seo.ts`, `merchant-feed.ts`, `guides.ts`, `navigation.ts`, `src/app/sitemap.ts`, `robots.ts`, `middleware.ts`, `next.config.ts`, `layout.tsx`, la ficha `products/[handle]` y la colección `collections/[handle]`.
- Rastreo de las **86 URLs del sitemap de producción**: status, title, meta, canonical, robots, H1–H3, palabras, tipos JSON-LD, enlaces internos y peso del HTML. También 24 casos borde: hosts, slash final, mayúsculas, parámetros, legacy Shopify y 404.
- Revisión del feed de Merchant Center en producción (`/feed/google.xml`, 35 ítems).
- Peso de JS de la home (chunks con brotli) y revisión de las imágenes LCP.

**Qué NO se pudo medir (y no se inventa)**

- **GSC / GA4 en vivo:** no se corrió `npm run gsc:report` porque carga `.env.local`, que está fuera de alcance. Las métricas citadas salen de informes fechados del repo, con la fuente indicada en cada caso.
- **Core Web Vitals de campo (CrUX):** no se consultó PageSpeed ni CrUX, porque implicaba enviar el dominio a un servicio externo no autorizado. Hay que revisarlos en GSC → *Métricas web principales* y en Vercel Speed Insights (ya está instalado en `layout.tsx`).
- **Estado de la cuenta de Merchant Center**, de Google Business Profile y del contenedor GTM `GTM-K452JXZZ`: sin acceso.

**Métricas de referencia (no re-medidas, fuente indicada)**

| Corte | Clics | Impr. | CTR | Pos. | Fuente |
|---|---:|---:|---:|---:|---|
| 28 d al 2026-10-15 | 224 | 10.076 | 2,22 % | 9,0 | `self-learn/seo/STATE.md` |
| 90 d al 2026-12-08 | 1.122 | 81.323 | 1,38 % | 8,2 | `SEO-CHANGELOG.md` (Lote 52) |
| 7 d (02–08/12) | 133 | 12.473 | 1,07 % | 7,9 | `SEO-CHANGELOG.md` (Lote 52) |

Lectura: los clics semanales subieron de ~56 (octubre) a ~133, unas 2,4 veces. El CTR global bajó, pero sobre todo por **efecto mezcla**: las impresiones crecieron ~5 veces con consultas más amplias. No indica que los snippets hayan empeorado en general. Ojo: ver §8.1, porque el log de mediciones tiene datos de otro sitio mezclados y estos totales conviene revalidarlos con `gsc:report`.

---

## 1. Resumen de hallazgos (severidad)

| # | Severidad | Hallazgo | Dónde |
|---|---|---|---|
| 1 | **Alta** | **Canibalización «mesas de comedor»:** `/collections/mesas` (title «Mesas de Comedor de Madera y Ratonas») recibe enlaces en todo el sitio (85 páginas) con ancla «mesas de comedor de madera». La landing nueva `/mesas-de-comedor`, creada para esa query el 28/11, tiene **4 enlaces internos** y no está en el menú. | `collection-seo.ts:44-49`, `HomePage.tsx:194`, `RelatedProducts.tsx:32,41`, `guides.ts:449`, `service-landings.ts:1603`, `navigation.ts` |
| 2 | **Alta** | **Favicon no cuadrado:** `src/app/favicon.ico` es en realidad un PNG de **799×525** (el logo) y Next lo sirve en `/favicon.ico` antes que `public/favicon.ico` (32×32). Google exige favicon 1:1, así que es probable que la SERP muestre el ícono genérico. Esto pesa en el CTR móvil. | `src/app/favicon.ico` |
| 3 | **Alta (datos)** | **El log SEO mezcla datos de otro sitio:** las mediciones de los lotes 21, 23 y 25 incluyen URLs como `agenda-para-psicologos`, `dislexia-vs-dislalia` o `agendapp-vs-gendu`. Hay que asegurar que las decisiones de title y los totales salgan solo de `sc-domain:ideamadera.cl`. | `SEO-CHANGELOG.md:20,88,148`, `CTR-TRACKING.md` |
| 4 | Media-alta | **Rotación de titles demasiado rápida:** 52 lotes en ~65 días, con varias reversiones (puertas con vidrio, peldaños, cubiertas, guía de puertas). Ventanas de 14 días sin control en diciembre (estacionalidad) no separan señal de ruido. | proceso (§8.2) |
| 5 | Media | **Conversión contaminada:** el crédito del footer («Sitio por …») usa `WhatsAppAnchor` y dispara `whatsapp_click`, el key event, con `placement=footer_credit` en las 86 páginas. | `Footer.tsx:191-198` |
| 6 | Media | **Plazo inconsistente en schema:** la UI dice «15 días **hábiles**», pero `handlingTime` declara 15 `DAY` sin `businessDays`. El plazo declarado queda más corto que el real (~21 días corridos). | `seo.ts:300-330`, `seo.ts:46`, `Accordion.tsx:31` |
| 7 | Media | **Entidad fragmentada en schema:** `FurnitureStore` con `@id` en el layout, pero `WebSite.publisher`, `Service.provider`, `Article.publisher` y `AboutPage.mainEntity` crean `Organization` nuevas, sin `@id` y con 3 logos distintos (og-default.jpg, logonegro.png). `sameAs` omite Facebook. | `seo.ts:162-238`, `guides.ts:150-163`, `service-landings.ts` |
| 8 | Media | **Legacy Shopify sin cubrir:** `/collections/{c}/products/{p}` da **404** (Shopify generaba esas URLs) y `/policies/refund-policy` va a `/` en vez de `/cambios-y-devoluciones`. | `next.config.ts` |
| 9 | Media | **Colecciones finas:** bancas (220 palabras, 0 H2), percheros (210), pisos (210), futon (236), sitiales (264), repisas (295); `/ofertas` (266 palabras, 0 H2, «destacados» sin ofertas). | `collection-seo.ts`, `ofertas/page.tsx` |
| 10 | Media | **Datos inconsistentes en metas:** la de `/collections/percheros` promete el modelo «Sofía», que no tiene foto ni aparece en la página; la de `/muebles-a-medida` y el copy de `/muebles-chillan` siguen ofreciendo «molduras», página retirada el 13/11. | `collection-seo.ts:313`, `service-landings.ts:1651,1524,1536,1583,1588`, `1211` |
| 11 | Media | **Feed Merchant:** sin `item_group_id` ni `color` para los pares natural/negra; perchero sin `google_product_category`; sin `min/max_handling_time`; el separador se vende **por metro lineal** pero figura como precio unitario. | `merchant-feed.ts` |
| 12 | Baja | H1 y `name` sin tilde: «Tripode» (4 productos) y «Futon». Se propagan a H1, `Product.name`, `ItemList` y al título del feed. | `products.ts:153,276,596,648,766` |
| 13 | Baja | `Article.datePublished` se pisa con cada edición: la guía de medidas de comedor existe desde el 05/10 y publica `datePublished: 2026-11-27`. | `guides.ts:113-116` |
| 14 | Baja | Migas de pan de las fichas de mesas apuntan a `/collections/mesas` y no a la landing por intención (`/mesas-de-comedor` o `/mesas-de-centro`). | `products/[handle]/page.tsx` (`categoryPath`) |
| 15 | Baja | `lastmod` de `/cambios-y-devoluciones` = 2026-06-15, anterior a su creación (24/11). 7 fichas usan el fallback del 15/06. | `content-updated-at.ts` |

**Lo que está bien** (no tocar): las 86 URLs responden 200 con canonical autorreferente absoluto en `www`, `index, follow` y un único H1. El host está normalizado (apex y http → www, 308). Las rutas con slash final redirigen a la versión sin slash. `?page=1` y `pr_*` se limpian con 308. Hay 404 reales (no soft 404) y colecciones vacías con `noindex` (racks y escritorios). Todo el contenido es SSG/SSR: el HTML trae el texto completo. Las imágenes van por `next/image` con `priority`/`fetchPriority` en el LCP. Fuente self-hosted con `display: swap`. Pixel y GTM diferidos. Sin `aggregateRating` inventado.

---

## 2. Lo ya hecho (no repetir)

Según `SEO-CHANGELOG.md`, `NEXT.md` y `CTR-TRACKING.md`:

- Host canónico y `SITE_URL` en todo el schema (plan 07-01, P0). `?page=1` y `pr_*` en el middleware. Matriz de redirects legacy (`docs/seo-matriz-redirects.md`).
- Sitemap con descubrimiento automático de rutas e imágenes (`sitemap-images.ts`) y `lastmod` desde `content-updated-at.ts`.
- `MerchantReturnPolicy` con `ReturnFeesCustomerResponsibility` y página `/cambios-y-devoluciones` (24/11). `shippingRate` queda pendiente a propósito (`SHIPPING_RATE_CLP = null`).
- Se retiraron el rating de 4,9 y los testimonios genéricos (SEO-13).
- Clusters creados: puertas (8 URLs), peldaños (5 + 2 guías), mesas (`/mesas-de-comedor`, `/mesas-de-centro`, `/mesas-redondas-de-madera`, `/mesas-de-comedor-a-medida`, `/comedores-nordicos`) y 11 guías.
- Tests de CTR en curso. **Congelados hasta su medición** (no proponer cambios de title/meta en estas URLs antes de esa fecha):

| URL | Último cambio | Medir |
|---|---|---|
| `/guias/medidas-y-madera-puertas` | 09/12 | 23/12 |
| `/puertas-de-madera-con-vidrio`, `/peldanos-a-medida`, `/cubiertas-a-medida` | 07/12 | 21/12 |
| `/puertas-interiores`, `/puertas-para-locales` | 05/12 | 19/12 |
| `/mesas-de-centro`, `/guias/medidas-velador` | 03/12 | 17/12 |
| `/collections/sitiales` | 01/12 | 15/12 |
| `/peldanos-flotantes`, `/mesas-redondas-de-madera` (nueva) | 08/12 | 22/12 |
| `/guias/elegir-madera-peldanos` | 06/12 | 20/12 |
| `/mesas-de-comedor`, `/puertas-a-medida` (contenido) | 28/11 | 12/12 y 26/12 |

- Pendientes del plan que **siguen abiertos**: fotos de los 26 productos sin `imageUrl` (fase 2 del plan del 17/10; hoy hay 35 de 61 indexables), fotos de obra para cubiertas y cocina (en `/cubiertas-a-medida` el `og:image` es el logo), alta en Merchant Center, Bing y Google Business Profile (dueño).

---

## 3. SEO técnico

### 3.1 Rastreo e indexación

| Control | Resultado en producción | Estado |
|---|---|---|
| `robots.txt` | `Allow: /`, `Disallow: /api/`, `Sitemap:` en www. `Host:` no es estándar, pero es inofensivo. | ✅ |
| `sitemap.xml` | 86 URLs: 40 estáticas, 11 colecciones y 35 fichas; 183 `image:image`. **`STATE.md` dice 74: está desactualizado.** | ✅ (actualizar doc) |
| Canonical | Las 86 URLs tienen canonical autorreferente absoluto. `?page=2`, `?variant=` y `/Products/…` (mayúscula) canonicalizan a la URL limpia. | ✅ |
| `noindex` accidental | Ninguno en el sitemap. `noindex` solo en el 404, en colecciones vacías (`/collections/racks`, `/collections/escritorios`) y en fichas sin foto. | ✅ |
| Hosts | `http://ideamadera.cl` → `https://ideamadera.cl` → `https://www…`: **2 saltos** (308 + 308). Se corrige a nivel Vercel/dominio. | ⚠️ menor |
| Slash final | `/products/x/` → 308 a `/products/x` | ✅ |
| Mayúsculas | `/Products/mesa-nordica` responde 200 (canonical OK) | ⚠️ menor |
| 404 | `/pagina-inexistente` y `/products/no-existe` → 404 real con `noindex` | ✅ |
| Legacy Shopify | `/collections/mesas/products/mesa-nordica` → **404**. `/policies/refund-policy` → `/` (soft 404 probable). `/pages/:slug` → `/` (genérico). | ❌ ver QW-4 |
| Sitemap y `noindex` | `discoverStaticRoutes()` mete **cualquier** `page.tsx` al sitemap: si mañana se marca `/ofertas` como `noindex`, seguiría en el sitemap (señal contradictoria). | ⚠️ ver QW-9 |
| `lastmod` | `/cambios-y-devoluciones` = 2026-06-15 (creada 24/11). 7 fichas con el fallback 2026-06-15. | ⚠️ menor |
| hreflang | No aplica (solo es-CL, `lang="es-CL"`). No agregar. | ✅ |
| Cache | HTML `x-vercel-cache: HIT/PRERENDER` (SSG). Imágenes `immutable` 1 año. | ✅ |

### 3.2 Render (SSR/SSG vs CSR)

- Todas las rutas son Server Components o SSG. `HomePage.tsx` y `Header`/`Footer` son `"use client"`, pero se pre-renderizan: el HTML de la home trae 618 palabras, H1 y enlaces. **Sin riesgo de CSR para Googlebot.**
- La home reescribe la URL a `/?cat=Mesas#catalogo` con `history.replaceState`. El canonical sigue siendo `/` y no genera URLs rastreables, porque no hay `<a href="?cat=">`. OK.

### 3.3 Performance y CWV (proxy de laboratorio, sin datos de campo)

| Recurso | Medición | Comentario |
|---|---|---|
| HTML home | 137 KB sin comprimir / **16 KB brotli** | OK |
| JS home (16 chunks, brotli) | **~195 KB** | Aceptable. Incluye `polyfills` (41 KB) para navegadores antiguos y ~100 KB de framework. |
| LCP home | `hero-bg.webp` con `preload` + `fetchPriority=high` + `sizes=100vw` | OK. Original de 443 KB, servido por `/_next/image` a q75. |
| LCP ficha | Primera foto con `fetchPriority=high` y `srcset` 384–1920 | OK. Algunos originales JPG pesan 450 KB (`mesa-nordica-3.jpg`, `mesa-tripode-6.jpg`), pero se transforman. |
| Fuente | Archivo, `next/font` self-hosted, `preload` + `swap` | OK |
| Terceros | GA4 `gtag` async en `<head>`. GTM y Pixel diferidos hasta interacción o timeout (`DeferredThirdPartyScripts.tsx`). | OK. **Verificar** que el contenedor GTM no vuelva a cargar GA4 (doble conteo de páginas vistas). |
| Logo | `logonegro.png` 799×525 `unoptimized` con `preload` | Menor: 14 KB. |
| `/tiny-house-dlt` | Carga `three` (simulador 3D) | Revisar INP/LCP en Speed Insights para esa URL. |

**Acción:** revisar en GSC → *Métricas web principales* (móvil) si hay URLs en «Necesita mejora» y cruzarlo con Vercel Speed Insights por ruta. Con estos números no se ve un problema estructural de CWV.

---

## 4. On-page y arquitectura

### 4.1 Titles, metas y H1 (producción)

- **86/86** con title único. Largo entre 30 y 60 caracteres. 0 duplicados. Metas de 117 a 155 caracteres.
- Titles a mejorar (no están bajo test):
  - `/contacto` → «Contacto | Cotiza por WhatsApp» (30 car., sin marca y sin local).
  - `/ofertas` → «Productos destacados» (34). No hay ofertas: la intención «ofertas» no se cumple.
  - `/quienes-somos` → «¿Quiénes Somos? | Muebles de Madera en Chile» (sin marca).
  - `/collections/todos-los-productos`: H1 «Todos los productos», genérico y sin keyword.
  - `/collections/mesas`: title y H1 compiten con `/mesas-de-comedor` (ver §4.2).
- **Home:** H2 débiles («Nuestro Catálogo», «Bienvenido a Idea Madera»), solo 3 H2 y 618 palabras. El title queda como está: `NEXT.md` descartó quitar Chillán.
- **Fichas:** el H1 es el `name` del producto («Mesa Nórdica», «Velador Cubo»). El title ya trae keyword y medida. Correcto. Tildes faltantes: «Mesa de comedor Tripode», «Mesa Tripode Redonda Negra», «Futon Noruega».

### 4.2 Canibalización (mapa de intención → URL)

**Mesas (el problema principal).** Datos de GSC del 06/09 (`docs/gsc-query-page-90d.json`; antiguos pero direccionales): «mesa» 3.031 impr. en p5,9 y «mesas» 286 en p13, ambas en `/collections/mesas` con **0 clics**. «mesas de comedor de madera» y «mesa de comedor» repartidas entre `/collections/mesas` y `/collections/mesas?page=1` en p26–34.

| Intención | URL que debería ganar | Hoy |
|---|---|---|
| «mesas de comedor (de madera)» | `/mesas-de-comedor` | Compite con `/collections/mesas`: mismo title y H1 principal, y 85 enlaces internos contra 4 |
| «mesa ratona / mesa de centro» | `/mesas-de-centro` | OK (lote 12 resolvió la ratona) |
| «mesa redonda (de madera)» | `/mesas-redondas-de-madera` | Nueva; **1 enlace interno** |
| «mesa de comedor a medida» | `/mesas-de-comedor-a-medida` | OK |
| «comedor nórdico» | `/comedores-nordicos` | OK |
| «mesa(s) de madera» (genérica) | `/collections/mesas` (hub) | Debería ser el hub genérico, **no** «comedor» |

**Peldaños/escaleras.** 7 URLs: `/peldanos-a-medida`, `/escaleras-de-madera`, `/peldanos-madera-chillan`, `/peldanos-escalera-concreto`, `/peldanos-flotantes` y 2 guías. Los titles de `/peldanos-a-medida` («Peldaños de Madera para Escalera a Medida») y `/escaleras-de-madera` («Escalera de Madera: Huellas a Medida») comparten «huellas/peldaños a medida». El propio changelog del 06/12 reconoce que la intención «madera para escalera» se reparte entre tres URLs. No se proponen cambios ahora (varias están congeladas). Sí hay que correr una revisión de solapamiento query×página a 28 días el 21/12 (ver E-4).

**Puertas.** 8 URLs y la guía, con **solo 4 fotos reales** en `public/images/puertas/`, reutilizadas en todas (`/puertas-interiores` usa la foto de una corredera). El riesgo es de diferenciación pobre, no de canibalización de títulos.

**Local (Chillán).** La home gana «muebles chillan» (p5, 14 clics), mientras `/muebles-chillan` gana «fábrica de muebles chillan» (p7). Es el reparto buscado. Para no romperlo, la home no debe usar «mueblería» ni «fábrica de muebles» en H2.

### 4.3 Enlazado interno y huérfanas

Enlaces internos entrantes medidos sobre las 86 páginas del sitemap:

| URL | Entrantes | Comentario |
|---|---:|---|
| `/mesas-redondas-de-madera` | **1** | Recién creada; solo enlaza `/mesas-de-comedor` |
| `/guias/madera-para-muebles` | 2 | Guía nueva del 04/12 |
| `/products/piso-osaka`, `/arrimo-griego`, `/separador-ambientes-listones`, `/repisa-j60` | 2 | Solo colección y «todos» |
| `/mesas-de-comedor` | **4** | La landing comercial de la query principal |
| `/collections/mesas` | 85 | Menú y footer |

Las páginas de menú y footer suman 85 entrantes cada una (todo el sitio). No hay huérfanas absolutas, pero la jerarquía premia a la colección y no a la landing por intención.

### 4.4 Contenido fino

| URL | Palabras | H2 | FAQ | Productos | Recomendación |
|---|---:|---:|---|---:|---|
| `/collections/bancas` | 220 | 0 | No | 3 | Enriquecer (QW-8) |
| `/collections/percheros` | 210 | 0 | No | 1 | Enriquecer: gana posiciones 2–5 contra la ficha Verona |
| `/collections/pisos` | 210 | 0 | No | 1 | Enriquecer o `noindex` según GSC |
| `/collections/futon` | 236 | 0 | No | 1 | Ídem (tenía 22 impr. en p11,5 en sept.) |
| `/collections/sitiales` | 264 | 0 | No | 2 | Bajo test hasta el 15/12; después, enriquecer |
| `/collections/repisas` | 295 | 1 | No | 1 | Baja prioridad |
| `/ofertas` | 266 | 0 | No | 12 | Duplica el catálogo. `noindex` o contenido real (QW-9) |
| `/collections/todos-los-productos` | 479 | 0 | No | 35 | H1 y un H2 por categoría |

Las fichas tienen 640–880 palabras, con la ficha técnica y la FAQ comunes. Están bien.

---

## 5. Datos estructurados

### 5.1 Inventario actual (producción)

| Plantilla | Tipos | Observaciones |
|---|---|---|
| Layout (todas) | `FurnitureStore` (`@id …/#organization`), `WebSite` | El `logo` es `og-default.jpg` (foto 1200×630, no un logo). `sameAs` solo tiene Instagram (el footer enlaza Facebook). `geo` es el centroide de Chillán: **verificar** que coincida con el pin real de «Boyén Sector 01» y con el de GBP. |
| Home | + `FAQPage` | |
| Ficha | `Product` + `Offer` (`shippingDetails`, `hasMerchantReturnPolicy`) + `BreadcrumbList` + `FAQPage` | Falta `@id`, `url`, `seller` (→ organización) y `color`. `handlingTime` en días corridos (ver §1-6). No modela variantes. El `FAQPage` es idéntico en las 35 fichas. |
| Colección | `BreadcrumbList` + `ItemList` (+ `FAQPage`) | OK |
| Landing de servicio | `Service` + `BreadcrumbList` + `FAQPage` | `provider` es una `Organization` nueva, sin `@id`. Sin `url` ni `@id` del servicio. Correcto no poner `offers` sin precio. |
| Guía | `Article` + `BreadcrumbList` + `FAQPage` | `publisher` duplicado con otro logo. `datePublished` se pisa al editar. `image` solo si hay `heroImage`. Falta `mainEntityOfPage`. |
| `/kit-pergola` | `Service` + `HowTo` + `WebPage` | `HowTo` ya no genera rich result (Google lo retiró en 2023). Es inofensivo. |
| `/quienes-somos` | `AboutPage` → `Organization` | Duplica la entidad, sin `@id`. |

**Contexto que no hay que olvidar:** desde agosto de 2023 Google solo muestra el rich result de FAQ a sitios gubernamentales y de salud con autoridad. El `FAQPage` aquí no da estrellas ni desplegables en la SERP. No es un error, pero no es palanca de CTR. **No** agregar más FAQ «por schema».

### 5.2 Errores y riesgos concretos

1. **Plazo de despacho:** `handlingTime` 15 `DAY` frente a «15 días hábiles» en la UI, el FAQ de la home y el `Accordion`. Google interpreta días corridos salvo que se declare `businessDays`. Hay dos arreglos posibles: agregar `businessDays` (lunes a viernes) en `ShippingDeliveryTime`, o declarar `maxValue: 21` corridos. Hay que alinear el feed (`min/max_handling_time`, en días hábiles).
2. **Separador de listones:** `price: 149990` sin unidad, pero el texto dice «$149.990 **por metro lineal**». Agregar `priceSpecification` del tipo `UnitPriceSpecification` con `referenceQuantity` de 1 `MTR`. En el feed hay que confirmar si se vende con mínimo de 1 m; si el precio real del mueble depende del ancho, el ítem puede rechazarse por «precio no coincide».
3. **Repisa J60:** precio «desde» $69.990 con largos de 60, 90, 120 cm o a medida. Hoy hay una sola `Offer` a 69.990, lo cual es válido. Si las variantes tienen precio fijo, modelar `ProductGroup` (ver §5.3-C).
4. **Entidad:** unificar todas las referencias a `{"@id": "https://www.ideamadera.cl/#organization"}`.
5. **Logo:** usar un PNG cuadrado de al menos 112×112 px que se vea bien sobre fondo blanco. Hoy `logonegro.png` es 799×525 y `og-default.jpg` es una foto.
6. **`shippingRate` ausente:** decisión de negocio documentada en `seo.ts:30`. Mientras no exista una tarifa fija, el bloque de envío solo informa plazos. No inventar un monto. Si el envío se cotiza por comuna, la alternativa es configurar el envío en la cuenta de Merchant Center («Envío y devoluciones», tarifas por región) y dejar el schema así.

### 5.3 JSON-LD propuesto, listo para aplicar

**A. Organización y sitio** (`src/lib/seo.ts` → `buildOrganizationSchema` y `buildWebSiteSchema`). Requiere un logo cuadrado nuevo (`/logo-512.png`, asset pendiente). Los datos de dirección, horario y teléfono se mantienen como hoy.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FurnitureStore",
      "@id": "https://www.ideamadera.cl/#organization",
      "name": "Idea Madera",
      "url": "https://www.ideamadera.cl/",
      "logo": { "@type": "ImageObject", "url": "https://www.ideamadera.cl/logo-512.png", "width": 512, "height": 512 },
      "image": "https://www.ideamadera.cl/images/taller-idea-madera.webp",
      "description": "Muebles de madera fabricados en Chillán y enviados a todo Chile: mesas, sillas, bancas y piezas a medida con diseño cuidado. Cotiza por WhatsApp.",
      "telephone": "+56995497838",
      "email": "hola@ideamadera.cl",
      "foundingDate": "1993",
      "address": { "@type": "PostalAddress", "streetAddress": "Boyén Sector 01", "addressLocality": "Chillán", "addressRegion": "Ñuble", "addressCountry": "CL" },
      "geo": { "@type": "GeoCoordinates", "latitude": -36.6066, "longitude": -72.1034 },
      "areaServed": { "@type": "Country", "name": "Chile" },
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "09:00", "closes": "18:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "14:00" }
      ],
      "sameAs": ["https://instagram.com/ideamadera.cl", "https://www.facebook.com/ideamadera.cl"],
      "contactPoint": { "@type": "ContactPoint", "telephone": "+56995497838", "contactType": "customer service", "availableLanguage": ["es"], "areaServed": "CL" },
      "priceRange": "$$",
      "currenciesAccepted": "CLP",
      "paymentAccepted": "Transferencia, Tarjeta de crédito, Tarjeta de débito",
      "hasMerchantReturnPolicy": { "@type": "MerchantReturnPolicy", "applicableCountry": "CL", "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow", "merchantReturnDays": 30, "returnMethod": "https://schema.org/ReturnByMail", "itemCondition": "https://schema.org/NewCondition", "merchantReturnLink": "https://www.ideamadera.cl/cambios-y-devoluciones", "returnFees": "https://schema.org/ReturnFeesCustomerResponsibility" }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.ideamadera.cl/#website",
      "name": "Idea Madera",
      "url": "https://www.ideamadera.cl/",
      "inLanguage": "es-CL",
      "publisher": { "@id": "https://www.ideamadera.cl/#organization" }
    }
  ]
}
```

> Cuando exista la ficha de Google Business Profile, sumar su URL (`https://maps.google.com/?cid=…`) a `sameAs` y como `hasMap`. Corregir `geo` con el pin exacto del taller. No agregar `aggregateRating` hasta tener reseñas reales (regla vigente).

**B. Ficha de producto** (`src/app/products/[handle]/page.tsx` → `productSchema`, y `src/lib/seo.ts` → `buildShippingDetails`). Ejemplo con la Mesa Nórdica. `color` solo si el dato existe en `products.ts`; no inventarlo.

```json
{
  "@type": "Product",
  "@id": "https://www.ideamadera.cl/products/mesa-nordica#product",
  "url": "https://www.ideamadera.cl/products/mesa-nordica",
  "name": "Mesa Nórdica",
  "image": ["https://www.ideamadera.cl/images/mesa-nordica-1.jpg", "https://www.ideamadera.cl/images/mesa-nordica-2.jpg"],
  "description": "Mesa nórdica de madera para comedor. Mide 160 × 90 × 75 cm …",
  "sku": "mesa-nordica",
  "category": "Muebles > Mesas > Mesas de comedor",
  "material": "Madera maciza",
  "width":  { "@type": "QuantitativeValue", "value": 160, "unitCode": "CMT" },
  "depth":  { "@type": "QuantitativeValue", "value": 90,  "unitCode": "CMT" },
  "height": { "@type": "QuantitativeValue", "value": 75,  "unitCode": "CMT" },
  "brand": { "@type": "Brand", "name": "Idea Madera" },
  "manufacturer": { "@id": "https://www.ideamadera.cl/#organization" },
  "offers": {
    "@type": "Offer",
    "url": "https://www.ideamadera.cl/products/mesa-nordica",
    "priceCurrency": "CLP",
    "price": 369000,
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "seller": { "@id": "https://www.ideamadera.cl/#organization" },
    "hasMerchantReturnPolicy": { "@id": "https://www.ideamadera.cl/#return-policy" },
    "shippingDetails": {
      "@type": "OfferShippingDetails",
      "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "CL" },
      "deliveryTime": {
        "@type": "ShippingDeliveryTime",
        "businessDays": { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"] },
        "handlingTime": { "@type": "QuantitativeValue", "minValue": 15, "maxValue": 15, "unitCode": "DAY" },
        "transitTime":  { "@type": "QuantitativeValue", "minValue": 3,  "maxValue": 10, "unitCode": "DAY" }
      }
    }
  }
}
```

> Si se usa `"hasMerchantReturnPolicy": {"@id": …}`, hay que darle `@id` (`…/#return-policy`) a la política dentro de la organización. Si no, conviene mantener el objeto completo como hoy: Google acepta ambas formas, pero el `@id` tiene que resolver.
> El `FAQPage` de fichas (4 preguntas idénticas × 35) puede quedarse visible sin JSON-LD. No da rich result y es *boilerplate*. Prioridad baja.

**C. Variantes de color o tamaño** (opcional, estructural E-3). Pares actuales con URL propia: Trípode natural/negra, Trípode redonda natural/negra, Roma natural/negra, Capri natural/negra, Hank nogal/negro y Nido Cruz chica/grande/set. Ejemplo:

```json
{
  "@type": "ProductGroup",
  "@id": "https://www.ideamadera.cl/#pg-mesa-comedor-tripode",
  "name": "Mesa de comedor Trípode",
  "productGroupID": "mesa-comedor-tripode",
  "variesBy": ["https://schema.org/color"],
  "brand": { "@type": "Brand", "name": "Idea Madera" },
  "hasVariant": [
    { "@id": "https://www.ideamadera.cl/products/mesa-comedor-tripode#product" },
    { "@id": "https://www.ideamadera.cl/products/mesa-comedor-tripode-negra#product" }
  ]
}
```

En cada ficha: `"isVariantOf": {"@id": "…#pg-mesa-comedor-tripode"}` y `"color": "Natural"` o `"Negro"`. En el feed: `g:item_group_id = mesa-comedor-tripode` y `g:color`.

**D. Landing de servicio** (`src/app/components/ServiceLandingPage.tsx`, builder del `Service`). Ejemplo con `/muebles-de-cocina-chillan`:

```json
{
  "@type": "Service",
  "@id": "https://www.ideamadera.cl/muebles-de-cocina-chillan#service",
  "url": "https://www.ideamadera.cl/muebles-de-cocina-chillan",
  "name": "Muebles de cocina a medida en Chillán",
  "serviceType": "Fabricación de muebles de cocina a medida",
  "provider": { "@id": "https://www.ideamadera.cl/#organization" },
  "areaServed": [
    { "@type": "City", "name": "Chillán" },
    { "@type": "AdministrativeArea", "name": "Ñuble" },
    { "@type": "Country", "name": "Chile" }
  ],
  "description": "…(pageDescription actual)…",
  "image": "https://www.ideamadera.cl/images/taller-idea-madera.webp"
}
```

**E. Guía** (`src/lib/guides.ts` → `buildGuideSchemaGraph`). Agregar `publishedDate` fijo en `GuideConfig`, distinto de `updatedAt` y `updatedDate`:

```json
{
  "@type": "Article",
  "@id": "https://www.ideamadera.cl/guias/medidas-mesa-comedor#article",
  "mainEntityOfPage": "https://www.ideamadera.cl/guias/medidas-mesa-comedor",
  "headline": "Cuánto mide una mesa de comedor: altura y tamaño según personas",
  "image": "https://www.ideamadera.cl/images/mesa-nordica-1.jpg",
  "author": { "@id": "https://www.ideamadera.cl/#organization" },
  "publisher": { "@id": "https://www.ideamadera.cl/#organization" },
  "datePublished": "2026-10-05",
  "dateModified": "2026-11-27",
  "inLanguage": "es-CL"
}
```

> `Person` como autor solo si hay una persona real del taller dispuesta a firmar, con nombre y rol verificables. Suma E-E-A-T, pero no se debe inventar.

**F. Separador por metro lineal** (`products/[handle]/page.tsx`, caso `separador-ambientes-listones`):

```json
"offers": {
  "@type": "Offer",
  "priceCurrency": "CLP",
  "price": 149990,
  "priceSpecification": {
    "@type": "UnitPriceSpecification",
    "price": 149990,
    "priceCurrency": "CLP",
    "referenceQuantity": { "@type": "QuantitativeValue", "value": 1, "unitCode": "MTR" }
  }
}
```

---

## 6. Merchant Center (feed `/feed/google.xml`)

Estado: 35 ítems, igual a las fichas indexables. Títulos con medida, `identifier_exists=no` (correcto para fabricación propia), `google_product_category` presente en 34/35 y precios iguales a la página y al schema.

| # | Problema | Cambio propuesto (`src/lib/merchant-feed.ts`) |
|---|---|---|
| F1 | El perchero no tiene `g:google_product_category` | Agregar `Percheros` a `GOOGLE_CATEGORY_BY_CATEGORY`. Elegir la ruta exacta en la taxonomía oficial de Google (es-CL o en-US). Candidata: la rama de «Coat & Hat Racks»; **verificar el ID antes de aplicar**. |
| F2 | Sin `g:color` ni `g:item_group_id` en los pares natural/negra | Agregar `color` y `variantGroup` opcionales en `products.ts` y emitirlos en el feed |
| F3 | Sin plazo de preparación (15 días hábiles) | `g:min_handling_time` = 15 y `g:max_handling_time` = 15 en cada ítem, o configurarlo a nivel de cuenta |
| F4 | Separador «por metro lineal» publicado como precio unitario | Confirmar la venta mínima. Si es «desde 1 m», agregar `g:unit_pricing_measure` = `1 m` y `g:unit_pricing_base_measure` = `1 m`. Si no, excluirlo del feed hasta tener un precio por pieza. |
| F5 | Títulos sin tilde o con mayúsculas mezcladas («Mesa de comedor Tripode de madera…», «Mesa Comedor Madera Modelo Cantabria de madera…») | Normalizar `name` (QW-10). En `feedTitle()`, no agregar «de madera» si el nombre ya trae «Madera». Formato sugerido: `[Tipo] [Modelo] de madera [color] [medida]`. |
| F6 | `g:shipping` ausente | Correcto si el envío se configura en la cuenta. Sin acceso para verificarlo. |
| F7 | `Arrimo Griego` → `Furniture > Tables` | Una subcategoría más específica de mesas auxiliares o de arrimo; verificar en la taxonomía |

`NEXT.md` todavía deja el alta en Merchant Center como pendiente del dueño (política de 30 días). Ya está publicada en `/cambios-y-devoluciones`, así que ese bloqueo parece resuelto. **Siguiente paso de negocio:** subir el feed y medir la apariencia `MERCHANT_LISTINGS` en GSC (base: 15 impr. / 4 clics al 19/10).

---

## 7. Contenido, copy y conversión

### 7.1 Intención de las landings principales

| Landing | Intención dominante | ¿La cumple? | Ajuste |
|---|---|---|---|
| `/` | Marca + «muebles Chillán» (local) | Sí: H1 local, catálogo y FAQ | H2 descriptivos (QW-7) |
| `/collections/mesas` | Genérica «mesa(s) de madera» | **Mezclada**: se vende como «comedor y ratonas» | Reposicionar como hub (QW-1) |
| `/mesas-de-comedor` | Transaccional de categoría | Sí: grilla de 12 modelos, medidas y FAQ | Darle autoridad interna (QW-1, E-1) |
| `/puertas-a-medida` | Comercial y local («fábrica de puertas») | Sí, 2.536 palabras | Le faltan **fotos reales** por tipo |
| `/peldanos-a-medida` | Transaccional | Sí | Congelada hasta el 21/12 |
| `/cubiertas-a-medida` | «mesón quincho», «cubierta madera» | Sí en texto; **sin fotos de obra** (`og:image` = logo) | Fotos (E-5) |
| `/muebles-de-cocina-chillan` | Local y servicio | Solo foto del taller, sin cocinas | Fotos (E-5) |
| `/kit-pergola` | Producto estándar («kit pérgola») | Sin precio publicado, solo WhatsApp | Publicar precio → `Product` + feed (E-3) |
| `/ofertas` | «ofertas muebles» | **No**: no hay descuentos | `noindex` o contenido real (QW-9) |
| `/escaleras-de-madera` | «escalera de madera» (estructura completa) | Parcial: aclara que solo hace huellas | Riesgo de rebote; revisar en E-4 |

### 7.2 Huecos de contenido y clusters (solo Chile; el sitio no apunta a Argentina)

Consultas con datos reales (GSC 06/09 y changelog de diciembre). Antes de crear algo, revalidar con `gsc:report`.

- **Comedor:** «mesas de comedor» (140 impr., p38,8), «mesa comedor madera maciza», «mesa comedor negra madera» (p8–11). Ya hay landing: falta **autoridad interna**, no una página nueva.
- **Sillas:** «sillas de madera» (63 impr., p29) y «sillas de madera para comedor» (p31,6). Solo hay 2 sillas con foto. El cuello de botella es el catálogo (fotos), no el texto.
- **Sitiales y futón:** «sitiales de madera» (48 impr., p20,7), «futon madera» (26, p10,9), «futones» (p28,9). Colecciones finas: enriquecer.
- **Bancas:** sin datos de query en el repo. La colección tiene 3 productos y 220 palabras, y es la candidata obvia a una FAQ de «largo de banca según mesa». Lo pide la guía de comedor.
- **Envíos a regiones:** hubo consultas con ciudad («mesa redonda antofagasta», 29 impr.). **No** hacer páginas por comuna (`NEXT.md` P3-15). Sí sirve **una** página de envíos y plazos por zona, que además respalda el bloque de envío de Merchant (E-2).
- **Madera:** «madera para muebles» (74 impr., p25) ya tiene guía (04/12). Hay que darle enlaces: hoy tiene 2 entrantes.

### 7.3 CTAs y fricción

- **Lo bueno:** el CTA de WhatsApp aparece en el hero, el cierre y el botón flotante. El mensaje se precarga con producto, precio, link y referencia. Hay botón de llamada y `tel:`/`mailto:` medidos con `placement`.
- **Fricción:**
  1. `/contacto` no tiene formulario (0 `<form>`), y `public/llms.txt` dice que sí. Corregir el `llms.txt` o sumar un formulario, para quien no usa WhatsApp en desktop.
  2. Las landings de servicio no tienen precio de referencia, así que la persona que compara precios rebota. Si el negocio lo acepta, publicar un rango «desde» (por ejemplo, peldaño por metro lineal).
  3. Faltan fotos de obra en cubiertas, cocina y puertas por tipo, que es el mayor freno de confianza en «a medida».
  4. La garantía de 2 meses está visible. Está bien así: es un dato real y no se debe inflar.
- **Medición:** el crédito del footer infla `whatsapp_click` (QW-6). Revisar en GA4 cuántos eventos tienen `placement=footer_credit` y excluirlos de los informes históricos.

---

## 8. Proceso y gobernanza (impacta todo lo anterior)

### 8.1 Integridad de datos GSC

`SEO-CHANGELOG.md` (líneas 20, 88 y 148) y `CTR-TRACKING.md` incluyen, en «Mediciones» y «Lectura», URLs que no son de Idea Madera (`primera-evaluacion-fonoaudiologica-infantil`, `agenda-para-psicologos`, `el-tel-se-cura`, `dislexia-vs-dislalia`, `cuanto-cobra-un-psicologo`, `agendapp-vs-gendu`/`agendapro`). Todo indica que el pipeline externo («Grok Bot» con copy de Opus) procesa dos propiedades y mezcla salidas.

- **Riesgo:** los totales de 90 y 7 días y las decisiones de revertir podrían estar calculados sobre datos combinados.
- **Acción:** en el pipeline, filtrar por `siteUrl = sc-domain:ideamadera.cl` y validar que cada URL empiece con `https://www.ideamadera.cl`. Recalcular los totales del Lote 52 con `npm run gsc:report` y anotar la corrección en el changelog.

### 8.2 Cadencia de tests de CTR

- Se registran 52 lotes en ~65 días, con reversiones en 4 URLs en 2 semanas. Las ventanas de 14 días antes/después, sin control y en plena estacionalidad de diciembre, no aíslan el efecto del title. El propio changelog lo rotula «sin control, no causal».
- **Propuesta:**
  - Ventana mínima de **28 días**.
  - **Máximo 3 URLs** en test a la vez.
  - Grupo de control: URLs similares sin cambio, para descontar la tendencia.
  - Comparar el CTR **en la misma banda de posición**.
  - No testear entre el 15/12 y el 15/01.
  - Priorizar la **posición** (enlaces internos, contenido, fotos) sobre la redacción del snippet: la mayoría de las URLs están en p7–10, donde el título no mueve tanto.

---

## 9. Plan de acción priorizado

### 9.1 Top 10 quick wins (alto impacto, bajo esfuerzo)

| QW | Impacto | Esfuerzo | Archivo(s) | Cambio concreto |
|---|---|---|---|---|
| **QW-1** | Alto | Bajo | `src/lib/collection-seo.ts:44-49` · `src/app/components/HomePage.tsx:194` · `src/app/components/RelatedProducts.tsx:32,41` · `src/lib/guides.ts:449` · `src/lib/service-landings.ts:1603` | **Resolver «mesas de comedor».** (a) `/collections/mesas`: `metadataTitle` → «Mesas de Madera: Comedor, Centro y Redondas» y `h1` → «Mesas de madera: comedor, centro y redondas»; nueva `description` en §10. (b) Cambiar a `/mesas-de-comedor` los `href` cuya ancla dice «mesas de comedor (de madera)»: la home y las 2 de `RelatedProducts` en fichas de comedor y sillas. (c) Mantener «Mesas de madera» y «Catálogo de mesas» → `/collections/mesas`. |
| **QW-2** | Alto (CTR SERP) | Bajo | `src/app/favicon.ico` · `src/app/layout.tsx:34-41` | Reemplazar `src/app/favicon.ico` por un ICO **cuadrado** real (16/32/48 px), agregar `src/app/icon.png` de 192×192 o 512×512 y `apple-icon.png`. Quitar el bloque `icons` manual del layout, que declara `/favicon.ico` 32×32 cuando lo que se sirve es otro archivo. Tras el deploy, pedir reindexación de la home. |
| **QW-3** | Medio-alto | Bajo | `src/lib/seo.ts:162-238` · `src/lib/guides.ts:150-163` · `ServiceLandingPage.tsx` · `quienes-somos/page.tsx` | **Unificar la entidad:** todas las `Organization` anidadas pasan a ser `{ "@id": SITE_URL + "/#organization" }`, `WebSite` gana `@id` y `publisher` por referencia, se suma Facebook a `sameAs` y el `logo` pasa a ser un `ImageObject` cuadrado (§5.3-A). |
| **QW-4** | Medio | Bajo | `next.config.ts` (antes de la regla `/policies/:path*`) | Agregar: `{ source: "/collections/:c/products/:handle", destination: "/products/:handle", permanent: true }` · `{ source: "/policies/refund-policy", destination: "/cambios-y-devoluciones", permanent: true }` · `{ source: "/policies/shipping-policy", destination: "/cambios-y-devoluciones", permanent: true }`. Aparte, en Vercel, que `http://ideamadera.cl` vaya directo a `https://www` en un salto. |
| **QW-5** | Medio | Bajo | `src/lib/seo.ts` (`buildShippingDetails`) · `src/lib/merchant-feed.ts` | Agregar `businessDays` (lunes a viernes) a `deliveryTime` y `g:min_handling_time`/`g:max_handling_time` = 15 al feed. Así el schema coincide con «15 días hábiles». |
| **QW-6** | Medio (medición) | Muy bajo | `src/app/components/Footer.tsx:191-198` | Cambiar `WhatsAppAnchor` del crédito por un `<a>` simple, sin `reportWhatsAppClick`. Deja de contar como conversión. |
| **QW-7** | Medio | Bajo | `src/app/components/HomePage.tsx:112` · `src/app/components/FabricaVideo.tsx:32` · `src/lib/collection-seo.ts:39` | Cambiar H2 de la home: «Nuestro Catálogo» → «Catálogo de muebles de madera con precio» y «Bienvenido a Idea Madera» → «Taller familiar en Chillán desde 1993». H1 de `/collections/todos-los-productos`: «Todos los productos» → «Catálogo de muebles de madera». |
| **QW-8** | Medio | Bajo | `src/lib/collection-seo.ts` (bloques `bancas` y `pisos`) | Title, meta (§10) e `intro` + `faqs` con datos reales del catálogo: medidas y precios de Capri, Capri negra y Griega; largo de banca respecto de la mesa, enlazado a `/guias/medidas-mesa-comedor`. |
| **QW-9** | Medio | Bajo | `src/app/ofertas/page.tsx` · `src/app/sitemap.ts` | `/ofertas` no tiene ofertas. Hay dos caminos: (a) `robots: { index: false, follow: true }` y excluirla del sitemap con un `EXCLUDED_ROUTES = new Set(["/ofertas"])` en `discoverStaticRoutes`; o (b) 301 a `/collections/todos-los-productos` y sacar «Destacados» del footer. Recomiendo (a) si el dueño piensa publicar ofertas reales (con `g:sale_price` en el feed); si no, (b). |
| **QW-10** | Bajo-medio | Muy bajo | `src/data/products.ts:153,276,596,648,766` · `src/lib/collection-seo.ts:313` · `src/lib/service-landings.ts:1211,1524,1536,1583,1588,1651` · `src/lib/content-updated-at.ts` | Correcciones factuales: «Tripode» → «Trípode» y «Futon» → «Futón» en `name`. Quitar «y Sofía» de la meta de percheros (sin foto). Quitar «molduras» del copy de `/muebles-a-medida` y `/muebles-chillan`. `lastmod` de `/cambios-y-devoluciones` → 2026-11-24. |

> Respetar los congelamientos de §2. QW-1 toca `/collections/mesas`, que no está en test (su último cambio del 28/11 fue un enlace). La meta de percheros (QW-10) cambia el snippet de una URL en observación: aplicarla en la decisión del 23/12, no antes.

### 9.2 Top 5 mejoras estructurales

**E-1 · Arquitectura de mesas y navegación por intención**

- **Archivos:** `src/lib/navigation.ts`, `src/app/components/DesktopNav.tsx`, `src/app/components/MobileMenu.tsx`, `src/app/components/Footer.tsx` (columna catálogo) y `src/app/products/[handle]/page.tsx` (`categoryPath`).
- **Cambios:**
  - Submenú «Mesas»: Mesas de comedor (`/mesas-de-comedor`), Mesas ratonas (`/mesas-de-centro`), Mesas redondas (`/mesas-redondas-de-madera`), A medida (`/mesas-de-comedor-a-medida`) y Ver todas (`/collections/mesas`).
  - Footer: sumar comedor y ratonas.
  - Migas de pan de fichas: si `DINING_TABLE_IDS.has(id)` → «Mesas de comedor» `/mesas-de-comedor`; si `COFFEE_TABLE_IDS.has(id)` → «Mesas ratonas» `/mesas-de-centro`. Aplica a la UI y al `BreadcrumbList`.
- **Por qué:** lleva enlaces de todo el sitio a las landings por intención y cierra la canibalización de forma estable.

**E-2 · Página de envíos y plazos, y alineación con Merchant**

- **Archivos:** nueva ruta `src/app/envios/page.tsx`, más `seo.ts`, `merchant-feed.ts` y la configuración de la cuenta de Merchant.
- **Contenido:** una sola página (no por comuna) con:
  - Fabricación en días hábiles.
  - Retiro en el taller de Chillán.
  - Cómo se cotiza el despacho por zona: Ñuble, Biobío, RM, norte y sur, con rangos **reales** que entregue el negocio.
  - Seguimiento y qué hacer si llega dañado.
- **Enlazado:** desde el `Accordion` de fichas, el FAQ de la home y `/cambios-y-devoluciones`.
- **Si el negocio define tarifas por zona:** cargarlas en Merchant Center (envío de cuenta) y, solo con tarifa fija, en `SHIPPING_RATE_CLP`.
- **Por qué:** responde la objeción principal (envío de muebles grandes), da destino a las consultas con ciudad sin crear páginas delgadas por comuna y mejora la calidad de las fichas de comerciante.

**E-3 · Catálogo Shopping-ready: variantes, kit pérgola y las 26 fotos**

- **Archivos:** `src/data/products.ts` (campos `color`, `variantGroup`), `merchant-feed.ts` (`g:color`, `g:item_group_id`), `products/[handle]/page.tsx` (`ProductGroup` / `isVariantOf`, §5.3-C) y `kit-pergola/page.tsx`.
- **Kit pérgola:** si el negocio publica un precio del kit 3×3, pasar de `Service` a `Product` + `Offer` y sumarlo al feed. Es un producto estándar con demanda («kit pergola» 101 impr., p5,3 en septiembre).
- **Fotos:** seguir con las fotos de los 26 productos sin imagen. Prioridad según demanda: racks (colección hoy en `noindex`), escritorios y mesas Frida, Liguria y Praga.
- **Por qué:** amplía el índice y la elegibilidad en Shopping o fichas gratuitas, donde hoy compite la SERP de percheros (hipótesis del changelog del 09/12).

**E-4 · Mapa de intención por cluster (peldaños y puertas) con revisión de solapamiento**

- **Archivos:** `src/lib/peldanos-cluster.ts`, `src/lib/door-landings.ts`, `src/lib/service-landings.ts` y un doc nuevo `self-learn/seo/INTENT-MAP.md`.
- **Proceso:** el 21/12, después de las mediciones congeladas, exportar query×página a 28 días. Si dos URLs comparten más del 30 % de las impresiones de sus 10 consultas principales, definir una URL dueña. A la otra se le cambia el foco del title y el H1, o se consolida con 301 (candidato: `/escaleras-de-madera` ↔ `/peldanos-a-medida` si la intención «escalera completa» no se puede cumplir).
- **Puertas:** antes de cualquier página nueva, conseguir al menos 2 fotos reales por tipo (interior, entrada, corredera, vidrio y nativa).
- **Por qué:** con 7 URLs de peldaños y 8 de puertas para un taller, la próxima ganancia viene de consolidar autoridad, no de agregar URLs.

**E-5 · Prueba visual de obra y colecciones finas**

- **Archivos:** `public/images/{cubiertas,cocinas,puertas}/`, `src/lib/sitemap-images.ts`, `service-landings.ts` y `collection-seo.ts`.
- **Cambios:**
  - Fotos reales de mesones de quincho, cubiertas de cocina e islas: hoy `/cubiertas-a-medida` usa el logo como `og:image` y `/muebles-de-cocina-chillan` solo muestra el taller. Usar `alt` descriptivos con material y medida real y sumarlas al sitemap de imágenes.
  - Colecciones de 1 a 3 productos (bancas, percheros, pisos, futón, sitiales): `intro` de 120–200 palabras, 3–4 FAQ con datos del catálogo y enlaces a la guía que corresponda.
  - Regla: si a 28 días la ficha gana a la colección (pisos o futón), poner `noindex, follow` en la colección y excluirla del sitemap, para no tener dos URLs para un único producto.
- **Por qué:** en «a medida» la confianza se gana con evidencia visual. Además, Google Imágenes es un canal real para «mesón quincho madera» o «puerta madera vidrio».

---

## 10. Textos listos para aplicar (páginas no congeladas)

Los largos se calcularon en caracteres. `documentTitle()` agrega « | Idea Madera» si cabe en 60. Abajo va el texto **final** esperado.

| URL | Campo | Actual | Propuesto | Largo |
|---|---|---|---|---:|
| `/collections/mesas` | title | Mesas de Comedor de Madera y Ratonas \| Chile \| Idea Madera | **Mesas de Madera: Comedor, Centro y Redondas \| Idea Madera** | 57 |
| | meta | Mesas de comedor de madera maciza para 4, 6 u 8 personas… | **Mesas de madera maciza hechas en Chillán: de comedor, ratonas y redondas, con foto, medidas y precio desde $159.990. Cotiza por WhatsApp.** | 137 |
| | H1 | Mesas de comedor de madera y ratonas para living | **Mesas de madera: comedor, centro y redondas** | — |
| `/collections/todos-los-productos` | title | (se mantiene) Catálogo de Muebles de Madera en Chile \| Idea Madera | — | 52 |
| | H1 | Todos los productos | **Catálogo de muebles de madera** | — |
| `/contacto` | title | Contacto \| Cotiza por WhatsApp | **Contacto Idea Madera: WhatsApp y Taller en Chillán** | 50 |
| | meta | (se mantiene; ya trae teléfono y correo) | — | — |
| `/quienes-somos` | title | ¿Quiénes Somos? \| Muebles de Madera en Chile | **Quiénes Somos: Taller de Muebles en Chillán desde 1993** | 54 |
| `/muebles-a-medida` | meta | …cubiertas, puertas, peldaños, molduras y cocinas personalizadas… | **Muebles de madera a medida en Chile: cubiertas, puertas, peldaños y muebles de cocina. Cotiza tu proyecto por WhatsApp con envío nacional.** | 138 |
| `/collections/bancas` | title | Bancas de Madera para Comedor e Interior \| Idea Madera | **Bancas de Madera para Comedor y Recibidor \| Idea Madera** | 55 |
| | meta | Bancas de madera maciza para comedor, recibidor y living… | **Bancas de madera maciza para comedor: Capri natural o negra y Griega, de 120 a 130 cm, desde $259.000. Fabricadas en Chillán. Cotiza por WhatsApp.** | 146 |
| `/collections/pisos` | title | Pisos de Madera para Barra y Mesada \| Idea Madera | **Pisos de Madera para Barra y Cocina \| Idea Madera** | 49 |
| | meta | Pisos y asientos altos de madera para barras de cocina… | **Piso Osaka de madera para barra y mesón de cocina, $139.990. Fabricado en Chillán. Cotiza terminación y despacho a todo Chile por WhatsApp.** | ~140 |
| `/collections/percheros` (aplicar el 23/12) | meta | …modelos Verona y Sofía desde $149.990… | **Percheros de madera artesanales: modelo Verona desde $149.990. Taller en Chillán desde 1993. Cotiza por WhatsApp; envío a todo Chile.** | 133 |
| `/ofertas` (solo si se mantiene indexable) | title | Productos destacados \| Idea Madera | **Productos Destacados de Madera para Cotizar \| Idea Madera** | 57 |
| Home | H2 | Nuestro Catálogo / Bienvenido a Idea Madera | **Catálogo de muebles de madera con precio** / **Taller familiar en Chillán desde 1993** | — |

Datos verificados contra `products.ts` y el feed: Capri y Capri negra 120×35×45 cm a $259.000; Griega 130×40×45 cm a $279.000; Osaka $139.990; Verona $149.990; la mesa más barata con foto es la Hairpin, a $159.990.

---

## 11. Lo que NO recomiendo

- Crear landings por comuna o ciudad (riesgo de contenido delgado; regla P3-15).
- Agregar `aggregateRating` o `review` sin reseñas verificables.
- Más FAQ «por schema» (no hay rich result para este tipo de sitio).
- Volver a tocar los titles congelados (§2) antes de su fecha.
- Quitar Chillán del title de la home (ya descartado).
- Diferir `gtag` (ya descartado: rompe el fix `1765042`).
- Recrear `/molduras-a-medida` (retirada el 13/11).

---

## 12. Anexo · Inventario del rastreo (producción, 2026-12-09)

86/86 con 200, canonical autorreferente, `index, follow` y un H1. Columnas: largo del title, largo de la meta, cantidad de H2, palabras visibles y tipos JSON-LD (además de `FurnitureStore` y `WebSite` globales).

| URL | T | D | H2 | Palabras | JSON-LD |
|---|---:|---:|---:|---:|---|
| `/` | 50 | 145 | 3 | 618 | FAQPage |
| `/cambios-y-devoluciones` | 45 | 154 | 6 | 740 | WebPage, Breadcrumb, FAQ |
| `/comedores-nordicos` | 49 | 148 | 6 | 1.343 | WebPage, Breadcrumb, FAQ |
| `/contacto` | 30 | 128 | 4 | 507 | ContactPage, Breadcrumb, FAQ |
| `/cubiertas-a-medida` | 51 | 153 | 7 | 1.309 | Service, Breadcrumb, FAQ |
| `/escaleras-de-madera` | 50 | 144 | 11 | 1.750 | Service, Breadcrumb, FAQ |
| `/guias` | 40 | 137 | 13 | 641 | Breadcrumb |
| `/guias/*` (11) | 42–59 | 136–155 | 7–11 | 672–1.645 | Article, Breadcrumb, FAQ (+Service en 3) |
| `/kit-pergola` | 48 | 142 | 10 | 1.417 | Service, HowTo, WebPage, Breadcrumb, FAQ |
| `/mesas-de-centro` | 51 | 151 | 8 | 1.337 | ItemList, Breadcrumb, FAQ |
| `/mesas-de-comedor` | 50 | 155 | 8 | 1.315 | ItemList, Breadcrumb, FAQ |
| `/mesas-de-comedor-a-medida` | 43 | 134 | 8 | 1.400 | Service, Breadcrumb, FAQ |
| `/mesas-redondas-de-madera` | 47 | 152 | 7 | 973 | ItemList, Breadcrumb, FAQ |
| `/muebles-a-medida` | 46 | 153 | 5 | 929 | Service, Breadcrumb, FAQ |
| `/muebles-chillan` | 51 | 144 | 5 | 786 | Service, Breadcrumb, FAQ |
| `/muebles-de-cocina-chillan` | 51 | 139 | 5 | 800 | Service, Breadcrumb, FAQ |
| `/ofertas` | 34 | 121 | 0 | 266 | ItemList, Breadcrumb |
| `/peldanos-*` (4) | 45–52 | 127–150 | 8–11 | 1.154–1.989 | Service, Breadcrumb, FAQ |
| `/puertas-*` (7) | 43–60 | 129–152 | 6–13 | 983–2.536 | Service, Breadcrumb, FAQ |
| `/quienes-somos` | 44 | 126 | 4 | 570 | AboutPage, Breadcrumb, FAQ |
| `/tiny-house-dlt` | 58 | 154 | 11 | 1.752 | Service, Breadcrumb, FAQ |
| `/collections/todos-los-productos` | 52 | 136 | 0 | 479 | ItemList, Breadcrumb |
| `/collections/mesas` | 58 | 151 | 4 | 1.063 | ItemList, Breadcrumb, FAQ |
| `/collections/sillas` | 51 | 136 | 4 | 761 | ItemList, Breadcrumb, FAQ |
| `/collections/veladores` | 52 | 141 | 6 | 818 | ItemList, Breadcrumb, FAQ |
| `/collections/separadores` | 50 | 140 | 2 | 373 | ItemList, Breadcrumb, FAQ |
| `/collections/{bancas,sitiales,repisas,percheros,pisos,futon}` | 41–57 | 117–155 | 0–1 | 210–295 | ItemList, Breadcrumb |
| `/products/*` (35) | 43–60 | 117–154 | 6–7 | 643–880 | Product+Offer, Breadcrumb, FAQ |

Casos borde comprobados:

| Petición | Respuesta |
|---|---|
| `http://ideamadera.cl/` | 308 → `https://ideamadera.cl/` → 308 → www |
| `/products/mesa-nordica/` | 308 sin slash |
| `/Products/mesa-nordica` | 200, canonical en minúscula |
| `/collections/mesas?page=1` | 308 |
| `?page=2` | 200, canonical limpio |
| `?pr_prod_strat=` | 308 |
| `/collections/racks` | 200 con `noindex` |
| `/collections/mesas/products/mesa-nordica` | **404** |
| `/policies/refund-policy` | 308 → `/` |
| `/molduras-a-medida` | 308 → `/muebles-a-medida` |
| `/manifest.webmanifest` | 200 |
| `/feed/google.xml` | 200 (35 ítems) |
