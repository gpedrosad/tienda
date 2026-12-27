/**
 * QuoteProductPage: landing SEO para productos fabricados a medida solo a cotizar (`quoteOnly: true`).
 *
 * - Server Component sin "use client"; la interactividad mínima (galería y CTAs de WhatsApp)
 *   vive en los componentes cliente existentes.
 * - <title>, meta description, canonical y JSON-LD se definen en
 *   `src/app/products/[handle]/page.tsx` y no dependen de este archivo.
 * - Renderiza `{productH1}` literal en <h1> y las FAQs sin alterar para coincidir con FAQPage.
 * - Los textos de `landingByHandle` resumen datos ya publicados en `src/data/products.ts`,
 *   las guías y las landings de servicio. Si cambia un dato allá, hay que actualizarlo acá.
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
  /** Lo entrega la ruta; el hero muestra `valueProp` en su lugar. */
  heroSpecLine?: string;
  shortPitch: string;
  /** Lo entrega la ruta; su contenido está repartido en las secciones de la landing. */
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

interface WorkPhoto {
  src: string;
  alt: string;
  caption: string;
}

interface LandingItem {
  name: string;
  text: string;
}

/** Los textos aceptan enlaces internos con formato `[texto](/ruta)`. */
interface QuoteLanding {
  valueProp: string;
  what: {
    heading: string;
    paragraphs: string[];
    notIncluded?: string;
    photos?: WorkPhoto[];
    /** Proporción del marco según la forma de la pieza. */
    photoAspect?: string;
  };
  uses?: { heading: string; items: LandingItem[]; note?: string };
  woods?: { heading: string; intro: string; items: LandingItem[] };
  measures: { heading: string; intro?: string; rows: { label: string; value: string }[] };
  quote: { heading: string; checklist: string[] };
  shippingHeading: string;
  faqHeading: string;
  linksHeading: string;
}

/* -------------------------------------------------------------------------- */
/* Contenido por landing                                                      */
/* -------------------------------------------------------------------------- */

const SLIDING_DOOR_PHOTO: WorkPhoto = {
  src: "/images/puertas/puerta-corredera-madera-vidrio-interior.webp",
  alt: "Puerta corredera de madera con vidrio instalada en un interior",
  caption: "Puerta corredera interior con vidrio",
};

const DRYING_ITEM: LandingItem = {
  name: "Secado en cámara",
  text: "Ayuda a reducir el movimiento natural de la madera frente a los cambios de humedad.",
};

const LENGA_ITEM: LandingItem = {
  name: "Lenga austral",
  text: "Es más dura y más pesada que el pino.",
};

const PINE_ITEM: LandingItem = {
  name: "Pino premium",
  text: "Es más liviano que la lenga y toma bien el barniz.",
};

const landingByHandle: Record<string, QuoteLanding> = {
  "peldanos-de-madera-a-medida": {
    valueProp:
      "Peldaños de madera a medida para escaleras interiores, de concreto o de hierro. Cortamos cada huella al largo, fondo y espesor que necesitas.",
    what: {
      heading: "Qué son los peldaños de madera a medida",
      paragraphs: [
        "El peldaño, también llamado huella o escalón, es la pieza horizontal donde pisas. Lo fabricamos en madera maciza con las medidas de tu escalera.",
        "Revisa el servicio de [peldaños a medida](/peldanos-a-medida) o mira más opciones en [escaleras de madera](/escaleras-de-madera).",
      ],
      notIncluded:
        "Escalera armada, zancas, estructura metálica, pasamanos ni barandas. El montaje tampoco se asume incluido, salvo que lo confirmemos al cotizar.",
      photos: [
        {
          src: "/images/peldanos/peldanos-escalera-barnizada-vidrio.webp",
          alt: "Escalera de concreto con peldaños de madera barnizada y baranda de vidrio",
          caption: "Peldaños barnizados sobre concreto",
        },
        {
          src: "/images/peldanos/peldanos-flotantes-instalados.webp",
          alt: "Peldaños flotantes de madera instalados sobre estructura metálica",
          caption: "Peldaños flotantes sobre estructura metálica",
        },
      ],
      photoAspect: "aspect-square",
    },
    uses: {
      heading: "Dónde se usan los peldaños de madera",
      items: [
        {
          name: "Escaleras de concreto",
          text: "Huellas para revestir una escalera de hormigón. Mira cómo pedirlas en [peldaños para escalera de concreto](/peldanos-escalera-concreto).",
        },
        {
          name: "Escaleras de hierro",
          text: "Huellas para instalar sobre tu estructura metálica, también como [peldaños flotantes](/peldanos-flotantes).",
        },
        {
          name: "Escaleras interiores",
          text: "Huellas a medida para una escalera nueva o en remodelación.",
        },
      ],
    },
    woods: {
      heading: "Peldaños de lenga austral o pino premium",
      intro:
        "Ambas maderas se secan en cámara para una mayor estabilidad dimensional. La especie se confirma al cotizar según el tránsito de tu escalera. Compara criterios en [cómo elegir madera para peldaños](/guias/elegir-madera-peldanos).",
      items: [LENGA_ITEM, PINE_ITEM],
    },
    measures: {
      heading: "Medidas y terminaciones de los peldaños",
      intro:
        "No trabajamos medidas fijas de stock. Mide más de un peldaño, porque pueden variar en obra. La [guía de medidas de huella y contrahuella](/guias/medidas-peldanos-escalera) explica cómo hacerlo.",
      rows: [
        { label: "Largo", value: "El ancho de tu escalera" },
        { label: "Fondo", value: "La profundidad de la pisada" },
        {
          label: "Espesor",
          value: "Conviene definirlo con quien instalará sobre el concreto o la estructura de hierro",
        },
        {
          label: "Contrahuella",
          value: "Opcional. Se fabrica si la pides al cotizar, con su altura y espesor",
        },
        { label: "Terminación", value: "Natural, oscura, según referencia o sin terminación" },
        {
          label: "Cuidado",
          value:
            "Paño seco o levemente húmedo, sin abrasivos ni amoníaco. El barniz se desgasta con el tránsito, así que revísalo cada cierto tiempo. Más en la [guía de cuidado de muebles de madera](/guias/cuidado-muebles-madera)",
        },
      ],
    },
    quote: {
      heading: "Cómo cotizar peldaños de madera a medida",
      checklist: [
        "Cantidad de huellas y medidas (largo, fondo y espesor)",
        "Si necesitas contrahuellas y su altura",
        "Tipo de escalera (concreto, hierro o interior)",
        "Comuna de despacho o retiro en Chillán, y una foto o plano",
      ],
    },
    shippingHeading: "Despacho de peldaños a tu comuna",
    faqHeading: "Preguntas frecuentes sobre peldaños de madera",
    linksHeading: "Guías y servicios de peldaños de madera",
  },

  "puerta-interior-de-madera": {
    valueProp:
      "Puerta interior de madera a medida para dormitorio, baño, cocina u oficina. Fabricamos la hoja según tu vano y tu diseño de referencia.",
    what: {
      heading: "Qué es una puerta interior de madera a medida",
      paragraphs: [
        "Es una hoja de madera nativa para uso bajo techo, cortada a la medida exacta de tu vano. Puede ser de tablas horizontales, lisa o con paneles, según la foto o el croquis que nos envíes.",
        "Revisa el servicio de [puertas interiores](/puertas-interiores) o todas las líneas de [puertas a medida](/puertas-a-medida).",
      ],
      notIncluded:
        "Marco, bisagras, manilla o tirador, cerradura, vidrio, montante ni instalación. Si los necesitas, indícalo y los confirmamos aparte.",
      photos: [
        SLIDING_DOOR_PHOTO,
        {
          src: "/images/puertas/puerta-doble-madera-con-montante.webp",
          alt: "Puerta doble de madera de tablas horizontales con montante superior, en una entrada",
          caption: "Puerta doble de tablas horizontales, en una entrada",
        },
      ],
      photoAspect: "aspect-[3/4]",
    },
    uses: {
      heading: "Dónde usar una puerta interior de madera",
      items: [
        {
          name: "Dormitorio, pieza u oficina",
          text: "Una hoja sin paños de vidrio da más privacidad visual.",
        },
        {
          name: "Baño y cocina",
          text: "Hay más vapor y humedad que en un dormitorio. Indícalo al cotizar para definir la madera y el acabado.",
        },
        {
          name: "Ambientes que necesitan luz",
          text: "Si quieres paños de vidrio, revisa la [puerta de madera con vidrio](/products/puerta-de-madera-con-vidrio).",
        },
        {
          name: "Entrada principal",
          text: "Esta hoja es solo para interior. Para la fachada, mira [puertas de entrada y exteriores](/puertas-exteriores).",
        },
      ],
    },
    woods: {
      heading: "Puertas interiores de madera nativa",
      intro:
        "Trabajamos madera nativa seca en cámara, con maderas nobles del sur de Chile. No publicamos un listado fijo de especies. Más contexto en [puertas de madera nativa](/puertas-madera-nativa).",
      items: [
        DRYING_ITEM,
        {
          name: "Especie y acabado",
          text: "Se confirman al cotizar, según si la hoja va en dormitorio, oficina, baño o cocina.",
        },
      ],
    },
    measures: {
      heading: "Medidas y terminaciones de la puerta interior",
      intro:
        "No vendemos modelos fijos de stock. En Chile se ven seguido hojas de 70, 75, 80 y 90 × 200 cm, pero tu vano manda. El paso a paso está en la [guía de medidas y madera para puertas](/guias/medidas-y-madera-puertas).",
      rows: [
        {
          label: "Ancho",
          value: "Mide el vano arriba, al medio y abajo, y quédate con la medida menor",
        },
        { label: "Alto", value: "Mide a ambos lados del vano" },
        { label: "Espesor", value: "Indica el del vano o el de la hoja" },
        { label: "Hoja", value: "Simple o doble" },
        { label: "Diseño", value: "Tablas horizontales, lisa o con paneles, según foto o croquis" },
        { label: "Acabado", value: "Se confirma al cotizar según la humedad y el uso de la pieza" },
        {
          label: "Cuidado",
          value:
            "Paño seco o levemente húmedo, sin abrasivos ni amoníaco. En baño y cocina, ventila el ambiente",
        },
      ],
    },
    quote: {
      heading: "Cómo cotizar una puerta interior de madera",
      checklist: [
        "Alto, ancho y espesor del vano o de la hoja",
        "Ambiente donde va (dormitorio, baño, cocina u oficina)",
        "Hoja simple o doble, y si necesitas marco aparte",
        "Comuna de despacho o retiro en Chillán, y foto de referencia",
      ],
    },
    shippingHeading: "Despacho de puertas interiores a tu comuna",
    faqHeading: "Preguntas frecuentes sobre puertas interiores de madera",
    linksHeading: "Guías y servicios de puertas de madera",
  },

  "puerta-de-madera-con-vidrio": {
    valueProp:
      "Puerta de madera con vidrio a medida, para interior o entrada. Fabricamos la hoja según tu vano y la repartición de paños que buscas. El vidrio se confirma aparte.",
    what: {
      heading: "Qué es una puerta de madera con vidrio a medida",
      paragraphs: [
        "Es una hoja abatible de madera nativa con uno o más paños para vidrio. Puede llevar franjas horizontales, un paño amplio, vidrio solo arriba o paños repartidos, según tu foto o croquis.",
        "Revisa el servicio de [puertas de madera con vidrio](/puertas-de-madera-con-vidrio) o todas las líneas de [puertas a medida](/puertas-a-medida).",
      ],
      notIncluded:
        "Vidrio, marco, panel lateral fijo, riel, herrajes ni instalación. Si los necesitas, indícalo y los confirmamos aparte.",
      photos: [
        {
          src: "/images/puertas/puerta-doble-madera-muro-piedra.webp",
          alt: "Puerta doble de madera con franjas horizontales de vidrio, instalada en un muro de piedra",
          caption: "Puerta doble con franjas de vidrio",
        },
        SLIDING_DOOR_PHOTO,
      ],
      photoAspect: "aspect-[3/4]",
    },
    uses: {
      heading: "Dónde usar una puerta de madera con vidrio",
      items: [
        {
          name: "Comedor, cocina, pasillo o escritorio",
          text: "Los paños de vidrio dejan pasar luz de un ambiente a otro.",
        },
        {
          name: "Baño",
          text: "Puedes consultar por vidrio esmerilado. Si prefieres una hoja sin vidrio, mira la [puerta interior de madera](/products/puerta-interior-de-madera).",
        },
        {
          name: "Entrada principal",
          text: "Indícalo al cotizar, porque cambian la madera y el acabado. No prometemos resistencia a la intemperie sin revisar el vano.",
        },
        {
          name: "Hoja corredera",
          text: "También la fabricamos, pero se cotiza aparte porque cambia el sistema de apertura. Revisa [puertas correderas](/puertas-correderas).",
        },
      ],
    },
    woods: {
      heading: "Madera nativa para puertas con vidrio",
      intro:
        "Trabajamos madera nativa seca en cámara, con maderas nobles del sur de Chile. No publicamos un listado fijo de especies. Más contexto en [puertas de madera nativa](/puertas-madera-nativa).",
      items: [
        DRYING_ITEM,
        {
          name: "Especie y acabado",
          text: "Se confirman al cotizar, según si la puerta va en interior o en la entrada.",
        },
      ],
    },
    measures: {
      heading: "Medidas y terminaciones de la puerta con vidrio",
      intro:
        "Cortamos la hoja a la medida de tu vano. Las de 70, 80 y 90 × 200 cm son solo una referencia habitual en Chile. El paso a paso está en la [guía de medidas y madera para puertas](/guias/medidas-y-madera-puertas).",
      rows: [
        {
          label: "Ancho",
          value: "Mide el vano arriba, al medio y abajo, y quédate con la medida menor",
        },
        { label: "Alto", value: "Mide a ambos lados del vano, y anota también el espesor" },
        { label: "Hoja", value: "Simple o doble" },
        { label: "Paños", value: "Franjas horizontales, vidrio arriba, paño amplio o repartido" },
        {
          label: "Vidrio",
          value:
            "No tenemos catálogo fijo de cristales, ni termopanel o templado de stock. Si quieres incluirlo, por ejemplo transparente o esmerilado, lo confirmamos al cotizar",
        },
        { label: "Acabado", value: "Según uso interior o entrada, confirmado al cotizar" },
        {
          label: "Cuidado",
          value:
            "Paño seco o levemente húmedo en la madera y los junquillos. Evita que el limpiavidrios con alcohol o amoníaco escurra sobre la madera",
        },
      ],
    },
    quote: {
      heading: "Cómo cotizar una puerta de madera con vidrio",
      checklist: [
        "Alto, ancho y espesor del vano, y hoja simple o doble",
        "Apertura (abatible o corredera) y uso (interior o entrada)",
        "Si consultas incluir vidrio o marco aparte",
        "Comuna de despacho o retiro en Chillán, y foto de repartición",
      ],
    },
    shippingHeading: "Despacho de puertas a tu comuna",
    faqHeading: "Preguntas frecuentes sobre puertas de madera con vidrio",
    linksHeading: "Guías y servicios de puertas de madera",
  },

  "meson-de-madera-para-quincho": {
    valueProp:
      "Mesón de madera para quincho a medida, en lenga austral o pino premium. Cortamos la cubierta al largo, ancho y espesor de tu espacio.",
    what: {
      heading: "Qué es un mesón de madera para quincho",
      paragraphs: [
        "Es una cubierta o tablero de madera maciza, hecho con tablones encolados y cortado a la medida de tu espacio.",
        "Revisa el servicio completo de [cubiertas a medida](/cubiertas-a-medida).",
      ],
      notIncluded:
        "Quincho armado, muebles inferiores, base de concreto o metal, soportes, parrilla, lavaplatos, taburetes ni instalación.",
    },
    uses: {
      heading: "Dónde usar un mesón de madera a medida",
      items: [
        { name: "Quincho bajo techo", text: "La cubierta se trabaja con barniz o aceite." },
        {
          name: "Quincho al aire libre",
          text: "Necesita sellado para exterior y mantención cada 6 a 12 meses, según la exposición.",
        },
        {
          name: "Barra, isla o cocina",
          text: "Cortamos el mismo tipo de cubierta para tu cocina. Mira también [muebles de cocina en Chillán](/muebles-de-cocina-chillan).",
        },
        { name: "Proyecto comercial", text: "Mesones para restaurantes y salones de eventos." },
      ],
      note: "No prometemos resistencia al calor de la parrilla ni a la intemperie o lluvia.",
    },
    woods: {
      heading: "Mesón de lenga austral o pino premium",
      intro:
        "Ambas maderas se seleccionan y se secan en cámara para una mayor estabilidad dimensional. Cuál conviene se define al cotizar según el uso. Compara en la guía de [madera para mesón de quincho](/guias/madera-para-meson-quincho).",
      items: [LENGA_ITEM, PINE_ITEM],
    },
    measures: {
      heading: "Medidas y terminaciones del mesón",
      intro:
        "No publicamos largos estándar de stock. Como referencia general, en quinchos familiares suelen verse cubiertas de 200 a 250 cm de largo × 60 a 70 cm de ancho, con 3 a 4 cm de espesor.",
      rows: [
        { label: "Largo y ancho", value: "Los exactos de tu quincho, barra o cocina" },
        { label: "Espesor", value: "Si no lo tienes definido, lo revisamos contigo al cotizar" },
        {
          label: "Terminación",
          value: "Barniz, aceite natural o sellado para exterior, según dónde quedará el mesón",
        },
        {
          label: "Cuidado",
          value:
            "Limpia los derrames de inmediato y usa protectores para evitar marcas de calor o humedad. Más en [cuidado de muebles de madera](/guias/cuidado-muebles-madera)",
        },
      ],
    },
    quote: {
      heading: "Cómo cotizar un mesón de madera para quincho",
      checklist: [
        "Largo, ancho y espesor que necesitas",
        "Uso y exposición (bajo techo, medio techo, al aire, barra o cocina)",
        "Preferencia entre lenga austral o pino premium",
        "Comuna de despacho o retiro en Chillán, y foto del espacio o base",
      ],
    },
    shippingHeading: "Despacho del mesón a tu comuna",
    faqHeading: "Preguntas frecuentes sobre mesones de madera para quincho",
    linksHeading: "Guías y servicios de cubiertas de madera",
  },
};

/** Para una futura ficha `quoteOnly` sin landing propia: usa los datos de `products.ts`. */
function buildFallbackLanding(
  product: Product,
  shortPitch: string,
  productDescription: string,
  specRows: { label: string; value: string }[],
): QuoteLanding {
  return {
    valueProp: shortPitch,
    what: { heading: product.name, paragraphs: splitParagraphs(productDescription) },
    measures: { heading: "Medidas y terminaciones", rows: specRows },
    quote: {
      heading: "Cómo cotizar a medida",
      checklist: [
        "Medidas aproximadas (largo, ancho y espesor o alto)",
        "Foto del espacio o de una referencia",
        "Comuna de despacho o retiro en taller en Chillán",
      ],
    },
    shippingHeading: "Despacho a tu comuna",
    faqHeading: "Preguntas frecuentes",
    linksHeading: "Guías y servicios relacionados",
  };
}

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
const containerClass = "mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16";
const splitClass =
  "grid gap-5 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-start lg:gap-14";
const h2Class =
  "font-display text-balance text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-[1.75rem]";
const h3Class = "text-base font-semibold text-ink";
const bodyClass = "text-[15px] leading-relaxed text-ink/85 sm:text-base";

/* -------------------------------------------------------------------------- */
/* Componente principal                                                       */
/* -------------------------------------------------------------------------- */

export default function QuoteProductPage({
  product,
  productH1,
  productDescription,
  shortPitch,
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

  const landing =
    landingByHandle[product.handle ?? productId] ??
    buildFallbackLanding(product, shortPitch, productDescription, specRows);
  const { what, uses, woods, measures, quote } = landing;
  const photos = what.photos ?? [];
  const productionText = buildProductionText(product, productionDays);

  // El producto relacionado va como tarjeta con foto; se quita de la lista para no repetir su enlace.
  const allRelatedLinks = product.relatedLinks ?? [];
  const relatedCards = resolveRelatedProducts(product).map((related) => {
    const path = `/products/${related.handle || related.id}`;
    return {
      related,
      path,
      description:
        allRelatedLinks.find((link) => link.href === path)?.description ??
        "A cotizar, fabricación a medida",
    };
  });
  const cardPaths = new Set(relatedCards.map((card) => card.path));
  const relatedLinks = allRelatedLinks.filter((link) => !cardPaths.has(link.href));
  const categoryServiceHref = getServiceCategoryPath(product.category) ?? "/muebles-a-medida";
  const showCategoryLink = !relatedLinks.some((link) => link.href === categoryServiceHref);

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

              {/* Bloque de decisión: H1, propuesta de valor y una sola acción principal */}
              <div className="min-w-0 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <h1
                  id="product-title"
                  className="font-display text-balance text-[1.625rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-3xl lg:text-[2.25rem]"
                >
                  {productH1}
                </h1>

                <p className="mt-2.5 text-base leading-snug text-ink/85 sm:mt-3 sm:text-lg sm:leading-snug">
                  {landing.valueProp}
                </p>

                <div id="product-hero-cta" className="mt-4 sm:mt-6">
                  <WhatsAppInlineCTA
                    productTitle={product.name}
                    productId={productId}
                    placement="product_hero"
                    label="Cotizar por WhatsApp"
                    fullWidth
                    prefilledMessage={whatsappMessage}
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  Taller en Chillán desde 1993. Despacho a regiones cotizado por comuna o retiro en
                  taller.
                </p>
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
        {/* 2. QUÉ ES Y DÓNDE SE USA                                         */}
        {/* ---------------------------------------------------------------- */}
        <section id="que-es" className="scroll-mt-24 bg-white" aria-labelledby="que-es-title">
          <div className={cx(containerClass, uses && "grid gap-10 lg:grid-cols-2 lg:gap-16")}>
            <div className="min-w-0">
              <h2 id="que-es-title" className={h2Class}>
                {what.heading}
              </h2>
              <div className={cx("mt-4 max-w-[65ch] space-y-3", bodyClass)}>
                {what.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <InlineLinkedText text={paragraph} />
                  </p>
                ))}
                {what.notIncluded ? (
                  <p>
                    <strong className="font-semibold text-ink">No incluye:</strong>{" "}
                    {what.notIncluded}
                  </p>
                ) : null}
              </div>

              {photos.length > 0 ? (
                <div className="mt-6">
                  <ul className="grid grid-cols-2 gap-3 sm:gap-4" role="list">
                    {photos.map((photo) => (
                      <li key={photo.src}>
                        <figure>
                          <div
                            className={cx(
                              "relative overflow-hidden rounded-lg bg-canvas-deep",
                              what.photoAspect ?? "aspect-square",
                            )}
                          >
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              loading="lazy"
                              sizes="(min-width: 1024px) 250px, 50vw"
                              className="object-cover object-top"
                            />
                          </div>
                          <figcaption className="mt-2 text-xs leading-snug text-ink-muted">
                            {photo.caption}
                          </figcaption>
                        </figure>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs leading-snug text-ink-muted">
                    Estas dos fotos son obras del taller.
                  </p>
                </div>
              ) : null}
            </div>

            {uses ? (
              <div id="usos" className="min-w-0 scroll-mt-24">
                <h2 className={h2Class}>{uses.heading}</h2>
                <ul className="mt-4 divide-y divide-line border-y border-line" role="list">
                  {uses.items.map((item) => (
                    <li key={item.name} className="py-4">
                      <h3 className={h3Class}>{item.name}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">
                        <InlineLinkedText text={item.text} />
                      </p>
                    </li>
                  ))}
                </ul>
                {uses.note ? (
                  <p className="mt-4 text-[15px] font-medium leading-relaxed text-ink">
                    {uses.note}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 3. MADERAS, MEDIDAS Y TERMINACIONES                              */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="medidas"
          className="scroll-mt-24 border-y border-line bg-canvas"
          aria-labelledby="medidas-title"
        >
          <div className={cx(containerClass, "space-y-10 sm:space-y-14")}>
            {woods ? (
              <div id="maderas" className="scroll-mt-24">
                <h2 className={h2Class}>{woods.heading}</h2>
                <p className={cx("mt-4 max-w-[65ch]", bodyClass)}>
                  <InlineLinkedText text={woods.intro} />
                </p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-10">
                  {woods.items.map((item) => (
                    <div key={item.name}>
                      <h3 className={h3Class}>{item.name}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className={splitClass}>
              <div className="min-w-0">
                <h2 id="medidas-title" className={h2Class}>
                  {measures.heading}
                </h2>
                {measures.intro ? (
                  <p className={cx("mt-4 max-w-[65ch]", bodyClass)}>
                    <InlineLinkedText text={measures.intro} />
                  </p>
                ) : null}
              </div>
              <dl className="min-w-0 divide-y divide-line border-y border-line text-[15px] leading-relaxed">
                {measures.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[6.75rem_minmax(0,1fr)] gap-3 py-3 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4"
                  >
                    <dt className="font-semibold text-ink">{row.label}</dt>
                    <dd className="text-ink/85">
                      <InlineLinkedText text={row.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 4. CÓMO COTIZAR Y DESPACHO POR COMUNA                            */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="como-cotizar"
          className="scroll-mt-24 bg-white"
          aria-labelledby="como-cotizar-title"
        >
          <div
            className={cx(
              containerClass,
              "grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16",
            )}
          >
            <div className="min-w-0">
              <h2 id="como-cotizar-title" className={h2Class}>
                {quote.heading}
              </h2>
              <p className={cx("mt-4 max-w-[60ch]", bodyClass)}>
                Escríbenos por WhatsApp con tus medidas. Revisamos el proyecto y confirmamos madera,
                terminación, plazo y despacho antes de fabricar.
              </p>

              <h3 className={cx("mt-6", h3Class)}>Qué datos enviar</h3>
              <ul
                className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/85 marker:text-wood"
                role="list"
              >
                {quote.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div id="product-closing-cta" className="mt-6 max-w-md">
                <WhatsAppInlineCTA
                  productTitle={product.name}
                  productId={productId}
                  placement="banner"
                  label="Cotizar por WhatsApp"
                  fullWidth
                  prefilledMessage={whatsappMessage}
                />
              </div>
            </div>

            <div id="despacho" className="min-w-0 scroll-mt-24">
              <h2 className={h2Class}>{landing.shippingHeading}</h2>
              <p className={cx("mt-4 max-w-[60ch]", bodyClass)}>
                Fabricamos en Chillán (Ñuble) y despachamos a regiones de todo Chile. El despacho se
                cotiza según tu comuna y lo paga el comprador. También puedes retirar en el taller.
              </p>
              <dl className="mt-5 space-y-3 text-[15px] leading-relaxed">
                <div>
                  <dt className="font-semibold text-ink">Fabricación</dt>
                  <dd className="text-ink-muted">{productionText}.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Pago</dt>
                  <dd className="text-ink-muted">
                    Tarjeta o transferencia, con el detalle al confirmar la cotización.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 5. PREGUNTAS FRECUENTES Y ENLACES RELACIONADOS                   */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="preguntas"
          className="scroll-mt-24 border-t border-line bg-canvas"
          aria-labelledby="preguntas-title"
        >
          <div className={containerClass}>
            <div className={splitClass}>
              <h2 id="preguntas-title" className={h2Class}>
                {landing.faqHeading}
              </h2>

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

            <div
              id="enlaces"
              className={cx(
                "mt-12 scroll-mt-24 border-t border-line pt-10 sm:mt-16 sm:pt-12",
                splitClass,
              )}
            >
              <div className="min-w-0">
                <h2 className={h2Class}>{landing.linksHeading}</h2>

                {relatedCards.map(({ related, path, description }) => (
                  <Link
                    key={related.id}
                    href={path}
                    className={cx("group mt-5 flex items-center gap-4", focusRing)}
                  >
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-canvas-deep">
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
                      <p className="text-base font-semibold leading-snug text-ink group-hover:text-wood">
                        {related.name}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{description}</p>
                    </div>
                  </Link>
                ))}
              </div>

              <ul className="min-w-0 divide-y divide-line border-y border-line" role="list">
                {relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={cx("group block py-3.5", focusRing)}>
                      <span className="block text-[15px] font-medium text-ink group-hover:text-wood">
                        {link.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-ink-muted">
                        {link.description}
                      </span>
                    </Link>
                  </li>
                ))}
                {showCategoryLink ? (
                  <li>
                    <Link
                      href={categoryServiceHref}
                      className={cx(
                        "flex min-h-11 items-center py-3.5 text-[15px] font-medium text-ink hover:text-wood",
                        focusRing,
                      )}
                    >
                      Servicio de {product.category.toLowerCase()} a medida
                    </Link>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Sticky mobile/desktop: oculto mientras el CTA del hero o el de la sección de cotización estén en pantalla */}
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
