/**
 * QuoteProductPage: ficha premium para productos solo a cotizar (`quoteOnly: true`).
 *
 * - Server Component, sin "use client". La única interactividad (galería, CTA y sticky de WhatsApp)
 *   vive en los componentes cliente existentes.
 * - No toca <title>, meta description, canonical ni JSON-LD. Todo eso sigue en
 *   `src/app/products/[handle]/page.tsx`.
 * - El <h1> renderiza exactamente `{productH1}`.
 * - Acordeones con <details>/<summary> nativos: cero JS, accesibles y sin CLS.
 *
 * Supuestos de firma (verificar antes de mergear):
 * Las props de los componentes reutilizados se pasan mediante adaptadores tipados con
 * `ComponentProps<typeof X>`, que están concentrados en la sección "Adaptadores". Si la firma real
 * de algún componente difiere, solo hay que ajustar esa sección.
 */
import type { ComponentProps, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AiOutlineArrowRight,
  AiOutlineCar,
  AiOutlineCheckCircle,
  AiOutlineCreditCard,
  AiOutlineDown,
  AiOutlineEnvironment,
  AiOutlineFileText,
  AiOutlineSafetyCertificate,
  AiOutlineTool,
} from "react-icons/ai";
import ProductGallery from "@/app/components/ProductGallery";
import RelatedProducts from "@/app/components/RelatedProducts";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import WhatsAppInlineCTA from "@/app/components/WhatsAppInlineCTA";
import type { Product } from "@/data/products";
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
/* Contenido estático (copy en español chileno, tuteo)                        */
/* -------------------------------------------------------------------------- */

const EYEBROW = "Desde 1993 · Taller en Chillán";

const quoteSteps = [
  {
    title: "Envíanos medidas y referencia",
    description:
      "El mensaje ya incluye el producto y su link. Suma tus medidas y, si puedes, una foto del espacio.",
  },
  {
    title: "Confirmamos madera y alcance",
    description:
      "Te orientamos sobre especie, terminación, plazo estimado y qué incluye la fabricación.",
  },
  {
    title: "Recibes tu cotización clara",
    description:
      "Acordamos fabricación, pago con tarjeta o transferencia y retiro en taller o despacho cotizado.",
  },
];

const fallbackWhatsappFields = [
  "Medidas aproximadas (ancho, alto y fondo)",
  "Foto del espacio o de una referencia",
  "Comuna de entrega o si prefieres retiro en taller",
];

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

function pad2(value: number): string {
  return value < 10 ? "0" + String(value) : String(value);
}

function buildProductionText(product: Product, productionDays: number): string {
  if (product.productionNote) {
    return product.productionNote;
  }
  if (productionDays > 0) {
    return "Plazo estimado de " + String(productionDays) + " días hábiles, se confirma al cotizar";
  }
  return "Plazo según proyecto, se confirma al cotizar";
}

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wood";

const secondaryButtonClass = cx(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/20 bg-white px-6",
  "text-sm font-medium text-ink shadow-sm transition-colors hover:border-ink/40 hover:bg-canvas",
  focusRing,
);

const secondaryDarkButtonClass = cx(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6",
  "text-sm font-medium text-white transition-colors hover:border-white/60 hover:bg-white/[0.06]",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wood-light",
);

const sectionEyebrowClass = "text-xs font-semibold uppercase tracking-[0.16em] text-wood";
const h2Class = "text-2xl font-semibold tracking-tight text-ink md:text-4xl";

/* -------------------------------------------------------------------------- */
/* Adaptadores (punto único de ajuste si cambia la firma de un componente)    */
/* -------------------------------------------------------------------------- */

function InlineText({ text }: { text: string }) {
  const props = { text } as unknown as ComponentProps<typeof InlineLinkedText>;
  return <InlineLinkedText {...props} />;
}

function Gallery({
  images,
  alt,
  product,
}: {
  images: string[];
  alt: string;
  product: Product;
}) {
  return (
    <ProductGallery
      images={images}
      productName={product.name}
      imageAlt={alt}
      imageAlts={product.imageAlts}
      adaptToImage
    />
  );
}

function InlineCta({
  message,
  productId,
  productName,
  placement = "product_hero",
  label,
}: {
  message: string;
  productId: string;
  productName?: string;
  placement?: "inline" | "banner" | "product_hero";
  label: string;
  className?: string;
}) {
  return (
    <WhatsAppInlineCTA
      productTitle={productName ?? productId}
      productId={productId}
      placement={placement}
      label={label}
      fullWidth
      prefilledMessage={message}
    />
  );
}

function StickyWhatsApp({
  message,
  productId,
  productName,
  imageUrl,
}: {
  message: string;
  productId: string;
  productName: string;
  imageUrl?: string;
}) {
  return (
    <WhatsAppButton
      productTitle={productName}
      productId={productId}
      priceLabel="A cotizar · Fabricación a medida"
      imageUrl={imageUrl}
      prefilledMessage={message}
      watchSelector="#product-hero-cta, #product-closing-cta"
    />
  );
}

function Related({ product, productId }: { product: Product; productId: string }) {
  const props = {
    currentProduct: product,
    product,
    currentProductId: productId,
    productId,
    category: product.category,
    relatedProductIds: product.relatedProductIds,
  } as unknown as ComponentProps<typeof RelatedProducts>;
  return <RelatedProducts {...props} />;
}

/* -------------------------------------------------------------------------- */
/* Piezas de UI internas                                                      */
/* -------------------------------------------------------------------------- */

function DetailsCard({
  summary,
  icon,
  children,
  defaultOpen = false,
}: {
  summary: string;
  icon?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      className="group rounded-2xl border border-line bg-white shadow-sm transition-colors open:border-wood/30"
      open={defaultOpen}
    >
      <summary
        className={cx(
          "flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-2xl px-5 py-4 text-left",
          "text-base font-medium text-ink [&::-webkit-details-marker]:hidden",
          focusRing,
        )}
      >
        {icon ? (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-canvas text-wood">
            {icon}
          </span>
        ) : null}
        <span className="flex-1">{summary}</span>
        <AiOutlineDown
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="px-5 pb-5 text-[15px] leading-relaxed text-ink-muted">{children}</div>
    </details>
  );
}

/* -------------------------------------------------------------------------- */
/* Componente principal                                                       */
/* -------------------------------------------------------------------------- */

export default function QuoteProductPage(props: QuoteProductPageProps) {
  const {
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
  } = props;

  const heroImages =
    primaryImage && !galleryImages.includes(primaryImage)
      ? [primaryImage, ...galleryImages]
      : galleryImages;

  const descriptionParagraphs = splitParagraphs(productDescription);
  const detailSections = product.detailSections ?? [];
  const relatedLinks = product.relatedLinks ?? [];
  const whatsappFields =
    product.whatsappFields && product.whatsappFields.length > 0
      ? product.whatsappFields
      : fallbackWhatsappFields;
  const productionText = buildProductionText(product, productionDays);

  const handleKey = product.handle ?? productId;
  const workshopPhotos = workshopPhotosByHandle[handleKey] ?? [WORKSHOP_PHOTO];
  const hasOddPhotoCount = workshopPhotos.length % 2 === 1;
  const photoGridClass = cx(
    "grid grid-cols-2 gap-3 sm:gap-4",
    workshopPhotos.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
  );

  const heroHighlights = [
    { icon: <AiOutlineTool aria-hidden="true" className="h-5 w-5" />, text: "Fabricación a medida" },
    {
      icon: <AiOutlineCar aria-hidden="true" className="h-5 w-5" />,
      text: "Retiro en taller o despacho cotizado por comuna",
    },
    {
      icon: <AiOutlineCreditCard aria-hidden="true" className="h-5 w-5" />,
      text: "Pago con tarjeta o transferencia",
    },
    { icon: <AiOutlineFileText aria-hidden="true" className="h-5 w-5" />, text: productionText },
  ];

  const galleryNotice = product.galleryNotice ? (
    <p className="text-xs leading-relaxed text-ink-muted">{product.galleryNotice}</p>
  ) : null;

  return (
    <>
      <main className="bg-white text-ink">
      {/* ------------------------------------------------------------------ */}
      {/* HERO                                                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-canvas" aria-labelledby="product-title">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 md:pt-28 lg:px-8 lg:pb-16">
          {/* Breadcrumb compacto: 1 línea con truncate */}
          {breadcrumbItems.length > 0 ? (
            <nav aria-label="Migas de pan" className="mb-3 sm:mb-5">
              <ol className="flex min-w-0 flex-nowrap items-center gap-1.5 overflow-hidden whitespace-nowrap text-xs text-ink-muted">
                {breadcrumbItems.map((item, index) => {
                  const isLast = index === breadcrumbItems.length - 1;
                  return (
                    <li
                      key={item.path + "-" + String(index)}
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

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(380px,0.92fr)] lg:items-start lg:gap-12">
            {/* Galería (imagen hero con priority dentro de ProductGallery) */}
            <div className="min-w-0">
              <Gallery images={heroImages} alt={imageAlt} product={product} />
              {galleryNotice ? <div className="mt-3 hidden lg:block">{galleryNotice}</div> : null}
            </div>

            {/* Tarjeta de cotización */}
            <div className="min-w-0 lg:sticky lg:top-24">
              <div className="lg:rounded-3xl lg:border lg:border-line lg:bg-white lg:p-8 lg:shadow-sm">
                <p className={sectionEyebrowClass}>{EYEBROW}</p>

                <h1
                  id="product-title"
                  className="mt-2 text-balance text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl md:text-4xl"
                >
                  {productH1}
                </h1>

                {heroSpecLine ? (
                  <p className="mt-2 line-clamp-2 text-sm leading-snug text-ink-muted sm:text-base">
                    {heroSpecLine}
                  </p>
                ) : null}

                <div className="mt-4 flex flex-col gap-2.5 sm:mt-5">
                  <div id="product-hero-cta" className="grid">
                    <InlineCta
                    productName={product.name}
                      message={whatsappMessage}
                      productId={productId}
                      label="Cotizar por WhatsApp"
                      className="w-full justify-center"
                    />
                  </div>
                  <a href="#ficha-tecnica" className={cx(secondaryButtonClass, "hidden sm:inline-flex")}>
                    Ver ficha técnica
                    <AiOutlineArrowRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>

                {shortPitch ? (
                  <p className="mt-5 text-[15px] leading-relaxed text-ink">{shortPitch}</p>
                ) : null}

                <ul className="mt-5 grid gap-3 border-t border-line pt-5 text-sm text-ink" role="list">
                  {heroHighlights.map((highlight, index) => (
                    <li key={"highlight-" + String(index)} className="flex items-start gap-3">
                      <span className="mt-0.5 shrink-0 text-wood">{highlight.icon}</span>
                      <span className="leading-snug">{highlight.text}</span>
                    </li>
                  ))}
                </ul>

                {galleryNotice ? <div className="mt-5 lg:hidden">{galleryNotice}</div> : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* DESCRIPCIÓN + FICHA TÉCNICA                                        */}
      {/* ------------------------------------------------------------------ */}
      <section id="descripcion" className="scroll-mt-24 bg-white" aria-labelledby="descripcion-title">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:px-8">
          <div className="min-w-0">
            <p className={sectionEyebrowClass}>Sobre esta pieza</p>
            <h2 id="descripcion-title" className={cx(h2Class, "mt-2")}>
              Descripción
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              {descriptionParagraphs.map((paragraph, index) => (
                <p key={"desc-" + String(index)}>
                  <InlineText text={paragraph} />
                </p>
              ))}
            </div>

            {productFeatures.length > 0 ? (
              <ul className="mt-8 grid gap-3 sm:grid-cols-2" role="list">
                {productFeatures.map((feature, index) => (
                  <li
                    key={"feature-" + String(index)}
                    className="flex items-start gap-3 rounded-2xl border border-line bg-canvas px-4 py-3 text-sm leading-snug text-ink"
                  >
                    <AiOutlineCheckCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-wood" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {specRows.length > 0 ? (
            <div id="ficha-tecnica" className="min-w-0 scroll-mt-24">
              <div className="rounded-3xl border border-line bg-white p-6 shadow-sm md:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-wood">
                    <AiOutlineFileText aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h2 className="text-xl font-semibold tracking-tight text-ink md:text-2xl">Ficha técnica</h2>
                </div>
                <table className="mt-5 w-full text-sm">
                  <caption className="sr-only">Ficha técnica de {product.name}</caption>
                  <tbody>
                    {specRows.map((row, index) => (
                      <tr key={row.label + "-" + String(index)} className="border-b border-line last:border-0">
                        <th
                          scope="row"
                          className="w-2/5 py-3 pr-4 text-left align-top font-medium text-ink-muted"
                        >
                          {row.label}
                        </th>
                        <td className="py-3 align-top leading-relaxed text-ink">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div id="ficha-tecnica" className="sr-only" aria-hidden="true" />
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SECCIONES TÉCNICAS                                                 */}
      {/* ------------------------------------------------------------------ */}
      {detailSections.length > 0 ? (
        <section className="bg-canvas" aria-labelledby="detalles-title">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className={sectionEyebrowClass}>Antes de cotizar</p>
              <h2 id="detalles-title" className={cx(h2Class, "mt-2")}>
                {product.detailSectionsTitle ?? "Detalles para cotizar bien"}
              </h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
              {detailSections.map((section, index) => (
                <article
                  key={section.heading + "-" + String(index)}
                  className="rounded-3xl border border-line bg-white p-6 shadow-sm md:p-7"
                >
                  <span className="text-xs font-semibold tracking-[0.16em] text-wood">{pad2(index + 1)}</span>
                  <h3 className="mt-2 text-lg font-medium text-ink md:text-xl">{section.heading}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                    <InlineText text={section.body} />
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------------------------ */}
      {/* PROCESO 3 PASOS + CHECKLIST WHATSAPP (banda oscura)                */}
      {/* ------------------------------------------------------------------ */}
      <section id="como-cotizar" className="scroll-mt-24 bg-white px-4 py-14 sm:px-6 md:py-20 lg:px-8" aria-labelledby="como-cotizar-title">
        <div className="mx-auto max-w-6xl rounded-3xl bg-ink p-6 text-white sm:p-8 md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-wood-light">Cómo cotizar</p>
          <h2 id="como-cotizar-title" className="mt-2 text-2xl font-semibold tracking-tight md:text-4xl">
            Tu cotización en 3 pasos
          </h2>

          <ol className="mt-8 grid gap-4 md:grid-cols-3" role="list">
            {quoteSteps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:p-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-wood text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{step.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 grid gap-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <div>
              <h3 className="text-lg font-medium md:text-xl">Qué enviar por WhatsApp para cotizar más rápido</h3>
              <ol className="mt-5 grid gap-3 sm:grid-cols-2" role="list">
                {whatsappFields.map((field, index) => (
                  <li key={"field-" + String(index)} className="flex items-start gap-3 text-sm leading-snug">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-wood-light/50 text-xs font-semibold text-wood-light">
                      {index + 1}
                    </span>
                    <span className="pt-0.5 text-white/90">{field}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-sm leading-relaxed text-white/75">
                El mensaje se abre prellenado con el producto. Solo completa estos datos y envíalo.
              </p>
              <div className="grid">
                <InlineCta
                    productName={product.name}
                  message={whatsappMessage}
                  productId={productId}
                  label="Enviar datos por WhatsApp"
                  className="w-full justify-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* TALLER REAL EN CHILLÁN                                             */}
      {/* ------------------------------------------------------------------ */}
      <section id="taller" className="scroll-mt-24 bg-canvas" aria-labelledby="taller-title">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <p className={sectionEyebrowClass}>Trabajos reales del taller</p>
              <h2 id="taller-title" className={cx(h2Class, "mt-2")}>
                Hecho en nuestro taller en Chillán
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-ink-muted">
              Estas fotos son de trabajos y del taller reales de Idea Madera. A diferencia de las imágenes
              referenciales de la galería, aquí ves cómo trabajamos la madera de verdad.
            </p>
          </div>

          <ul className={cx(photoGridClass, "mt-8")} role="list">
            {workshopPhotos.map((photo, index) => {
              const spansFull = hasOddPhotoCount && index === 0;
              return (
                <li key={photo.src} className={spansFull ? "col-span-2 lg:col-span-1" : undefined}>
                  <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                    <div className="relative aspect-[4/3] bg-canvas-deep">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        loading="lazy"
                        sizes={
                          spansFull
                            ? "(min-width: 1024px) 360px, (min-width: 640px) 90vw, 100vw"
                            : workshopPhotos.length >= 4
                              ? "(min-width: 1024px) 270px, 50vw"
                              : "(min-width: 1024px) 360px, 50vw"
                        }
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="flex items-center gap-2 px-3 py-2.5 text-xs text-ink-muted sm:px-4">
                      <AiOutlineSafetyCertificate aria-hidden="true" className="h-4 w-4 shrink-0 text-wood" />
                      <span className="truncate">{photo.caption}</span>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>

          <ul className="mt-8 grid gap-3 text-sm text-ink sm:grid-cols-2 lg:grid-cols-4" role="list">
            <li className="flex items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3">
              <AiOutlineEnvironment aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-wood" />
              <span className="leading-snug">Desde 1993 · Taller familiar en Chillán</span>
            </li>
            <li className="flex items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3">
              <AiOutlineTool aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-wood" />
              <span className="leading-snug">Cada pieza se fabrica a medida</span>
            </li>
            <li className="flex items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3">
              <AiOutlineCar aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-wood" />
              <span className="leading-snug">Retiro en taller o despacho a cargo del comprador</span>
            </li>
            <li className="flex items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3">
              <AiOutlineCreditCard aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-wood" />
              <span className="leading-snug">Pagas con tarjeta o transferencia</span>
            </li>
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* ENLACES RELACIONADOS + PRODUCTOS RELACIONADOS                      */}
      {/* ------------------------------------------------------------------ */}
      {relatedLinks.length > 0 ? (
        <section className="bg-white" aria-labelledby="guias-title">
          <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 md:pt-20 lg:px-8">
            <p className={sectionEyebrowClass}>Sigue explorando</p>
            <h2 id="guias-title" className={cx(h2Class, "mt-2")}>
              Guías y servicios relacionados
            </h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3" role="list">
              {relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cx(
                      "group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-sm transition-colors hover:border-wood/40 hover:bg-canvas",
                      focusRing,
                    )}
                  >
                    <span className="text-lg font-medium text-ink group-hover:text-wood-dark">{link.title}</span>
                    <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{link.description}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-wood">
                      Ver más
                      <AiOutlineArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <div className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <Related product={product} productId={productId} />
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* FABRICACIÓN, ENVÍOS Y PAGOS + FAQ                                  */}
      {/* ------------------------------------------------------------------ */}
      <section id="preguntas" className="scroll-mt-24 bg-canvas" aria-labelledby="preguntas-title">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <p className={sectionEyebrowClass}>Resuelve tus dudas</p>
          <h2 id="preguntas-title" className={cx(h2Class, "mt-2")}>
            Fabricación, despacho y pagos
          </h2>

          <div className="mt-8 grid gap-3">
            <DetailsCard summary="Fabricación a medida" icon={<AiOutlineTool aria-hidden="true" className="h-5 w-5" />}>
              <p>
                Fabricamos cada pieza a medida en nuestro taller en Chillán. {productionText}. Confirmamos
                medidas, madera y terminación contigo antes de comenzar.
              </p>
            </DetailsCard>
            <DetailsCard summary="Retiro o despacho" icon={<AiOutlineCar aria-hidden="true" className="h-5 w-5" />}>
              <p>
                Puedes retirar en el taller o pedir despacho a tu comuna. El despacho se cotiza aparte según
                destino y su costo es a cargo del comprador.
              </p>
            </DetailsCard>
            <DetailsCard
              summary="Formas de pago"
              icon={<AiOutlineCreditCard aria-hidden="true" className="h-5 w-5" />}
            >
              <p>
                Pagas con tarjeta o transferencia. Te enviamos el detalle por WhatsApp al confirmar la
                cotización.
              </p>
            </DetailsCard>
          </div>

          {activeFaqItems.length > 0 ? (
            <div className="mt-12">
              <h3 className="text-lg font-medium text-ink md:text-xl">Preguntas frecuentes</h3>
              <div className="mt-5 grid gap-3">
                {activeFaqItems.map((faq, index) => (
                  <DetailsCard key={faq.question + "-" + String(index)} summary={faq.question}>
                    <p>
                      <InlineText text={faq.answer} />
                    </p>
                  </DetailsCard>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CIERRE OSCURO CON CTA                                              */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-white px-4 py-14 sm:px-6 md:py-20 lg:px-8" aria-labelledby="cierre-title">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-wood-light">{EYEBROW}</p>
              <h2 id="cierre-title" className="mt-2 text-balance text-2xl font-semibold tracking-tight md:text-4xl">
                ¿Lo fabricamos a tu medida?
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/75">
                Escríbenos por WhatsApp con tus medidas y comuna. Revisamos tu proyecto y te enviamos una
                cotización clara, con retiro en taller o despacho cotizado.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <div id="product-closing-cta" className="grid">
                <InlineCta
                    productName={product.name}
                  message={whatsappMessage}
                  productId={productId}
                  label="Cotizar por WhatsApp"
                  className="w-full justify-center"
                />
              </div>
              <a href="#como-cotizar" className={secondaryDarkButtonClass}>
                Ver qué datos enviar
                <AiOutlineArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky mobile: aparece fuera del hero y del cierre */}
      </main>
      <StickyWhatsApp
        message={whatsappMessage}
        productId={productId}
        productName={product.name}
        imageUrl={primaryImage}
      />
    </>
  );
}
