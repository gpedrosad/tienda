import { FOUNDING_YEAR_LABEL } from "@/lib/founding";
import { faqAnswerText } from "@/lib/inline-link-text";
import { DEFAULT_SITE_URL } from "@/lib/whatsapp";

export const SITE_NAME = "Idea Madera";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/$/, "");
export const SITE_LOCALE = "es_CL";
export const DEFAULT_OG_IMAGE = "/og-default.jpg";
export const SITE_PHONE = "+56995497838";
export const MERCHANT_RETURN_DAYS = 30;
/** Página pública con la política de cambios y devoluciones. Se usa como merchantReturnLink. */
export const RETURN_POLICY_PATH = "/cambios-y-devoluciones";

/**
 * Identificadores estables de la entidad (QW-3, 2026-12-09). El layout emite la organización completa
 * en todas las páginas; el resto del schema (publisher, provider, author, mainEntity) la referencia
 * con `organizationRef()` en vez de crear una `Organization` nueva sin `@id`.
 */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
/** Perfiles oficiales enlazados desde el footer. */
export const SOCIAL_PROFILES = [
  "https://instagram.com/ideamadera.cl",
  "https://www.facebook.com/ideamadera.cl",
];

export function organizationRef() {
  return { "@id": ORGANIZATION_ID };
}

export function websiteRef() {
  return { "@id": WEBSITE_ID };
}

/**
 * Quién paga el envío de una devolución.
 * - "unconfirmed": no confirmado. El JSON-LD queda igual que antes (más itemCondition y merchantReturnLink) y la página no afirma quién paga.
 * - "free": la devolución no tiene costo para el cliente (returnFees FreeReturn).
 * - "customer_responsibility": el cliente gestiona y paga el envío, sin monto fijo (returnFees ReturnFeesCustomerResponsibility).
 * - "customer_pays": el cliente paga un monto fijo en CLP (ReturnShippingFees + returnShippingFeesAmount). amountClp debe ser un entero mayor o igual a 0.
 */
export type ReturnShippingFeesConfig =
  | { type: "unconfirmed" }
  | { type: "free" }
  | { type: "customer_responsibility" }
  | { type: "customer_pays"; amountClp: number };

// Confirmado por el negocio (2026-11-24): el envío de la devolución lo paga el cliente según cotización, sin monto fijo.
export const RETURN_SHIPPING_FEES: ReturnShippingFeesConfig = { type: "customer_responsibility" };

// PENDIENTE: confirmar con Gonzalo si existe una tarifa de envío fija en CLP para todo Chile.
// Hoy el envío se cotiza por comuna. Mientras sea null no se emite shippingRate.
export const SHIPPING_RATE_CLP: number | null = null;
export const WARRANTY_MONTHS = 2;
export const DEFAULT_PRODUCTION_DAYS = 15;
export const DEFAULT_TRANSIT_DAYS = { min: 3, max: 10 } as const;
/**
 * Días en que el taller procesa pedidos. El sitio publica la fabricación en «días hábiles»
 * (FAQ de la home, ficha, Accordion), así que el schema declara businessDays de lunes a viernes:
 * sin esto Google interpreta handlingTime/transitTime en días corridos.
 */
export const BUSINESS_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;
// Nota (SEO-13): se retiraron las constantes PRODUCT_AGGREGATE_RATING ("4.9"/"200")
// y productReviewSnippets (testimonios genéricos) por no tener procedencia verificable.
// No publicar ratings ni reseñas hasta contar con fuente real y autorización del negocio.

export const HOME_TITLE = "Muebles de Madera en Chillán y Chile | Idea Madera";
export const HOME_DESCRIPTION =
  "Muebles de madera fabricados en Chillán y enviados a todo Chile: mesas, sillas, bancas y piezas a medida con diseño cuidado. Cotiza por WhatsApp.";

export const homeFaqItems = [
  {
    question: "¿Cuánto tarda mi pedido?",
    answer:
      "La fabricación toma 15 días hábiles en total. El despacho se coordina según tu comuna o región y recibirás un número de seguimiento para estar al tanto de la entrega.",
  },
  {
    question: "¿Se puede pagar en cuotas?",
    answer:
      "Sí, ofrecemos diversas opciones de pago, incluyendo la posibilidad de abonar en cuotas mediante tarjetas de crédito y otros métodos de financiamiento.",
  },
  {
    question: "¿Qué garantía tienen los muebles?",
    answer:
      `Nuestros muebles tienen ${WARRANTY_MONTHS} meses de garantía contra defectos de fabricación. Si hay un inconveniente, te ayudamos a resolverlo.`,
  },
  {
    question: "¿Puedo pedir medidas especiales?",
    answer:
      "Claro, realizamos muebles a medida. Comunicate con nuestro equipo para asesorarte y coordinar las especificaciones de tu pedido personalizado.",
  },
  {
    question: "¿Qué pasa si llega dañado?",
    answer:
      "En caso de recibir un mueble dañado, te pedimos que nos contactes de inmediato para gestionar el reemplazo o la reparación, conforme a nuestras políticas de garantía.",
  },
];

export const TITLE_LIMIT = 60;
export const DESCRIPTION_LIMIT = 155;

const BRAND_SUFFIX = ` | ${SITE_NAME}`;

function codePoints(value: string) {
  return [...value].length;
}

function trimAtWord(value: string, budget: number) {
  if (codePoints(value) <= budget) return value.trim();

  let trimmed = [...value].slice(0, budget).join("").trimEnd();
  const space = trimmed.lastIndexOf(" ");
  if (space >= 24) trimmed = trimmed.slice(0, space);

  return trimmed.replace(/[\s|·,;:.\-–—]+$/u, "").trim();
}

/**
 * Title de documento con marca. Si no cabe, quita primero el tramo final
 * después de «|» y no deja una palabra suelta de ese tramo.
 */
export function documentTitle(title: string, limit = TITLE_LIMIT) {
  const cleaned = title
    .replace(new RegExp(`\\s*\\|\\s*${SITE_NAME}\\s*$`, "i"), "")
    .replace(/\s+/g, " ")
    .trim();
  const parts = cleaned.split(/\s+\|\s+/).filter(Boolean);

  const compose = () => `${parts.join(" | ")}${BRAND_SUFFIX}`;
  if (codePoints(compose()) <= limit) return compose();

  while (parts.length > 1 && codePoints(compose()) > limit) {
    const words = parts[parts.length - 1].split(" ");
    if (words.length > 1) {
      words.pop();
      if (words.length === 1) {
        parts.pop();
      } else {
        parts[parts.length - 1] = words.join(" ");
      }
      continue;
    }
    parts.pop();
  }

  if (codePoints(compose()) <= limit) return compose();

  parts[0] = trimAtWord(parts[0], limit - codePoints(BRAND_SUFFIX));
  return compose();
}

/** Title que ya es el texto final. Añade marca si cabe en el límite; si se pasa de 60, aplica la regla con marca. */
export function fitAbsoluteTitle(title: string, limit = TITLE_LIMIT) {
  const cleaned = title.replace(/\s+/g, " ").trim();
  const hasBrand = cleaned.toLowerCase().includes(SITE_NAME.toLowerCase());
  if (codePoints(cleaned) <= limit) {
    if (!hasBrand && codePoints(`${cleaned}${BRAND_SUFFIX}`) <= limit) {
      return `${cleaned}${BRAND_SUFFIX}`;
    }
    return cleaned;
  }
  return documentTitle(cleaned, limit);
}

export function clampMetaDescription(description: string, limit = DESCRIPTION_LIMIT) {
  const cleaned = description.replace(/\s+/g, " ").trim();
  if (codePoints(cleaned) <= limit) return cleaned;

  const trimmed = trimAtWord(cleaned, limit - 1);
  return `${trimmed}…`;
}

export function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildOpenGraphDefaults() {
  return {
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    type: "website" as const,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — muebles de madera en Chile`,
      },
    ],
  };
}

export function buildTwitterDefaults() {
  return {
    card: "summary_large_image" as const,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — muebles de madera en Chile`,
      },
    ],
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon.png"),
      width: 512,
      height: 512,
    },
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description: HOME_DESCRIPTION,
    telephone: SITE_PHONE,
    email: "hola@ideamadera.cl",
    foundingDate: FOUNDING_YEAR_LABEL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Boyén Sector 01",
      addressLocality: "Chillán",
      addressRegion: "Ñuble",
      addressCountry: "CL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -36.6066,
      longitude: -72.1034,
    },
    areaServed: {
      "@type": "Country",
      name: "Chile",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "14:00",
      },
    ],
    sameAs: SOCIAL_PROFILES,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_PHONE,
      contactType: "customer service",
      availableLanguage: ["Spanish", "es"],
      areaServed: "CL",
    },
    priceRange: "$$",
    currenciesAccepted: "CLP",
    paymentAccepted: "Transferencia, Tarjeta de crédito, Tarjeta de débito",
    hasMerchantReturnPolicy: buildMerchantReturnPolicy(),
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: HOME_DESCRIPTION,
    inLanguage: "es-CL",
    publisher: organizationRef(),
  };
}

export function buildFaqPageSchema(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faqAnswerText(item.answer),
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildItemListSchema(
  name: string,
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}

/** Envuelve nodos en un único `@graph` y elimina `@context` repetidos en nodos hijos. */
export function buildSchemaGraph(
  ...nodes: Array<Record<string, unknown> | null | undefined | false>
) {
  const graph = nodes
    .filter((node): node is Record<string, unknown> => Boolean(node))
    .map((node) => {
      if (!("@context" in node)) return node;
      const rest = { ...node };
      delete rest["@context"];
      return rest;
    });

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/**
 * Política de devoluciones (MerchantReturnPolicy) para ofertas y para la organización.
 * Con RETURN_SHIPPING_FEES "unconfirmed" se mantiene returnFees ReturnShippingFees sin monto, igual que antes.
 * No se inventa monto ni se decide quién paga: eso lo define RETURN_SHIPPING_FEES.
 */
export function buildMerchantReturnPolicy(fees: ReturnShippingFeesConfig = RETURN_SHIPPING_FEES) {
  const base = {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "CL",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: MERCHANT_RETURN_DAYS,
    returnMethod: "https://schema.org/ReturnByMail",
    // Texto publicado: solo productos en su estado original y sin uso.
    itemCondition: "https://schema.org/NewCondition",
    merchantReturnLink: absoluteUrl(RETURN_POLICY_PATH),
  };

  switch (fees.type) {
    case "free":
      return { ...base, returnFees: "https://schema.org/FreeReturn" };
    case "customer_responsibility":
      return { ...base, returnFees: "https://schema.org/ReturnFeesCustomerResponsibility" };
    case "customer_pays":
      return {
        ...base,
        returnFees: "https://schema.org/ReturnShippingFees",
        returnShippingFeesAmount: {
          "@type": "MonetaryAmount",
          value: fees.amountClp,
          currency: "CLP",
        },
      };
    case "unconfirmed":
    default:
      // Igual que antes del cambio. Search Console seguirá advirtiendo returnShippingFeesAmount hasta confirmar.
      return { ...base, returnFees: "https://schema.org/ReturnShippingFees" };
  }
}

export function buildShippingDetails(
  productionDays = DEFAULT_PRODUCTION_DAYS,
  shippingRateClp: number | null = SHIPPING_RATE_CLP,
) {
  const hasShippingRate =
    shippingRateClp !== null && Number.isFinite(shippingRateClp) && shippingRateClp >= 0;

  return {
    "@type": "OfferShippingDetails",
    ...(hasShippingRate
      ? {
          shippingRate: {
            "@type": "MonetaryAmount",
            value: shippingRateClp,
            currency: "CLP",
          },
        }
      : {}),
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: "CL",
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      businessDays: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...BUSINESS_DAYS],
      },
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: productionDays,
        maxValue: productionDays,
        unitCode: "DAY",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: DEFAULT_TRANSIT_DAYS.min,
        maxValue: DEFAULT_TRANSIT_DAYS.max,
        unitCode: "DAY",
      },
    },
  };
}

export function buildQuantitativeValue(value: number, unitCode: string) {
  return {
    "@type": "QuantitativeValue",
    value,
    unitCode,
  };
}

export function buildProductOfferSchema(options: {
  name?: string;
  url: string;
  price: number;
  availability: string;
  productionDays?: number;
  priceValidUntil?: string;
  referenceQuantity?: { value: number; unitCode: string };
}) {
  const productionDays = options.productionDays ?? DEFAULT_PRODUCTION_DAYS;
  const priceValidUntil = options.priceValidUntil ?? `${new Date().getUTCFullYear()}-12-31`;

  return {
    "@type": "Offer",
    ...(options.name ? { name: options.name } : {}),
    url: options.url,
    priceCurrency: "CLP",
    price: options.price,
    ...(options.referenceQuantity
      ? {
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: options.price,
            priceCurrency: "CLP",
            referenceQuantity: buildQuantitativeValue(
              options.referenceQuantity.value,
              options.referenceQuantity.unitCode,
            ),
          },
        }
      : {}),
    priceValidUntil,
    availability: options.availability,
    itemCondition: "https://schema.org/NewCondition",
    seller: organizationRef(),
    hasMerchantReturnPolicy: buildMerchantReturnPolicy(),
    shippingDetails: buildShippingDetails(productionDays),
  };
}

