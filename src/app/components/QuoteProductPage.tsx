/**
 * QuoteProductPage: ficha para productos fabricados a medida solo a cotizar (`quoteOnly: true`).
 *
 * - Server Component sin "use client"; la interactividad mínima (galería y CTAs de WhatsApp)
 *   vive en los componentes cliente existentes.
 * - Conserva intactos <title>, meta description, canonical y JSON-LD en
 *   `src/app/products/[handle]/page.tsx`.
 * - Renderiza `{productH1}` literal en <h1> y las FAQs sin alterar para coincidir con FAQPage.
 * - Usa <details>/<summary> nativos: cero JS extra, accesibles y sin CLS.
 */
import Image from "next/image";
import Link from "next/link";
import { AiOutlineDown } from "react-icons/ai";
import ProductGallery from "@/app/components/ProductGallery";
import ProductImage from "@/app/components/ui/ProductImage";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import WhatsAppInlineCTA from "@/app/components/WhatsAppInlineCTA";
import { products, type Product } from "@/data/products";
import { getServiceCategoryPath, getVisibleProducts, productImageAlt } from "@/lib/catalog";
import { InlineLinkedText } from "@/lib/inline-links";

/* -------------------------------------------------------------------------- */
/* Tipos                                                                      */
/* -------------------------------------------------------------------------- */

export interface QuoteProductPageProps {
  product: Product;
  productH1: string;
  productDescription: string;
  heroSpecLine?: string;
  shortPitch: string;
  productFeatures: string[];
  specRows: { label: string; value: string }[];
  galleryImages: string[];
  imageAlt: string;
  primaryImage?: string;
  breadcrumbItems: { name: string; path: string }[];
  whatsappMessage: string;
  productId: string;
  productionDays: number;
  activeFaqItems: { question: string; answer: string }[];
}

interface WorkshopPhoto {
  src: string;
  alt: string;
  caption: string;
}

/* -------------------------------------------------------------------------- */
/* Datos reales del taller y guía breve de cotización por producto            */
/* -------------------------------------------------------------------------- */

const WORKSHOP_PHOTO: WorkshopPhoto = {
  src: "/images/taller-idea-madera.webp",
  alt: "Interior del taller Idea Madera en Chillán con piezas de madera en proceso",
  caption: "Nuestro taller en Chillán",
};

const DOOR_PHOTOS: WorkshopPhoto[] = [
  {
    src: "/images/puertas/puerta-corredera-madera-vidrio-interior.webp",
    alt: "Puerta corredera de madera con vidrio instalada en un interior",
    caption: "Puerta corredera de madera con vidrio",
  },
  {
    src: "/images/puertas/puerta-doble-madera-con-montante.webp",
    alt: "Puerta doble de madera con montante superior",
    caption: "Puerta doble con montante",
  },
  {
    src: "/images/puertas/puerta-doble-madera-muro-piedra.webp",
    alt: "Puerta doble de madera instalada junto a un muro de piedra",
    caption: "Puerta doble de madera",
  },
];

const workshopPhotosByHandle: Record<string, WorkshopPhoto[]> = {
  "peldanos-de-madera-a-medida": [
    WORKSHOP_PHOTO,
    {
      src: "/images/peldanos/peldanos-escalera-barnizada-vidrio.webp",
      alt: "Escalera con peldaños de madera barnizada y baranda de vidrio",
      caption: "Peldaños barnizados con baranda de vidrio",
    },
    {
      src: "/images/peldanos/peldanos-madera-a-medida-taller.webp",
      alt: "Peldaños de madera a medida listos en el taller de Idea Madera",
      caption: "Peldaños a medida en el taller",
    },
    {
      src: "/images/peldanos/peldanos-flotantes-instalados.webp",
      alt: "Peldaños flotantes de madera instalados en una escalera",
      caption: "Peldaños flotantes instalados",
    },
  ],
  "puerta-interior-de-madera": [WORKSHOP_PHOTO, ...DOOR_PHOTOS],
  "puerta-de-madera-con-vidrio": [WORKSHOP_PHOTO, ...DOOR_PHOTOS],
  "meson-de-madera-para-quincho": [
    WORKSHOP_PHOTO,
    {
      src: "/images/mesa-comedor-roma-madera-main.jpg",
      alt: "Mesa de comedor Roma en madera maciza fabricada en el taller",
      caption: "Madera maciza trabajada en el taller",
    },
    {
      src: "/images/mesa-roma-madera-2.webp",
      alt: "Detalle de cubierta de madera maciza de la mesa Roma",
      caption: "Detalle de cubierta y terminación",
    },
  ],
};

const quoteChecklistByHandle: Record<string, string[]> = {
  "peldanos-de-madera-a-medida": [
    "Cantidad de huellas y medidas (largo, fondo y espesor)",
    "Si necesitas contrahuellas y su altura",
    "Tipo de escalera (concreto, hierro o interior)",
    "Comuna de despacho o retiro en Chillán, y una foto o plano",
  ],
  "puerta-interior-de-madera": [
    "Alto, ancho y espesor del vano o de la hoja",
    "Ambiente donde va (dormitorio, baño, cocina u oficina)",
    "Hoja simple o doble, y si necesitas marco aparte",
    "Comuna de despacho o retiro en Chillán, y foto de referencia",
  ],
  "puerta-de-madera-con-vidrio": [
    "Alto, ancho y espesor del vano, y hoja simple o doble",
    "Apertura (abatible o corredera) y uso (interior o entrada)",
    "Si consultas incluir vidrio o marco aparte",
    "Comuna de despacho o retiro en Chillán, y foto de repartición",
  ],
  "meson-de-madera-para-quincho": [
    "Largo, ancho y espesor que necesitas",
    "Uso y exposición (bajo techo, medio techo, al aire, barra o cocina)",
    "Preferencia entre lenga austral o pino premium",
    "Comuna de despacho o retiro en Chillán, y foto del espacio o base",
  ],
};

const fallbackChecklist = [
  "Medidas aproximadas (largo, ancho y espesor o alto)",
  "Foto del espacio o de una referencia",
  "Comuna de despacho o retiro en taller en Chillán",
];

/* -------------------------------------------------------------------------- */
/* Utilidades                                                                 */
/* -------------------------------------------------------------------------- */

function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

function splitParagraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);
}

function buildProductionText(product: Product, productionDays: number): string {
  if (product.productionNote) {
    return product.productionNote;
  }
  if (productionDays > 0) {
    return `Plazo estimado de ${productionDays} días hábiles, confirmado al cotizar`;
  }
  return "Plazo según proyecto, confirmado al cotizar";
}

function resolveRelatedProducts(product: Product): Product[] {
  if (!product.relatedProductIds || product.relatedProductIds.length === 0) {
    return [];
  }
  const visible = getVisibleProducts(products).filter((item) => item.id !== product.id);
  const byId = new Map(visible.map((item) => [item.id, item]));
  return product.relatedProductIds
    .map((id) => byId.get(id))
    .filter((item): item is Product => Boolean(item));
}

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wood";

/* -------------------------------------------------------------------------- */
/* Componente principal                                                       */
/* -------------------------------------------------------------------------- */

export default function QuoteProductPage({
  product,
  productH1,
  productDescription,
  heroSpecLine,
  shortPitch,
  productFeatures,
  specRows,
  galleryImages,
  imageAlt,
  primaryImage,
  breadcrumbItems,
  whatsappMessage,
  productId,
  productionDays,
  activeFaqItems,
}: QuoteProductPageProps) {
  const heroImages =
    primaryImage && !galleryImages.includes(primaryImage)
      ? [primaryImage, ...galleryImages]
      : galleryImages;

  const descriptionParagraphs = splitParagraphs(productDescription);
  const detailSections = product.detailSections ?? [];
  const relatedLinks = product.relatedLinks ?? [];
  const relatedProducts = resolveRelatedProducts(product);
  const categoryServiceHref = getServiceCategoryPath(product.category) ?? "/muebles-a-medida";
  const productionText = buildProductionText(product, productionDays);

  const handleKey = product.handle ?? productId;
  const workshopPhotos = workshopPhotosByHandle[handleKey] ?? [WORKSHOP_PHOTO];
  const hasThreePhotos = workshopPhotos.length === 3;
  const quoteChecklist =
    quoteChecklistByHandle[handleKey] ??
    (product.whatsappFields && product.whatsappFields.length > 1
      ? product.whatsappFields
      : fallbackChecklist);

  const hasRelatedBlock = relatedProducts.length > 0 || relatedLinks.length > 0;

  return (
    <>
      <main className="bg-white text-ink">
        {/* ---------------------------------------------------------------- */}
        {/* 1. HERO                                                          */}
        {/* ---------------------------------------------------------------- */}
        <section className="border-b border-line bg-canvas" aria-labelledby="product-title">
          <div className="mx-auto max-w-7xl px-4 pb-8 pt-[72px] sm:px-6 sm:pb-12 sm:pt-24 lg:px-8 lg:pb-16 lg:pt-28">
            {breadcrumbItems.length > 0 ? (
              <nav aria-label="Migas de pan" className="mb-1 sm:mb-4">
                <ol className="flex min-w-0 flex-nowrap items-center gap-1.5 overflow-hidden whitespace-nowrap text-xs text-ink-muted">
                  {breadcrumbItems.map((item, index) => {
                    const isLast = index === breadcrumbItems.length - 1;
                    return (
                      <li
                        key={`${item.path}-${index}`}
                        className={cx("flex min-w-0 items-center gap-1.5", isLast ? "flex-1" : "shrink")}
                      >
                        {index > 0 ? (
                          <span aria-hidden="true" className="shrink-0 text-ink-muted/60">
                            /
                          </span>
                        ) : null}
                        {isLast ? (
                          <span aria-current="page" className="truncate font-medium text-ink">
                            {item.name}
                          </span>
                        ) : (
                          <Link
                            href={item.path}
                            className={cx(
                              "inline-flex min-h-11 items-center truncate hover:text-wood sm:min-h-0",
                              focusRing,
                            )}
                          >
                            <span className="truncate">{item.name}</span>
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            ) : null}

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] lg:items-start lg:gap-x-12 lg:gap-y-3">
              {/* Galería principal (imagen hero con priority y proporción fija dentro de ProductGallery) */}
              <div className="min-w-0 lg:col-start-1 lg:row-start-1">
                <ProductGallery
                  images={heroImages}
                  productName={product.name}
                  imageAlt={imageAlt}
                  imageAlts={product.imageAlts}
                  adaptToImage
                />
              </div>

              {/* Bloque de decisión: H1, resumen y una sola acción principal */}
              <div className="min-w-0 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <h1
                  id="product-title"
                  className="font-display text-balance text-[1.625rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-3xl lg:text-[2.25rem]"
                >
                  {productH1}
                </h1>

                {heroSpecLine ? (
                  <p className="mt-2 text-sm leading-snug text-ink-muted sm:text-[15px]">
                    {heroSpecLine}
                  </p>
                ) : null}

                <div id="product-hero-cta" className="mt-4 sm:mt-5">
                  <WhatsAppInlineCTA
                    productTitle={product.name}
                    productId={productId}
                    placement="product_hero"
                    label="Cotizar por WhatsApp"
                    fullWidth
                    prefilledMessage={whatsappMessage}
                  />
                </div>

                {shortPitch ? (
                  <p className="mt-4 text-[15px] leading-relaxed text-ink/85 sm:mt-5">
                    {shortPitch}
                  </p>
                ) : null}

                <ul
                  className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm leading-snug text-ink-muted sm:mt-5"
                  role="list"
                >
                  <li>Taller en Chillán desde 1993, fabricación a medida</li>
                  <li>{productionText}</li>
                  <li>Retiro en taller o despacho a regiones cotizado por comuna</li>
                </ul>
              </div>

              {/* Aviso referencial: una sola vez en el DOM, bajo la galería en desktop y tras el resumen en mobile */}
              {product.galleryNotice ? (
                <p className="text-xs leading-relaxed text-ink-muted lg:col-start-1 lg:row-start-2">
                  {product.galleryNotice}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 2. DESCRIPCIÓN, FICHA TÉCNICA Y DETALLES                         */}
        {/* ---------------------------------------------------------------- */}
        <section id="descripcion" className="scroll-mt-24 bg-white" aria-labelledby="descripcion-title">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-14">
              <div className="min-w-0">
                <h2
                  id="descripcion-title"
                  className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  Descripción y alcance
                </h2>

                <div className="mt-4 max-w-[65ch] space-y-3.5 text-[15px] leading-relaxed text-ink/85 sm:text-base">
                  {descriptionParagraphs.map((paragraph, index) => (
                    <p key={`desc-${index}`}>
                      <InlineLinkedText text={paragraph} />
                    </p>
                  ))}
                </div>

                {productFeatures.length > 0 ? (
                  <ul
                    className="mt-6 divide-y divide-line border-y border-line text-sm leading-relaxed text-ink"
                    role="list"
                  >
                    {productFeatures.map((feature, index) => (
                      <li key={`feature-${index}`} className="py-3">
                        {feature}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              {specRows.length > 0 ? (
                <div id="ficha-tecnica" className="min-w-0 scroll-mt-24">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    Ficha técnica
                  </h3>
                  <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
                    {specRows.map((row, index) => (
                      <div
                        key={`${row.label}-${index}`}
                        className="grid gap-1 py-3 sm:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] sm:gap-4"
                      >
                        <dt className="font-medium text-ink-muted">{row.label}</dt>
                        <dd className="leading-relaxed text-ink">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </div>

            {detailSections.length > 0 ? (
              <div className="mt-10 border-t border-line pt-8 sm:mt-14 sm:pt-10">
                <h3 className="font-display max-w-3xl text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                  {product.detailSectionsTitle ?? "Detalles antes de cotizar"}
                </h3>
                <div className="mt-4 divide-y divide-line border-y border-line">
                  {detailSections.map((section, index) => (
                    <details key={`${section.heading}-${index}`} className="group">
                      <summary
                        className={cx(
                          "flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-left",
                          "text-[15px] font-medium text-ink transition-colors hover:text-wood sm:text-base [&::-webkit-details-marker]:hidden",
                          focusRing,
                        )}
                      >
                        <span>{section.heading}</span>
                        <AiOutlineDown
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180"
                        />
                      </summary>
                      <p className="max-w-[68ch] pb-4 text-[15px] leading-relaxed text-ink-muted">
                        <InlineLinkedText text={section.body} />
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 3. TALLER REAL EN CHILLÁN                                        */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="taller"
          className="scroll-mt-24 border-y border-line bg-canvas"
          aria-labelledby="taller-title"
        >
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-10">
              <h2
                id="taller-title"
                className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                Hecho en nuestro taller en Chillán
              </h2>
              <p className="max-w-[56ch] text-[15px] leading-relaxed text-ink-muted">
                Trabajamos madera a pedido desde 1993. A diferencia de las imágenes referenciales de
                la galería, estas fotos muestran el taller y trabajos reales.
              </p>
            </div>

            <ul
              className={cx(
                "mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5",
                hasThreePhotos ? "sm:grid-cols-3" : "lg:grid-cols-4",
              )}
              role="list"
            >
              {workshopPhotos.map((photo, index) => {
                const isLeadOnMobile = hasThreePhotos && index === 0;
                return (
                  <li
                    key={photo.src}
                    className={isLeadOnMobile ? "col-span-2 sm:col-span-1" : undefined}
                  >
                    <figure>
                      <div
                        className={cx(
                          "relative overflow-hidden rounded-lg bg-canvas-deep",
                          isLeadOnMobile ? "aspect-[16/10] sm:aspect-[4/3]" : "aspect-[4/3]",
                        )}
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          loading="lazy"
                          sizes={
                            isLeadOnMobile
                              ? "(min-width: 1024px) 360px, (min-width: 640px) 33vw, 100vw"
                              : hasThreePhotos
                                ? "(min-width: 1024px) 360px, (min-width: 640px) 33vw, 50vw"
                                : "(min-width: 1024px) 270px, 50vw"
                          }
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-2 text-xs leading-snug text-ink-muted">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 4. PREGUNTAS FRECUENTES + GUÍAS Y OTRAS PIEZAS                   */}
        {/* ---------------------------------------------------------------- */}
        <section id="preguntas" className="scroll-mt-24 bg-white" aria-labelledby="preguntas-title">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-start lg:gap-14">
              <div className="min-w-0 lg:sticky lg:top-24">
                <h2
                  id="preguntas-title"
                  className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  Preguntas frecuentes
                </h2>

                <dl className="mt-5 space-y-4 border-t border-line pt-5 text-sm">
                  <div>
                    <dt className="font-medium text-ink">Fabricación</dt>
                    <dd className="mt-0.5 leading-relaxed text-ink-muted">
                      A medida en Chillán. {productionText}.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-ink">Retiro o despacho</dt>
                    <dd className="mt-0.5 leading-relaxed text-ink-muted">
                      Retiras en taller o coordinamos envío a tu comuna, con costo a cargo del
                      comprador.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-ink">Pago</dt>
                    <dd className="mt-0.5 leading-relaxed text-ink-muted">
                      Tarjeta o transferencia, con el detalle al confirmar la cotización.
                    </dd>
                  </div>
                </dl>
              </div>

              {activeFaqItems.length > 0 ? (
                <div className="min-w-0 divide-y divide-line border-y border-line">
                  {activeFaqItems.map((faq, index) => (
                    <details key={`${faq.question}-${index}`} className="group">
                      <summary
                        className={cx(
                          "flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-left",
                          "text-[15px] font-medium text-ink transition-colors hover:text-wood sm:text-base [&::-webkit-details-marker]:hidden",
                          focusRing,
                        )}
                      >
                        <h3 className="font-medium text-current">{faq.question}</h3>
                        <AiOutlineDown
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180"
                        />
                      </summary>
                      <p className="pb-4 text-[15px] leading-relaxed text-ink-muted">
                        <InlineLinkedText text={faq.answer} />
                      </p>
                    </details>
                  ))}
                </div>
              ) : null}
            </div>

            {hasRelatedBlock ? (
              <div className="mt-12 border-t border-line pt-10 sm:mt-16 sm:pt-12">
                <h2
                  id="guias-title"
                  className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  Guías y otras piezas del taller
                </h2>

                <div
                  className={cx(
                    "mt-6 grid gap-8 lg:items-start lg:gap-14",
                    relatedProducts.length > 0 && relatedLinks.length > 0
                      ? "lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]"
                      : "max-w-3xl",
                  )}
                >
                  {relatedProducts.length > 0 ? (
                    <div className="min-w-0 space-y-3">
                      {relatedProducts.map((related) => {
                        const relatedPath = `/products/${related.handle || related.id}`;
                        return (
                          <Link
                            key={related.id}
                            href={relatedPath}
                            className={cx(
                              "group flex items-center gap-4 rounded-lg border border-line bg-canvas/60 p-3 transition-colors hover:border-wood/40 hover:bg-canvas",
                              focusRing,
                            )}
                          >
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-canvas-deep sm:h-24 sm:w-24">
                              {related.imageUrl ? (
                                <ProductImage
                                  src={related.imageUrl}
                                  alt={productImageAlt(related)}
                                  sizes="96px"
                                  maxCrop={0.34}
                                />
                              ) : null}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs text-ink-muted">{related.category}</p>
                              <p className="mt-0.5 font-display text-base font-medium leading-snug text-ink group-hover:text-wood">
                                {related.name}
                              </p>
                              <p className="mt-1 text-xs text-ink-muted">
                                A cotizar, fabricación a medida
                              </p>
                            </div>
                          </Link>
                        );
                      })}

                      <Link
                        href={categoryServiceHref}
                        className={cx(
                          "inline-flex min-h-11 items-center text-sm font-medium text-ink underline decoration-wood/40 underline-offset-4 hover:text-wood hover:decoration-wood",
                          focusRing,
                        )}
                      >
                        Ver servicio de {product.category.toLowerCase()} a medida
                      </Link>
                    </div>
                  ) : null}

                  {relatedLinks.length > 0 ? (
                    <ul
                      className="min-w-0 divide-y divide-line border-y border-line"
                      role="list"
                    >
                      {relatedLinks.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className={cx(
                              "group block min-h-11 py-3.5 transition-colors",
                              focusRing,
                            )}
                          >
                            <span className="block text-[15px] font-medium text-ink group-hover:text-wood">
                              {link.title}
                            </span>
                            <span className="mt-0.5 block text-sm leading-relaxed text-ink-muted">
                              {link.description}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 5. CÓMO COTIZAR Y CIERRE                                         */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="como-cotizar"
          className="scroll-mt-24 border-t border-line bg-canvas"
          aria-labelledby="como-cotizar-title"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:items-center lg:gap-14">
              <div className="min-w-0">
                <h2
                  id="como-cotizar-title"
                  className="font-display text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  Cotiza tus medidas por WhatsApp
                </h2>
                <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-ink-muted sm:text-base">
                  Envíanos tus medidas y una foto del espacio. Revisamos tu proyecto y confirmamos
                  madera, terminación, plazo y despacho a tu comuna antes de fabricar.
                </p>

                <p className="mt-5 text-sm font-medium text-ink">
                  Qué conviene incluir en tu mensaje
                </p>
                <ul
                  className="mt-2.5 grid list-disc gap-x-8 gap-y-1.5 pl-4 text-sm leading-relaxed text-ink/85 marker:text-wood/60 sm:grid-cols-2"
                  role="list"
                >
                  {quoteChecklist.map((item, index) => (
                    <li key={`check-${index}`}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0">
                <div id="product-closing-cta">
                  <WhatsAppInlineCTA
                    productTitle={product.name}
                    productId={productId}
                    placement="banner"
                    label="Cotizar por WhatsApp"
                    fullWidth
                    prefilledMessage={whatsappMessage}
                  />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                  El mensaje se abre con este producto cargado. Atendemos desde Chillán para todo
                  Chile.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Sticky mobile/desktop: oculto mientras el CTA del hero o del cierre estén en pantalla */}
      <WhatsAppButton
        productTitle={product.name}
        productId={productId}
        priceLabel="Fabricación a medida en Chillán"
        imageUrl={primaryImage}
        prefilledMessage={whatsappMessage}
        watchSelector="#product-hero-cta, #product-closing-cta"
      />
    </>
  );
}
