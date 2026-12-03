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

const canonicalPath = "/mesas-de-centro";
const pageTitle = "Mesa Ratona de Madera a Medida | Envío a todo Chile";
const pageDescription =
  "Mesa ratona o ratonera de madera para living, a medida: Trípode, Roma, Ferrara y Hairpin, de 40-50 cm de alto. Envío a todo Chile. Cotiza por WhatsApp.";

const MESA_CENTRO_IDS = [
  "set-mesas-centro-nido-cruz",
  "mesa-centro-nido-cruz-grande",
  "mesa-centro-nido-cruz-chica",
  "mesa-tripode-ratona",
  "mesa-centro-roma",
  "mesa-centro-ferrara",
  "mesa-centro-hairpin",
  "mesa-centro-bali",
  "mesa-centro-seul",
  "mesa-centro-taipei",
];

const mesasCentro = products
  .filter((p) => MESA_CENTRO_IDS.includes(p.id) && hasProductImage(p));

const faqItems = [
  {
    question: "¿Qué es una mesa ratona?",
    answer:
      "Una mesa ratona es una mesa baja de living, también conocida como mesa de centro. El término es común en Chile y Argentina para referirse a la pieza que se ubica frente al sofá. La altura típica es 40-50 cm.",
  },
  {
    question: "¿Qué diferencia hay entre mesa ratona y mesa de centro?",
    answer:
      "No hay diferencia: son dos nombres para la misma pieza. En Chile se usa 'mesa ratona' con más frecuencia, mientras que 'mesa de centro' es más común en otros países hispanohablantes.",
  },
  {
    question: "¿Qué altura debe tener una mesa ratona?",
    answer:
      "La altura recomendada es 40-50 cm, lo que permite alcanzar cómodamente desde el sofá. Si tu sofá tiene cojines muy gruesos, prefiere una mesa de 45-50 cm; si el sofá es bajo o firme, una mesa de 40 cm funciona bien.",
  },
  {
    question: "¿Qué tamaño de mesa ratona necesito según mi sofá?",
    answer:
      "Como referencia, la mesa ratona debería medir entre la mitad y dos tercios del largo del sofá. Por ejemplo, para un sofá de 180 cm, una mesa de 90-120 cm de largo se ve equilibrada.",
  },
  {
    question: "¿Cómo sé si una mesa ratona es de la altura correcta?",
    answer:
      "La mesa ratona ideal queda a la misma altura del asiento del sofá, o hasta 5 cm más baja. Desde el sofá deberías poder alcanzar la superficie de la mesa cómodamente sin agacharte ni estirarte.",
  },
  {
    question: "¿Qué modelos de mesa ratona tienen disponibles?",
    answer:
      "Tenemos la Trípode de 100 × 60 × 40 cm (patas inclinadas), la Roma de 120 × 60 × 45 cm (diseño rectangular), la Ferrara de 110 × 60 × 45 cm (estilo moderno) y la Hairpin de 100 × 50 × 45 cm (patas metálicas). También está el set Nido Cruz, de dos mesas redondas anidables: se vende el set, la mesa grande o la mesa chica. El diámetro y el alto de esas tres fichas se confirman al cotizar. Si buscas otro diseño o medida, lo cotizamos a medida por WhatsApp.",
  },
  {
    question: "¿De qué madera son las mesas ratonas?",
    answer:
      "Las fichas que publican material, como Trípode, Roma, Ferrara y Hairpin, son de madera maciza con barniz natural o a elección. El set Nido Cruz se publica como madera tono roble: la especie y la terminación se confirman al cotizar. Cada pieza se produce en nuestro taller en Chile.",
  },
  {
    question: "¿Puedo pedir una mesa ratona con medidas personalizadas?",
    answer:
      "Sí. Fabricamos a medida. Escríbenos por WhatsApp con las dimensiones que necesitas y te cotizamos sin compromiso.",
  },
  {
    question: "¿Envían mesas ratonas a todo Chile?",
    answer:
      "Sí, despachamos a todo Chile. Cotiza por WhatsApp para confirmar plazos y costos de envío a tu comuna.",
  },
];

const whatsappMessage = [
  "Hola Idea Madera",
  "Vengo desde la pagina de mesas de centro.",
  "Quiero cotizar una mesa de centro o ratona de madera.",
].join("\n");

const whatsappHref = buildWhatsAppUrl(whatsappMessage);

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: canonicalPath },
  keywords: [
    "mesa ratona",
    "mesa de centro",
    "mesa ratona de madera",
    "mesita ratona",
    "mesa de centro madera",
    "mesas ratonas",
    "mesa ratonera",
    "mesa de centro para living",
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

export default function MesasDeCentroPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbSchema([
        { name: "Inicio", path: "/" },
        { name: "Mesas de centro", path: canonicalPath },
      ]),
      buildItemListSchema(
        `Mesas de Centro y Ratonas | ${SITE_NAME}`,
        mesasCentro.map((product) => ({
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
              <span>Mesas de centro</span>
            </nav>

            <div className="mt-6 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <h1 className="font-display text-4xl tracking-tight md:text-6xl font-semibold">
                  Mesas ratonas de madera para living
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-base">
                  Mesas ratonas de madera maciza para living: altura ideal 40-50 cm según la altura del sofá. La mesa ratona es la pieza baja que va frente al sofá, también llamada mesa de centro. Ancho recomendado: entre la mitad y dos tercios del largo del sofá para equilibrio visual. Fabricación en Chillán con envío a todo Chile. Cotiza medidas a medida por WhatsApp.
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
                  <Link
                    href="/guias/medidas-mesa-de-centro"
                    className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
                  >
                    Guía de medidas de mesa de centro y mesa ratona
                  </Link>
                </p>
              </div>
              <WhatsAppCTA
                href={whatsappHref}
                label="Cotizar mesa ratona"
                placement="mesas_centro_hero"
                productTitle="Mesas de centro y ratonas"
                fullWidthMobile={false}
              />
            </div>
          </div>
        </section>

        {/* Product grid */}
        <section className="mx-auto max-w-7xl px-4 py-10 md:py-14">
          <p className="mb-6 text-sm text-ink-muted">
            {mesasCentro.length}{" "}
            {mesasCentro.length === 1 ? "producto disponible" : "productos disponibles"}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {mesasCentro.map((product, index) => (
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
              ¿Qué es una mesa ratona y cómo elegir el tamaño ideal?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Mesa ratona es el término más usado en Chile para referirse a una mesa baja
              de living que va frente al sofá. Es exactamente lo mismo que una mesa de centro.
              La diferencia está solo en el nombre: ambos términos describen una pieza de altura
              reducida (entre 40 y 50 cm) que sirve para apoyar objetos, decoración o bandejas mientras
              estás sentado en el sofá.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Al elegir una mesa ratona de madera, considera primero la altura del sofá. Si tu sofá tiene
              cojines gruesos o muy blandos, prefiere una mesa más alta (cercana a los 50 cm) para compensar
              el hundimiento del asiento. Si el sofá es bajo o firme, una mesa de 40 cm funciona bien. La idea
              es que puedas alcanzar la superficie de la mesa cómodamente sin agacharte.
            </p>

            <h2 className="font-display mt-10 text-2xl tracking-tight md:text-3xl font-semibold">
              Altura recomendada de una mesa ratona según el sofá
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              La altura ideal de una mesa ratona está entre 40 y 50 cm. Esta altura permite alcanzar
              cómodamente desde el sofá sin tener que agacharse mucho. Si tu sofá tiene cojines gruesos,
              prefiere una mesa más alta (cercana a los 50 cm); si el sofá es bajo o firme, una mesa
              de 40 cm funciona bien. La regla general es que la mesa quede a la misma altura del
              asiento del sofá, o hasta 5 cm más baja.
            </p>

            <h2 className="font-display mt-10 text-2xl tracking-tight md:text-3xl font-semibold">
              Tamaño de la mesa ratona según el largo del sofá
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Como referencia general, la mesa ratona debería medir entre la mitad y dos tercios del
              largo del sofá. Por ejemplo, si tu sofá mide 180 cm, una mesa de 90-120 cm de largo se
              ve equilibrada visualmente. Si el espacio es pequeño o hay mucha circulación, puedes optar
              por una mesa más angosta. En cuanto a materiales, la madera maciza ofrece durabilidad
              y calidez natural. Elige un estilo que complemente tu living: líneas rectas para espacios
              modernos, patas trípode para un toque orgánico, o hairpin para un look mid-century.
            </p>

            <h2 className="font-display mt-10 text-2xl tracking-tight md:text-3xl font-semibold">
              Medidas de las mesas ratonas de madera del catálogo
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              La regla de arriba no cambia: el largo queda entre la mitad y dos tercios del sofá, y la
              altura útil sigue en 40-50 cm. Estas son las mesas ratonas que publican largo, fondo y alto.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted md:text-base">
              <li>
                <Link
                  href="/products/mesa-tripode-ratona"
                  className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
                >
                  Mesa ratona trípode
                </Link>
                : 100 × 60 × 40 cm.
              </li>
              <li>
                <Link
                  href="/products/mesa-centro-roma"
                  className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
                >
                  Mesa de centro Roma
                </Link>
                : 120 × 60 × 45 cm.
              </li>
              <li>
                <Link
                  href="/products/mesa-centro-ferrara"
                  className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
                >
                  Mesa Centro Ferrara
                </Link>
                : 110 × 60 × 45 cm.
              </li>
              <li>
                <Link
                  href="/products/mesa-centro-hairpin"
                  className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
                >
                  Mesa de centro Hairpin
                </Link>
                : 100 × 50 × 45 cm.
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              También está el{" "}
              <Link
                href="/products/set-mesas-centro-nido-cruz"
                className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
              >
                set Nido Cruz
              </Link>
              , de dos mesas redondas anidables en madera tono roble y base en cruz. Se vende el set, la{" "}
              <Link
                href="/products/mesa-centro-nido-cruz-grande"
                className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
              >
                mesa grande
              </Link>{" "}
              o la{" "}
              <Link
                href="/products/mesa-centro-nido-cruz-chica"
                className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood"
              >
                mesa chica
              </Link>
              . El diámetro y el alto no están publicados: se confirman al cotizar.
            </p>

            <h2 className="font-display mt-10 text-2xl tracking-tight md:text-3xl font-semibold">
              Cómo cotizar una mesa ratona a medida
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Si ninguna mesa del catálogo calza con tus medidas o estilo, cotizamos mesas ratonas a medida.
              Envía por WhatsApp el largo, ancho y altura que necesitas, una foto del living si es posible,
              tu comuna, y si tienes preferencia de terminación (barniz natural, teñido, etc.). Te confirmamos
              plazo de fabricación, precio y opciones de despacho antes de que pagues. Fabricamos en Chillán
              con envío coordinado a todo Chile.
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
              <Link href="/guias/cuidado-muebles-madera" className="rounded-xl border border-line bg-white p-4 shadow-sm hover:border-wood/40 transition-colors">
                <p className="text-sm font-medium text-ink">Cuidado de muebles de madera</p>
                <p className="mt-1 text-xs text-ink-muted">Guía práctica para mantener tus mesas ratonas y muebles de madera.</p>
              </Link>
              <Link href="/products/mesa-tripode-ratona" className="rounded-xl border border-line bg-white p-4 shadow-sm hover:border-wood/40 transition-colors">
                <p className="text-sm font-medium text-ink">Mesa ratona Trípode</p>
                <p className="mt-1 text-xs text-ink-muted">Patas inclinadas, 100×60×40 cm, para living.</p>
              </Link>
              <Link href="/collections/mesas" className="rounded-xl border border-line bg-white p-4 shadow-sm hover:border-wood/40 transition-colors">
                <p className="text-sm font-medium text-ink">Mesas ratonas de madera</p>
                <p className="mt-1 text-xs text-ink-muted">Explora todas las mesas ratonas y de comedor en el catálogo.</p>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="rounded-2xl border border-line bg-ink p-7 text-white md:p-9">
            <h2 className="font-display text-2xl tracking-tight md:text-3xl font-semibold">
              Cotiza tu mesa de centro
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-canvas/70 md:text-base">
              Escribenos por WhatsApp para consultar precio, medidas, terminacion y despacho a tu
              comuna. Fabricamos en madera maciza con envio a todo Chile.
            </p>
            <WhatsAppCTA
              href={whatsappHref}
              label="Cotizar por WhatsApp"
              placement="mesas_centro_cta"
              tone="dark"
              productTitle="Mesas de centro y ratonas"
              className="mt-7"
            />
          </div>
        </section>
      </main>

      <WhatsappButton
        productTitle="Mesas de centro y ratonas"
        buttonLabel="Cotizar por WhatsApp"
        prefilledMessage={whatsappMessage}
        alwaysVisible
      />
    </>
  );
}
