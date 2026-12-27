import type { Product } from "@/data/products";
import { isAnalyticsHost } from "@/lib/analytics-host";
import { hasListPrice } from "@/lib/catalog-helpers";
import { ensureGoogleTagManager, pushDataLayerEvent } from "@/lib/gtm";

export const WHATSAPP_PHONE = "56995497838";
export const DEFAULT_SITE_URL = "https://www.ideamadera.cl";

export interface WhatsAppTrackingPayload {
  productTitle: string;
  productId?: string;
  productPrice?: number;
  placement: string;
}

export function formatCLP(price: number) {
  return `$${price.toLocaleString("es-CL")}`;
}

export function getProductPath(product: Pick<Product, "id" | "handle">) {
  return `/products/${product.handle || product.id}`;
}

export function getDefaultOrigin() {
  return process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;
}

export function buildProductWhatsAppMessage(
  product: Pick<
    Product,
    "id" | "handle" | "name" | "price" | "priceNote" | "finish" | "quoteOnly" | "whatsappFields"
  >,
  origin = getDefaultOrigin(),
) {
  const cleanOrigin = origin.replace(/\/$/, "");
  const productPath = getProductPath(product);

  if (!hasListPrice(product)) {
    const extraLines =
      product.whatsappFields && product.whatsappFields.length > 0
        ? product.whatsappFields
        : [
            "Me gustaría cotizar fabricación a medida y consultar despacho según mi comuna.",
          ];

    return [
      "Hola Idea Madera",
      `Me interesa cotizar: ${product.name}`,
      `Link: ${cleanOrigin}${productPath}`,
      "",
      ...extraLines,
    ].join("\n");
  }

  const amount = formatCLP(product.price);
  const priceLine =
    product.priceNote === "desde"
      ? `Precio referencia: desde ${amount}`
      : product.priceNote
        ? `Precio referencia: ${amount} ${product.priceNote}`
        : `Precio referencia: ${amount}`;

  return [
    "Hola Idea Madera",
    `Me interesa cotizar: ${product.name}`,
    priceLine,
    `Link: ${cleanOrigin}${productPath}`,
    "",
    "Cantidad:",
    "Comuna (o retiro en taller):",
    product.finish ? `Terminación (${product.finish.toLowerCase()}):` : "Terminación:",
  ].join("\n");
}

export function buildGeneralWhatsAppMessage(context: string, extraLines: string[] = []) {
  return [
    "Hola Idea Madera",
    `Vengo desde: ${context}`,
    ...extraLines,
    "Me gustaría recibir orientación para cotizar.",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

// SEO-15: la medición de GA4 se hace vía gtag (instalación actual del sitio).
// El precio se envía solo como contexto de producto (reference_value), no como
// ingreso de venta. No se envían datos personales ni el texto del mensaje.
export async function trackWhatsAppClick({
  productTitle,
  productId,
  productPrice,
  placement,
}: WhatsAppTrackingPayload) {
  if (!isAnalyticsHost()) return;

  const win = window as Window & {
    gtag?: (...args: unknown[]) => void;
  };

  const validPrice =
    typeof productPrice === "number" && Number.isFinite(productPrice) && productPrice > 0
      ? productPrice
      : undefined;

  const eventParams = {
    page_path: `${window.location.pathname}${window.location.search}`,
    product_id: productId,
    product_name: productTitle,
    ...(validPrice !== undefined ? { reference_value: validPrice, currency: "CLP" } : {}),
    placement,
  };

  const winWithDataLayer = win as Window & { dataLayer?: unknown[] };
  winWithDataLayer.dataLayer = winWithDataLayer.dataLayer ?? [];
  if (typeof win.gtag !== "function") {
    win.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      winWithDataLayer.dataLayer!.push(arguments);
    };
  }
  win.gtag("event", "whatsapp_click", eventParams);

  // Conversión de Google Ads (GTM-K452JXZZ escucha el evento custom
  // "whatsapp_conversion"). Primero se asegura GTM: si aún no cargó, se carga
  // ahora (una sola vez) y el evento queda encolado detrás de gtm.js; GTM lo
  // procesa al terminar de cargar. La página sigue viva porque WhatsApp abre en
  // otra pestaña/app. Las claves van siempre (undefined si no hay dato) para que
  // el modelo de datos de GTM no arrastre el producto de un clic anterior.
  ensureGoogleTagManager();
  pushDataLayerEvent("whatsapp_conversion", {
    page_path: eventParams.page_path,
    placement,
    product_id: productId,
    product_name: productTitle,
  });

  try {
    await fetch("/api/facebook-whatsapp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_name: "MensajeWhatsApp",
        event_source_url: window.location.href,
        content_name: productTitle,
        content_ids: productId ? [productId] : undefined,
        content_type: "product",
        ...(validPrice !== undefined ? { value: validPrice, currency: "CLP" } : {}),
      }),
    });
  } catch {
    // El enlace de WhatsApp debe funcionar aunque el tracking falle.
  }
}
