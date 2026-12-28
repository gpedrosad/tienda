import type { Metadata } from "next";
import { faqAnswerText } from "@/lib/inline-link-text";
import {
  absoluteUrl,
  clampMetaDescription,
  DEFAULT_OG_IMAGE,
  fitAbsoluteTitle,
  organizationRef,
  SITE_NAME,
} from "@/lib/seo";
import { peldanosGuidePaths } from "@/lib/peldanos-guides";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export type GuideFaq = { question: string; answer: string };
export type GuideRelatedLink = { href: string; title: string; description: string };

export type GuideConfig = {
  canonicalPath: string;
  pageTitle: string;
  pageDescription: string;
  keywords?: string[];
  eyebrow: string;
  h1: string;
  intro: string;
  /** Foto real ya publicada en el repo. Si está, reemplaza el logo en Open Graph. */
  heroImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  };
  updatedDate?: string;
  /** Fecha ISO de la última edición. El sitemap la prefiere sobre `updatedDate`. */
  updatedAt?: string;
  sections: Array<{
    title: string;
    content: string[];
    bullets?: string[];
    table?: {
      headers: string[];
      rows: string[][];
    };
  }>;
  /** Si está, esa sección (la tabla de respuesta) se renderiza primero. El resto conserva su orden. */
  leadSectionIndex?: number;
  /**
   * Si está, y no hay `leadSectionIndex`, la foto va después de esa sección
   * en el orden original, sin CTA intermedio. Sin este campo, la foto sigue
   * bajo la intro.
   */
  heroImageAfterSection?: number;
  /** Ids del catálogo a mostrar tras el CTA intermedio. Solo entran los que tienen foto. */
  featuredProductIds?: string[];
  faqs?: GuideFaq[];
  relatedLinks?: GuideRelatedLink[];
  ctaTitle?: string;
  ctaParagraph?: string;
  whatsappLines?: string[];
  /** Si está, la guía también publica schema Service (además de Article). */
  serviceName?: string;
  serviceType?: string;
};

export function buildGuideWhatsAppMessage(lines: string[]) {
  return ["Hola Idea Madera", ...lines].join("\n");
}

export function buildGuideWhatsAppHref(lines: string[]) {
  return buildWhatsAppUrl(buildGuideWhatsAppMessage(lines));
}

export function buildGuideMetadata(config: GuideConfig): Metadata {
  const title = fitAbsoluteTitle(config.pageTitle);
  const description = clampMetaDescription(config.pageDescription);
  const shareImage = config.heroImage
    ? {
        url: absoluteUrl(config.heroImage.src),
        width: config.heroImage.width,
        height: config.heroImage.height,
        alt: config.heroImage.alt,
      }
    : {
        url: absoluteUrl(DEFAULT_OG_IMAGE),
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — muebles de madera en Chile`,
      };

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
      type: "article",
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

/** Fechas ISO de la guía: la más antigua como publicación y la más reciente como modificación (la misma que usa el sitemap). */
export function guideDates(config: Pick<GuideConfig, "updatedAt" | "updatedDate">) {
  const dates = [config.updatedAt, config.updatedDate].filter((date): date is string => Boolean(date)).sort();
  return { published: dates[0], modified: dates[dates.length - 1] };
}

/** ISO YYYY-MM-DD → "17 de octubre de 2026", anclado al mediodía UTC para no correr el día en Chile. */
export function formatGuideUpdatedDate(isoDate: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 15));
  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "long",
    timeZone: "America/Santiago",
  }).format(date);
}

export function buildGuideSchemaGraph(config: GuideConfig) {
  const dates = guideDates(config);
  const breadcrumbName = config.h1;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Guías", item: absoluteUrl("/guias") },
        {
          "@type": "ListItem",
          position: 3,
          name: breadcrumbName,
          item: absoluteUrl(config.canonicalPath),
        },
      ],
    },
    {
      "@type": "Article",
      headline: config.h1,
      description: config.pageDescription,
      image: absoluteUrl(config.heroImage?.src ?? DEFAULT_OG_IMAGE),
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": absoluteUrl(config.canonicalPath),
      },
      author: organizationRef(),
      publisher: organizationRef(),
      ...(dates.published ? { datePublished: dates.published } : {}),
      ...(dates.modified ? { dateModified: dates.modified } : {}),
      inLanguage: "es-CL",
    },
  ];

  if (config.faqs && config.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: config.faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: faqAnswerText(item.answer) },
      })),
    });
  }

  if (config.serviceName) {
    graph.unshift({
      "@type": "Service",
      name: config.serviceName,
      serviceType: config.serviceType,
      url: absoluteUrl(config.canonicalPath),
      provider: organizationRef(),
      areaServed: { "@type": "Country", name: "Chile" },
      description: config.pageDescription,
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export const guidePaths = [
  "/guias/cuidado-muebles-madera",
  "/guias/medidas-mesa-comedor",
  "/guias/medidas-mesa-de-centro",
  "/guias/cotizar-muebles-a-medida",
  "/guias/elegir-sillas-madera-comedor",
  "/guias/madera-para-meson-quincho",
  ...peldanosGuidePaths,
] as const;

export const cuidadoMueblesGuideConfig: GuideConfig = {
  canonicalPath: "/guias/cuidado-muebles-madera",
  updatedAt: "2026-11-17",
  pageTitle: "Cómo Cuidar una Mesa y Muebles de Madera | Guía Práctica",
  pageDescription:
    "Cómo cuidar una mesa de madera y tus muebles de madera maciza: limpieza, barniz, manchas y protección. Guía práctica para que duren años.",
  keywords: [
    "cuidado muebles de madera",
    "mantención madera maciza",
    "cómo limpiar muebles de madera",
    "proteger muebles de madera",
    "mantención barniz madera",
  ],
  eyebrow: "Guía práctica",
  h1: "Cómo cuidar y mantener tus muebles de madera maciza",
  intro:
    "Los muebles de madera maciza pueden durar décadas con el cuidado correcto. Esta guía te enseña a limpiar, proteger y mantener tu mesa, silla, banca o mueble de comedor para que conserve su belleza y resistencia con el paso del tiempo.",
  updatedDate: "2026-10-05",
  sections: [
    {
      title: "Limpieza diaria y semanal",
      content: [
        "Para el uso diario, limpia la superficie con un paño seco o levemente húmedo. Evita empapar la madera: el exceso de agua puede mancharla o levantar la veta.",
        "Una vez por semana, usa un paño limpio con una gota de jabón neutro diluido en agua tibia. Pasa el paño, seca inmediatamente con otro paño seco y deja que la pieza termine de secar al aire.",
      ],
      bullets: [
        "Paño seco o levemente húmedo para limpieza diaria",
        "Jabón neutro diluido una vez por semana",
        "Secar siempre después de limpiar con agua",
        "No usar esponjas abrasivas ni productos con amoníaco",
      ],
    },
    {
      title: "Manchas y derrames",
      content: [
        "Si derramas líquido sobre la mesa, límpialo de inmediato con papel absorbente o un paño seco. Cuanto más rápido actúes, menos probabilidad hay de que la madera absorba el líquido y quede una mancha.",
        "Para manchas secas, prueba con un paño húmedo y jabón neutro. Si la mancha persiste, puede que el barniz se haya desgastado en ese punto; en ese caso, considera aplicar un retoque de barniz o consulta con el fabricante.",
      ],
    },
    {
      title: "Protección y barniz",
      content: [
        "El barniz es la capa que protege la madera del agua, las manchas y el desgaste diario. Con el tiempo, el barniz puede desgastarse en las zonas de mayor roce.",
        "Si notas que el agua ya no forma gotas sobre la superficie (sino que se absorbe), es señal de que el barniz está débil. Puedes aplicar una mano nueva de barniz a base de agua para renovar la protección. Si no te sientes cómodo haciéndolo, escríbenos y te orientamos.",
      ],
    },
    {
      title: "Exposición al sol y humedad",
      content: [
        "La madera es un material natural que reacciona al clima. El sol directo puede oscurecerla con el tiempo; la humedad excesiva puede hincharla; el aire muy seco puede contraerla o agrietarla.",
        "Dentro de lo posible, coloca tus muebles lejos de ventanas con sol directo durante todo el día, y mantén una humedad ambiente equilibrada (especialmente en invierno si usas calefacción intensa).",
      ],
    },
    {
      title: "Uso de individuales y protectores",
      content: [
        "Para evitar marcas de platos calientes, vasos con condensación o utensilios que rayan, usa individuales, posavasos y manteles cuando sea necesario.",
        "Estos accesorios simples extienden la vida del barniz y mantienen la superficie impecable por más tiempo.",
      ],
    },
  ],
  faqs: [
    {
      question: "¿Cada cuánto debo aplicar barniz a mis muebles de madera?",
      answer:
        "Depende del uso. Para una mesa de comedor de uso diario, revisar el barniz cada 1-2 años. Si el agua se absorbe en lugar de formar gotas, es momento de renovar la capa protectora.",
    },
    {
      question: "¿Puedo usar productos de limpieza multiuso en madera?",
      answer:
        "No se recomienda. Muchos limpiadores contienen alcohol o amoníaco que pueden dañar el barniz. Usa jabón neutro diluido y seca bien.",
    },
    {
      question: "¿Qué hago si mi mesa de madera se raya?",
      answer:
        "Rayas superficiales se pueden disimular con retoque de barniz o cera para madera. Si la raya es profunda, consulta con el fabricante para una reparación adecuada.",
    },
    {
      question: "¿Los muebles de madera maciza se pueden usar en exterior?",
      answer:
        "Solo si fueron fabricados y tratados para intemperie. La madera de interior expuesta a lluvia y sol directo se deteriora rápido. Consulta al fabricante antes de ubicar un mueble afuera.",
    },
  ],
  relatedLinks: [
    {
      href: "/collections/mesas",
      title: "Mesas de madera",
      description: "Explora mesas de comedor y living con barniz de fábrica listo para usar.",
    },
    {
      href: "/muebles-a-medida",
      title: "Muebles a medida",
      description: "Cotiza muebles con terminación y protección según tu proyecto.",
    },
    {
      href: "/contacto",
      title: "Contacto",
      description: "Consulta por mantención o barnizado de tus muebles de madera.",
    },
  ],
  ctaTitle: "¿Tienes dudas sobre el cuidado de tus muebles?",
  ctaParagraph:
    "Escríbenos por WhatsApp y te orientamos con productos, terminaciones o mantención de tus muebles de madera.",
  whatsappLines: [
    "Vengo desde la guía de cuidado de muebles de madera.",
    "Tengo una consulta sobre mantención o protección de mis muebles.",
  ],
};

export const medidasMesaGuideConfig: GuideConfig = {
  canonicalPath: "/guias/medidas-mesa-comedor",
  updatedAt: "2026-12-28",
  pageTitle: "Medidas y Altura de Mesa de Comedor: Cómo Elegir",
  pageDescription:
    "Mide tu comedor, cuenta cuántas personas se sientan y elige largo, ancho y altura de la mesa sin bloquear el paso. ¿Otra medida? Cotiza por WhatsApp.",
  keywords: [
    "medidas mesa comedor",
    "tamaño mesa comedor",
    "mesa comedor 4 personas",
    "mesa comedor 6 personas",
    "mesa comedor 8 personas",
    "cuánto mide una mesa de comedor",
    "altura mesa comedor",
    "altura de mesa de comedor",
  ],
  eyebrow: "Guía práctica",
  h1: "Cuánto mide una mesa de comedor: altura y tamaño según personas",
  intro:
    "La altura estándar de una mesa de comedor es 75 cm desde el piso hasta la superficie. Una superficie de 85 cm de alto corresponde a una barra o un mesón alto, no a un comedor: con un asiento de 45-48 cm queda alta para comer. El largo, el ancho y la circulación se calculan más abajo, según cuántas personas se sientan.",
  updatedDate: "2026-12-11",
  leadSectionIndex: 1,
  featuredProductIds: ["mesa-nordica", "mesa-comedor-niza", "mesa-comedor-cantabria"],
  sections: [
    {
      title: "Espacio mínimo por persona",
      content: [
        "Cada comensal necesita al menos 60 cm de ancho y 40 cm de fondo para sentarse y usar cubiertos sin chocar con el vecino. Este es el mínimo funcional; 70 cm de ancho por persona es más cómodo para cenas largas o con varios platos.",
        "En mesas rectangulares, suma 60-70 cm por persona en el largo. En mesas redondas, el diámetro define cuántos caben sin apreturas.",
      ],
    },
    {
      title: "Tabla de referencia: medidas según cantidad de personas",
      content: [
        "Usa esta tabla como guía inicial para elegir el tamaño de tu mesa de comedor según cuántas personas comen habitualmente:",
      ],
      bullets: [
        "Mesas con foto y precio: [colección de mesas](/collections/mesas).",
        "Si la tabla no alcanza, cotiza el largo o el diámetro en [mesas de comedor a medida](/mesas-de-comedor-a-medida).",
      ],
      table: {
        headers: ["Personas", "Mesa rectangular (largo × ancho)", "Mesa redonda (diámetro)"],
        rows: [
          ["2-4", "120 × 80 cm", "Ø 90-100 cm"],
          ["4-6", "160 × 90 cm", "Ø 120 cm"],
          ["6-8", "200 × 100 cm", "Ø 140 cm"],
          ["8-10", "240 × 100 cm", "Ø 160 cm"],
          ["10-12", "300 × 100 cm", "Ø 180 cm"],
        ],
      },
    },
    {
      title: "Altura estándar de mesa de comedor y sillas",
      content: [
        "La altura estándar de una mesa de comedor es 75 cm desde el piso hasta la superficie de la mesa. Esta altura permite sentarse cómodamente con las piernas en ángulo de 90° y los pies apoyados en el suelo.",
        "Una superficie de 85 cm de alto no es la de un comedor: es altura de barra o de mesón alto. Con un asiento de 45-48 cm, esa altura deja la mesa alta para comer. Más abajo, 180 × 85 cm es un ejemplo de largo por ancho para un comedor estrecho, no una altura.",
        "La altura del asiento de las sillas debe ser de 45-48 cm, dejando una distancia de 27-30 cm entre el asiento y la superficie de la mesa. Esta separación da espacio suficiente para las piernas sin que las rodillas choquen con la estructura. Para elegir el modelo, mira la [guía de sillas de comedor](/guias/elegir-sillas-madera-comedor).",
        "Si tus sillas actuales tienen el asiento más bajo (por ejemplo, 42-44 cm), sentirás que la mesa queda alta. Si las sillas son muy altas (más de 50 cm), tendrás que agacharte para comer. Por eso es importante verificar la altura del asiento de las sillas antes de comprar una mesa, o viceversa.",
        "Para mesas de 10 personas o más (240-300 cm de largo), considera el ancho de 100 cm para dar mayor comodidad y permitir que los comensales en los extremos tengan suficiente espacio para los codos.",
        "Si tienes dudas sobre si tus sillas actuales son compatibles con una mesa de 75 cm, mide la altura del asiento de la silla. Si está entre 45 y 48 cm, funcionará bien. Si la diferencia es mayor a 30 cm (por ejemplo, silla de 40 cm con mesa de 75 cm), sentirás incomodidad al comer.",
      ],
    },
    {
      title: "Circulación alrededor de la mesa",
      content: [
        "Además del tamaño de la mesa, necesitas espacio para que las personas se sienten y se levanten sin golpear la pared o los muebles.",
        "Deja al menos 80 cm libres entre el borde de la mesa y la pared o mueble más cercano. Si el pasillo es de circulación frecuente (por ejemplo, entre comedor y cocina), considera 100-120 cm para mayor comodidad.",
      ],
    },
    {
      title: "Mesas redondas vs. rectangulares",
      content: [
        "Las mesas redondas favorecen la conversación y optimizan el espacio visual, pero ocupan un diámetro fijo. Son ideales para comedores cuadrados o integrados donde quieres que todos se vean.",
        "Las mesas rectangulares son más versátiles para espacios alargados y permiten agregar más comensales en los extremos cuando recibes visitas.",
      ],
    },
    {
      title: "Mesas a medida para espacios únicos",
      content: [
        "Si tu comedor tiene medidas especiales, una mesa a medida puede aprovechar mejor el espacio. Envíanos las medidas del comedor (largo, ancho y ubicación de puertas) y te proponemos un tamaño óptimo.",
        "También podemos fabricar mesas más largas o más angostas según tu necesidad: por ejemplo, 180 × 85 cm para un comedor estrecho, o 220 × 100 cm si recibes seguido.",
        "Las medidas de la mesa de centro o mesa ratona están en otra guía: [medidas de la mesa de centro](/guias/medidas-mesa-de-centro).",
      ],
    },
  ],
  faqs: [
    {
      question: "¿Cuánto mide una mesa de comedor?",
      answer:
        "Depende de cuántas personas comen. Para 4-6 personas: mesa de 160×90 cm. Para 6-8 personas: 200×100 cm. Para 8-10 personas: 240×100 cm. La altura estándar es 75 cm en todas las mesas de comedor.",
    },
    {
      question: "¿Qué altura tiene una mesa de comedor?",
      answer:
        "La altura estándar de una mesa de comedor es 75 cm desde el piso hasta la superficie. Las sillas deben tener asientos de 45-48 cm de altura, dejando 27-30 cm de espacio entre el asiento y la mesa para las piernas.",
    },
    {
      question: "¿85 cm es la altura de una mesa de comedor?",
      answer:
        "No. La altura estándar de una mesa de comedor es 75 cm desde el piso hasta la superficie. Una superficie de 85 cm de alto es altura de barra o de mesón alto, no de comedor. Con un asiento de 45-48 cm, esa altura deja la mesa alta para comer. En esta guía, 180 × 85 cm es un ejemplo de largo por ancho, no de altura.",
    },
    {
      question: "¿Qué medidas tiene un comedor para 10 personas?",
      answer:
        "Una mesa rectangular para 10 personas mide 240-300 cm de largo × 100 cm de ancho. Una mesa redonda para 10 necesita 160-180 cm de diámetro. Además, deja 80-100 cm libres alrededor de la mesa para circulación.",
    },
    {
      question: "¿Cuánto debe medir una mesa para 6 personas?",
      answer:
        "Para 6 personas cómodas, una mesa rectangular de 160 × 90 cm o una mesa redonda de Ø 120 cm son medidas estándar. Si el espacio lo permite, 180 × 90 cm da aún más comodidad.",
    },
    {
      question: "¿Cómo saber si mis sillas son de la altura correcta para mi mesa?",
      answer:
        "Mide la altura del asiento de la silla y la altura de la mesa. La separación ideal es 27-30 cm. Por ejemplo, si tu mesa mide 75 cm, las sillas deberían tener el asiento a 45-48 cm del piso.",
    },
    {
      question: "¿Una mesa redonda o rectangular ocupa más espacio?",
      answer:
        "Depende del comedor. Una mesa redonda de Ø 120 cm necesita al menos 280 × 280 cm de comedor libre (120 cm de mesa + 80 cm de circulación por lado). Una rectangular de 160 × 90 puede caber en un comedor de 320 × 250 cm. Mide tu espacio antes de decidir.",
    },
    {
      question: "¿Puedo pedir una mesa de comedor con medidas personalizadas?",
      answer:
        "Sí. Cotiza por WhatsApp con el largo, ancho y cantidad de personas. Te orientamos en el formato y la madera según tu proyecto.",
    },
    {
      question: "¿Qué pasa si mi comedor es muy pequeño?",
      answer:
        "Considera una mesa de 120 × 80 cm para 4 personas, o una mesa extensible que se agranda cuando recibes visitas. También puedes consultar por una mesa ratona alta para usar con bancos en lugar de sillas tradicionales.",
    },
  ],
  relatedLinks: [
    {
      href: "/mesas-de-comedor",
      title: "Mesas de comedor de madera",
      description: "Explora mesas de comedor en distintos tamaños y formatos.",
    },
    {
      href: "/mesas-de-comedor-a-medida",
      title: "Mesa de comedor a medida",
      description: "Si la tabla no alcanza, cotiza el largo o el diámetro.",
    },
    {
      href: "/collections/sillas",
      title: "Sillas de madera para comedor",
      description: "Sillas de madera maciza fabricadas en Chillán.",
    },
    {
      href: "/comedores-nordicos",
      title: "Comedores nórdicos",
      description: "Conjuntos de mesa + sillas con medidas balanceadas.",
    },
    {
      href: "/guias/elegir-sillas-madera-comedor",
      title: "Guía de sillas de comedor",
      description: "Altura ideal, cuántas sillas según tu mesa y cómo elegirlas.",
    },
  ],
  ctaTitle: "¿No sabes qué medida de mesa elegir?",
  ctaParagraph:
    "Envíanos las medidas de tu comedor por WhatsApp y te recomendamos el tamaño ideal de mesa según la cantidad de personas y el espacio disponible.",
  whatsappLines: [
    "Vengo desde la guía de medidas de mesa de comedor.",
    "Quiero ayuda para elegir el tamaño correcto de mi mesa.",
    "Puedo enviar las medidas del comedor y cuántas personas somos.",
  ],
};

export const cotizarMueblesGuideConfig: GuideConfig = {
  canonicalPath: "/guias/cotizar-muebles-a-medida",
  updatedAt: "2026-11-15",
  pageTitle: "Cotizar Muebles a Medida: Qué Datos Enviar | Idea Madera",
  pageDescription:
    "Guía para cotizar muebles a medida por WhatsApp: qué información enviar y cómo describir tu proyecto para recibir una propuesta clara en pocas horas.",
  keywords: [
    "cotizar muebles a medida",
    "cómo pedir muebles a medida",
    "cotización muebles madera",
    "pedir presupuesto muebles",
    "muebles personalizados chile",
  ],
  eyebrow: "Guía práctica",
  h1: "Cómo cotizar un mueble a medida por WhatsApp",
  intro:
    "Cotizar un mueble a medida es más fácil de lo que parece. Con la información correcta, podemos darte una propuesta clara en pocas horas. Esta guía te explica qué datos enviar para que tu cotización sea precisa y rápida.",
  updatedDate: "2026-10-05",
  sections: [
    {
      title: "Qué información necesitamos",
      content: [
        "Para cotizar un mueble a medida con precisión, nos ayuda muchísimo recibir estos datos desde el primer mensaje:",
      ],
      bullets: [
        "Tipo de pieza: mesa, cubierta, puerta, peldaño, mueble de cocina, etc.",
        "Medidas: largo, ancho, alto, espesor o diámetro según aplique (en centímetros)",
        "Uso: interior, exterior, comedor, quincho, barra, etc.",
        "Comuna de entrega (para calcular despacho)",
        "Fotos o croquis: si tienes una referencia visual, ayuda a entender el estilo",
      ],
    },
    {
      title: "Cómo describir tu proyecto",
      content: [
        "No necesitas ser técnico. Escribe de forma natural: por ejemplo, 'Quiero una cubierta para el mesón del quincho, 250 cm de largo × 70 cm de ancho, va bajo techo'. Eso nos da contexto para recomendar madera y acabado.",
        "Si no tienes todas las medidas exactas, no te preocupes: con medidas aproximadas y fotos del espacio podemos orientarte antes de que confirmes.",
      ],
    },
    {
      title: "Qué esperar en la respuesta",
      content: [
        "Respondemos en horario hábil, usualmente en pocas horas. La respuesta incluye:",
      ],
      bullets: [
        "Confirmación de si es factible fabricar lo que pides",
        "Opciones de madera y terminación según el uso",
        "Precio referencial (puede variar según ajustes finales)",
        "Plazo de fabricación estimado",
        "Costo o modalidad de despacho a tu comuna",
      ],
    },
    {
      title: "Ajustes y cambios antes de fabricar",
      content: [
        "Si después de la primera cotización quieres ajustar medidas, terminación o cantidad, no hay problema. Confirmamos los cambios y actualizamos la cotización antes de que pagues.",
        "El objetivo es que tengas claridad total de lo que vas a recibir: medidas, material, color, plazo y despacho.",
      ],
    },
    {
      title: "Pago y fabricación",
      content: [
        "Una vez que confirmas, coordinamos el pago (transferencia o tarjeta según el caso). Después iniciamos la fabricación con el plazo acordado.",
        "Te mantenemos al tanto del avance y te avisamos cuando la pieza esté lista para despachar o retirar.",
      ],
    },
  ],
  faqs: [
    {
      question: "¿Cuánto demora una cotización?",
      answer:
        "Respondemos en horario hábil, usualmente en pocas horas. Si el proyecto es complejo, puede tomar un día revisar opciones y confirmar factibilidad.",
    },
    {
      question: "¿Puedo pedir cambios después de cotizar?",
      answer:
        "Sí. Antes de pagar, puedes ajustar medidas, terminación o cantidad. Actualizamos la cotización y te confirmamos el nuevo precio y plazo.",
    },
    {
      question: "¿Qué pasa si no tengo las medidas exactas?",
      answer:
        "No hay problema. Con medidas aproximadas y fotos del espacio podemos darte una cotización inicial. Luego confirmas las medidas finales antes de fabricar.",
    },
    {
      question: "¿Hacen muebles para proyectos comerciales?",
      answer:
        "Sí. Atendemos particulares, arquitectos, diseñadores y empresas. Si necesitas varias piezas iguales o un proyecto grande, coméntalo al cotizar para ajustar plazos.",
    },
  ],
  relatedLinks: [
    {
      href: "/muebles-a-medida",
      title: "Muebles a medida",
      description: "Descubre qué piezas fabricamos a medida y sus características.",
    },
    {
      href: "/cubiertas-a-medida",
      title: "Cubiertas a medida",
      description: "Cotiza mesones, tablones y cubiertas de madera según tu proyecto.",
    },
    {
      href: "/contacto",
      title: "Contacto",
      description: "Escríbenos por WhatsApp o correo para cotizar.",
    },
  ],
  ctaTitle: "¿Listo para cotizar tu mueble a medida?",
  ctaParagraph:
    "Escríbenos por WhatsApp con las medidas, el uso y tu comuna. Te respondemos con una propuesta clara y completa.",
  whatsappLines: [
    "Vengo desde la guía de cómo cotizar muebles a medida.",
    "Quiero cotizar un proyecto personalizado en madera.",
    "Puedo enviar tipo de pieza, medidas, uso, comuna y fotos de referencia.",
  ],
};

export const elegirSillasGuideConfig: GuideConfig = {
  canonicalPath: "/guias/elegir-sillas-madera-comedor",
  updatedAt: "2026-12-16",
  pageTitle: "Medidas de Sillas de Comedor de Madera y Cuántas Poner",
  pageDescription:
    "Cuánto mide una silla de comedor: asiento de 45-48 cm y cuántas sillas caben según el largo de la mesa. Revisa la colección o cotiza por WhatsApp.",
  keywords: [
    "sillas de madera para comedor",
    "cómo elegir sillas de comedor",
    "altura silla comedor",
    "cuantas sillas por mesa",
    "sillas de madera chile",
    "sillas comedor medidas",
  ],
  eyebrow: "Guía práctica",
  h1: "Cómo elegir sillas de madera para el comedor",
  intro:
    "Las sillas de comedor son piezas que usas a diario: elegir la altura, el ancho y la cantidad correcta hace la diferencia entre comer cómodo o incómodo. Esta guía te ayuda a decidir qué sillas de madera necesitas según tu mesa, tu espacio y tus hábitos de uso.",
  updatedDate: "2026-10-15",
  sections: [
    {
      title: "Medidas de una silla de comedor de madera: altura de asiento y mesa",
      content: [
        "La [altura estándar de una mesa de comedor](/guias/medidas-mesa-comedor) es 75 cm desde el piso hasta la superficie. Para que las piernas queden en ángulo de 90° y los pies apoyen bien, el asiento de la silla debe estar entre 45 y 48 cm de alto.",
        "La distancia entre el asiento y la superficie de la mesa debe ser de 27-30 cm. Eso da espacio para las piernas sin que las rodillas choquen con la estructura de la mesa.",
        "Si tu mesa tiene una altura distinta (por ejemplo, mesa baja tipo ratona o mesa alta de barra), ajusta la altura del asiento restando 27-30 cm a la altura de la mesa.",
        "Estas cifras son una referencia ergonómica general, no la ficha de un modelo. La Silla Milán Lenga es de comedor, en lenga, y la Silla Kentucky es de descanso reclinada, no de comedor. Ninguna de las dos publica alto de asiento, ancho ni profundidad.",
      ],
    },
    {
      title: "Ancho y profundidad de asiento",
      content: [
        "Cada silla debe tener al menos 45 cm de ancho de asiento para que una persona adulta se siente cómoda. Si el asiento es más ancho (50-55 cm), mejor aún.",
        "La profundidad del asiento (de adelante hacia atrás) debe ser de 40-45 cm. Esto permite apoyar la espalda sin que el borde del asiento presione la parte trasera de las rodillas.",
      ],
    },
    {
      title: "Medidas de una silla de comedor: resumen en una tabla",
      content: [
        "Si buscas cuánto mide una silla de comedor, aquí tienes las medidas de esta guía en un solo lugar. Son referencias ergonómicas generales para comer cómodo frente a la mesa, no la ficha de un modelo concreto. Esta guía no da una cifra para el respaldo, porque cambia según el diseño de cada silla. Si todavía no defines la mesa, revisa la [guía de medidas de mesa de comedor](/guias/medidas-mesa-comedor).",
      ],
      table: {
        headers: ["Medida", "Referencia práctica"],
        rows: [
          ["Altura de asiento", "45-48 cm desde el piso"],
          ["Distancia entre asiento y cubierta de la mesa", "27-30 cm"],
          ["Altura de mesa de referencia", "75 cm"],
          ["Ancho de asiento", "Mínimo 45 cm; 50-55 cm queda más holgado"],
          ["Profundidad de asiento", "40-45 cm"],
          ["Ancho por comensal en la mesa", "60 cm; 70 cm es más cómodo"],
        ],
      },
    },
    {
      title: "Cómo medir una silla que ya tienes",
      content: [
        "Si quieres comparar tus sillas actuales con una mesa nueva, o pedir sillas a juego con las que ya tienes, mide con huincha sobre un piso plano y anota cada dato en centímetros. Así puedes contrastarlo con la tabla de arriba.",
      ],
      bullets: [
        "Altura de asiento: desde el piso hasta la parte más alta del asiento. Si tiene cojín, mide con el cojín puesto y sin nadie sentado.",
        "Ancho del asiento: de lado a lado, en la parte más ancha.",
        "Fondo del asiento: desde el borde delantero hasta donde empieza el respaldo.",
        "Altura de tu mesa: desde el piso hasta la superficie de la cubierta. Si a esa altura le restas la del asiento, sabes si queda la distancia de referencia entre asiento y cubierta.",
        "Fotos: la silla de frente y de lado, y la mesa completa, para ver estilo y terminación.",
        "Con esas medidas y fotos, escríbenos por WhatsApp para cotizar sillas a juego de la [colección de sillas](/collections/sillas) o un comedor completo.",
      ],
    },
    {
      title: "Cuántas sillas necesitas según el tamaño de la mesa",
      content: [
        "Cada comensal necesita al menos 60 cm de ancho en el borde de la mesa para usar cubiertos y platos sin chocar con el vecino. Si quieres más comodidad, deja 70 cm por persona.",
        "Cuando ya tienes el largo, puedes ver sillas de madera para comedor en la [colección de sillas](/collections/sillas). La [Silla Milán Lenga](/products/silla-milan-lenga) es un modelo liviano en lenga.",
      ],
      bullets: [
        "Mesa de 120×80 cm: 4 sillas (2 por lado largo)",
        "Mesa de 160×90 cm: 4-6 sillas (2-3 por lado largo)",
        "Mesa de 200×100 cm: 6-8 sillas (3-4 por lado largo)",
        "Mesa de 240×100 cm: 8-10 sillas (4-5 por lado largo)",
      ],
      table: {
        headers: ["Largo de mesa", "Sillas recomendadas"],
        rows: [
          ["120 cm", "4 sillas"],
          ["160 cm", "4-6 sillas"],
          ["200 cm", "6-8 sillas"],
          ["240 cm", "8-10 sillas"],
        ],
      },
    },
    {
      title: "Tipos de madera para sillas de comedor",
      content: [
        "Las sillas de madera maciza son más duraderas que las de aglomerado o MDF. La madera sólida soporta el uso diario, el peso de las personas y los roces sin astillarse ni descascararse.",
        "Maderas comunes en Chile para sillas de comedor: pino (más liviano, económico, se barniza bien), lenga o roble (más duros, más pesados, más resistentes a golpes). La elección depende del presupuesto y el estilo que buscas.",
        "Las sillas con terminación barnizada son más fáciles de mantener: se limpian con paño húmedo y resisten mejor las manchas. Si prefieres madera sin barniz, necesitarás aceitar o encerar regularmente.",
      ],
    },
    {
      title: "Mantención de sillas de madera",
      content: [
        "Limpia las sillas con un paño levemente húmedo después de las comidas, especialmente si hay derrames. No uses productos abrasivos ni amoníaco: dañan el barniz.",
        "Revisa tornillos y ensambles cada 6 meses. El uso diario puede aflojarlos. Ajusta con destornillador si notas que alguna pata o respaldo se mueve.",
        "Si el barniz se desgasta en las zonas de mayor roce (asiento, respaldo), aplica una mano nueva de barniz al agua para renovar la protección. Si no te sientes cómodo haciéndolo, escríbenos y te orientamos.",
      ],
    },
  ],
  faqs: [
    {
      question: "¿Qué altura debe tener una silla de comedor?",
      answer:
        "La altura de asiento estándar es 45-48 cm desde el piso, compatible con mesas de 75 cm de alto. Esto permite sentarse con las piernas en ángulo de 90° y los pies apoyados.",
    },
    {
      question: "¿Qué ancho de asiento conviene en una silla de comedor?",
      answer:
        "Al menos 45 cm de ancho de asiento para un adulto. Si llega a 50-55 cm, queda más holgado. La profundidad recomendada es de 40 a 45 cm, para apoyar la espalda sin que el borde presione las rodillas.",
    },
    {
      question: "¿Cuántas sillas necesito para una mesa de 160 cm?",
      answer:
        "Para una mesa de 160 cm caben 4-6 sillas: 2-3 por cada lado largo. Si quieres más comodidad, usa 4 sillas (60-70 cm por persona); si recibes seguido, usa 6 sillas (más apretadas).",
    },
    {
      question: "¿Las sillas de madera maciza son más cómodas que las de MDF?",
      answer:
        "No necesariamente más cómodas, pero sí más duraderas. La comodidad depende del diseño del asiento y el respaldo. La madera maciza soporta mejor el uso diario sin deformarse.",
    },
    {
      question: "¿Puedo mezclar sillas de distinto modelo en el comedor?",
      answer:
        "Sí, es una tendencia actual. Puedes usar un modelo distinto en las cabeceras o mezclar 2-3 estilos coordinados. Lo importante es que las alturas de asiento sean similares para que todos coman cómodos.",
    },
    {
      question: "¿Cómo sé si las sillas que tengo son muy bajas o muy altas?",
      answer:
        "Siéntate en la silla frente a la mesa. Tus piernas deben quedar en ángulo de 90°, con los pies apoyados en el piso y sin que las rodillas choquen con la estructura de la mesa. Si tus rodillas quedan más altas que tus caderas, la silla es muy baja; si tus pies cuelgan, es muy alta.",
    },
    {
      question: "¿Cuánto mide una silla de comedor?",
      answer:
        "Como referencia práctica, el asiento va a 45-48 cm del piso para una mesa de 75 cm, y deja 27-30 cm entre el asiento y la cubierta. El ancho de asiento parte en 45 cm (50-55 cm queda más holgado) y la profundidad va de 40 a 45 cm. En la mesa, considera 60 cm por comensal, o 70 cm si quieres más comodidad. Son referencias generales, no la ficha de un modelo.",
    },
    {
      question: "¿Cómo mido una silla para saber si sirve con mi mesa?",
      answer:
        "Mide la altura de asiento desde el piso hasta la parte más alta del asiento, y la altura de tu mesa desde el piso hasta la cubierta. Resta una a la otra: si la diferencia queda entre 27 y 30 cm, la silla calza con esa mesa. Mide también el ancho y el fondo del asiento para compararlos con las referencias de esta guía.",
    },
    {
      question: "¿Qué datos envío para cotizar sillas o un comedor?",
      answer:
        "Escríbenos por WhatsApp con las medidas de tu mesa (largo, ancho y alto), cuántas personas comen habitualmente, fotos de referencia de lo que te gusta o de tus sillas actuales, y tu comuna. Con eso te orientamos sobre el modelo y la cantidad de sillas.",
    },
  ],
  relatedLinks: [
    {
      href: "/collections/sillas",
      title: "Sillas de madera",
      description: "Explora modelos de sillas de comedor con foto y precio.",
    },
    {
      href: "/products/silla-milan-lenga",
      title: "Silla Milán Lenga",
      description: "Silla liviana de lenga para comedor diario.",
    },
    {
      href: "/comedores-nordicos",
      title: "Comedores nórdicos",
      description: "Conjuntos de mesa + sillas con diseño coordinado.",
    },
    {
      href: "/guias/medidas-mesa-comedor",
      title: "Guía de medidas de mesa",
      description: "Cómo elegir el tamaño de mesa según cantidad de personas.",
    },
    {
      href: "/collections/mesas",
      title: "Mesas de madera",
      description: "Mesas de comedor para coordinar con tus sillas.",
    },
  ],
  ctaTitle: "¿No sabes qué sillas elegir para tu comedor?",
  ctaParagraph:
    "Escríbenos por WhatsApp con el tamaño de tu mesa, cuántas personas comen y tu presupuesto. Te recomendamos el modelo y la cantidad ideal.",
  whatsappLines: [
    "Vengo desde la guía de cómo elegir sillas de madera para el comedor.",
    "Quiero ayuda para elegir sillas según mi mesa.",
    "Puedo enviar medidas de la mesa, cantidad de personas y presupuesto.",
  ],
};
