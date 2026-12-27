import { products } from "@/data/products";
import { buildMerchantFeed, isExcludedFromFeed } from "@/lib/merchant-feed";

// Catálogo estático: se regenera en cada deploy y el CDN lo revalida cada 6 horas.
export const revalidate = 21600;
export const dynamic = "force-static";

export function GET() {
  const eligibleProducts = products.filter((product) => !isExcludedFromFeed(product));
  return new Response(buildMerchantFeed(eligibleProducts), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=21600, stale-while-revalidate=86400",
      // noindex evita que el XML compita en la búsqueda. No impide el fetch de Merchant.
      "X-Robots-Tag": "noindex",
    },
  });
}
