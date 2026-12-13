import { isAnalyticsHost } from "@/lib/analytics-host";

export const GTM_ID = "GTM-K452JXZZ";
const GTM_SCRIPT_ID = "gtm-script";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Devuelve el dataLayer existente (inicializado en el <head> por layout.tsx) o
 * lo crea si faltara. Nunca reemplaza un array existente: GTM procesa los
 * eventos encolados en ese mismo array cuando termina de cargar.
 */
function getDataLayer(): unknown[] {
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

/**
 * Carga GTM una sola vez (idempotente). Lo usan la carga diferida general y los
 * clics de conversión, que lo fuerzan si todavía no se cargó para que el evento
 * no espere al fallback de 8 s. Solo en el host de medición.
 */
export function ensureGoogleTagManager() {
  if (!isAnalyticsHost()) return;
  if (document.getElementById(GTM_SCRIPT_ID)) return;

  getDataLayer().push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

/**
 * Empuja un evento custom de GTM. Tiene que ser un objeto plano: los pushes de
 * gtag() son objetos `arguments` y GTM no los trata como evento custom.
 */
export function pushDataLayerEvent(event: string, params: Record<string, unknown> = {}) {
  getDataLayer().push({ ...params, event });
}
