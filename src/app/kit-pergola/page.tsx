import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import WhatsAppCTA from "@/app/components/ui/WhatsAppCTA";
import { faqAnswerText } from "@/lib/inline-link-text";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  organizationRef,
  SITE_NAME,
  websiteRef,
} from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const canonicalPath = "/kit-pergola";
const pageTitle = "Kit para Pérgola de Madera: Herrajes y Bases 3×3";
const pageDescription =
  "Kit de herrajes para pérgola: uniones metálicas y bases para pérgolas 3×3 (75×75 mm). Sin maderas. Atornillar o cementar. Cotiza por WhatsApp.";

const keywords = [
  "kit pérgola",
  "kit pérgola madera",
  "kit para pérgola",
  "kit pergola modular",
  "uniones metálicas pérgola",
  "uniones para pergolas",
  "herrajes para pergolas",
  "armar pérgola madera",
  "pérgola sobre suelo",
  "bases pérgola atornillar",
  "bases pérgola cementar",
  "pérgola 3x3 pulgadas",
  "kit uniones metálicas Chile",
];

const whatsappMessage = [
  "Hola Idea Madera",
  "Vengo desde la landing del Kit Pérgola Modular.",
  "Quiero cotizar el kit de uniones metálicas (1 módulo, sobre suelo, sin maderas).",
  "Me interesa saber precio, tipo de base (atornillar o cementar) y plazos.",
].join("\n");

const whatsappHref = buildWhatsAppUrl(whatsappMessage);

const kitIncludes = [
  {
    title: "4 bases",
    description: "Soportes metálicos para anclar los postes al suelo.",
  },
  {
    title: "4 codos a 90°",
    description: "Uniones metálicas para conectar postes y vigas en esquina.",
  },
  {
    title: "Tornillos y tapas plásticas",
    description: "Tornillería para madera e embellecedores para un terminado limpio.",
  },
  {
    title: "25 tarugos y tirafondos 10 mm",
    description: "Anclaje reforzado para una fijación firme.",
  },
];

const baseOptions = [
  {
    title: "Base para atornillar",
    description:
      "Se adapta a suelos firmes y lisos. Ideal para terrazas y superficies ya preparadas.",
  },
  {
    title: "Base para cementar",
    description:
      "Apta para distintos tipos de suelo. Requiere una perforación de 30 cm y relleno con cemento.",
  },
];

const assemblySteps = [
  {
    title: "Elige el tipo de base",
    description:
      "Define si tu suelo permite atornillar (terraza o superficie firme) o si necesitas bases para cementar con perforación de 30 cm.",
  },
  {
    title: "Consigue la madera 3×3",
    description:
      "El kit no incluye maderas. Compra o cotiza postes y vigas de 3×3 pulgadas (75×75 mm) en el largo que necesites.",
  },
  {
    title: "Arma el módulo",
    description:
      "Monta las 4 bases, une postes y vigas con los codos a 90° y fija con la tornillería incluida. Puedes sumar más módulos después.",
  },
];

const faqItems = [
  {
    question: "¿El kit incluye las maderas?",
    answer:
      "No. Este kit incluye solo las uniones metálicas y la fijación (bases, codos, tornillos, tapas, tarugos y tirafondos). Las maderas de 3×3 pulgadas (75×75 mm) se consiguen o cotizan aparte según el tamaño de pérgola que quieras armar.",
  },
  {
    question: "¿Para qué medida de madera está pensado?",
    answer:
      "El sistema está pensado para maderas de 3×3 pulgadas, equivalentes a 75×75 mm. Tú eliges el largo de cada pieza según el espacio disponible.",
  },
  {
    question: "¿Qué diferencia hay entre base para atornillar y base para cementar?",
    answer:
      "La base para atornillar sirve en suelos firmes y lisos, como terrazas. La base para cementar sirve en más tipos de suelo: hay que hacer una perforación de 30 cm y rellenarla con cemento.",
  },
  {
    question: "¿Sirve como kit de soportes para pérgola?",
    answer:
      "Sí. Este kit incluye todos los soportes metálicos para armar 1 módulo de pérgola sobre suelo: 4 bases para anclar los postes, 4 codos a 90° para conectar postes y vigas, más la tornillería y herrajes de fijación. Es un kit completo de soportes y uniones metálicas para pérgola de madera 3×3 pulgadas.",
  },
  {
    question: "¿Qué base de pérgola me conviene?",
    answer:
      "Depende del suelo. Si ya tienes una terraza firme o superficie lista, la base para atornillar es más rápida. Si vas a instalar la pérgola sobre tierra, pasto o un suelo que no es liso, la base para cementar con perforación de 30 cm da más estabilidad y funciona en distintos tipos de terreno.",
  },
  {
    question: "¿Puedo ampliar la pérgola después?",
    answer:
      "Sí. Los módulos son combinables entre sí. Puedes empezar con 1 módulo sobre suelo y sumar más kits para agrandar la estructura sin límite práctico.",
  },
  {
    question: "¿Necesito experiencia o herramientas especiales?",
    answer:
      "No. El kit está pensado para armarse con pocos conocimientos y herramientas básicas. Recomendamos revisar las fotos del sistema antes de comprar para entender el montaje.",
  },
  {
    question: "¿Qué herrajes incluye el kit?",
    answer:
      "El kit incluye todos los herrajes necesarios para armar 1 módulo: 4 codos metálicos a 90°, tornillos autorroscantes para madera, tapas plásticas de terminación, 25 tarugos y tirafondos de 10 mm para anclaje reforzado. Todo el herraje está pensado para unir madera de 3×3 pulgadas.",
  },
  {
    question: "¿Envían a todo Chile?",
    answer:
      "Sí. Cotiza por WhatsApp el kit de uniones metálicas, el tipo de base y el despacho a tu comuna. Si también necesitas las maderas, te orientamos aparte.",
  },
  {
    question: "¿El kit garantiza que cualquier tamaño de pérgola es seguro?",
    answer:
      "No. El kit entrega uniones y bases para 1 módulo sobre suelo. El largo de las maderas, el anclaje y si la estructura sirve para tu viento o carga se revisan en la cotización. No publicamos luces máximas ni certificaciones.",
  },
  {
    question: "¿El kit incluye el techo o la cubierta de la pérgola?",
    answer:
      "No. Es un kit de uniones metálicas y fijaciones para 1 módulo sobre suelo. No es una pérgola terminada ni un cálculo estructural. No incluye maderas (postes, vigas o cubierta), techo, lona o policarbonato, ni la instalación en terreno.",
  },
];

const heroImage = "/images/kit-pergola-instalada.png";
const systemImage = "/images/kit-pergola-sistema.png";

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
        url: heroImage,
        width: 1200,
        height: 800,
        alt: "Pérgola modular armada con kit de uniones metálicas sobre suelo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [heroImage],
  },
};

// Cotización por WhatsApp: no usar Product (Google exige price en offers).
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Kit de uniones metálicas para pérgola modular — 1 módulo sobre suelo",
  serviceType: "Kit de uniones metálicas para pérgola",
  description: pageDescription,
  image: [absoluteUrl(heroImage), absoluteUrl(systemImage)],
  provider: organizationRef(),
  areaServed: {
    "@type": "Country",
    name: "Chile",
  },
  audience: [
    { "@type": "Audience", audienceType: "Particulares" },
    { "@type": "Audience", audienceType: "Empresas" },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Cómo armar una pérgola modular con kit de uniones metálicas",
  description:
    "Pasos para armar 1 módulo de pérgola sobre suelo con uniones metálicas para madera 3×3 pulgadas. El kit no incluye maderas.",
  image: absoluteUrl(systemImage),
  supply: [
    { "@type": "HowToSupply", name: "Kit de uniones metálicas (bases, codos, tornillería)" },
    { "@type": "HowToSupply", name: "Madera 3×3 pulgadas (75×75 mm) en el largo deseado" },
  ],
  tool: [
    { "@type": "HowToTool", name: "Taladro / destornillador" },
    { "@type": "HowToTool", name: "Nivel y cinta métrica" },
  ],
  step: assemblySteps.map((step, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: step.title,
    text: step.description,
  })),
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: pageTitle,
  description: pageDescription,
  url: absoluteUrl(canonicalPath),
  inLanguage: "es-CL",
  isPartOf: websiteRef(),
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: absoluteUrl(heroImage),
  },
};

const structuredData = [
  webPageSchema,
  serviceSchema,
  howToSchema,
  buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Kit pérgola modular", path: canonicalPath },
  ]),
  buildFaqPageSchema(faqItems),
];

export default function KitPergolaPage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <main className="min-h-screen bg-ink text-white">
        <header className="border-b border-white/10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-6">
            <Link href="/" className="group">
              <p className="font-display text-base font-semibold tracking-tight text-white group-hover:text-wood-light">
                Idea Madera
              </p>
              <p className="mt-1 text-sm text-canvas/70">Kit uniones metálicas para pérgola</p>
            </Link>
            <WhatsAppCTA
              href={whatsappHref}
              label="Cotizar por WhatsApp"
              placement="kit_pergola_header"
              size="sm"
              tone="dark"
              fullWidthMobile={false}
              productTitle="Kit pérgola"
              className="shrink-0"
            />
          </div>
        </header>

        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={heroImage}
              alt="Kit pérgola de madera instalada con uniones metálicas y bases sobre suelo"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-ink" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 md:px-6 md:pb-24 md:pt-28">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs tracking-wide text-canvas/70">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-white">
                    Inicio
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">
                  Kit pérgola modular
                </li>
              </ol>
            </nav>
            <p className="text-sm font-medium text-wood-light">
              1 módulo · Sobre suelo · No incluye maderas
            </p>
            <h1 className="font-display mt-4 max-w-3xl text-4xl tracking-tight text-white md:text-6xl font-semibold">
              Kit de uniones metálicas para pérgola 3×3, sin maderas
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-canvas/80 md:text-lg">
              Este es un kit para pérgola de madera: trae las uniones para pérgola y las bases
              metálicas para madera de 3×3 pulgadas (75×75 mm), y la madera la pones tú. Los
              soportes anclan 1 módulo sobre suelo, con base para atornillar o para cementar.
              Incluye bases, codos, tornillos y tarugos. No incluye maderas, techo ni la instalación.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Para madera 3×3 pulgadas (75×75 mm)",
                "Módulos combinables",
                "No incluye maderas",
                "Envío a Chile",
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs text-canvas/80"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppCTA
                href={whatsappHref}
                label="Cotizar por WhatsApp"
                placement="kit_pergola_hero"
                tone="dark"
                productTitle="Kit pérgola"
              />
            </div>
          </div>
        </section>

        <section className="border-b border-white/10">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 md:px-6 md:py-16">
            <div>
              <h2 className="font-display text-3xl tracking-tight text-white font-semibold">
                Qué incluye el kit de uniones metálicas
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-canvas/70 md:text-base">
                Uniones y fijaciones para armar 1 módulo de pérgola sobre suelo. La madera se
                cotiza o consigue aparte según tus medidas.
              </p>
              <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                <Image
                  src={systemImage}
                  alt="Uniones metálicas para pérgola: kit completo con 4 bases, codos 90° y herrajes"
                  width={900}
                  height={700}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <ul className="grid content-start gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {kitIncludes.map((item) => (
                <li
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <p className="text-sm font-medium text-wood-light">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-canvas/70">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl tracking-tight text-white font-semibold">
                Cómo funciona el kit para pérgola de madera
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-canvas/70 md:text-base">
                El kit de pérgola madera está pensado para postes y vigas de{" "}
                <strong className="font-medium text-white">3×3 pulgadas (75×75 mm)</strong>. Tú
                eliges el largo de las piezas según el tamaño de pérgola que quieras. Los módulos se
                pueden combinar entre sí, así que no tienes límite para ampliar la estructura. Este
                kit para pérgola incluye todas las uniones metálicas y herrajes necesarios para un
                armado firme y duradero.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-canvas/60 md:text-base">
                Importante: este kit{" "}
                <strong className="font-medium text-canvas/80">no incluye las maderas</strong>.
                Solo trae las uniones metálicas, herrajes y fijación para armar 1 módulo sobre suelo.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl tracking-tight text-white font-semibold">
                Uniones y soportes metálicos para pérgola modular
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-canvas/70 md:text-base">
                Este kit de pérgola incluye todas las uniones metálicas y soportes necesarios para
                armar una estructura modular resistente. Las{" "}
                <strong className="font-medium text-white">bases metálicas</strong> anclan los 4
                postes de madera 3×3 pulgadas (75×75 mm) al suelo, con dos opciones: base para
                atornillar en superficies firmes o base para cementar con perforación de 30 cm en
                distintos tipos de terreno.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-canvas/70 md:text-base">
                Los <strong className="font-medium text-white">4 codos metálicos a 90°</strong> unen
                postes y vigas en las esquinas, permitiendo un montaje firme sin cortes complicados. La
                tornillería incluida (tornillos para madera, tapas plásticas, 25 tarugos y tirafondos
                de 10 mm) completa el sistema de fijación para una pérgola estable y duradera.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-canvas/70 md:text-base">
                El diseño modular permite combinar varios kits: empieza con 1 módulo sobre suelo y
                agranda la pérgola sumando más uniones metálicas según el espacio. Es ideal para quien
                busca un{" "}
                <strong className="font-medium text-white">
                  kit de soportes para pérgola de madera
                </strong>{" "}
                con armado simple y sin límite de expansión.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-white/[0.03]">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 md:px-6 md:py-16">
            <div>
              <h2 className="font-display text-3xl tracking-tight text-white font-semibold">Qué no incluye el kit</h2>
              <p className="mt-3 text-sm leading-relaxed text-canvas/70 md:text-base">
                Es un kit de uniones metálicas y fijaciones para 1 módulo sobre suelo. No es una
                pérgola terminada ni un cálculo estructural.
              </p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-canvas/70">
                <li>Maderas (postes, vigas o cubierta)</li>
                <li>Techo, lona o policarbonato</li>
                <li>Instalación en terreno</li>
                <li>Certificación de cargas o luces máximas</li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl tracking-tight text-white font-semibold">Qué necesitamos para cotizar</h2>
              <p className="mt-3 text-sm leading-relaxed text-canvas/70 md:text-base">
                Con eso te respondemos precio referencial, tipo de base y despacho. Si también
                quieres orientación de maderas 3×3, dilo en el mismo mensaje. Cómo armar ese
                mensaje está en la{" "}
                <Link href="/guias/cotizar-muebles-a-medida" className="underline underline-offset-2 hover:text-white">
                  guía para cotizar un mueble a medida
                </Link>
                .
              </p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-canvas/70">
                <li>Tipo de base: atornillar o cementar</li>
                <li>Comuna de despacho</li>
                <li>Cuántos módulos (empieza en 1)</li>
                <li>Si ya tienes madera 3×3 (75×75 mm)</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
          <h2 className="font-display text-3xl tracking-tight font-semibold">Bases para pérgola sobre suelo</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-canvas/70 md:text-base">
            Al cotizar puedes elegir entre dos tipos de base para el suelo:
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {baseOptions.map((option) => (
              <article
                key={option.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <h3 className="font-display text-lg text-wood-light tracking-tight font-medium">{option.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-canvas/70">{option.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
            <h2 className="font-display text-3xl tracking-tight font-semibold">Cómo armar tu pérgola</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-canvas/70 md:text-base">
              Tres pasos para pasar del kit a un espacio techado con madera a tu medida.
            </p>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {assemblySteps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <p className="text-sm font-medium text-wood-light">
                    Paso {index + 1}
                  </p>
                  <h3 className="font-display mt-2 text-lg text-white tracking-tight font-medium">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-canvas/70">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
            <h2 className="font-display text-3xl tracking-tight font-semibold">Ventajas del sistema modular</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="font-display text-lg text-white tracking-tight font-medium">Armado simple</h3>
                <p className="mt-2 text-sm leading-relaxed text-canvas/70">
                  Pensado para armar con mínimos conocimientos y herramientas básicas.
                </p>
              </article>
              <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="font-display text-lg text-white tracking-tight font-medium">A tu medida</h3>
                <p className="mt-2 text-sm leading-relaxed text-canvas/70">
                  Combina maderas de distintos largos y adapta la pérgola a tu espacio.
                </p>
              </article>
              <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="font-display text-lg text-white tracking-tight font-medium">Módulos combinables</h3>
                <p className="mt-2 text-sm leading-relaxed text-canvas/70">
                  Puedes sumar módulos y ampliar la estructura sin límites.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
            <h2 className="font-display text-3xl tracking-tight font-semibold">Preguntas frecuentes</h2>
            <div className="mt-8 border-t border-white/10">
              {faqItems.map((item, index) => (
                <details
                  key={item.question}
                  className="group border-b border-white/10 py-5"
                  open={index === 0}
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-4 rounded-sm font-display text-lg font-medium tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#161616] [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-lg tracking-tight font-medium">{item.question}</h3>
                    <span aria-hidden="true" className="mt-1 text-canvas/60 transition-transform group-open:rotate-45 motion-reduce:transition-none">
                      +
                    </span>
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-canvas/70 md:text-base">
                    {faqAnswerText(item.answer)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-black/20">
          <div className="mx-auto max-w-6xl px-4 pt-14 pb-28 md:px-6 md:pt-16 md:pb-32">
            <div className="rounded-3xl border border-wood-light/30 bg-gradient-to-br from-wood/25 to-ink p-7 md:p-10">
              <h2 className="font-display text-2xl tracking-tight md:text-3xl font-semibold">
                Cotiza tu kit pérgola por WhatsApp
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-canvas/70 md:text-base">
                Escríbenos para confirmar precio, tipo de base (atornillar o cementar),
                disponibilidad y despacho a tu comuna. Si también necesitas las maderas de 3×3, te
                ayudamos a cotizarlas aparte.
              </p>
              <WhatsAppCTA
                href={whatsappHref}
                label="Cotizar por WhatsApp"
                placement="kit_pergola_final"
                tone="dark"
                productTitle="Kit pérgola"
                className="mt-7"
              />
            </div>

            <nav
              aria-label="Enlaces relacionados"
              className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-ink-muted"
            >
              <Link href="/" className="hover:text-white">
                Inicio
              </Link>
              <Link href="/guias/cotizar-muebles-a-medida" className="hover:text-white">
                Cómo cotizar a medida
              </Link>
              <Link href="/cubiertas-a-medida" className="hover:text-white">
                Cubiertas a medida
              </Link>
              <Link href="/tiny-house-dlt" className="hover:text-white">
                Tiny house de madera
              </Link>
              <Link href="/contacto" className="hover:text-white">
                Contacto
              </Link>
              <Link href="/quienes-somos" className="hover:text-white">
                Quiénes somos
              </Link>
            </nav>

            <p id="footer-creditos" className="mt-6 text-center text-xs text-ink-muted">
              Kit pérgola modular · Idea Madera · Chile
            </p>
          </div>
        </section>
      </main>

      <WhatsAppButton
        productTitle="Kit pérgola"
        prefilledMessage={whatsappMessage}
        buttonLabel="Cotizar por WhatsApp"
      />
    </>
  );
}
