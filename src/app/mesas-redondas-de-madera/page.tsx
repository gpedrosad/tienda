import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import WhatsAppCTA from "@/app/components/ui/WhatsAppCTA";
import ProductCard, { CATALOG_GRID_SIZES } from "@/app/components/ProductCard";
import WhatsappButton from "@/app/components/WhatsAppButton";
import { products } from "@/data/products";
import { hasProductImage } from "@/lib/catalog";
import { faqAnswerText } from "@/lib/inline-link-text";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildItemListSchema,
  buildOpenGraphDefaults,
  buildTwitterDefaults,
  SITE_NAME,
} from "@/lib/seo";
import { buildWhatsAppUrl, getProductPath } from "@/lib/whatsapp";

const canonicalPath = "/mesas-redondas-de-madera";
const pageTitle = "Mesas Redondas de Madera para Comedor | Chillán";
const pageDescription =
  "Mesas redondas de madera maciza para comedor, Ø140 y Ø150 cm, en natural o negro. Taller en Chillán desde 1993, envío a todo Chile. Cotiza por WhatsApp.";

const ROUND_IDS = [
  "mesa-comedor-tripode-redonda",
  "mesa-comedor-redonda-ferrara",
  "mesa-frida-redonda",
  "mesa-tripode-redonda-negra",
  "mesa-comedor-redonda-novara",
];

const mesasRedondas = products.filter(
  (p) => ROUND_IDS.includes(p.id) && hasProductImage(p),
);

const linkClass =
  "text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood";

const MODELOS_REDONDOS = [
  {
    id: "mesa-comedor-tripode-redonda",
    label: "Mesa de comedor Trípode redonda",
    detail: "Ø140 × 75 cm, tablero circular y patas inclinadas, barniz natural.",
  },
  {
    id: "mesa-comedor-redonda-ferrara",
    label: "Mesa de comedor redonda Ferrara",
    detail: "Ø140 × 75 cm, base estable, barniz natural.",
  },
  {
    id: "mesa-frida-redonda",
    label: "Mesa Frida redonda",
    detail: "Ø150 × 75 cm, base estable y diseño cálido.",
  },
  {
    id: "mesa-tripode-redonda-negra",
    label: "Mesa Trípode redonda negra",
    detail: "Ø150 × 75 cm, patas inclinadas y terminación negra.",
  },
  {
    id: "mesa-comedor-redonda-novara",
    label: "Mesa Comedor Redonda Novara",
    detail: "Ø150 × 75 cm, base robusta y diseño moderno.",
  },
];

const RELATED_LINKS = [
  {
    href: "/mesas-de-comedor",
    title: "Mesas de comedor",
    description: "Rectangulares y redondas en un mismo listado.",
  },
  {
    href: "/mesas-de-comedor-a-medida",
    title: "Mesa de comedor a medida",
    description: "Largo o diámetro fuera del catálogo, cotizado por WhatsApp.",
  },
  {
    href: "/guias/medidas-mesa-comedor",
    title: "Guía de medidas de mesa de comedor",
    description: "Personas, altura y espacio para circular antes de elegir.",
  },
  {
    href: "/collections/sillas",
    title: "Colección de sillas",
    description: "La silla de comedor Milán Lenga; la mesa no incluye sillas.",
  },
  {
    href: "/collections/mesas",
    title: "Colección de mesas",
    description: "Mesas de comedor y mesas ratonas en un mismo catálogo.",
  },
  {
    href: "/guias/cuidado-muebles-madera",
    title: "Cuidado de muebles de madera",
    description: "Cómo mantener la cubierta de tu mesa con el uso diario.",
  },
];

const faqItems = [
  {
    question: "¿Qué mesas redondas de madera tienen?",
    answer:
      "Cinco modelos: la Trípode redonda y la Ferrara, de Ø140 × 75 cm, y la Frida redonda, la Trípode redonda negra y la Novara, de Ø150 × 75 cm. Todas son de madera maciza, se fabrican en nuestro taller de Chillán y cada ficha muestra foto y precio vigente.",
  },
  {
    question: "¿Para cuántas personas es una mesa redonda de Ø140 cm?",
    answer:
      "Como referencia práctica, la guía de medidas de mesa de comedor usa Ø140 cm para 6 a 8 personas y Ø120 cm para 6. La Trípode redonda de Ø140 cm toma esa referencia de 6-8 personas. El número final depende de las sillas y del espacio que queda para circular.",
  },
  {
    question: "¿Hacen mesas redondas a medida?",
    answer:
      "Sí. Si ninguna ficha calza con tu comedor, fabricamos la mesa redonda con el diámetro que necesitas. Envía por WhatsApp el diámetro, el alto, la terminación natural o negra y tu comuna.",
  },
  {
    question: "¿Tienen mesa redonda negra?",
    answer:
      "Sí, la Trípode redonda negra: Ø150 × 75 cm, en madera maciza con barniz negro y patas inclinadas. En barniz natural está la Trípode redonda, de Ø140 × 75 cm.",
  },
  {
    question: "¿Envían a todo Chile?",
    answer:
      "Sí. Fabricamos en Chillán y despachamos a todo Chile. El costo y el plazo de envío a tu comuna se confirman al cotizar por WhatsApp.",
  },
];

const whatsappMessage = [
  "Hola Idea Madera",
  "Vengo desde la pagina de mesas redondas de madera.",
  "Quiero cotizar una mesa redonda de madera.",
].join("\n");

const whatsappHref = buildWhatsAppUrl(whatsappMessage);

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: canonicalPath },
  keywords: [
    "mesa redonda de madera",
    "mesas redondas de madera",
    "mesa redonda madera",
    "mesa redonda comedor madera",
    "mesa de comedor redonda de madera",
    "mesa redonda madera maciza",
  ],
  openGraph: {
    ...buildOpenGraphDefaults(),
    title: pageTitle,
    description: pageDescription,
    url: canonicalPath,
  },
  twitter: {
    ...buildTwitterDefaults(),
    title: pageTitle,
    description: pageDescription,
  },
};

export default function MesasRedondasDeMaderaPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbSchema([
        { name: "Inicio", path: "/" },
        { name: "Mesas de comedor", path: "/mesas-de-comedor" },
        { name: "Mesas redondas de madera", path: canonicalPath },
      ]),
      buildItemListSchema(
        `Mesas Redondas de Madera | ${SITE_NAME}`,
        mesasRedondas.map((product) => ({
          name: product.name,
          url: getProductPath(product),
        })),
      ),
      buildFaqPageSchema(faqItems),
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <main className="bg-white text-ink">
        {/* Hero */}
        <section className="border-b border-line bg-canvas">
          <div className="mx-auto max-w-7xl px-4 pb-10 pt-24 md:pb-14 md:pt-32">
            <nav aria-label="Breadcrumb" className="text-xs tracking-wide text-ink-muted">
              <Link href="/" className="hover:text-ink">
                Inicio
              </Link>
              <span className="mx-1.5">/</span>
              <Link href="/mesas-de-comedor" className="hover:text-ink">
                Mesas de comedor
              </Link>
              <span className="mx-1.5">/</span>
              <span>Mesas redondas de madera</span>
            </nav>

            <div className="mt-6 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <h1 className="font-display text-4xl tracking-tight md:text-6xl font-semibold">
                  Mesas redondas de madera
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-base">
                  Mesas redondas de madera maciza para comedor, fabricadas en nuestro taller propio en
                  Chillán desde 1993. Hay modelos de Ø140 y Ø150 cm, en terminación natural o negra, y cada
                  ficha muestra foto y precio vigente. Despachamos a todo Chile y por WhatsApp te cotizamos
                  el modelo, el envío a tu comuna o un diámetro especial.
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
                  <Link href="/guias/medidas-mesa-comedor" className={linkClass}>
                    Guía de medidas de mesa de comedor
                  </Link>
                  <span className="mx-2">·</span>
                  <Link href="/mesas-de-comedor-a-medida" className={linkClass}>
                    Mesa redonda a medida
                  </Link>
                </p>
              </div>
              <WhatsAppCTA
                href={whatsappHref}
                label="Cotizar mesa redonda"
                placement="mesas_redondas_hero"
                productTitle="Mesas redondas de madera"
                fullWidthMobile={false}
              />
            </div>
          </div>
        </section>

        {/* Product grid */}
        <section className="mx-auto max-w-7xl px-4 py-10 md:py-14">
          <p className="mb-6 text-sm text-ink-muted">
            {mesasRedondas.length}{" "}
            {mesasRedondas.length === 1 ? "producto disponible" : "productos disponibles"}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {mesasRedondas.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index === 0}
                sizes={CATALOG_GRID_SIZES}
              />
            ))}
          </div>
        </section>

        {/* Contenido SEO */}
        <section className="border-t border-line bg-canvas">
          <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
            <h2 className="font-display text-2xl tracking-tight md:text-3xl font-semibold">
              Modelos redondos y sus medidas
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Las mesas redondas del catálogo tienen dos diámetros publicados, Ø140 y Ø150 cm, ambos con
              75 cm de alto. Todas son de madera maciza y se diferencian por la base y la terminación.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted md:text-base">
              {MODELOS_REDONDOS.map((item) => (
                <li key={item.id}>
                  <Link href={`/products/${item.id}`} className={linkClass}>
                    {item.label}
                  </Link>
                  : {item.detail}
                </li>
              ))}
            </ul>

            <h2 className="font-display mt-10 text-2xl tracking-tight md:text-3xl font-semibold">
              ¿Qué diámetro elegir?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              La cantidad de personas depende del diámetro de la mesa y del espacio que queda para circular
              alrededor. Como referencia práctica, no como norma, la{" "}
              <Link href="/guias/medidas-mesa-comedor" className={linkClass}>
                guía de medidas de mesa de comedor
              </Link>{" "}
              usa Ø120 cm para 6 personas y Ø140 cm para 6 a 8. La Trípode redonda de Ø140 cm toma esa
              referencia de 6-8 personas.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Las de Ø150 cm (Frida redonda, Trípode redonda negra y Novara) son el diámetro más grande de
              las redondas del catálogo. El Ø120 cm no está entre los modelos publicados: si es la medida
              que calza en tu comedor, se cotiza a medida. Antes de decidir entre 140 y 150 cm, mide tu
              espacio con la guía.
            </p>

            <h2 className="font-display mt-10 text-2xl tracking-tight md:text-3xl font-semibold">
              ¿Redonda o rectangular?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Como referencia práctica, una mesa redonda funciona bien en un comedor cuadrado, porque todos
              quedan a la vista y la conversación es más fácil. Una rectangular aprovecha mejor un comedor
              largo. Si ese es tu caso, revisa las{" "}
              <Link href="/mesas-de-comedor" className={linkClass}>
                mesas de comedor rectangulares
              </Link>
              , que van de 160 a 240 cm de largo.
            </p>

            <h2 className="font-display mt-10 text-2xl tracking-tight md:text-3xl font-semibold">
              Mesa redonda a medida
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Si ninguna ficha calza con tu comedor, fabricamos la mesa redonda con el diámetro que
              necesitas, en madera maciza. El encargo está en{" "}
              <Link href="/mesas-de-comedor-a-medida" className={linkClass}>
                mesa de comedor a medida
              </Link>
              . Para cotizar por WhatsApp, envía:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted md:text-base">
              <li>El diámetro que necesitas.</li>
              <li>El alto de la mesa.</li>
              <li>La terminación: natural o negra.</li>
              <li>Tu comuna, para el despacho.</li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Si es tu primer encargo, la guía para{" "}
              <Link href="/guias/cotizar-muebles-a-medida" className={linkClass}>
                cotizar muebles a medida
              </Link>{" "}
              te ayuda a ordenar los datos antes de escribirnos.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
            <h2 className="font-display text-2xl tracking-tight md:text-3xl font-semibold">
              Preguntas frecuentes
            </h2>
            <div className="mt-8 border-t border-line">
              {faqItems.map((item) => (
                <article key={item.question} className="border-b border-line py-5">
                  <h3 className="font-display text-base text-ink md:text-lg tracking-tight font-medium">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted md:text-base">
                    {faqAnswerText(item.answer)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Related links */}
        <section className="border-t border-line bg-canvas">
          <div className="mx-auto max-w-7xl px-4 py-10 md:py-12">
            <h2 className="font-display text-xl tracking-tight text-ink font-medium">También te puede interesar</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {RELATED_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-line bg-white p-4 shadow-sm hover:border-wood/40 transition-colors"
                >
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <p className="mt-1 text-xs text-ink-muted">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="rounded-2xl border border-line bg-ink p-7 text-white md:p-9">
            <h2 className="font-display text-2xl tracking-tight md:text-3xl font-semibold">
              Cotiza tu mesa redonda de madera
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-canvas/70 md:text-base">
              Escríbenos por WhatsApp con el modelo o el diámetro que necesitas, la terminación y tu comuna.
              Fabricamos en madera maciza en nuestro taller de Chillán y despachamos a todo Chile.
            </p>
            <WhatsAppCTA
              href={whatsappHref}
              label="Cotizar por WhatsApp"
              placement="mesas_redondas_cta"
              tone="dark"
              productTitle="Mesas redondas de madera"
              className="mt-7"
            />
          </div>
        </section>
      </main>

      <WhatsappButton
        productTitle="Mesas redondas de madera"
        buttonLabel="Cotizar por WhatsApp"
        prefilledMessage={whatsappMessage}
        alwaysVisible
      />
    </>
  );
}
