import { buildMerchantFeed } from "@/lib/merchant-feed";

// Se genera en el build: el feed cambia solo cuando cambia el catálogo (cada deploy).
export const dynamic = "force-static";

export function GET() {
  return new Response(buildMerchantFeed(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
