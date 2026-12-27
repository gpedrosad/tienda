import type { Metadata } from "next";
import { faqAnswerText } from "@/lib/inline-link-text";
import {
  absoluteUrl,
  clampMetaDescription,
  DEFAULT_OG_IMAGE,
  fitAbsoluteTitle,
  MERCHANT_RETURN_DAYS,
  organizationRef,
  RETURN_POLICY_PATH,
  RETURN_SHIPPING_FEES,
  SITE_NAME,
  WARRANTY_MONTHS,
  type ReturnShippingFeesConfig,
} from "@/lib/seo";
import {
  FOUNDING_YEAR_LABEL,
  SINCE_FOUNDING,
  SINCE_FOUNDING_LABEL,
  YEARS_SINCE_FOUNDING_LABEL,
  tallerFamiliarStat,
} from "@/lib/founding";
import { peldanosClusterPaths } from "@/lib/peldanos-cluster";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export type LandingHighlight = { title: string; description: string };
export type LandingStep = { title: string; description: string };
export type LandingFaq = { question: string; answer: string };
export type LandingStat = { value: string; label: string };

export type LandingRelatedLink = { href: string; title: string; description: string };

export type LandingImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Pie visible. Solo si el texto ya está en otra config del repo. */
  caption?: string;
};

export type ServiceLandingConfig = {
  canonicalPath: string;
  /** Fecha ISO de la última edición del contenido. El sitemap la usa como lastmod. */
  updatedAt?: string;
  pageTitle: string;
  pageDescription: string;
  keywords?: string[];
  eyebrow: string;
  h1: string;
  heroParagraph: string;
  badges: string[];
  whatsappButtonLabel: string;
  whatsappProductTitle: string;
  whatsappLines: string[];
  heroHighlights: LandingHighlight[];
  sectionTitle: string;
  sectionParagraph: string;
  featureCards: LandingHighlight[];
  stepsTitle: string;
  steps: LandingStep[];
  bottomHighlights?: LandingHighlight[];
  relatedLinks?: LandingRelatedLink[];
  extraSections?: Array<{
    title: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  faqItems: LandingFaq[];
  ctaTitle: string;
  ctaParagraph: string;
  ctaBullets: string[];
  /** "WebPage": páginas informativas (p. ej. políticas). Solo cambia el JSON-LD, no la UI. */
  schemaType: "Service" | "AboutPage" | "ContactPage" | "WebPage";
  serviceName?: string;
  serviceType?: string;
  breadcrumbItems?: Array<{ name: string; path: string }>;
  /** Nombre visible del último ítem. Si falta, se deriva del slug. */
  breadcrumbLabel?: string;
  /** Ítem intermedio, por ejemplo la landing madre del clúster. */
  breadcrumbParent?: { name: string; path: string };
  areaServed?:
    | { "@type": "Country" | "City" | "AdministrativeArea"; name: string }
    | Array<{ "@type": "Country" | "City" | "AdministrativeArea"; name: string }>;
  stats?: LandingStat[];
  heroImage?: LandingImage;
  galleryTitle?: string;
  galleryIntro?: string;
  gallery?: LandingImage[];
  contactDetails?: {
    phone: string;
    email: string;
    address: string;
    instagramHandle?: string;
  };
};

export function buildLandingWhatsAppMessage(config: ServiceLandingConfig) {
  return ["Hola Idea Madera", ...config.whatsappLines].join("\n");
}

export function buildLandingWhatsAppHref(config: ServiceLandingConfig) {
  return buildWhatsAppUrl(buildLandingWhatsAppMessage(config));
}

export function buildLandingMetadata(config: ServiceLandingConfig): Metadata {
  const shareImage = config.heroImage
    ? {
        url: config.heroImage.src,
        width: config.heroImage.width,
        height: config.heroImage.height,
        alt: config.heroImage.alt,
      }
    : {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — muebles de madera en Chile`,
      };

  const title = fitAbsoluteTitle(config.pageTitle);
  const description = clampMetaDescription(config.pageDescription);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: config.canonicalPath },
    ...(config.keywords ? { keywords: config.keywords } : {}),
    openGraph: {
      title,
      description,
      url: config.canonicalPath,
      siteName: SITE_NAME,
      locale: "es_CL",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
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
  };
}

export function getLandingBreadcrumbItems(
  config: ServiceLandingConfig,
): Array<{ name: string; path: string }> {
  if (config.breadcrumbItems) return config.breadcrumbItems;

  const breadcrumbName = config.breadcrumbLabel ?? config.h1;
  const items: Array<{ name: string; path: string }> = [{ name: "Inicio", path: "/" }];
  if (config.breadcrumbParent) {
    items.push({ name: config.breadcrumbParent.name, path: config.breadcrumbParent.path });
  }
  items.push({ name: breadcrumbName, path: config.canonicalPath });
  return items;
}

export function buildLandingSchemaGraph(config: ServiceLandingConfig) {
  const itemListElement: Record<string, unknown>[] = getLandingBreadcrumbItems(config).map(
    (item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    }),
  );
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement,
    },
    {
      "@type": "FAQPage",
      mainEntity: config.faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: faqAnswerText(item.answer) },
      })),
    },
  ];

  if (config.schemaType === "Service") {
    graph.unshift({
      "@type": "Service",
      name: config.serviceName,
      serviceType: config.serviceType,
      provider: organizationRef(),
      areaServed: config.areaServed ?? { "@type": "Country", name: "Chile" },
      description: config.pageDescription,
      ...(config.heroImage ? { image: absoluteUrl(config.heroImage.src) } : {}),
      audience: [
        { "@type": "Audience", audienceType: "Particulares" },
        { "@type": "Audience", audienceType: "Empresas" },
      ],
    });
  }

  if (config.schemaType === "AboutPage") {
    graph.unshift({
      "@type": "AboutPage",
      name: config.pageTitle,
      description: config.pageDescription,
      url: absoluteUrl(config.canonicalPath),
      // La organización completa (foundingDate, areaServed, etc.) la emite el layout con este @id.
      mainEntity: organizationRef(),
    });
  }

  if (config.schemaType === "ContactPage") {
    graph.unshift({
      "@type": "ContactPage",
      name: config.pageTitle,
      description: config.pageDescription,
      url: absoluteUrl(config.canonicalPath),
    });
  }

  if (config.schemaType === "WebPage") {
    graph.unshift({
      "@type": "WebPage",
      name: config.pageTitle,
      description: config.pageDescription,
      url: absoluteUrl(config.canonicalPath),
      inLanguage: "es-CL",
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

const sharedCtaBullets = [
  "Atención para empresas y particulares.",
  "Envíos a todo Chile.",
  "Respuesta rápida para cotización.",
];

export const peldanosLandingConfig: ServiceLandingConfig = {
  canonicalPath: "/peldanos-a-medida",
  updatedAt: "2026-12-07",
  breadcrumbLabel: "Peldaños a medida",
  pageTitle: "Peldaños de Madera para Escalera a Medida | Chile",
  pageDescription:
    "Peldaños y huellas de madera para escalera a medida. Cotiza largo, ancho, espesor y cantidad por WhatsApp. Envíos a todo Chile.",
  keywords: [
    "peldaños a medida",
    "peldaños de madera a medida",
    "escalones de madera a medida",
    "peldaños para escalera",
    "cotizar peldaños a medida",
    "peldaños de madera para escalera",
    "huellas de madera para escalera",
    "huellas de escalera a medida",
  ],
  eyebrow: "Peldaños a medida en madera",
  h1: "Peldaños a medida para escaleras",
  heroParagraph:
    "Fabricamos peldaños (huellas) a medida en madera para escaleras nuevas o remodelaciones. Cotizamos con largo, ancho, espesor y cantidad. No incluye la estructura de la escalera ni el montaje, salvo que lo confirmemos al cotizar.",
  badges: ["Envíos a todo Chile", "Empresas y particulares"],
  whatsappButtonLabel: "Cotizar peldaños por WhatsApp",
  whatsappProductTitle: "Peldaños a medida",
  whatsappLines: [
    "Vengo desde la página de peldaños a medida.",
    "Quiero cotizar peldaños para mi proyecto.",
    "Puedo enviar cantidad, largo, ancho, espesor, comuna y foto/plano de referencia.",
  ],
  heroHighlights: [
    { title: "Medidas exactas por proyecto", description: "Fabricación personalizada para ajuste preciso." },
    { title: "Empresas y particulares", description: "Desde una obra pequeña hasta proyectos grandes." },
    { title: "Envíos a todo Chile", description: "Coordinación de despacho según comuna o región." },
  ],
  heroImage: {
    src: "/images/peldanos/peldanos-escalera-barnizada-vidrio.webp",
    alt: "Escalera con peldaños de madera barnizada y baranda de vidrio",
    width: 738,
    height: 1210,
  },
  galleryTitle: "Peldaños y escalones de madera en obra y en taller",
  galleryIntro:
    "Referencias reales de huellas y escalones fabricados. La estructura de la escalera y el montaje no se asumen incluidos, salvo que lo confirmemos al cotizar.",
  gallery: [
    {
      src: "/images/peldanos/peldanos-flotantes-instalados.webp",
      alt: "Peldaños flotantes de madera instalados sobre estructura metálica",
      width: 1080,
      height: 600,
    },
    {
      src: "/images/peldanos/peldanos-escalera-vidrio-instalada.webp",
      alt: "Escalera con huellas de madera barnizada y baranda de vidrio en obra",
      width: 878,
      height: 1480,
    },
    {
      src: "/images/peldanos/peldanos-gruesos-madera-maciza.webp",
      alt: "Peldaños gruesos de madera maciza apilados en el taller",
      width: 1200,
      height: 1600,
    },
    {
      src: "/images/peldanos/peldanos-madera-a-medida-taller.webp",
      alt: "Peldaños de madera clara a medida recién cepillados en el taller",
      width: 1200,
      height: 1600,
    },
    {
      src: "/images/peldanos/peldanos-madera-cruda-taller.webp",
      alt: "Huellas de madera cruda listas para terminar en el taller",
      width: 738,
      height: 978,
    },
  ],
  sectionTitle: "Peldaños de madera a medida para cada espacio",
  sectionParagraph:
    "Fabricamos peldaños para escaleras nuevas o remodelaciones. Los peldaños de madera se cortan según el diseño, el uso y la durabilidad del proyecto. También atendemos búsquedas como peldaños a medidas, escalones de madera a medida y peldaños para escalera de madera. Si quieres revisar especificaciones de la pieza y referencias visuales antes de cotizar, entra a la [ficha de peldaños de madera a medida](/products/peldanos-de-madera-a-medida). Antes de escribir, puedes revisar la [guía de medidas de peldaños](/guias/medidas-peldanos-escalera) (huella y contrahuella). Si buscas una escalera de madera y necesitas saber qué pieza fabricamos, usa [escaleras de madera](/escaleras-de-madera).",
  featureCards: [
    {
      title: "Peldaños rectos",
      description:
        "Ideal para escaleras lineales o proyectos de renovación donde se requiere precisión en largo, ancho y espesor.",
    },
    {
      title: "Peldaños con terminación",
      description:
        "Opciones de acabado según estilo del proyecto: natural, oscuro o personalizado en base a referencia.",
    },
    {
      title: "Proyectos a pedido",
      description:
        "Si tu escalera tiene medidas especiales o detalles no estándar, te ayudamos con una propuesta ajustada a tu caso.",
    },
  ],
  stepsTitle: "Cómo cotizar tus peldaños a medida",
  steps: [
    {
      title: "Envíanos tus medidas",
      description: "Comparte largo, ancho, espesor y cantidad de peldaños. Si tienes planos o fotos, mejor aún.",
    },
    {
      title: "Definimos material y acabado",
      description: "Te orientamos en la mejor alternativa según estilo, uso y presupuesto.",
    },
    {
      title: "Recibes tu cotización",
      description: "Te enviamos una propuesta clara por WhatsApp con tiempos estimados y detalles del pedido.",
    },
  ],
  bottomHighlights: [
    {
      title: "Envíos a todo Chile",
      description: "Despachamos peldaños a medida a todo Chile según comuna o región al momento de cotizar.",
    },
    {
      title: "Empresas y particulares",
      description:
        "Atendemos proyectos de clientes particulares, constructoras, arquitectos y diseñadores que requieren fabricación a medida.",
    },
  ],
  faqItems: [
    {
      question: "¿Hacen peldaños a medida según mis dimensiones?",
      answer:
        "Sí. Fabricamos cada peldaño en base a las medidas de tu proyecto para lograr un ajuste preciso y una terminación prolija.",
    },
    {
      question: "¿Qué tipo de madera recomiendan para peldaños?",
      answer:
        "Trabajamos opciones de madera seleccionada según uso, estilo y terminación. La recomendación final depende del tránsito y del diseño de la escalera.",
    },
    {
      question: "¿Cómo puedo cotizar peldaños a medida?",
      answer:
        "Puedes cotizar por WhatsApp enviando cantidad de peldaños, largo, ancho, espesor, comuna y una foto referencial de la escalera o proyecto.",
    },
    {
      question: "¿Cuánto demora la fabricación de peldaños a medida?",
      answer:
        "Los plazos varían según cantidad, complejidad y terminaciones. Te confirmamos tiempo estimado al validar medidas y requerimientos.",
    },
    {
      question: "¿Realizan envíos a todo Chile?",
      answer: "Sí, coordinamos envíos a todo Chile. Al cotizar te indicamos opciones de despacho según comuna o región.",
    },
    {
      question: "¿Atienden proyectos para empresas y particulares?",
      answer:
        "Sí. Trabajamos tanto con clientes particulares como con empresas, constructoras, arquitectos y diseñadores.",
    },
    {
      question: "¿Instalan la escalera completa?",
      answer:
        "No. Esta página es de peldaños (huellas) a medida. La estructura, barandas, contrahuellas y el montaje en obra no se asumen incluidos; se confirman solo si los pides al cotizar.",
    },
    {
      question: "¿Qué diferencia hay entre huella y contrahuella?",
      answer:
        "La huella es la parte horizontal donde apoyas el pie al subir; la contrahuella es la parte vertical entre un peldaño y el siguiente. Esta página es de huellas de madera a medida; las contrahuellas no se asumen incluidas: si las necesitas, indícalo al cotizar.",
    },
    {
      question: "¿Qué medidas necesito para cotizar peldaños de madera para escalera?",
      answer:
        "Necesitas el largo de la huella, el ancho (profundidad de pisada), el espesor, la cantidad de peldaños y el tipo de escalera (por ejemplo recta o con descanso). Si tienes fotos o plano de la escalera, ayuda para confirmar la propuesta. La guía de medidas de peldaños explica huella, contrahuella y la referencia general de confort.",
    },
    {
      question: "¿Fabrican peldaños de madera en Chillán?",
      answer:
        "Sí. El taller está en Chillán, región de Ñuble, y despachamos a todo Chile. El servicio con foco local está en la página de peldaños de madera a medida en Chillán.",
    },
    {
      question: "¿Puedo revestir una escalera de concreto con huellas de madera?",
      answer:
        "Sí. Fabricamos las huellas de madera a la medida de la escalera que ya existe. No modificamos el hormigón y el montaje no se asume incluido. El detalle está en la página de peldaños para escalera de concreto.",
    },
    {
      question: "¿Fabrican peldaños de madera para escalera interior?",
      answer:
        "Sí. Fabricamos huellas de madera para escaleras interiores, nuevas o en remodelación, según largo, ancho, espesor y cantidad. La estructura de la escalera no está incluida y el montaje no se asume incluido.",
    },
    {
      question: "¿Puedo pedir solo algunos peldaños para reemplazar los de mi escalera?",
      answer:
        "Sí. Se cotiza según la cantidad que necesitas. Mide cada huella que vas a reemplazar (largo, ancho y espesor) y envía una foto de la escalera. Si quieres que se acerquen al tono de las que se quedan, la terminación se conversa al cotizar.",
    },
    {
      question: "¿Los peldaños de madera vienen con terminación?",
      answer:
        "La terminación se define al cotizar según el estilo del proyecto: natural, oscura o en base a una referencia que nos envíes. Indica qué acabado buscas y si la escalera es de uso diario; si los prefieres sin terminación, dilo y te confirmamos.",
    },
    {
      question: "¿Qué diferencia hay entre peldaños a medida y peldaños flotantes?",
      answer:
        "Esta página es la cotización general de huellas de madera para escaleras. Los peldaños flotantes son huellas que van sobre una estructura metálica, separadas del muro, en una escalera abierta; esa estructura no está incluida. El detalle está en la página de peldaños flotantes.",
    },
  ],
  extraSections: [
    {
      title: "Peldaños y huellas de madera para escalera a medida",
      paragraphs: [
        "Cuando cotizas peldaños de madera para escalera, es importante entender la diferencia: el peldaño es toda la pieza donde pisas, mientras que la huella es la superficie horizontal (la pisada) y la contrahuella es la pieza vertical que cierra el frente del escalón. En esta página fabricamos huellas de madera a medida; las contrahuellas no se asumen incluidas: si las necesitas, indícalo al cotizar.",
        "Para cotizar bien tus peldaños o huellas de madera para escalera, envía por WhatsApp: largo de cada peldaño (el ancho de la escalera), ancho o fondo de la huella (la profundidad de la pisada), espesor de la madera, cantidad de peldaños, tipo de escalera (por ejemplo recta o con descanso), y la comuna de despacho. Si tienes una foto de la escalera actual o un plano con medidas, mejor aún.",
      ],
      bullets: [
        "Largo del peldaño (ancho de la escalera)",
        "Ancho/fondo de la huella (profundidad de pisada)",
        "Espesor de la madera",
        "Cantidad de peldaños",
        "Tipo de escalera y comuna",
      ],
    },
    {
      title: "Huellas de escalera, no la obra completa",
      paragraphs: [
        "Si buscas peldaños de madera a medida, fabricamos las huellas según largo, ancho y espesor. No es una escalera armada ni un servicio de instalación por defecto.",
        "Para cotizar bien, envía cantidad, largo, ancho, espesor, comuna y una foto o plano de la escalera.",
      ],
      bullets: [
        "Cantidad de peldaños",
        "Largo, ancho y espesor (cm)",
        "Comuna de despacho",
        "Foto o plano de la escalera",
      ],
    },
    {
      title: "Peldaños de madera para escalera interior",
      paragraphs: [
        "En una escalera interior, los peldaños de madera suelen ser para una escalera nueva que espera sus huellas o para una remodelación donde las gradas actuales se reemplazan o se revisten. En ambos casos fabricamos la pieza donde se pisa, a la medida de la estructura que ya existe o que se está construyendo.",
        "Antes de pedir, conviene mirar tres cosas: si todas las huellas miden lo mismo o cambian en un descanso o giro; el tránsito que tendrá la escalera, porque la escalera principal de la casa no es lo mismo que una que sube a un altillo; y la terminación, que se elige según el interior: natural, oscura o en base a una referencia.",
        "Si es una remodelación, mide cada grada en vez de una sola: en escaleras ya construidas las medidas pueden variar de un peldaño a otro. Para preparar el pedido, revisa [cómo medir huella y contrahuella](/guias/medidas-peldanos-escalera) y [cómo elegir la madera de un peldaño](/guias/elegir-madera-peldanos).",
      ],
      bullets: [
        "Escalera recta, con descanso o con giro",
        "Medida de cada huella si no son todas iguales",
        "Uso: escalera principal o de uso ocasional",
        "Terminación: natural, oscura o según referencia",
        "Foto de la escalera actual o plano",
      ],
    },
    {
      title: "Peldaños de escalera según el tipo de estructura",
      paragraphs: [
        "La huella de madera es la misma pieza en todos los casos, pero lo que conviene revisar antes de cotizar cambia según dónde va apoyada.",
        "Sobre una escalera de concreto u hormigón ya hecha, la huella se ajusta a cada grada. Como las gradas hechas en obra no siempre quedan iguales, conviene medir cada una. El detalle está en [huellas de madera para escalera de concreto](/peldanos-escalera-concreto).",
        "En una escalera flotante, la huella va sobre una estructura metálica, separada del muro, y queda a la vista por el canto y por debajo, así que la terminación y el espesor se conversan con más cuidado. La estructura no está incluida: lo explica la página de [peldaños flotantes de madera](/peldanos-flotantes).",
        "Si todavía estás definiendo la escalera completa, en [escaleras de madera](/escaleras-de-madera) está qué parte fabricamos. En todos los casos el pedido son las huellas de madera: no la escalera armada, las zancas ni el pasamanos.",
      ],
    },
    {
      title: "Según el proyecto, entra a la página específica",
      paragraphs: [
        "Esta página es la cotización general de huellas de madera a medida, con despacho a todo Chile. El pedido sigue siendo la pieza donde se pisa: largo, ancho, espesor y cantidad.",
        "Si estás en Chillán o Ñuble y quieres coordinar con el taller, usa [peldaños de madera a medida en Chillán](/peldanos-madera-chillan). Si la escalera de concreto u hormigón ya está hecha y solo falta la madera de la pisada, usa [peldaños para escalera de concreto](/peldanos-escalera-concreto). Si buscas una escalera de madera y necesitas saber qué pieza fabricamos, usa [escaleras de madera](/escaleras-de-madera). Si la huella va separada del muro, sobre metal, usa [peldaños flotantes](/peldanos-flotantes): la estructura no está incluida.",
        "Antes de escribir, puedes revisar la [guía de medidas de peldaños](/guias/medidas-peldanos-escalera) (huella y contrahuella) y la [guía para elegir madera](/guias/elegir-madera-peldanos). Otros proyectos del taller, como cubiertas o muebles, parten en [muebles a medida](/muebles-a-medida). Una vivienda compacta se cotiza en la [tiny house de madera](/tiny-house-dlt).",
      ],
    },
  ],
  relatedLinks: [
    {
      href: "/products/peldanos-de-madera-a-medida",
      title: "Ficha: peldaños de madera a medida",
      description: "Resumen de producto para huellas de madera maciza, contrahuella opcional y cotización directa.",
    },
    {
      href: "/peldanos-madera-chillan",
      title: "Peldaños a medida en Chillán",
      description: "Huellas fabricadas en el taller de Chillán, con despacho en Ñuble y a todo Chile.",
    },
    {
      href: "/peldanos-escalera-concreto",
      title: "Peldaños para escalera de concreto",
      description: "Huellas de madera para revestir una escalera de hormigón que ya existe.",
    },
    {
      href: "/escaleras-de-madera",
      title: "Escaleras de madera",
      description: "Qué parte de madera fabricamos y qué no incluye una escalera.",
    },
    {
      href: "/peldanos-flotantes",
      title: "Peldaños flotantes",
      description: "Huella de madera para escalera abierta. La estructura metálica no está incluida.",
    },
    {
      href: "/guias/medidas-peldanos-escalera",
      title: "Medidas de huella y contrahuella",
      description: "Referencia general de confort para preparar el pedido.",
    },
    {
      href: "/guias/elegir-madera-peldanos",
      title: "Cómo elegir madera para peldaños",
      description: "Tránsito, espesor y terminación antes de cotizar.",
    },
    {
      href: "/muebles-a-medida",
      title: "Muebles a medida",
      description: "Cubiertas, puertas, peldaños y otros proyectos del taller.",
    },
  ],
  ctaTitle: "Cotiza hoy tus peldaños a medida",
  ctaParagraph:
    "Escribe por WhatsApp y cuéntanos tu proyecto. Mientras más detalles compartas, más precisa será la cotización.",
  ctaBullets: sharedCtaBullets,
  schemaType: "Service",
  serviceName: "Peldaños a medida en madera",
  serviceType: "Fabricación de peldaños a medida",
};

export const cubiertasLandingConfig: ServiceLandingConfig = {
  canonicalPath: "/cubiertas-a-medida",
  updatedAt: "2026-12-07",
  pageTitle: "Mesones para Quincho y Cubiertas de Madera a Medida",
  pageDescription:
    "Mesones para quincho, barras y cubiertas de madera a medida. Lenga austral, pino premium. Cotiza tu mesón de quincho por WhatsApp con envío a todo Chile.",
  keywords: [
    "mesones para quinchos",
    "mesones para quincho",
    "meson de madera para quincho",
    "cubiertas para mesones de quinchos",
    "cubierta para quincho",
    "cubiertas de madera a medida",
    "mesones de madera",
    "mesones para restaurant",
    "meson de madera para cocina",
    "tablones de madera a medida",
    "cubiertas madera chile",
    "cubiertas madera chillan",
  ],
  eyebrow: "Cubiertas de madera a medida",
  h1: "Cubiertas y tablones de madera a tu medida",
  heroParagraph:
    "Fabricamos cubiertas y tablones a medida en Chillán: mesones de madera para cocina, barras, quincho y proyectos comerciales. Lenga austral o pino premium, secos en cámara. Para cotizar necesitamos largo, ancho, uso y comuna. El acabado se confirma en la cotización; no prometemos resistencia al calor o a la intemperie sin ver el uso real.",
  badges: ["Taller en Chillán", "Lenga austral y pino premium", "Envíos a todo Chile"],
  whatsappButtonLabel: "Cotizar cubiertas por WhatsApp",
  whatsappProductTitle: "Cubiertas a medida",
  whatsappLines: [
    "Vengo desde la página de cubiertas a medida.",
    "Quiero cotizar cubiertas o tablones de madera.",
    "Puedo enviar medidas, uso (barra, mesón, quincho, etc.), comuna y foto de referencia.",
  ],
  heroHighlights: [
    { title: "Medidas personalizadas", description: "Cubiertas fabricadas según las dimensiones de tu proyecto." },
    { title: "Madera seca en cámara", description: "Lenga austral y pino premium seleccionado." },
    { title: "Proyectos comerciales y hogar", description: "Barras, mesones, quinchos y salones de eventos." },
  ],
  sectionTitle: "Mesones de madera para quincho y cubiertas para cada uso",
  sectionParagraph:
    "Fabricamos mesones de madera para quincho, barras, cubiertas de cocina y proyectos comerciales. Nos ajustamos a tus medidas y hacemos que cada detalle funcione. Si buscas un [mesón para quincho](/guias/madera-para-meson-quincho), lo fabricamos como cubierta a medida: tablero de madera según el largo y el ancho de tu espacio. También producimos cubiertas para barras, mesones para restaurant, mesones de cocina y salones de eventos. Cada proyecto cuenta con un trato personalizado para elegir la mejor opción de madera y terminación. Si lo que buscas es una vivienda compacta, cotízala en la página de [tiny house de madera](/tiny-house-dlt).",
  featureCards: [
    {
      title: "Mesones para quinchos",
      description: "Mesones de madera a medida para el quincho. Cotiza largo, ancho, si va bajo techo o al aire, y comuna; el acabado depende del uso.",
    },
    {
      title: "Barras y mesones de cocina",
      description: "Cubiertas resistentes para cocinas, barras y mesones de trabajo con terminación prolija y madera seca en cámara.",
    },
    {
      title: "Proyectos comerciales",
      description: "Mesones para restaurantes, salones de eventos y espacios con alto tránsito. Fabricación según especificaciones técnicas.",
    },
  ],
  stepsTitle: "Cómo cotizar tus cubiertas a medida",
  steps: [
    {
      title: "Cuéntanos el uso",
      description: "Indica si es barra, mesón, quincho u otro uso, junto con las medidas aproximadas.",
    },
    {
      title: "Elegimos madera y terminación",
      description: "Te orientamos entre lenga austral, pino premium y acabados según tu proyecto.",
    },
    {
      title: "Recibes cotización y plazos",
      description: "Te respondemos por WhatsApp con precio referencial, tiempos de fabricación y despacho.",
    },
  ],
  bottomHighlights: [
    {
      title: "Durabilidad y calidad",
      description: "Cubiertas construidas para durar, con madera seca en cámara y mano de obra especializada.",
    },
    {
      title: "Maquinaria especializada",
      description: "Contamos con equipamiento para cumplir especificaciones técnicas de cada proyecto.",
    },
  ],
  faqItems: [
    {
      question: "¿Hacen mesones de madera para quinchos?",
      answer:
        "Sí, fabricamos mesones de madera para quinchos como cubiertas a medida. Indícanos el largo y ancho del mesón, si va bajo techo o al aire libre, la comuna y una foto del espacio. El tipo de madera y el acabado se confirman en la cotización según el uso.",
    },
    {
      question: "¿Qué madera recomiendan para mesones de quincho?",
      answer:
        "Para mesones de quincho bajo techo, lenga austral y pino premium funcionan bien con barniz o aceite. Para mesones al aire libre, la madera debe tener sellado adecuado y mantenerse regularmente. Te orientamos en la cotización según si queda bajo techo, semitecho o completamente expuesto. El criterio está en la guía de madera para mesón de quincho.",
    },
    {
      question: "¿Los mesones de quincho necesitan sellado especial?",
      answer:
        "Sí. Un mesón de quincho bajo techo lleva barniz o aceite estándar. Un mesón expuesto al aire libre necesita sellado para exterior y mantenimiento periódico (cada 6-12 meses según exposición). Confirmamos el acabado recomendado al cotizar según tu caso.",
    },
    {
      question: "¿Qué medidas de mesón recomiendan para un quincho?",
      answer:
        "Las medidas dependen del espacio disponible y el uso. Como referencia general: mesón de 200-250 cm de largo × 60-70 cm de ancho para quincho familiar, 300 cm o más para quincho de eventos. El espesor típico es 3-4 cm. Envíanos las medidas de tu quincho y te orientamos.",
    },
    {
      question: "¿Qué tipos de cubiertas fabrican?",
      answer:
        "Fabricamos mesones para quinchos, cubiertas y tablones para barras, mesones de cocina, mesones para restaurant, salones de eventos y proyectos personalizados.",
    },
    {
      question: "¿Qué maderas utilizan?",
      answer:
        "Trabajamos madera nativa lenga austral y pino premium, seleccionada y seca en cámara para mayor durabilidad.",
    },
    {
      question: "¿Hacen cubiertas a medida para proyectos comerciales?",
      answer:
        "Sí. Atendemos restaurantes, locales comerciales, constructoras y particulares con fabricación según especificaciones del proyecto.",
    },
    {
      question: "¿Cómo cotizo un mesón de madera para quincho?",
      answer:
        "Escríbenos por WhatsApp con largo, ancho, si el mesón va bajo techo o al aire libre, comuna y una foto del espacio o del mesón actual. Te respondemos con opciones de madera, acabado y precio.",
    },
    {
      question: "¿Envían cubiertas a todo Chile?",
      answer: "Sí, coordinamos envíos a todo Chile. Al cotizar te indicamos opciones y tiempos según tu ubicación.",
    },
    {
      question: "¿Hacen mesones de madera para cocina?",
      answer:
        "Sí. También fabricamos mesones de madera para cocina y cubiertas para barras. La madera seca en cámara aporta estabilidad y durabilidad. El acabado se adapta al uso: barniz para cocinas de uso moderado, aceite natural para proyectos de estilo artesanal. Para cotizar un mesón de cocina, envía las medidas del vano, el uso (cocina, barra, isla), si hay exposición a calor o humedad directa, y la comuna. El criterio está en la guía de madera para mesón de quincho.",
    },
  ],
  extraSections: [
    {
      title: "Mesones de madera para quinchos",
      paragraphs: [
        "Si buscas un [mesón de madera para quincho](/guias/madera-para-meson-quincho), lo fabricamos como cubierta a medida: tablero de madera según el largo y el ancho de tu espacio. Un mesón de quincho bien hecho resiste el uso diario y le da carácter al espacio. No es un quincho armado ni incluye estructura, parrilla o instalación.",
        "Para cotizar bien tu mesón para quincho, indica si queda bajo techo o al aire libre, el largo y el ancho (y el espesor si ya lo tienes), la comuna y una foto del vano o del mesón actual. El tipo de madera y el acabado se confirman en la respuesta según el uso; no afirmamos resistencia al calor o a la lluvia sin ver el contexto. Si quieres ver la especificación resumida del tablero y cotizar directo, entra a la [ficha de mesón de madera para quincho](/products/meson-de-madera-para-quincho).",
      ],
      bullets: [
        "Largo y ancho del mesón (cm)",
        "Uso: quincho bajo techo o al aire libre",
        "Comuna de despacho",
        "Foto del espacio o del mesón actual",
      ],
    },
    {
      title: "Mesones de cocina y barras",
      paragraphs: [
        "También fabricamos [mesones de madera para cocina](/guias/madera-para-meson-quincho) y cubiertas para barras. La madera seca en cámara aporta estabilidad y durabilidad. El acabado se adapta al uso: barniz para cocinas de uso moderado, aceite natural para proyectos de estilo artesanal.",
        "Para cotizar un mesón de cocina, envía las medidas del vano, el uso (cocina, barra, isla), si hay exposición a calor o humedad directa, y la comuna. Te orientamos con las mejores opciones de madera y terminación.",
      ],
    },
  ],
  relatedLinks: [
    {
      href: "/products/meson-de-madera-para-quincho",
      title: "Ficha: mesón de madera para quincho",
      description: "Tablero de lenga austral o pino premium a medida, solo a cotizar por WhatsApp.",
    },
    {
      href: "/guias/cotizar-muebles-a-medida",
      title: "Cómo cotizar a medida",
      description: "Guía para cotizar proyectos personalizados por WhatsApp.",
    },
    {
      href: "/kit-pergola",
      title: "Kit pérgola",
      description: "Uniones metálicas para pérgola. No incluye maderas.",
    },
    {
      href: "/peldanos-a-medida",
      title: "Peldaños a medida",
      description: "Huellas de escalera según largo, ancho y espesor.",
    },
    {
      href: "/puertas-a-medida",
      title: "Puertas a medida",
      description: "Hojas de madera según vano. Cotiza con medidas y foto.",
    },
    {
      href: "/muebles-chillan",
      title: "Taller en Chillán",
      description: "Fabricación propia y atención directa desde Ñuble.",
    },
    {
      href: "/guias/madera-para-meson-quincho",
      title: "Madera para mesón de quincho",
      description: "Lenga austral o pino premium, y qué decir al cotizar la cubierta.",
    },
  ],
  ctaTitle: "Cotiza hoy tus cubiertas de madera",
  ctaParagraph:
    "Cuéntanos tu proyecto por WhatsApp. Te ayudamos a definir medidas, madera y terminación para una cotización clara.",
  ctaBullets: sharedCtaBullets,
  schemaType: "Service",
  serviceName: "Cubiertas de madera a medida",
  serviceType: "Fabricación de cubiertas y tablones de madera",
};

export const puertasLandingConfig: ServiceLandingConfig = {
  canonicalPath: "/puertas-a-medida",
  updatedAt: "2026-11-28",
  breadcrumbItems: [
    { name: "Inicio", path: "/" },
    { name: "Puertas a medida", path: "/puertas-a-medida" },
  ],
  pageTitle: "Fábrica de Puertas de Madera a Medida en Chillán",
  pageDescription:
    "Taller familiar en Chillán, interior o exterior según tu vano. Envía alto, ancho y foto por WhatsApp; marco e instalación se confirman aparte.",
  keywords: [
    "puertas de madera a medida",
    "puertas a medida",
    "fabrica de puertas de madera a medida",
    "fábrica de puertas a medida",
    "fábrica de puertas de madera a medida",
    "fabricacion de puertas a medida",
    "puertas chillan",
    "puertas de madera chillan",
    "puertas personalizadas madera",
    "puertas madera chile",
    "puertas a medida chillan",
    "cotizar puertas madera",
  ],
  eyebrow: "Puertas de madera a medida",
  h1: "Fábrica de puertas de madera a medida en Chillán",
  heroParagraph:
    "Fabricamos puertas de madera a medida desde nuestro taller en Chillán, para hogar o negocio. Producción propia con diseño personalizado y madera nativa seca en cámara. El uso interior o exterior cambia madera y acabado: dínoslo al cotizar. Marco, herrajes e instalación no se asumen incluidos. Para cotizar: alto, ancho, espesor del vano, comuna y una foto.",
  badges: ["Taller en Chillán", "Diseño personalizado", "Envíos a todo Chile"],
  whatsappButtonLabel: "Cotizar puertas por WhatsApp",
  whatsappProductTitle: "Puertas a medida",
  whatsappLines: [
    "Vengo desde la página de puertas a medida.",
    "Quiero cotizar puertas de madera personalizadas.",
    "Puedo enviar alto, ancho, espesor del vano, si es interior o exterior, comuna y foto del vano.",
  ],
  heroHighlights: [
    { title: "Especificaciones exactas", description: "Cada puerta se fabrica según las medidas y diseño de tu proyecto." },
    { title: "Madera nativa seca en cámara", description: "Materiales seleccionados para durabilidad y estabilidad." },
    { title: "Taller en Chillán", description: "Fabricación propia y atención directa desde Ñuble, con envío a todo Chile." },
  ],
  heroImage: {
    src: "/images/puertas/puerta-doble-madera-vidrios-fachada.webp",
    alt: "Puerta doble de madera con vidrios en fachada",
    width: 1200,
    height: 1600,
  },
  galleryTitle: "Puertas de madera fabricadas a medida",
  galleryIntro:
    "Referencias de puertas de interior y exterior. Marco, herrajes e instalación no se asumen incluidos.",
  gallery: [
    {
      src: "/images/puertas/puerta-corredera-madera-vidrio-interior.webp",
      alt: "Puerta corredera de madera y vidrio para interior",
      width: 956,
      height: 1268,
    },
    {
      src: "/images/puertas/puerta-doble-madera-muro-piedra.webp",
      alt: "Puerta doble de madera con vidrios instalada en un muro de piedra",
      width: 720,
      height: 1280,
    },
    {
      src: "/images/puertas/puerta-doble-madera-con-montante.webp",
      alt: "Puerta doble de madera con montante y dintel en la entrada",
      width: 720,
      height: 760,
    },
  ],
  sectionTitle: "Puertas de madera a medida hechas para durar",
  sectionParagraph:
    "Nuestra fábrica de puertas de madera en Chillán produce cada pieza con cuidado y atención al detalle. Fabricamos puertas de madera a medida para [interiores](/puertas-interiores), [exteriores](/puertas-exteriores) o proyectos comerciales. Las [puertas correderas](/puertas-correderas) parten de la referencia de interior en madera y vidrio. Antes de escribir, puedes mirar la [guía de medidas y madera](/guias/medidas-y-madera-puertas). Te guiamos por WhatsApp para elegir la opción que más se acomode a tus necesidades. Cada puerta es realizada por manos expertas con herramientas especializadas en nuestro taller.",
  featureCards: [
    {
      title: "Interior o exterior",
      description: "El uso cambia madera y acabado. Indícalo al cotizar; no prometemos intemperie sin ver el vano.",
    },
    {
      title: "Hoja a medida",
      description: "Fabricamos la hoja según alto, ancho y espesor. Marco y herrajes se confirman aparte.",
    },
    {
      title: "Asesoría directa",
      description: "Te orientamos por WhatsApp con medidas, foto del vano y comuna de despacho.",
    },
  ],
  stepsTitle: "Cómo cotizar tus puertas a medida",
  steps: [
    {
      title: "Comparte medidas y referencia",
      description: "Envíanos alto, ancho, espesor, tipo de puerta y fotos o bocetos de referencia.",
    },
    {
      title: "Definimos diseño y madera",
      description: "Revisamos contigo estilo, madera y terminación según uso interior o exterior.",
    },
    {
      title: "Recibes cotización y plazos",
      description: "Te respondemos por WhatsApp con propuesta, tiempos de fabricación y opciones de despacho.",
    },
  ],
  bottomHighlights: [
    {
      title: "Maquinaria especializada",
      description: "Equipamiento para cumplir requerimientos técnicos y especificaciones de cada cliente.",
    },
    {
      title: "Fabricación chilena",
      description: `Taller familiar en Chillán ${SINCE_FOUNDING}, con equipo artesanal y maquinaria especializada.`,
    },
  ],
  faqItems: [
    {
      question: "¿Las puertas se fabrican a medida?",
      answer:
        "Sí. Cada puerta se fabrica según tus especificaciones exactas de medidas, diseño y terminación.",
    },
    {
      question: "¿Dónde fabrican las puertas de madera?",
      answer:
        `Fabricamos en nuestro taller en Chillán con maquinaria especializada y madera nativa seca en cámara. Somos una fábrica de puertas de madera a medida ${SINCE_FOUNDING}.`,
    },
    {
      question: "¿Qué datos necesito para cotizar una puerta a medida?",
      answer:
        "Para cotizar necesitas enviar por WhatsApp: alto y ancho del vano (en cm), espesor que necesitas, si es puerta de interior o exterior, comuna de despacho, y fotos del vano actual o referencia visual del diseño que buscas. Con esa información te enviamos propuesta de madera, terminación, precio y plazo.",
    },
    {
      question: "¿Qué tipos de puerta fabrican a medida?",
      answer:
        "Fabricamos puertas de hogar (dormitorios, baños, cocinas, entrada principal) y puertas para negocios (locales comerciales, oficinas, bodegas). El diseño puede ser liso, con paneles, con vidrio o según tu referencia. Cada proyecto se cotiza según las especificaciones reales del cliente.",
    },
    {
      question: "¿Qué maderas usan para puertas?",
      answer:
        "Trabajamos maderas nobles del sur de Chile, seleccionadas y secas en cámara para mayor durabilidad y estabilidad.",
    },
    {
      question: "¿Hacen puertas para negocios?",
      answer:
        "Sí. Fabricamos puertas para hogares y negocios, adaptándonos a las necesidades de cada proyecto.",
    },
    {
      question: "¿Cómo cotizo una puerta de madera en Chillán?",
      answer:
        "Escríbenos por WhatsApp con alto, ancho, espesor del vano, uso (interior/exterior), comuna y fotos. Te orientamos con precio, madera y plazos desde nuestra fábrica en Chillán.",
    },
    {
      question: "¿Realizan envíos a todo Chile?",
      answer: "Sí, coordinamos envíos a todo Chile. Al cotizar te indicamos opciones según comuna o región.",
    },
    {
      question: "¿Incluyen marco, herrajes e instalación?",
      answer:
        "No se asumen incluidos. La cotización parte por la hoja a medida. Marco, herrajes e instalación se confirman en la respuesta si los necesitas.",
    },
    {
      question: "¿Hacen puertas de interior y de exterior?",
      answer:
        "Sí, fabricamos según el uso. Interior o exterior cambia madera y acabado: indícalo al cotizar, junto con una foto del vano. No prometemos resistencia a la intemperie sin ver el caso.",
    },
    {
      question: "¿Cómo mido el vano para cotizar una puerta a medida?",
      answer:
        "Mide el ancho del vano arriba, al medio y abajo, y anota la medida más chica. Mide el alto a ambos lados. Si reemplazas una puerta, también sirve el alto, ancho y espesor de la hoja actual. Suma uso (interior o exterior), comuna y una foto del vano. Con eso cotizamos por WhatsApp.",
    },
    {
      question: "¿Mido el vano o la hoja de la puerta actual?",
      answer:
        "Sirven las dos. Si el vano ya existe, envía alto, ancho y espesor del vano. Si estás cambiando una puerta, envía también las medidas de la hoja actual. Si puedes, manda ambas más una foto: así evitamos errores al cotizar.",
    },
    {
      question: "¿Fabrican puertas de entrada principal a medida?",
      answer:
        "Sí. La entrada principal es un uso exterior: cambia madera y acabado respecto de una puerta de dormitorio o baño. Indícalo al cotizar, con las medidas del vano y una foto. Marco, herrajes e instalación no se asumen incluidos.",
    },
    {
      question: "¿Puedo enviar una foto de una puerta como referencia de diseño?",
      answer:
        "Sí. No tenemos un catálogo de modelos fijos: partimos de tus medidas y de una referencia visual. Puede ser la puerta actual, un croquis o una foto de un diseño que te guste (liso, con paneles o con vidrio). Te confirmamos qué es factible en el taller.",
    },
    {
      question: "¿Puedo cotizar varias puertas iguales?",
      answer:
        "Sí. Indica la cantidad, si todas comparten las mismas medidas o si hay vanos distintos, y el uso de cada una. Te respondemos con una propuesta por WhatsApp.",
    },
    {
      question: "¿Dónde veo cada tipo de puerta?",
      answer:
        "Esta página es la fábrica en general. El detalle está en puertas interiores, puertas de entrada y exteriores, puertas correderas y puertas de madera nativa. Si el proyecto incluye otros muebles, sigue en muebles a medida.",
    },
    {
      question: "¿Dónde reviso medidas habituales antes de cotizar?",
      answer:
        "En la guía de medidas y madera para puertas. Ahí están medidas de hoja que se ven seguido en Chile y cómo pensar la madera. La hoja igual se fabrica según tu vano, no según un catálogo.",
    },
    {
      question: "¿Las fotos de la galería tienen precio?",
      answer:
        "No. Son referencias de puertas fabricadas, no un catálogo con precio publicado. Cada hoja se cotiza por WhatsApp según el vano, el uso y tu referencia.",
    },
    {
      question: "¿Publican la especie de madera de la puerta?",
      answer:
        "No hay un listado de especies en esta página. Trabajamos maderas nobles del sur de Chile, nativas y secas en cámara. La especie se confirma al cotizar, porque interior o exterior cambia la madera y el acabado. El detalle está en puertas de madera nativa.",
    },
    {
      question: "¿Son fábrica de puertas o revenden?",
      answer:
        `Somos fábrica. Cada hoja se fabrica a medida en nuestro taller en Chillán ${SINCE_FOUNDING}, con madera nativa seca en cámara. No trabajamos con un catálogo de puertas fijas: partimos de tu vano y de tu referencia de diseño.`,
    },
    {
      question: "¿Fabrican e instalan puertas de madera?",
      answer:
        "Fabricamos la hoja a medida en el taller. La instalación no se asume incluida: si la necesitas, indícalo al cotizar y se confirma aparte en la respuesta, igual que el marco y los herrajes.",
    },
    {
      question: "¿Hacen puertas dobles a medida?",
      answer:
        "Sí. Una puerta doble o de dos hojas se cotiza igual que una de una hoja: alto y ancho del vano completo, espesor, uso interior o exterior, comuna y una foto del vano. Marco, herrajes e instalación se confirman aparte si los necesitas.",
    },
  ],
  extraSections: [
    {
      title: "Fabricación e instalación de puertas de madera: qué cubre la cotización",
      paragraphs: [
        "Si buscas fabricación e instalación de puertas de madera, conviene saber qué hace el taller. Fabricamos la hoja de la puerta a medida en Chillán, para uso interior o exterior, en madera nativa seca en cámara: alto, ancho y espesor según tu vano, diseño según tu referencia (liso, con paneles o con vidrio) y terminación según el uso.",
        "Marco, herrajes e instalación no se asumen incluidos. Si los necesitas, dilo en el mismo mensaje: se confirman aparte en la respuesta, según tu caso. Así la cotización deja claro qué fabrica el taller y qué se resuelve por separado.",
        "Si es una puerta de dormitorio, baño o cocina, revisa [puertas interiores](/puertas-interiores); si es la entrada principal, [puertas de entrada](/puertas-exteriores). Las medidas habituales y la elección de madera están en la [guía de medidas y madera de puertas](/guias/medidas-y-madera-puertas).",
      ],
      bullets: [
        "Nos escribes por WhatsApp con alto, ancho y espesor, uso interior o exterior, comuna y foto del vano",
        "Indicas si además necesitas marco, herrajes o instalación",
        "Definimos contigo diseño, madera y terminación",
        "Recibes la propuesta con lo que sí incluye, precio y plazo de fabricación",
        "La hoja se fabrica en el taller en Chillán y coordinamos el despacho a tu comuna",
      ],
    },
    {
      title: "Puertas dobles y de dos hojas",
      paragraphs: [
        "Una puerta doble se cotiza igual que una de una hoja. Envía el alto y el ancho del vano completo, el espesor, si es interior o exterior, tu comuna y una foto. Si tienes una referencia de cómo quieres las hojas (lisas, con paneles o con vidrio), súmala al mensaje.",
        "Las fotos de esta página incluyen puertas dobles de madera con vidrios como referencia. Si la doble va en la entrada principal, revisa [puertas de entrada](/puertas-exteriores): ahí el uso es exterior y cambian madera y acabado. Marco, herrajes e instalación se confirman aparte.",
      ],
    },
    {
      title: "Qué fabricamos y qué cotizar",
      paragraphs: [
        "Fabricamos la hoja de la puerta a medida. No hay un catálogo de modelos fijos en esta página: partimos de tus medidas y una referencia visual.",
        "El uso interior o exterior, el vano y la comuna definen la propuesta. Marco, herrajes e instalación no vienen por defecto.",
      ],
      bullets: [
        "Alto, ancho y espesor del vano o de la hoja (cm)",
        "Uso: interior o exterior",
        "Comuna de despacho",
        "Foto del vano o de la puerta actual",
      ],
    },
    {
      title: "Fábrica de puertas de madera a medida en Chillán",
      paragraphs: [
        "Nuestra fábrica de puertas de madera está en Chillán, región de Ñuble. Fabricamos piezas a medida con maquinaria especializada y madera nativa seca en cámara. Cada puerta se fabrica según las medidas exactas del vano y el diseño que definas con nosotros.",
        "Para cotizar por WhatsApp necesitamos: alto, ancho y espesor del vano; si es puerta de interior o exterior; comuna de despacho; y fotos del vano actual o referencia visual del diseño que buscas. Con esa información te enviamos propuesta de madera, terminación, precio y plazo de fabricación.",
        "Fabricamos puertas de hogar (dormitorios, baños, cocinas, entrada principal) y puertas para negocios (locales comerciales, oficinas, bodegas). Cada proyecto se cotiza según especificaciones reales del cliente.",
      ],
    },
    {
      title: "Tipos de puertas de madera más comunes",
      paragraphs: [
        "Cotizamos puertas de hogar y de negocio según el vano y el uso. En casa suelen ser puertas de dormitorio, baño, cocina o la entrada principal. En un local, oficina o bodega el vano y el tránsito pueden ser distintos: dínoslo al escribir.",
        "El diseño parte de tu referencia: hoja lisa, con paneles o con vidrio. No publicamos un catálogo de modelos. Interior o exterior cambia madera y acabado; no prometemos intemperie sin ver el vano. La cotización parte por la hoja: marco, herrajes e instalación se confirman aparte si los necesitas.",
        "Si ya tienes claro el uso, sigue en la página de ese tipo: [puertas interiores](/puertas-interiores), [puertas de entrada y exteriores](/puertas-exteriores), [puertas correderas](/puertas-correderas) o [puertas de madera nativa](/puertas-madera-nativa). Las medidas habituales y la elección de madera están en la [guía de puertas](/guias/medidas-y-madera-puertas).",
      ],
    },
    {
      title: "Elige la página según tu puerta",
      paragraphs: [
        "Esta página es la cotización general: hoja a medida, desde el taller en Chillán, para hogar o negocio. Si ya sabes el uso, entra a la página de ese tipo y escribe desde ahí.",
        "Las [puertas interiores](/puertas-interiores) son de dormitorio, baño, cocina u oficina. Las [puertas de entrada](/puertas-exteriores) son la entrada principal: ahí el uso es exterior y cambian madera y acabado. Las [puertas correderas](/puertas-correderas) parten de la referencia de interior en madera y vidrio. Las [puertas de madera con vidrio](/puertas-de-madera-con-vidrio) son la hoja con paños, distinta de la corredera. Las [puertas para locales](/puertas-para-locales) cubren oficina, bodega o acceso de un negocio. Las [puertas de madera nativa](/puertas-madera-nativa) explican el material publicado: madera nativa seca en cámara.",
        "También puedes revisar directamente la [ficha de puerta interior de madera](/products/puerta-interior-de-madera) (dormitorio y baño) o la [ficha de puerta de madera con vidrio](/products/puerta-de-madera-con-vidrio) con sus especificaciones de cotización.",
        "Antes de escribir, puedes mirar la [guía de medidas y madera](/guias/medidas-y-madera-puertas). Si además necesitas mesas, cubiertas u otras piezas, el encargo sigue en [muebles a medida](/muebles-a-medida). Una vivienda compacta se cotiza en la [tiny house de madera](/tiny-house-dlt).",
      ],
    },
    {
      title: "Cómo medir el vano para cotizar por WhatsApp",
      paragraphs: [
        "Para cotizar una puerta a medida necesitamos el vano bien medido. Toma el ancho en tres puntos (arriba, al medio y abajo) y quédate con la medida más chica. Toma el alto a la izquierda y a la derecha. Anota el espesor que necesitas o el de la hoja actual, en centímetros.",
        "Indica si es interior o exterior, la comuna de despacho y una foto del vano (o de la puerta que quieres reemplazar). Si tienes un croquis o una foto de referencia del diseño, súmala al mismo mensaje. Con eso te respondemos con madera, terminación, precio referencial y plazo.",
      ],
      bullets: [
        "Ancho del vano en tres alturas (usa la menor)",
        "Alto a ambos lados del vano",
        "Espesor de la hoja o el que necesitas (cm)",
        "Uso interior o exterior, comuna y foto",
      ],
    },
  ],
  relatedLinks: [
    {
      href: "/products/puerta-interior-de-madera",
      title: "Ficha: puerta interior de madera",
      description: "Hoja de madera nativa a medida para dormitorio, pieza o baño, lista para cotizar.",
    },
    {
      href: "/products/puerta-de-madera-con-vidrio",
      title: "Ficha: puerta de madera con vidrio",
      description: "Hoja a medida con paños para vidrio según tu referencia, para interior o entrada.",
    },
    {
      href: "/puertas-interiores",
      title: "Puertas interiores",
      description: "Dormitorio, baño, cocina u oficina, según el vano.",
    },
    {
      href: "/puertas-exteriores",
      title: "Puertas de entrada",
      description: "Entrada principal y uso exterior. Cambia madera y acabado.",
    },
    {
      href: "/puertas-correderas",
      title: "Puertas correderas",
      description: "Hoja que corre. Referencia de interior en madera y vidrio.",
    },
    {
      href: "/puertas-de-madera-con-vidrio",
      title: "Puertas con vidrio",
      description: "Hoja con vidrio según tu referencia. El tipo de vidrio se confirma al cotizar.",
    },
    {
      href: "/puertas-para-locales",
      title: "Puertas para locales",
      description: "Hoja para local, oficina o bodega. No es puerta acústica ni de seguridad.",
    },
    {
      href: "/puertas-madera-nativa",
      title: "Madera nativa",
      description: "Madera nativa seca en cámara. La especie se confirma al cotizar.",
    },
    {
      href: "/guias/medidas-y-madera-puertas",
      title: "Medidas y madera",
      description: "Medidas habituales en Chile y cómo pensar la madera de la hoja.",
    },
    {
      href: "/muebles-a-medida",
      title: "Muebles a medida",
      description: "Otras piezas de madera a medida desde el mismo taller.",
    },
    {
      href: "/guias/cotizar-muebles-a-medida",
      title: "Cómo cotizar a medida",
      description: "Guía para cotizar proyectos personalizados por WhatsApp.",
    },
    {
      href: "/cubiertas-a-medida",
      title: "Cubiertas a medida",
      description: "Mesones y tablones según largo y ancho.",
    },
    {
      href: "/muebles-chillan",
      title: "Taller en Chillán",
      description: "Fabricación propia y atención directa desde Ñuble.",
    },
  ],
  ctaTitle: "Cotiza hoy tus puertas de madera",
  ctaParagraph:
    "Escríbenos por WhatsApp con alto, ancho, foto del vano y comuna. Te respondemos con lo que sí está incluido.",
  ctaBullets: sharedCtaBullets,
  schemaType: "Service",
  serviceName: "Puertas de madera a medida",
  serviceType: "Fabricación de puertas personalizadas",
  stats: [
    tallerFamiliarStat,
    { value: "Chillán", label: "Fabricación propia" },
    { value: "Todo Chile", label: "Cobertura de envío" },
  ],
};

export const quienesSomosLandingConfig: ServiceLandingConfig = {
  canonicalPath: "/quienes-somos",
  updatedAt: "2026-10-17",
  pageTitle: "¿Quiénes Somos? | Muebles de Madera en Chile",
  pageDescription:
    `Idea Madera: empresa familiar de Chillán ${SINCE_FOUNDING}. Fabricamos muebles de madera con calidad artesanal y envíos a todo Chile.`,
  keywords: [
    "idea madera",
    "muebles madera chillan",
    "muebles de madera en chillán",
    "fabrica muebles madera chile",
    "muebles artesanales chile",
    "empresa familiar muebles",
  ],
  eyebrow: "Taller en Chillán",
  h1: "Muebles de madera fabricados en Chillán",
  heroParagraph:
    `Somos una empresa familiar de Chillán que ${SINCE_FOUNDING} crea muebles de madera con diseño cuidadoso, construcción de calidad y venta directa. Involucrados en todo el proceso —desde el desarrollo del producto hasta la experiencia del cliente— eliminamos intermediarios para ofrecer piezas duraderas a precios accesibles, con envío a todo Chile.`,
  badges: ["Taller en Chillán", SINCE_FOUNDING_LABEL, "Envíos a todo Chile"],
  whatsappButtonLabel: "Escríbenos por WhatsApp",
  whatsappProductTitle: "Quiénes somos",
  whatsappLines: [
    "Vengo desde la página quiénes somos.",
    "Me gustaría conocer más sobre sus productos y cotizar.",
  ],
  heroHighlights: [
    { title: "Empresa familiar", description: "Pasión por el diseño y la madera en cada pieza." },
    { title: SINCE_FOUNDING_LABEL, description: "Taller familiar en Chillán, con envíos a todo Chile." },
    { title: "Fabricación propia", description: "Controlamos calidad desde el diseño hasta el despacho." },
  ],
  sectionTitle: "Más que lucir bien: muebles esenciales para tu hogar",
  sectionParagraph:
    "Creemos que en tu hogar puedes tenerlo todo: diseño cuidadoso, construcción de calidad y precios accesibles. Frente a la rápida imitación, nos enfocamos en necesidades duraderas. Cada pieza original está diseñada para perdurar y acompañarte por mucho tiempo, elaborada por artesanos con madera premium.",
  featureCards: [
    {
      title: "Diseño colaborativo",
      description:
        "Nuestro proceso es una colaboración completa: desde lápiz y papel, materiales y máquinas, hasta el empaque.",
    },
    {
      title: "Madera premium",
      description:
        "Pino seleccionado sin nudos y lenga austral seca en cámara, proveniente de proveedores con ética forestal.",
    },
    {
      title: "Venta directa",
      description:
        "Eliminamos intermediarios y vendemos directo desde nuestro taller, sin comprometer calidad.",
    },
  ],
  stepsTitle: "Cómo trabajamos contigo",
  steps: [
    {
      title: "Cotizas por WhatsApp",
      description: "Cuéntanos qué necesitas: producto del catálogo, medidas especiales o un proyecto a medida.",
    },
    {
      title: "Fabricamos en Chile",
      description: "Producimos en nuestra fábrica con maquinaria especializada y terminación artesanal.",
    },
    {
      title: "Coordinamos el despacho",
      description: "Enviamos a todo Chile con tiempos y opciones claras según tu comuna o región.",
    },
  ],
  bottomHighlights: [
    {
      title: "Complementa cada rincón",
      description: "Mesas, sillas, bancas, cubiertas, puertas y piezas a medida para interior y exterior.",
    },
    {
      title: "Atención personalizada",
      description: "Asesoría directa para elegir medidas, terminaciones y productos según tu espacio.",
    },
  ],
  faqItems: [
    {
      question: "¿Desde cuándo existe Idea Madera?",
      answer: `Idea Madera opera ${SINCE_FOUNDING} fabricando muebles de madera con diseño y calidad artesanal en Chile.`,
    },
    {
      question: "¿Dónde fabrican los muebles?",
      answer:
        "Fabricamos en Chile con equipo propio y maquinaria especializada, controlando calidad en cada etapa del proceso.",
    },
    {
      question: "¿Venden solo productos de catálogo?",
      answer:
        "No. Además del catálogo, fabricamos piezas a medida como cubiertas, puertas, peldaños y proyectos personalizados.",
    },
    {
      question: "¿Hacen envíos a todo Chile?",
      answer: "Sí, realizamos envíos a domicilio en la mayoría de las ciudades del país.",
    },
    {
      question: "¿Cómo puedo cotizar?",
      answer:
        "Escríbenos por WhatsApp al +56 9 9549 7838 o revisa nuestro catálogo online para cotizar productos específicos.",
    },
  ],
  ctaTitle: "Conoce nuestro catálogo y cotiza hoy",
  ctaParagraph:
    "Explora mesas, sillas, bancas y piezas a medida. Estamos listos para orientarte por WhatsApp.",
  ctaBullets: [
    "Catálogo completo online.",
    "Piezas a medida disponibles.",
    "Envíos a todo Chile.",
  ],
  schemaType: "AboutPage",
  stats: [
    { value: FOUNDING_YEAR_LABEL, label: "Año de fundación" },
    { value: "Todo Chile", label: "Envíos" },
    { value: YEARS_SINCE_FOUNDING_LABEL, label: "Taller familiar" },
  ],
};

export const contactoLandingConfig: ServiceLandingConfig = {
  canonicalPath: "/contacto",
  updatedAt: "2026-11-04",
  pageTitle: "Contacto y Taller en Chillán | Idea Madera",
  pageDescription:
    "Contáctanos para cotizar muebles de madera o piezas a medida. WhatsApp +56 9 9549 7838, hola@ideamadera.cl. Envíos a todo Chile.",
  keywords: [
    "contacto idea madera",
    "cotizar muebles madera",
    "whatsapp idea madera",
    "muebles madera chile contacto",
  ],
  eyebrow: "Contacto",
  h1: "Hablemos de tu proyecto",
  heroParagraph:
    "¿Necesitas un proyecto específico o medidas personalizadas? Escríbenos por WhatsApp, llámanos o envíanos un correo. Todos los mensajes son atendidos directamente por nuestro equipo para darte una respuesta clara y rápida.",
  badges: ["Respuesta por WhatsApp", "Envíos a todo Chile"],
  whatsappButtonLabel: "Escríbenos por WhatsApp",
  whatsappProductTitle: "Contacto",
  whatsappLines: [
    "Vengo desde la página de contacto.",
    "Quiero hacer una consulta o cotizar un proyecto.",
  ],
  heroHighlights: [
    { title: "WhatsApp directo", description: "+56 9 9549 7838 — la forma más rápida de cotizar." },
    { title: "Correo", description: "hola@ideamadera.cl para consultas y seguimiento." },
    { title: "Atención personalizada", description: "Te orientamos en productos, medidas y despacho." },
  ],
  sectionTitle: "Estamos para ayudarte",
  sectionParagraph:
    "Ya sea que busques un producto del catálogo, cubiertas a medida, puertas, peldaños, una [tiny house de madera](/tiny-house-dlt) o un mueble personalizado, contáctanos con tus medidas, comuna y referencias. Coordinamos fabricación y envío a todo Chile.",
  featureCards: [
    {
      title: "Cotizar productos del catálogo",
      description: "Revisa mesas, sillas, bancas y más en el catálogo online y escríbenos por WhatsApp.",
    },
    {
      title: "Proyectos a medida",
      description: "Cubiertas, puertas, peldaños y piezas personalizadas según tus especificaciones.",
    },
    {
      title: "Consultas de envío",
      description: "Te indicamos tiempos, opciones y costos de despacho según tu comuna o región.",
    },
  ],
  stepsTitle: "Formas de contacto",
  steps: [
    {
      title: "WhatsApp",
      description: "Escríbenos al +56 9 9549 7838 con tu consulta, medidas y comuna. Es la vía más rápida.",
    },
    {
      title: "Correo electrónico",
      description: "Envíanos un mensaje a hola@ideamadera.cl con los detalles de tu proyecto.",
    },
    {
      title: "Redes sociales",
      description: "Síguenos en Instagram @ideamadera.cl para ver nuestros trabajos y novedades.",
    },
  ],
  faqItems: [
    {
      question: "¿Cuál es el teléfono de contacto?",
      answer: "Puedes escribirnos o llamarnos al +56 9 9549 7838 por WhatsApp.",
    },
    {
      question: "¿Cuál es el correo de contacto?",
      answer: "Nuestro correo es hola@ideamadera.cl.",
    },
    {
      question: "¿Dónde están ubicados?",
      answer: "Operamos desde Chile con envíos a todo el país. Escríbenos para coordinar visita o retiro según disponibilidad.",
    },
    {
      question: "¿Cuánto demora la respuesta?",
      answer: "Por WhatsApp respondemos lo antes posible en horario hábil. Para proyectos a medida, pedimos medidas y referencias para cotizar con precisión.",
    },
  ],
  ctaTitle: "Escríbenos hoy por WhatsApp",
  ctaParagraph: "Cuéntanos qué necesitas y te orientamos con productos, medidas, plazos y despacho.",
  ctaBullets: [
    "Atención directa por WhatsApp.",
    "Cotización de catálogo y piezas a medida.",
    "Envíos a todo Chile.",
  ],
  schemaType: "ContactPage",
  contactDetails: {
    phone: "+56 9 9549 7838",
    email: "hola@ideamadera.cl",
    address: "Boyén Sector 01, Chillán, Chile",
    instagramHandle: "@ideamadera.cl",
  },
};

export const mueblesCocinaChillanLandingConfig: ServiceLandingConfig = {
  canonicalPath: "/muebles-de-cocina-chillan",
  updatedAt: "2026-10-30",
  pageTitle: "Muebles de Cocina y Mesones en Chillán | Idea Madera",
  pageDescription:
    "Muebles de cocina a medida en Chillán: mesones, cubiertas, islas de madera. Fabricación local, cotización por WhatsApp. Envío a todo Chile.",
  keywords: [
    "muebles de cocina chillan",
    "muebles de cocina en chillán",
    "cocina madera chillan",
    "mesones cocina madera",
    "cubiertas cocina chillan",
    "muebles cocina a medida chile",
    "muebles de cocina a medida chillan",
  ],
  eyebrow: "Muebles de cocina · Chillán",
  h1: "Muebles de cocina a medida en Chillán: mesones, cubiertas e islas",
  heroParagraph:
    "Fabricamos muebles de cocina a medida desde Chillán: mesones, cubiertas, islas y piezas en madera para cocinas nuevas o remodelaciones. Cotización directa por WhatsApp con medidas, tipo de madera y terminación. Atención local en Chillán y envíos coordinados a todo Chile.",
  badges: ["Taller en Chillán", "Cocinas a medida", "Envíos a todo Chile"],
  whatsappButtonLabel: "Cotizar cocina por WhatsApp",
  whatsappProductTitle: "Muebles de cocina Chillán",
  whatsappLines: [
    "Vengo desde la página de muebles de cocina en Chillán.",
    "Quiero cotizar muebles o mesones de cocina en madera.",
    "Puedo enviar medidas, plano o foto, comuna y tipo de terminación.",
  ],
  heroHighlights: [
    {
      title: "Fabricación local",
      description: "Producción en Chillán con control de calidad en cada pieza.",
    },
    {
      title: "A medida de tu cocina",
      description: "Mesones, cubiertas e islas según tu espacio y estilo.",
    },
    {
      title: "Asesoría directa",
      description: "Cotización clara por WhatsApp para particulares y obras.",
    },
  ],
  heroImage: {
    src: "/images/taller-idea-madera.webp",
    alt: "Taller de Idea Madera en Chillán, con muebles de madera en fabricación",
    width: 1200,
    height: 1200,
  },
  sectionTitle: "Muebles de cocina a medida en Chillán",
  sectionParagraph:
    "Si buscas muebles de cocina a medida en Chillán con madera real y terminación prolija, trabajamos contigo desde la medida hasta el despacho. Fabricamos mesones de trabajo, cubiertas de barra e islas según las medidas de tu cocina. Atención directa por WhatsApp para particulares y obras, con cotización clara antes de fabricar. Envíos coordinados a Chillán y todo Chile.",
  featureCards: [
    {
      title: "Mesones y cubiertas",
      description: "Superficies de trabajo en madera seca en cámara, a medida de tu cocina o isla.",
    },
    {
      title: "Islas y barras",
      description: "Piezas centrales para cocinar, desayunar o recibir, con terminación artesanal.",
    },
    {
      title: "Remodelación y obra nueva",
      description: "Adaptamos medidas y acabados a proyectos de casa, departamento o local.",
    },
  ],
  stepsTitle: "Cómo cotizar tus muebles de cocina",
  steps: [
    {
      title: "Cuéntanos el espacio",
      description: "Envía medidas, fotos o plano de la cocina y qué piezas necesitas.",
    },
    {
      title: "Definimos madera y diseño",
      description: "Te proponemos opciones de madera, formato y terminación según uso.",
    },
    {
      title: "Recibes cotización",
      description: "Te enviamos propuesta por WhatsApp con plazos de fabricación y despacho.",
    },
  ],
  bottomHighlights: [
    {
      title: "Chillán y todo Chile",
      description: "Atención local en Chillán y envíos coordinados al resto del país.",
    },
    {
      title: "Madera para uso diario",
      description: "Selección y secado en cámara para mayor estabilidad en cocina.",
    },
  ],
  extraSections: [
    {
      title: "Qué datos necesitas para cotizar muebles de cocina en Chillán",
      paragraphs: [
        "Para cotizar muebles de cocina a medida desde Chillán, envía por WhatsApp las medidas de las piezas que necesitas: largo, ancho y espesor del mesón o cubierta. Si es una isla, indica también la altura. Una foto de la cocina ayuda a entender el contexto (ubicación de toma de agua, encimera, ventanas) y proponer la mejor solución.",
        "Indica también el tipo de pieza: mesón de trabajo, cubierta de isla, barra desayunador, o complementos como repisas. Si buscas una cubierta maciza en lenga austral o pino premium para barra o quincho, puedes revisar también la ficha de [mesón de madera para quincho](/products/meson-de-madera-para-quincho). Si tienes preferencia de madera o terminación (barniz natural, teñido, aceite), menciónalo. Si no sabes, te orientamos según el uso y presupuesto. Fabricamos en Chillán y coordinamos envíos a tu comuna.",
      ],
    },
  ],
  faqItems: [
    {
      question: "¿Hacen muebles de cocina a medida en Chillán?",
      answer:
        "Sí. Fabricamos muebles de cocina a medida en Chillán: mesones, cubiertas, islas y piezas personalizadas según las medidas de tu cocina. Cotización directa por WhatsApp.",
    },
    {
      question: "¿Qué muebles de cocina fabrican?",
      answer:
        "Fabricamos mesones de trabajo, cubiertas de isla, barras desayunadoras y piezas personalizadas en madera. Todo a medida según las dimensiones de tu cocina.",
    },
    {
      question: "¿Puedo cotizar solo un mesón o cubierta?",
      answer:
        "Sí. Puedes cotizar una pieza puntual (solo el mesón, solo la cubierta de la isla) o un conjunto completo. Indica medidas, tipo de pieza y tu comuna para una propuesta precisa.",
    },
    {
      question: "¿Qué tipo de madera usan para muebles de cocina?",
      answer:
        "Usamos madera maciza seca en cámara para mayor estabilidad. Te orientamos con la mejor opción según uso, presupuesto y terminación (barniz, teñido o aceite protector).",
    },
    {
      question: "¿Envían muebles de cocina fuera de Chillán?",
      answer:
        "Sí. Además de atender Chillán, coordinamos envíos a todo Chile según comuna o región. Cotiza por WhatsApp para confirmar plazo y costo de despacho.",
    },
    {
      question: "¿Cómo cotizo muebles de cocina por WhatsApp?",
      answer:
        "Envía medidas (largo, ancho, espesor), foto de la cocina, comuna y tipo de pieza (mesón, isla, cubierta). Te respondemos con opciones de madera, terminación, plazo y precio.",
    },
  ],
  ctaTitle: "Cotiza tus muebles de cocina en Chillán",
  ctaParagraph:
    "Cuéntanos tu cocina por WhatsApp. Con medidas y una foto podemos orientarte más rápido.",
  ctaBullets: [
    "Taller en Chillán.",
    "Piezas a medida y catálogo.",
    "Envíos a todo Chile.",
  ],
  schemaType: "Service",
  serviceName: "Muebles de cocina en madera a medida en Chillán",
  serviceType: "Fabricación de muebles de cocina en madera",
};

export const mueblesChillanLandingConfig: ServiceLandingConfig = {
  canonicalPath: "/muebles-chillan",
  updatedAt: "2026-10-31",
  pageTitle: "Mueblería en Chillán | Fábrica de Muebles de Madera",
  pageDescription:
    "Mueblería y fábrica de muebles en Chillán: mesas, sillas, bancas de madera maciza y piezas a medida. Cotiza por WhatsApp con envío a todo Chile.",
  keywords: [
    "muebles chillan",
    "muebles en chillán",
    "muebles de madera chillan",
    "muebles a medida chillan",
    "fabrica muebles chillan",
    "muebles madera chillán chile",
  ],
  eyebrow: "Mueblería y Fábrica en Chillán",
  h1: "Mueblería en Chillán: Fábrica de muebles de madera",
  heroParagraph:
    `Si buscas mueblerías en Chillán, este es el taller: fábrica y mueblería en Chillán ${SINCE_FOUNDING}, con fabricación propia de muebles de madera maciza, venta directa y cotización por WhatsApp. Mesas, sillas, bancas, veladores y [sitiales de madera](/collections/sitiales) del catálogo; también proyectos a medida como cubiertas, puertas y peldaños (consulta [muebles a medida](/muebles-a-medida) en madera). Si estás en Ñuble puedes coordinar medidas y despacho local; si estás en otra región, el catálogo y el envío siguen siendo los mismos. No es una sucursal de vitrina: es taller y fábrica de muebles en Chillán.`,
  badges: ["Fábrica en Chillán", SINCE_FOUNDING_LABEL, "Envíos a todo Chile"],
  whatsappButtonLabel: "Cotizar muebles por WhatsApp",
  whatsappProductTitle: "Muebles Chillán",
  whatsappLines: [
    "Vengo desde la página de muebles Chillán.",
    "Quiero cotizar muebles de madera.",
    "Puedo indicar producto, medidas, comuna y fotos de referencia.",
  ],
  heroHighlights: [
    {
      title: "Hecho en Chillán",
      description: "Taller propio con fabricación artesanal y maquinaria especializada.",
    },
    {
      title: "Catálogo + a medida",
      description: "Elige del catálogo o pide medidas especiales según tu espacio.",
    },
    {
      title: "Atención directa",
      description: "Sin intermediarios: cotización clara por WhatsApp.",
    },
  ],
  heroImage: {
    src: "/images/taller-idea-madera.webp",
    alt: "Taller de Idea Madera en Chillán, con muebles de madera en fabricación",
    width: 1200,
    height: 1200,
  },
  sectionTitle: "Fábrica de muebles en Chillán para cada espacio del hogar",
  sectionParagraph:
    "Si buscas una mueblería en Chillán con madera maciza y terminación prolija, aquí encuentras mesas de comedor, sillas, bancas, veladores, muebles de living y el [futón de madera](/collections/futon) del catálogo. Somos fábrica de muebles en Chillán: trabajamos para hogares de Ñuble y enviamos al resto de Chile con la misma calidad y atención. Para proyectos personalizados con medidas específicas ([cubiertas](/cubiertas-a-medida), [puertas](/puertas-a-medida), [peldaños](/peldanos-a-medida)), visita nuestra página de [muebles a medida](/muebles-a-medida) en madera.",
  featureCards: [
    {
      title: "Comedor",
      description: "Mesas y sillas de madera para 4, 6 u 8 personas, con opción a medida.",
    },
    {
      title: "Living y dormitorio",
      description: "Mesas de centro, bancas, veladores y piezas que suman calidez.",
    },
    {
      title: "Proyectos especiales",
      description: "Cubiertas, puertas, peldaños y muebles a pedido.",
    },
  ],
  stepsTitle: "Cómo comprar muebles en Chillán con Idea Madera",
  steps: [
    {
      title: "Revisa el catálogo o cuéntanos tu idea",
      description: "Explora productos online o escribe por WhatsApp con lo que necesitas.",
    },
    {
      title: "Confirmamos medidas y terminación",
      description: "Te ayudamos a elegir madera, tamaño y acabado según tu espacio.",
    },
    {
      title: "Fabricamos y despachamos",
      description: "Producción en Chillán y coordinación de envío a tu comuna.",
    },
  ],
  bottomHighlights: [
    {
      title: "Empresa familiar de Chillán",
      description: `${YEARS_SINCE_FOUNDING_LABEL} fabricando muebles de madera con venta directa.`,
    },
    {
      title: "Envío nacional",
      description: "Atendemos Chillán y despachamos a todo Chile.",
    },
  ],
  faqItems: [
    {
      question: "¿Dónde fabrican los muebles?",
      answer:
        "Fabricamos en Chillán, Chile, con taller propio y control de calidad en cada pieza.",
    },
    {
      question: "¿Son mueblería o fábrica en Chillán?",
      answer:
        "Ambas. Somos fábrica de muebles de madera en Chillán con venta directa, sin intermediarios. No es una tienda de vitrina: es taller de fabricación.",
    },
    {
      question: "¿Puedo comprar muebles en Chillán sin ir al taller?",
      answer:
        "Sí. Cotizas por WhatsApp, confirmamos medidas y terminación, y coordinamos fabricación y despacho.",
    },
    {
      question: "¿Qué tipo de muebles venden?",
      answer:
        "Mesas, sillas, bancas, veladores, sitiales y piezas a medida. También cubiertas, puertas y peldaños.",
    },
    {
      question: "¿Hacen muebles a medida en Chillán?",
      answer:
        "Sí. Además del catálogo de mesas, sillas y bancas de esta página, fabricamos proyectos personalizados: cubiertas, puertas, peldaños y muebles de cocina según medidas y especificaciones de tu proyecto. Revisa la página de muebles a medida en madera para más detalle.",
    },
    {
      question: "¿Envían fuera de Chillán?",
      answer:
        "Sí. Realizamos envíos a todo Chile. Te indicamos opciones al cotizar.",
    },
  ],
  relatedLinks: [
    {
      href: "/muebles-de-cocina-chillan",
      title: "Muebles de cocina en Chillán",
      description: "Mesones, cubiertas e islas de cocina a medida en madera.",
    },
    {
      href: "/mesas-de-comedor",
      title: "Mesas de comedor de madera",
      description: "Mesas de madera maciza para 4, 6 u 8 personas.",
    },
    {
      href: "/collections/sillas",
      title: "Sillas de madera para comedor",
      description: "Sillas de madera maciza fabricadas en Chillán.",
    },
    {
      href: "/cubiertas-a-medida",
      title: "Cubiertas a medida",
      description: "Mesones y tablones de madera para quincho o cocina.",
    },
    {
      href: "/kit-pergola",
      title: "Kit pérgola modular",
      description: "Uniones metálicas y soportes para armar pérgola 3×3.",
    },
    {
      href: "/peldanos-a-medida",
      title: "Peldaños a medida",
      description: "Huellas de madera para escalera según tus medidas.",
    },
    {
      href: "/muebles-a-medida",
      title: "Muebles a medida",
      description: "Proyectos personalizados en madera desde Chillán.",
    },
  ],
  ctaTitle: "Cotiza tus muebles en Chillán",
  ctaParagraph:
    "Escríbenos por WhatsApp y te orientamos con catálogo o fabricación a medida.",
  ctaBullets: [
    "Taller en Chillán.",
    "Catálogo y piezas a medida.",
    "Envíos a todo Chile.",
  ],
  schemaType: "Service",
  serviceName: "Muebles de madera en Chillán",
  serviceType: "Fabricación y venta de muebles de madera",
};

export const mueblesAMedidaLandingConfig: ServiceLandingConfig = {
  canonicalPath: "/muebles-a-medida",
  updatedAt: "2026-12-04",
  pageTitle: "Muebles a Medida en Madera | Fabricación Chile",
  pageDescription:
    "Muebles de madera a medida en Chile: cubiertas, puertas, peldaños y cocinas personalizadas. Cotiza tu proyecto por WhatsApp con envío nacional.",
  keywords: [
    "muebles a medida",
    "muebles de madera a medida",
    "muebles a medida chile",
    "madera a medida",
    "fabricacion muebles madera",
    "muebles personalizados madera",
  ],
  eyebrow: "Fabricación a medida en madera",
  h1: "Muebles de madera a medida para tu proyecto",
  heroParagraph:
    "Fabricamos piezas de madera a medida desde nuestro taller en Chillán: cubiertas y mesones para quincho o cocina, puertas personalizadas, peldaños para escaleras y muebles de cocina según tus medidas. Cada proyecto parte de tu idea y especificaciones exactas, con asesoría directa por WhatsApp y envío coordinado a todo Chile. Si buscas muebles de catálogo (mesas, sillas, bancas) fabricados localmente en Chillán, visita nuestra página de muebles en Chillán.",
  badges: ["Taller en Chillán", "Fabricación a medida", "Envíos a todo Chile"],
  whatsappButtonLabel: "Cotizar proyecto a medida",
  whatsappProductTitle: "Muebles a medida",
  whatsappLines: [
    "Vengo desde la página de muebles a medida.",
    "Quiero cotizar un proyecto personalizado en madera.",
    "Puedo enviar medidas, referencia visual y comuna.",
  ],
  heroHighlights: [
    {
      title: "Medidas exactas",
      description: "Cada pieza se fabrica según las dimensiones de tu proyecto.",
    },
    {
      title: "Madera seleccionada",
      description: "Lenga austral y pino premium seco en cámara.",
    },
    {
      title: "Asesoría directa",
      description: "Cotización clara por WhatsApp para particulares y obras.",
    },
  ],
  sectionTitle: "Proyectos de madera según tus medidas",
  sectionParagraph:
    "Desde peldaños para una escalera hasta el mesón de un quincho, trabajamos madera según tus especificaciones para que cada pieza encaje exactamente en tu proyecto. Cada línea de producto a medida tiene su propia página con detalle y cotización directa. Para muebles de catálogo (mesas, sillas, bancas) con medidas estándar, consulta nuestra mueblería en Chillán.",
  featureCards: [
    {
      title: "Cubiertas y mesones",
      description:
        "Tablones y cubiertas para barras, quinchos, restaurantes y cocinas. Lenga austral y pino premium a medida.",
    },
    {
      title: "Puertas de madera",
      description:
        "Puertas personalizadas para hogares y negocios. Diseño, madera y terminación a tu elección.",
    },
    {
      title: "Peldaños para escaleras",
      description:
        "Peldaños a medida en largo, ancho y espesor para escaleras nuevas o remodelaciones.",
    },
    {
      title: "Muebles de cocina",
      description:
        "Mesones, cubiertas, islas y piezas de cocina en madera desde nuestro taller en Chillán.",
    },
    {
      title: "Proyectos especiales",
      description:
        "Si tu idea no encaja en una categoría, cuéntanos por WhatsApp y evaluamos la fabricación.",
    },
  ],
  stepsTitle: "Cómo cotizar tu proyecto a medida",
  steps: [
    {
      title: "Cuéntanos tu idea",
      description:
        "Escríbenos por WhatsApp con medidas, tipo de pieza, uso, comuna y una foto o croquis de referencia.",
    },
    {
      title: "Definimos madera y diseño",
      description:
        "Te orientamos en madera, terminación y formato según el uso y estilo de tu proyecto.",
    },
    {
      title: "Recibes cotización y plazos",
      description:
        "Te enviamos propuesta clara con precio referencial, tiempo de fabricación y opciones de despacho.",
    },
  ],
  bottomHighlights: [
    {
      title: `${YEARS_SINCE_FOUNDING_LABEL} de experiencia`,
      description:
        "Equipo artesanal con maquinaria especializada para cumplir especificaciones técnicas de cada cliente.",
    },
    {
      title: "Envíos a todo Chile",
      description:
        "Fabricamos en Chillán y coordinamos despacho según tu comuna o región al momento de cotizar.",
    },
  ],
  faqItems: [
    {
      question: "¿Qué tipos de muebles fabrican a medida?",
      answer:
        "Fabricamos cubiertas y mesones, puertas, peldaños, muebles de cocina y proyectos especiales en madera según tus medidas.",
    },
    {
      question: "¿Qué información necesitan para cotizar?",
      answer:
        "Idealmente medidas, tipo de pieza, uso, comuna y una foto o croquis de referencia. Si no tienes todo definido, te ayudamos a precisar.",
    },
    {
      question: "¿Atienden proyectos para empresas y particulares?",
      answer:
        "Sí. Trabajamos con clientes particulares, arquitectos, diseñadores, constructoras y locales comerciales.",
    },
    {
      question: "¿Cuánto demora la fabricación?",
      answer:
        "Los plazos dependen del tipo de pieza, cantidad y complejidad. Te confirmamos tiempo estimado al cotizar.",
    },
    {
      question: "¿Envían a todo Chile?",
      answer:
        "Sí. Fabricamos en Chillán y coordinamos envíos a todo Chile. Al cotizar te indicamos opciones según tu ubicación.",
    },
    {
      question: "¿Puedo ver los otros servicios en detalle?",
      answer:
        "Sí. Cada línea tiene su propia página: cubiertas a medida, puertas a medida, peldaños a medida y muebles de cocina en Chillán. Si buscas mesas, sillas o bancas de catálogo, visita muebles Chillán.",
    },
    {
      question: "¿Cuál es la diferencia entre muebles a medida y la mueblería en Chillán?",
      answer:
        "Esta página (muebles a medida) es para proyectos personalizados: cubiertas, puertas, peldaños, muebles de cocina y mesas de comedor a medida. La página de muebles en Chillán presenta el catálogo de mesas, sillas, bancas y veladores con medidas estándar. Ambos servicios se fabrican en el mismo taller con la misma calidad.",
    },
  ],
  relatedLinks: [
    {
      href: "/mesas-de-comedor-a-medida",
      title: "Mesas de comedor a medida",
      description: "Cuando el catálogo no cabe en el comedor. El precio se cotiza.",
    },
    {
      href: "/guias/cotizar-muebles-a-medida",
      title: "Cómo cotizar a medida",
      description: "Guía para cotizar proyectos personalizados por WhatsApp.",
    },
    {
      href: "/guias/madera-para-muebles",
      title: "Madera para muebles",
      description: "Cómo elegir entre lenga austral y pino premium según el uso.",
    },
    {
      href: "/cubiertas-a-medida",
      title: "Cubiertas y mesones",
      description: "Tablones y cubiertas de madera para quinchos, barras y cocinas.",
    },
    {
      href: "/kit-pergola",
      title: "Kit pérgola modular",
      description: "Uniones metálicas y soportes para armar pérgola 3×3 pulgadas.",
    },
    {
      href: "/puertas-a-medida",
      title: "Puertas de madera",
      description: "Puertas personalizadas para hogares y negocios.",
    },
    {
      href: "/peldanos-a-medida",
      title: "Peldaños para escaleras",
      description: "Peldaños a medida en largo, ancho y espesor.",
    },
    {
      href: "/muebles-de-cocina-chillan",
      title: "Muebles de cocina",
      description: "Mesones, islas y piezas de cocina en madera.",
    },
    {
      href: "/muebles-chillan",
      title: "Muebles en Chillán",
      description: "Catálogo de mesas, sillas y bancas fabricadas localmente.",
    },
    {
      href: "/comedores-nordicos",
      title: "Comedores nórdicos",
      description: "Mesas, sillas y bancas de estilo escandinavo.",
    },
    {
      href: "/collections/separadores",
      title: "Separadores de ambientes",
      description: "Listones de madera de piso a cielo para dividir sin cerrar.",
    },
  ],
  ctaTitle: "Cotiza hoy tu proyecto a medida",
  ctaParagraph:
    "Escríbenos por WhatsApp con tu idea, medidas y una referencia visual. Te respondemos con una propuesta clara.",
  ctaBullets: sharedCtaBullets,
  schemaType: "Service",
  serviceName: "Muebles de madera a medida",
  serviceType: "Fabricación de muebles de madera a medida",
  stats: [
    tallerFamiliarStat,
    { value: "Chillán", label: "Fabricación propia" },
    { value: "Todo Chile", label: "Cobertura de envío" },
  ],
};

const clpFormatter = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
});

/** Texto visible sobre el envío de la devolución. Con "unconfirmed" no afirma quién paga. */
export function returnShippingFeesSentence(fees: ReturnShippingFeesConfig = RETURN_SHIPPING_FEES) {
  switch (fees.type) {
    case "free":
      return "El envío de la devolución no tiene costo para ti. Coordinamos la devolución por WhatsApp.";
    case "customer_responsibility":
      return "El envío de la devolución corre por cuenta del cliente. Coordinamos la devolución por WhatsApp.";
    case "customer_pays":
      return `El envío de la devolución tiene un costo de ${clpFormatter.format(fees.amountClp)} para el cliente. Coordinamos la devolución por WhatsApp.`;
    case "unconfirmed":
    default:
      return "Coordinamos la devolución por WhatsApp.";
  }
}

// Solo hechos ya publicados en el sitio (acordeón de ficha, FAQ del home, contacto).
const RETURN_WINDOW_TEXT = `Puedes cambiar o devolver el producto en un plazo de ${MERCHANT_RETURN_DAYS} días, siempre que se encuentre en su estado original y sin uso. Se aplican condiciones y restricciones según el tipo de producto.`;
const WARRANTY_TEXT = `Nuestros muebles tienen ${WARRANTY_MONTHS} meses de garantía contra defectos de fabricación desde la entrega del mueble. Si hay un inconveniente, te ayudamos a resolverlo.`;
const DAMAGED_ON_ARRIVAL_TEXT =
  "En caso de recibir un mueble dañado, te pedimos que nos contactes de inmediato para gestionar el reemplazo o la reparación, conforme a nuestras políticas de garantía.";
const RETURN_SHIPPING_TEXT = returnShippingFeesSentence(RETURN_SHIPPING_FEES);
const RETURN_CONTACT_TEXT = "WhatsApp al +56 9 9549 7838 o al correo hola@ideamadera.cl";

export const cambiosDevolucionesLandingConfig: ServiceLandingConfig = {
  canonicalPath: RETURN_POLICY_PATH,
  // Publicada el 2026-11-24 (commit 84e588e). Sin esta fecha el sitemap usaba el fallback del 2026-06-15.
  updatedAt: "2026-11-24",
  pageTitle: `Cambios y devoluciones: ${MERCHANT_RETURN_DAYS} días | Idea Madera`,
  pageDescription: `Cambia o devuelve tu compra en ${MERCHANT_RETURN_DAYS} días si está en su estado original y sin uso. Garantía de ${WARRANTY_MONTHS} meses contra defectos de fabricación. Coordina por WhatsApp.`,
  keywords: [
    "cambios y devoluciones idea madera",
    "política de devoluciones muebles",
    "garantía muebles de madera",
  ],
  eyebrow: "Cambios y devoluciones",
  h1: "Política de cambios y devoluciones",
  heroParagraph: RETURN_WINDOW_TEXT,
  badges: [`Cambios ${MERCHANT_RETURN_DAYS} días`, `Garantía ${WARRANTY_MONTHS} meses`],
  whatsappButtonLabel: "Escríbenos por WhatsApp",
  whatsappProductTitle: "Cambios y devoluciones",
  whatsappLines: [
    "Vengo desde la página de cambios y devoluciones.",
    "Quiero consultar por un cambio o devolución.",
  ],
  heroHighlights: [
    {
      title: `Plazo de ${MERCHANT_RETURN_DAYS} días`,
      description: "Para cambiar o devolver el producto en su estado original y sin uso.",
    },
    {
      title: `Garantía de ${WARRANTY_MONTHS} meses`,
      description: "Contra defectos de fabricación desde la entrega del mueble.",
    },
    {
      title: "Si llega dañado",
      description: "Avísanos de inmediato para gestionar el reemplazo o la reparación.",
    },
  ],
  sectionTitle: "Condiciones de cambio y devolución",
  sectionParagraph:
    "El cambio o la devolución aplica cuando el producto se encuentra en su estado original y sin uso. Se aplican condiciones y restricciones según el tipo de producto, por eso te pedimos escribirnos antes de enviar cualquier mueble.",
  featureCards: [
    {
      title: "Estado original y sin uso",
      description: `El producto debe estar en su estado original y sin uso, dentro del plazo de ${MERCHANT_RETURN_DAYS} días.`,
    },
    {
      title: "Productos a medida",
      description:
        "Las condiciones y restricciones dependen del tipo de producto. Si tu mueble es a medida, consúltanos por WhatsApp antes de solicitar un cambio o devolución.",
    },
    {
      title: "Envío de la devolución",
      description: RETURN_SHIPPING_TEXT,
    },
  ],
  stepsTitle: "Cómo solicitar un cambio o devolución",
  steps: [
    {
      title: "Escríbenos",
      description: `Contáctanos por ${RETURN_CONTACT_TEXT} dentro de los ${MERCHANT_RETURN_DAYS} días.`,
    },
    {
      title: "Cuéntanos tu caso",
      description:
        "Indícanos qué producto compraste y si quieres cambiarlo o devolverlo. Revisamos las condiciones según el tipo de producto.",
    },
    {
      title: "Coordinamos la devolución",
      description: RETURN_SHIPPING_TEXT,
    },
  ],
  extraSections: [
    {
      title: "Garantía contra defectos de fabricación",
      paragraphs: [WARRANTY_TEXT],
    },
    {
      title: "Si el producto llega dañado",
      paragraphs: [DAMAGED_ON_ARRIVAL_TEXT],
    },
  ],
  faqItems: [
    {
      question: "¿Cuál es el plazo para cambios y devoluciones?",
      answer: RETURN_WINDOW_TEXT,
    },
    {
      question: "¿Cómo se coordina el envío de la devolución?",
      answer: `${RETURN_SHIPPING_TEXT} Escríbenos por ${RETURN_CONTACT_TEXT}.`,
    },
    {
      question: "¿Puedo cambiar o devolver un mueble a medida?",
      answer:
        "Se aplican condiciones y restricciones según el tipo de producto. Para muebles a medida, escríbenos por WhatsApp y revisamos tu caso.",
    },
    {
      question: "¿Qué garantía tienen los muebles?",
      answer: WARRANTY_TEXT,
    },
    {
      question: "¿Qué pasa si llega dañado?",
      answer: DAMAGED_ON_ARRIVAL_TEXT,
    },
  ],
  ctaTitle: "¿Necesitas un cambio o devolución?",
  ctaParagraph:
    "Escríbenos por WhatsApp con tu consulta y te orientamos sobre el cambio, la devolución o la garantía de tu mueble.",
  ctaBullets: [
    `Cambios y devoluciones en ${MERCHANT_RETURN_DAYS} días.`,
    `Garantía de ${WARRANTY_MONTHS} meses contra defectos de fabricación.`,
    "Atención directa por WhatsApp.",
  ],
  schemaType: "WebPage",
  breadcrumbLabel: "Cambios y devoluciones",
  contactDetails: {
    phone: "+56 9 9549 7838",
    email: "hola@ideamadera.cl",
    address: "Boyén Sector 01, Chillán, Chile",
    instagramHandle: "@ideamadera.cl",
  },
};

export const serviceLandingPaths = [
  peldanosLandingConfig.canonicalPath,
  ...peldanosClusterPaths,
  cubiertasLandingConfig.canonicalPath,
  puertasLandingConfig.canonicalPath,
  mueblesCocinaChillanLandingConfig.canonicalPath,
  mueblesChillanLandingConfig.canonicalPath,
  mueblesAMedidaLandingConfig.canonicalPath,
  quienesSomosLandingConfig.canonicalPath,
  contactoLandingConfig.canonicalPath,
  cambiosDevolucionesLandingConfig.canonicalPath,
] as const;
