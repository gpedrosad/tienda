import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import WhatsAppCTA from "@/app/components/ui/WhatsAppCTA";
import ProductCard, { THREE_COL_GRID_SIZES } from "@/app/components/ProductCard";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import { products } from "@/data/products";
import { hasProductImage } from "@/lib/catalog";
import { faqAnswerText } from "@/lib/inline-link-text";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildItemListSchema,
  buildSchemaGraph,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  websiteRef,
} from "@/lib/seo";
import { buildWhatsAppUrl, getProductPath } from "@/lib/whatsapp";

const canonicalPath = "/comedores-nordicos";
const pageTitle = "Comedor Nórdico de Madera: Mesas, Sillas y Bancas";
const pageDescription =
  "Arma tu comedor nórdico con mesas, sillas y bancas de madera maciza. Mesas en medidas especiales a pedido. Envíos a todo Chile; cotiza por WhatsApp.";

const keywords = [
  "comedores nordicos",
  "comedor nordico",
  "comedor estilo nordico",
  "mesa nordica",
  "comedor escandinavo",
  "muebles nordicos madera",
];

const NORDIC_PRODUCT_IDS = [
  "mesa-nordica",
  "silla-milan-lenga",
  "banca-capri",
  "banca-capri-negra",
  "banca-griega",
  "mesa-comedor-niza",
  "mesa-comedor-bolonia",
  "futon-noruega",
];

const nordicProducts = products
  .filter((p) => NORDIC_PRODUCT_IDS.includes(p.id))
  .filter(hasProductImage);

const whatsappMessage = [
  "Hola Idea Madera",
  "Me interesa armar un comedor de estilo nórdico.",
  "Quiero cotizar mesas, sillas y/o bancas de la línea nórdica.",
].join("\n");
const whatsappHref = buildWhatsAppUrl(whatsappMessage);

const faqItems = [
  {
    question: "¿Qué es un comedor nórdico?",
    answer:
      "Un comedor nórdico combina líneas simples, madera natural y funcionalidad. Se inspira en el diseño escandinavo: piezas livianas visualmente, tonos claros y una estética cálida que prioriza el uso diario sobre la ornamentación.",
  },
  {
    question: "¿Puedo armar un comedor nórdico completo en Idea Madera?",
    answer:
      "Sí. Puedes combinar una mesa nórdica con sillas y bancas de la línea para armar tu comedor completo. Te orientamos por WhatsApp para elegir las piezas según tu espacio y cantidad de comensales.",
  },
  {
    question: "¿Cómo elijo el tamaño de mesa según los comensales?",
    answer:
      "Para 4 personas una mesa de 120-140 cm de largo es suficiente; para 6 personas recomendamos 160-180 cm; y para 8 comensales lo ideal es 200 cm o más. Revisa nuestra guía de medidas de mesa de comedor para más detalles sobre proporciones y espacios.",
  },
  {
    question: "¿Qué sillas combinan mejor con una mesa nórdica?",
    answer:
      "Las sillas con líneas simples, respaldo bajo o medio y sin brazos son las que mejor combinan con el estilo nórdico. Busca modelos en madera clara o con terminación barnizada natural. En nuestra guía de sillas de comedor explicamos alturas recomendadas y cuántas sillas necesitas según tu mesa.",
  },
  {
    question: "¿Las mesas nórdicas se pueden pedir en medidas especiales?",
    answer:
      "Sí. Fabricamos a pedido y podemos ajustar dimensiones según tu comedor. Escríbenos por WhatsApp con las medidas que necesitas para cotizar.",
  },
  {
    question: "¿Qué madera usan para los comedores nórdicos?",
    answer:
      "Trabajamos con madera maciza seleccionada, incluyendo lenga austral y pino premium. Cada pieza se fabrica con terminación cuidada para resaltar la veta natural de la madera.",
  },
  {
    question: "¿Envían comedores nórdicos a todo Chile?",
    answer:
      "Sí. Coordinamos envíos a todo Chile. Al cotizar por WhatsApp te indicamos opciones de despacho y tiempos estimados según tu comuna.",
  },
  {
    question: "¿Puedo combinar sillas y bancas en el mismo comedor?",
    answer:
      "Por supuesto. La combinación de sillas en un lado y una banca en el otro es una propuesta muy nórdica que optimiza espacio y aporta un carácter más informal y acogedor al comedor.",
  },
  {
    question: "¿Un comedor nórdico es solo de madera clara?",
    answer:
      "No necesariamente. Si bien el estilo escandinavo clásico usa maderas claras como el pino o el roble natural, también puedes optar por maderas con veta marcada o terminaciones que resalten el tono natural sin pinturas. Lo importante es mantener las líneas limpias y la funcionalidad del diseño.",
  },
  {
    question: "¿Cómo armo un juego de comedor nórdico?",
    answer:
      "Un juego de comedor nórdico, en este catálogo, junta una mesa con sillas. La Mesa Nórdica mide 160 × 90 × 75 cm. La silla de comedor es la Silla Milán Lenga, de lenga. En un costado puedes poner la Banca Capri o la Banca Griega. Otras mesas de esta página son la Mesa Comedor Niza y la Mesa de comedor Bolonia, las dos de 200 × 100 × 75 cm. La Silla Kentucky no forma parte del juego: es de descanso y no está en esta selección. El precio de cada pieza está en su ficha.",
  },
];

const heroHighlights = [
  {
    title: "Líneas limpias",
    description: "Diseño escandinavo sin excesos: formas simples que envejecen bien.",
  },
  {
    title: "Madera natural",
    description: "Maciza, seleccionada y con terminación que resalta la veta.",
  },
  {
    title: "Combinaciones a medida",
    description: "Arma tu comedor eligiendo mesa, sillas y bancas a tu gusto.",
  },
];

const featureCards = [
  {
    title: "Mesas con presencia",
    description:
      "Mesas de comedor con líneas rectas, tablero amplio y estructura sólida. Diseñadas para reunir y durar en el uso diario.",
  },
  {
    title: "Sillas funcionales",
    description:
      "Livianas, resistentes y con respaldo cómodo. Pensadas para acompañar largas sobremesas sin sacrificar estilo.",
  },
  {
    title: "Bancas como complemento",
    description:
      "Suman asientos sin recargar el espacio. Ideales para un lado del comedor o como pieza extra en el recibidor.",
  },
];

const steps = [
  {
    title: "Elige tu mesa",
    description:
      "Revisa las mesas nórdicas del catálogo y define el tamaño según tu comedor y cantidad de comensales.",
  },
  {
    title: "Combina sillas o bancas",
    description:
      "Selecciona sillas, bancas o una mezcla de ambas. Te orientamos para que las proporciones funcionen.",
  },
  {
    title: "Cotiza y personaliza",
    description:
      "Escríbenos por WhatsApp con tu selección. Confirmamos medidas, terminación, precio y despacho.",
  },
];

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  keywords,
  alternates: { canonical: canonicalPath },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: canonicalPath,
    siteName: SITE_NAME,
    locale: "es_CL",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — muebles de madera en Chile`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — muebles de madera en Chile`,
      },
    ],
  },
};

const webPageSchema = {
  "@type": "WebPage",
  name: pageTitle,
  description: pageDescription,
  url: absoluteUrl(canonicalPath),
  inLanguage: "es-CL",
  isPartOf: websiteRef(),
};

const structuredData = buildSchemaGraph(
  webPageSchema,
  buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Comedores nórdicos", path: canonicalPath },
  ]),
  buildItemListSchema(
    "Comedores nórdicos Idea Madera",
    nordicProducts.map((product) => ({
      name: product.name,
      url: getProductPath(product),
    })),
  ),
  buildFaqPageSchema(faqItems),
);

export default function ComedoresNordicosPage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <main className="bg-white text-ink">
        {/* Hero */}
        <section className="border-b border-line bg-gradient-to-b from-canvas to-white">
          <div className="mx-auto max-w-6xl px-4 pt-24 pb-12 md:pt-32 md:pb-16">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs tracking-wide text-ink-muted">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-ink">
                    Inicio
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  Comedores nórdicos
                </li>
              </ol>
            </nav>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight font-semibold">
              Comedores nórdicos: mesas y sillas de madera
            </h1>
            <p className="mt-5 max-w-3xl text-sm sm:text-base md:text-lg text-ink/80 leading-relaxed">
              Arma tu comedor nórdico completo con mesas amplias, sillas livianas y bancas de madera maciza.
              Diseño escandinavo funcional fabricado en Chile: líneas simples, madera natural y terminación
              cuidada para que tu comedor sea cálido y duradero. Cotiza tu combinación por WhatsApp.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {["Diseño escandinavo", "Fabricación en Chile", "Envíos a todo Chile"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-full border border-ink/20 bg-white px-3 py-1.5 text-xs text-ink/80"
                  >
                    {badge}
                  </span>
                ),
              )}
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <WhatsAppCTA
                href={whatsappHref}
                label="Cotizar comedor nórdico por WhatsApp"
                placement="comedores_hero"
                productTitle="Comedor nórdico"
              />
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {heroHighlights.map((item) => (
                <div
                  key={item.title}
                  className="border border-line rounded-xl p-4 bg-white shadow-sm"
                >
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <p className="mt-1 text-xs text-ink-muted">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Editorial */}
        <section className="mx-auto max-w-6xl px-4 py-14 md:py-16">
          <h2 className="font-display text-3xl md:text-4xl tracking-tight font-semibold">
            Qué define un comedor nórdico
          </h2>
          <p className="mt-5 max-w-4xl text-ink/80 leading-relaxed">
            El estilo nórdico aplicado al comedor busca equilibrio entre forma y función.
            Madera clara o con veta visible, líneas rectas sin adornos y piezas que se sienten
            livianas aunque sean robustas. Un comedor escandinavo invita a sentarse, compartir
            y quedarse. En Idea Madera fabricamos cada pieza con ese criterio: diseño que no
            pasa de moda y construcción que resiste el uso real.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {featureCards.map((card) => (
              <article
                key={card.title}
                className="border border-line rounded-2xl p-5 shadow-sm"
              >
                <h3 className="font-display text-lg text-ink tracking-tight font-medium">{card.title}</h3>
                <p className="mt-2 text-sm text-ink/80 leading-relaxed">
                  {card.description}
                </p>
              </article>
            ))}
          </div>

          <h3 className="font-display mt-12 text-2xl md:text-3xl tracking-tight font-medium">
            Cómo elegir tu comedor nórdico según espacio y comensales
          </h3>
          <p className="mt-4 max-w-4xl text-ink/80 leading-relaxed">
            Un comedor nórdico bien dimensionado depende de la cantidad de personas que suelan reunirse.
            Para 4 personas una mesa de 120-140 cm de largo es suficiente; para 6 personas recomendamos
            160-180 cm; y para 8 comensales lo ideal es 200 cm o más. Si tu comedor es compacto, considera
            una banca en un lado en lugar de dos sillas: optimizas espacio sin perder asientos.
          </p>
          <p className="mt-4 max-w-4xl text-ink/80 leading-relaxed">
            Para más detalles sobre proporciones, revisa nuestra{" "}
            <Link href="/guias/medidas-mesa-comedor" className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood">
              guía de medidas de mesa de comedor
            </Link>
            . Si necesitas orientación sobre qué sillas combinan mejor con tu mesa, consulta la{" "}
            <Link href="/guias/elegir-sillas-madera-comedor" className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood">
              guía de sillas de comedor
            </Link>{" "}
            donde explicamos alturas, anchos y cuántas sillas se recomiendan según el largo de tu mesa.
            El catálogo de{" "}
            <Link href="/collections/sillas" className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood">
              sillas de madera para comedor
            </Link>{" "}
            distingue la Milán Lenga, de comedor, de la Kentucky, que es de descanso.
          </p>
        </section>

        {/* Grilla de productos */}
        <section className="bg-canvas border-y border-line">
          <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
            <h2 className="font-display text-3xl md:text-4xl tracking-tight font-semibold">
              Nuestras piezas de estilo nórdico
            </h2>
            <p className="mt-3 max-w-3xl text-ink/80 leading-relaxed">
              Mesas, sillas y bancas de madera maciza con diseño escandinavo. Cada pieza se
              puede combinar para armar tu comedor nórdico completo.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {nordicProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={index === 0}
                  sizes={THREE_COL_GRID_SIZES}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Pasos */}
        <section className="mx-auto max-w-6xl px-4 py-14 md:py-16">
          <h2 className="font-display text-3xl md:text-4xl tracking-tight font-semibold">
            Cómo armar tu comedor nórdico
          </h2>
          <p className="mt-5 max-w-4xl text-ink/80 leading-relaxed">
              Un juego de comedor nórdico, en este catálogo, junta una mesa con sillas. La{" "}
              <Link
                href="/products/mesa-nordica"
                className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
              >
                Mesa Nórdica
              </Link>{" "}
              mide 160 × 90 × 75 cm. La silla de comedor es la{" "}
              <Link
                href="/products/silla-milan-lenga"
                className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
              >
                Silla Milán Lenga
              </Link>
              , de lenga. En un costado puedes poner la{" "}
              <Link
                href="/products/banca-capri"
                className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
              >
                Banca Capri
              </Link>{" "}
              o la{" "}
              <Link
                href="/products/banca-griega"
                className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
              >
                Banca Griega
              </Link>
              . Otras mesas de esta página son la{" "}
              <Link
                href="/products/mesa-comedor-niza"
                className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
              >
                Mesa Comedor Niza
              </Link>{" "}
              y la{" "}
              <Link
                href="/products/mesa-comedor-bolonia"
                className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
              >
                Mesa de comedor Bolonia
              </Link>
              , las dos de 200 × 100 × 75 cm. La Silla Kentucky no forma parte del juego: es de
              descanso y no está en esta selección. El precio de cada pieza está en su ficha.
            </p>
          <ol className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-line bg-white p-5 shadow-sm"
              >
                <p className="text-sm font-medium text-wood">
                  Paso {index + 1}
                </p>
                <h3 className="font-display mt-2 text-lg text-ink tracking-tight font-medium">{step.title}</h3>
                <p className="mt-2 text-sm text-ink/80 leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section className="bg-canvas border-y border-line">
          <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
            <h2 className="font-display text-3xl md:text-4xl tracking-tight font-semibold">
              Preguntas frecuentes
            </h2>
            <div className="mt-8 border-t border-line">
              {faqItems.map((item) => (
                <article key={item.question} className="border-b border-line py-5">
                  <h3 className="font-display text-lg text-ink tracking-tight font-medium">{item.question}</h3>
                  <p className="mt-2 text-sm md:text-base text-ink/80 leading-relaxed">
                    {faqAnswerText(item.answer)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Related links */}
        <section className="border-t border-line bg-canvas">
          <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
            <h2 className="font-display text-xl tracking-tight text-ink font-medium">También te puede interesar</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <Link href="/guias/medidas-mesa-comedor" className="rounded-xl border border-line bg-white p-4 shadow-sm hover:border-wood/40 transition-colors">
                <p className="text-sm font-medium text-ink">Guía de medidas de mesa</p>
                <p className="mt-1 text-xs text-ink-muted">Cómo elegir el tamaño correcto según cantidad de personas.</p>
              </Link>
              <Link href="/guias/elegir-sillas-madera-comedor" className="rounded-xl border border-line bg-white p-4 shadow-sm hover:border-wood/40 transition-colors">
                <p className="text-sm font-medium text-ink">Guía de sillas de comedor</p>
                <p className="mt-1 text-xs text-ink-muted">Altura ideal, cuántas sillas por mesa y cómo elegirlas.</p>
              </Link>
              <Link href="/mesas-de-centro" className="rounded-xl border border-line bg-white p-4 shadow-sm hover:border-wood/40 transition-colors">
                <p className="text-sm font-medium text-ink">Mesas ratonas para living</p>
                <p className="mt-1 text-xs text-ink-muted">Complementa tu living con una mesa ratona de madera maciza.</p>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-32 md:pt-16 md:pb-36">
          <div className="rounded-2xl bg-ink p-7 md:p-9 text-white">
            <h2 className="font-display text-2xl md:text-3xl tracking-tight font-semibold">
              Cotiza tu comedor nórdico por WhatsApp
            </h2>
            <p className="mt-3 max-w-3xl text-canvas/80 leading-relaxed">
              Escríbenos con las piezas que te interesan o cuéntanos tu espacio y te ayudamos
              a armar la combinación ideal. Confirmamos precios, medidas, terminación y despacho.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-canvas/80">
              <li>Mesas, sillas y bancas de estilo nórdico.</li>
              <li>Fabricación artesanal en Chile.</li>
              <li>Envíos a todo Chile.</li>
            </ul>
            <WhatsAppCTA
              href={whatsappHref}
              label="Cotizar comedor nórdico por WhatsApp"
              placement="comedores_final"
              tone="dark"
              productTitle="Comedor nórdico"
              className="mt-6"
            />
          </div>
        </section>
      </main>

      <WhatsAppButton
        productTitle="Comedor nórdico"
        prefilledMessage={whatsappMessage}
        buttonLabel="Cotizar comedor nórdico por WhatsApp"
      />
    </>
  );
}
