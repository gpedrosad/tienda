import Link from "next/link";
import FAQ from "@/app/components/FAQ";
import FabricaVideo from "@/app/components/FabricaVideo";
import HeroBanner from "@/app/components/HeroBanner";
import HomeCatalogSection from "@/app/components/HomeCatalogSection";
import type { ProductCardItem } from "@/app/components/ProductCard";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import { products } from "@/data/products";
import { getCategoryOptions, getVisibleProducts, sortProductsForCatalog } from "@/lib/catalog";
import { ALL_PRODUCTS_HANDLE } from "@/lib/collection-seo";
import { SINCE_FOUNDING } from "@/lib/founding";
import { buildGeneralWhatsAppMessage } from "@/lib/whatsapp";

const homeShortcuts = [
  {
    href: "/muebles-chillan",
    title: "Muebles en Chillán",
    line: "Mesas, sillas, bancas y piezas a medida.",
  },
  {
    href: "/puertas-a-medida",
    title: "Puertas a medida",
    line: "Interior o exterior, según tu vano.",
  },
  {
    href: "/kit-pergola",
    title: "Kit pérgola",
    line: "Herrajes para madera de 3×3. No incluye maderas.",
  },
  {
    href: "/cubiertas-a-medida",
    title: "Cubiertas a medida",
    line: "Mesones, barras y cubiertas de madera a medida.",
  },
] as const;

const homeWhatsAppMessage = buildGeneralWhatsAppMessage("inicio de Idea Madera", [
  "Estoy revisando el catálogo y quiero orientación para elegir un producto.",
]);

export default function HomePage() {
  const visibleProducts = getVisibleProducts(products);
  const categoryOptions = getCategoryOptions(visibleProducts);
  const catalogProducts: ProductCardItem[] = sortProductsForCatalog(visibleProducts).map(
    (product) => ({
      id: product.id,
      handle: product.handle,
      name: product.name,
      category: product.category,
      price: product.price,
      priceNote: product.priceNote,
      imageUrl: product.imageUrl,
      material: product.material,
      dimensions: product.dimensions,
      finish: product.finish,
    }),
  );

  return (
    <main className="pb-24 md:pb-32">
      <HeroBanner />

      <section className="border-b border-line bg-canvas">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-4 md:grid-cols-4 md:gap-4 md:py-8">
          {homeShortcuts.map((shortcut) => (
            <Link
              key={shortcut.href}
              href={shortcut.href}
              className="rounded-2xl border border-line bg-white p-4 transition-colors hover:border-wood/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              <p className="font-display font-medium tracking-tight text-ink">{shortcut.title}</p>
              <p className="mt-1 text-sm leading-snug text-ink-muted">{shortcut.line}</p>
            </Link>
          ))}
        </div>
      </section>

      <HomeCatalogSection
        products={catalogProducts}
        categoryOptions={categoryOptions}
        allProductsHandle={ALL_PRODUCTS_HANDLE}
      />

      <FabricaVideo />

      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-8 md:px-12 md:py-14">
          <p className="text-sm leading-relaxed text-ink/80 md:text-base">
            Taller familiar en Chillán. Somos{" "}
            <Link href="/muebles-chillan" className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood">
              fábrica de muebles en Chillán
            </Link>{" "}
            {SINCE_FOUNDING}. Si buscas atención local desde Ñuble, entra a nuestra página de{" "}
            <Link href="/muebles-chillan" className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood">
              mueblería en Chillán
            </Link>. Encuentra{" "}
            <Link href="/mesas-de-comedor" className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood">
              mesas de comedor de madera
            </Link>{" "}para 4, 6 u 8 personas,{" "}
            <Link href="/collections/sillas" className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood">
              sillas de madera para comedor
            </Link>{" "}y{" "}
            <Link href="/mesas-de-centro" className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood">
              mesas ratonas
            </Link>{" "}para el living. Si buscas una vivienda compacta fabricada en el mismo taller, cotiza una{" "}
            <Link href="/tiny-house-dlt" className="text-ink underline decoration-wood/40 underline-offset-4 hover:decoration-wood">
              tiny house de madera
            </Link>.
          </p>
        </div>
      </section>

      <FAQ />

      <WhatsAppButton
        productTitle="Idea Madera"
        priceLabel="Atención directa · cotiza por WhatsApp"
        buttonLabel="Cotizar por WhatsApp"
        prefilledMessage={homeWhatsAppMessage}
        watchSelector="#inicio-hero"
      />
    </main>
  );
}
