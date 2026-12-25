# Cambios SEO · 2026-12-09 (segunda pasada, listos para revisión)

Rama local `seo-audit-1209` (worktree aislado). **Sin commit, sin push, sin build, sin deploy.** Sin dependencias instaladas y sin leer `.env*`.
Base: `REPORTE-SEO-2026-12-09.md` (auditoría del mismo día).

> **No se pudo correr `tsc`:** el worktree no tiene `node_modules` y la consigna prohíbe instalar. Revisé el diff a mano (imports en uso, orden de declaraciones, sin ciclos nuevos), pero **el chequeo de tipos y el build quedan para la ThinkPad** (ver §4).

---

## 1. Cambios aplicados

### QW-1 · Canibalización «mesas de comedor»

| Archivo | Qué | Por qué |
|---|---|---|
| `src/lib/collection-seo.ts` (`mesas`) | Title `Mesas de Comedor de Madera y Ratonas \| Chile` → **`Mesas de Madera: Comedor, Centro y Redondas`** (57 car. con « \| Idea Madera»). H1 → **«Mesas de madera: comedor, centro y redondas»**. Meta → texto de §10 del informe (137 car., precio $159.990 = Hairpin, verificado en `products.ts`). `updatedAt` → `2026-12-09`. | La colección pasa a ser el hub genérico «mesa(s) de madera» y deja de competir por «mesas de comedor» con `/mesas-de-comedor`. `/collections/mesas` no está congelada. |
| `src/lib/collection-seo.ts` (`mesas.relatedLinks`) | Nuevo enlace a `/mesas-redondas-de-madera`. | El H1 nuevo promete «redondas», y esa landing tenía 1 solo enlace interno. |
| `src/app/components/HomePage.tsx` | El ancla «mesas de comedor de madera» apunta a `/mesas-de-comedor`. | Ancla exacta de la query hacia la URL dueña. |
| `src/app/components/RelatedProducts.tsx` | El «Ver todas →» de fichas de comedor y de sillas apunta a `/mesas-de-comedor` (antes `/collections/mesas`). | El bloque dice «Otras mesas de comedor» o «Mesas de comedor para acompañar esta silla». Suma unas 30 fichas enlazando la landing. |
| `src/lib/guides.ts` (`/guias/medidas-mesa-comedor`) | El related link «Mesas de comedor de madera» apunta a `/mesas-de-comedor`. | Lo mismo. |
| `src/lib/service-landings.ts` (`/muebles-chillan`) | El related link «Mesas de comedor de madera» apunta a `/mesas-de-comedor`. | Lo mismo. |

Los enlaces con ancla «Mesas de madera», «Catálogo de mesas» o «Colección de mesas» siguen yendo a `/collections/mesas`, según el punto (c) del informe. A la guía y a `/muebles-chillan` **no** se les cambió el `updatedAt`: el cambio es solo de href, y así no se toca su `dateModified`.

### QW-3 · Entidad unificada con `@id`

| Archivo | Qué |
|---|---|
| `src/lib/seo.ts` | Nuevas constantes `ORGANIZATION_ID` (`…/#organization`), `WEBSITE_ID` (`…/#website`) y `SOCIAL_PROFILES`, más los helpers `organizationRef()` y `websiteRef()`. `FurnitureStore.sameAs` suma **`https://www.facebook.com/ideamadera.cl`**, la URL que ya usaba `Footer.tsx:171`. `WebSite` gana `@id` y `publisher: {"@id": …#organization}`. `Offer` gana `seller: {"@id": …#organization}`. |
| `src/lib/guides.ts` | `Article.author`, `Article.publisher` y `Service.provider` pasan a referencias `@id`. Se elimina el segundo logo (`logonegro.png`). |
| `src/lib/service-landings.ts` | `Service.provider` y `AboutPage.mainEntity` (`/quienes-somos`) pasan a `@id`. |
| `src/app/kit-pergola/page.tsx` | `Service.provider` → `@id`; `WebPage.isPartOf` → `{"@id": …#website}`. |
| `src/app/comedores-nordicos/page.tsx` | `WebPage.isPartOf` → `{"@id": …#website}`. |

Resultado esperado: 0 `"@type":"Organization"` en el HTML. Una sola entidad (`FurnitureStore`) que emite el layout en todas las páginas, y el resto del schema la referencia. `tiny-house-dlt` ya usaba el `@id` y no se tocó.
**No cambiado:** `logo` sigue siendo `og-default.jpg`, porque no existe un logo cuadrado utilizable (ver §2).

### QW-4 · Redirects legacy de Shopify (`next.config.ts`)

| Origen | Destino | Nota |
|---|---|---|
| `/policies/refund-policy` | `/cambios-y-devoluciones` | Antes iba a `/` (soft 404 probable). |
| `/policies/shipping-policy` | `/cambios-y-devoluciones` | Lo propone el informe. Es más cercano que la home, pero la página trata el envío **de devoluciones**. Si se crea `/envios` (E-2), repuntarlo ahí. |
| `/collections/:collection/products/:handle` | `/products/:handle` | Antes daba **404**. Los handles con redirect propio (`futon-madera-modelo-noruega`, `mesa-madera`, `g800065l`) quedan con 2 saltos, lo cual es aceptable. |

Las dos reglas de `/policies/*` van **antes** del comodín `/policies/:path*`. Todas son `permanent: true` (308), igual que el resto del archivo.

### QW-5 · Días hábiles en schema y feed (el repo ya los documenta)

El repo ya documenta «15 días hábiles» en el FAQ de la home (`seo.ts`), en la ficha (`Fabricación ${productionDays} días hábiles en total`), en `SocialProof`, en el `Accordion` y en el comentario de `products.ts` (`productionDays: días hábiles de fabricación`).

| Archivo | Qué |
|---|---|
| `src/lib/seo.ts` | Nueva constante `BUSINESS_DAYS` (lunes a viernes). `buildShippingDetails()` agrega `deliveryTime.businessDays` (`OpeningHoursSpecification` con esos días). Los valores de `handlingTime` (15) y `transitTime` (3–10) **no cambian**. |
| `src/lib/merchant-feed.ts` | Cada ítem agrega `g:min_handling_time` y `g:max_handling_time` = `productionDays` del producto, o `DEFAULT_PRODUCTION_DAYS` (15). |

### QW-6 · Crédito del footer fuera de la conversión

`src/app/components/Footer.tsx`: el «Sitio por Gonzalo Pedrosa» pasa de `WhatsAppAnchor` (que disparaba `reportWhatsAppClick`, el key event `whatsapp_click`, con `placement=footer_credit`) a un `<a>` simple. Conserva `target="_blank"`, `rel` y `data-fb-disable-auto-event-tracking`. El import de `WhatsAppAnchor` se mantiene porque se sigue usando en la línea 143.

### QW-10 (parcial) · Tildes y `lastmod`

| Archivo | Qué |
|---|---|
| `src/data/products.ts` | «Tripode» → **«Trípode»** en 4 nombres y «Futon Noruega» → **«Futón Noruega»**. `updatedAt` de esos 5 productos → `2026-12-09`. Los `id`, los handles y `category: "Futon"` **no cambian**, así que las URLs y las colecciones quedan iguales. |
| `src/lib/product-seo.ts` | La keyword del title se busca **sin tildes** (`foldText`). Sin esto, el title del futón pasaba de «Futon Noruega de Madera para Living» a «Futón Noruega — Futón de Madera», un cambio de snippet no buscado. Con el ajuste solo cambia la tilde. Comprobado contra los 61 productos: es el único caso afectado. |
| `src/lib/catalog.ts` | Nuevo helper `foldText()`: NFD, sin diacríticos y en minúsculas. Es la misma técnica que ya usa `slugifyCategory`. |
| `src/app/components/SearchModal.tsx`, `HomePage.tsx` | El buscador compara sin tildes. Si no, con «Trípode» en el nombre, buscar «tripode» dejaba de encontrar las mesas. |
| `src/lib/service-landings.ts`, `src/lib/content-updated-at.ts` | `/cambios-y-devoluciones` gana `updatedAt: "2026-11-24"` (commit `84e588e`, su único cambio de contenido) y entra a `datedConfigs`. Su `lastmod` deja de ser el fallback `2026-06-15`. |

Las 4 mesas Trípode tienen `seoTitle` propio, así que su `<title>` no cambia. Cambian el H1, `Product.name`, los `ItemList` y el título en el feed.

---

## 2. Pendiente: necesita confirmación humana o un asset

| Ítem | Estado | Qué falta |
|---|---|---|
| **QW-2 favicon cuadrado** | **No aplicado.** Sí existen assets cuadrados (`public/favicon.ico` 32×32 y `public/apple-touch-icon.png` 180×180), pero al decodificarlos resultan ser **logo blanco sobre fondo transparente** (0 píxeles oscuros). En la SERP, con fondo blanco, quedarían invisibles: sería peor que hoy. | Un ícono cuadrado con contraste: logo oscuro sobre blanco, o blanco sobre fondo negro opaco. Con eso: reemplazar `src/app/favicon.ico` (hoy el PNG de 799×525, que pisa al de `public/`), sumar `src/app/icon.png` (≥192 px) y revisar el bloque `icons` de `layout.tsx:34-41`. |
| Logo cuadrado del schema (`Organization.logo`) | Sigue `og-default.jpg` | El mismo asset, ≥112×112, como `ImageObject`. |
| **Molduras en `/muebles-a-medida` y `/muebles-chillan`** | **No aplicado, a propósito.** El informe asume que el texto es obsoleto, pero el commit `ec1a4ae` (retiro de la página, 13/11) **conservó a propósito** la mención y **agregó** la FAQ «Las molduras se cotizan desde esta página». O sea, se retiró la *página*, no el *servicio*. | Que el dueño confirme si el taller sigue haciendo molduras. Si no, quitar las menciones de `service-landings.ts` (líneas ~1206, 1519, 1531, 1578, 1583, 1646, 1658, 1701-1703, 1750, 1775, 1780) y de `peldanos-guides.ts:116`. |
| **Perchero Sofía en la meta de `/collections/percheros`** | **No aplicado:** la URL está en observación. El Lote 52 (09/12) pide re-medir a 14 d y el informe dice «aplicarla en la decisión del 23/12, no antes». | El 23/12, aplicar la meta de §10: «Percheros de madera artesanales: modelo Verona desde $149.990…». `perchero-sofia` existe en `products.ts`, pero sin foto. |
| QW-7 (H2 de la home, H1 de «todos los productos») y QW-8 (bancas y pisos) | No aplicados | Fuera del alcance pedido en esta pasada. Son cambios de copy. |
| QW-9 `/ofertas` | No aplicado | Decisión de negocio: `noindex` o 301, según si habrá ofertas reales. |
| Feed F1 (categoría de percheros) | No aplicado | Verificar la ruta exacta en la taxonomía de Google antes de escribirla. |
| Feed F2 y schema `ProductGroup` (variantes natural/negra) | No aplicado | Faltan campos `color` y `variantGroup` en `products.ts`. No se inventan. |
| Feed F4 y `UnitPriceSpecification` del separador | No aplicado | El dueño tiene que confirmar si se vende por metro con mínimo de 1 m. |
| `Article.datePublished` fijo (§5.3-E) | No aplicado | Requiere fechas reales de publicación por guía (`publishedDate`). |
| `Product.@id`, `url` y `color` (§5.3-B) | No aplicado | Estructural; `color` necesita datos. |
| E-1 (submenú y migas por intención) | No aplicado | Es estructural. Conviene hacerlo después del 26/12. |
| `mesa-frida-redonda` (con foto) no figura en `/mesas-de-comedor` | No tocado | Esa página está en test de contenido hasta el 26/12. Sumarla en `MESA_COMEDOR_IDS` después. |
| `http://ideamadera.cl` en 2 saltos | No es código | Se configura en Vercel → Domains. |
| `geo`, GBP, Merchant Center, `llms.txt` («formulario» en contacto) | No es código o es otro alcance | Dueño. |
| `SEO-CHANGELOG.md` y `docs/seo-matriz-redirects.md` | No editados | Agregar la entrada del lote y las filas de redirects al aprobar y mergear. |

### Interacción con URLs congeladas (§2 del informe)

- **No se cambió title, meta ni H1 de ninguna URL congelada.**
- Efectos indirectos que hay que tener en cuenta al medir:
  - **`/mesas-de-comedor`** (test de contenido, medición 12/12 y 26/12): recibe muchos enlaces internos nuevos. La medición del 26/12 quedará confundida por eso. Si se quiere una lectura limpia, desplegar QW-1 después del 26/12. Si no, anotar el confound en el changelog.
  - **`/mesas-redondas-de-madera`** (hasta el 22/12): recibe 1 enlace nuevo. Además, sus tarjetas muestran «Trípode» con tilde.
  - Las fichas Trípode y la del futón no están en test.

---

## 3. Archivos tocados

`next.config.ts` · `src/lib/seo.ts` · `src/lib/collection-seo.ts` · `src/lib/guides.ts` · `src/lib/service-landings.ts` · `src/lib/merchant-feed.ts` · `src/lib/product-seo.ts` · `src/lib/catalog.ts` · `src/lib/content-updated-at.ts` · `src/data/products.ts` · `src/app/components/{HomePage,RelatedProducts,Footer,SearchModal}.tsx` · `src/app/kit-pergola/page.tsx` · `src/app/comedores-nordicos/page.tsx`. Nuevo: este archivo. `REPORTE-SEO-2026-12-09.md` no se modificó.

---

## 4. Cómo verificar (ThinkPad)

### Build y tipos

```bash
npm ci                 # si el checkout no tiene node_modules
npx tsc --noEmit       # aquí no se pudo correr
npm run lint
npm run build && npm run start   # localhost:3000
```

### Redirects (esperado: 308 y un salto)

```bash
curl -sI localhost:3000/collections/mesas/products/mesa-nordica | grep -i -E "^HTTP|location"   # → /products/mesa-nordica
curl -sI localhost:3000/policies/refund-policy   | grep -i location   # → /cambios-y-devoluciones
curl -sI localhost:3000/policies/shipping-policy | grep -i location   # → /cambios-y-devoluciones
curl -sI localhost:3000/policies/terms-of-service | grep -i location  # → / (comodín intacto)
curl -sI localhost:3000/collections/mesas | head -1                   # 200 (la colección no se rompe)
```

### HTML y JSON-LD

```bash
P=localhost:3000
curl -s $P/collections/mesas | grep -o "<title>[^<]*</title>"         # Mesas de Madera: Comedor, Centro y Redondas | Idea Madera
curl -s $P/ | grep -c 'href="/mesas-de-comedor"'                       # ≥1
for u in / /quienes-somos /guias/medidas-mesa-comedor /kit-pergola /comedores-nordicos /products/mesa-nordica; do
  printf "%s Organization anidadas: " $u; curl -s $P$u | grep -o '"@type":"Organization"' | wc -l   # 0
done
curl -s $P/ | grep -o '"sameAs":\[[^]]*\]'                              # instagram + facebook
curl -s $P/products/mesa-nordica | grep -o '"businessDays":{[^}]*}'     # Monday..Friday
curl -s $P/products/mesa-nordica | grep -o '"seller":{[^}]*}'           # {"@id":".../#organization"}
curl -s $P/products/futon-noruega | grep -o "<title>[^<]*</title>"     # Futón Noruega de Madera para Living | Idea Madera
curl -s $P/products/mesa-comedor-tripode | grep -o "<h1[^>]*>[^<]*"    # …Trípode
curl -s $P/feed/google.xml | grep -c "<g:min_handling_time>15<"         # = cantidad de ítems (35)
curl -s $P/sitemap.xml | grep -A1 "cambios-y-devoluciones<" | grep lastmod   # 2026-11-24
```

- En el navegador: buscar «tripode» y «futon» en la home y en el buscador del header. Tienen que aparecer los productos con tilde.
- Footer: con la extensión de GA4 o con `window.dataLayer`, un clic en «Gonzalo Pedrosa» **no** debe generar `whatsapp_click`.
- Validar 1 ficha, 1 guía, `/quienes-somos` y `/kit-pergola` en el Rich Results Test y en validator.schema.org. Los `@id` tienen que resolver, porque la organización va en el layout.

### Después del deploy, en GSC y GA4

- **Inspección de URLs:** pedir reindexación de `/collections/mesas`, `/mesas-de-comedor` y la home.
- **Rendimiento:** filtrar las consultas «mesas de comedor», «mesa de comedor» y «mesas de comedor de madera». Hay que medir a **28 días** cuánta impresión pasa de `/collections/mesas` a `/mesas-de-comedor`, y si la colección conserva «mesa(s) de madera».
- **Páginas:** las URLs `/collections/*/products/*` tienen que salir de «No encontrada (404)» y pasar a «Página con redirección».
- **Mejoras → Fichas de comerciante / Fragmentos de producto:** confirmar que no aparezcan errores nuevos por `businessDays`, `seller` o `handlingTime`.
- **Merchant Center** (cuando se suba el feed): que no haya advertencias de `min_handling_time` ni `max_handling_time`.
- **GA4:** desde el deploy, ningún `whatsapp_click` con `placement=footer_credit`. Excluir los históricos de los informes.
- El favicon se revisa recién cuando exista el asset (ver §2).
