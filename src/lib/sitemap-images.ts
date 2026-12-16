import { existsSync } from "fs";
import path from "path";
import { products, type Product } from "@/data/products";
import { hasProductImage } from "@/lib/catalog";
import { medidasMesaCentroGuideConfig } from "@/lib/centro-guide";
import { medidasVeladorGuideConfig } from "@/lib/velador-guide";
import { medidasMaderaPuertasGuideConfig } from "@/lib/door-guide";
import {
  puertasCorrederasLandingConfig,
  puertasExterioresLandingConfig,
  puertasInterioresLandingConfig,
  puertasMaderaNativaLandingConfig,
} from "@/lib/door-landings";
import {
  cotizarMueblesGuideConfig,
  cuidadoMueblesGuideConfig,
  elegirSillasGuideConfig,
  medidasMesaGuideConfig,
  type GuideConfig,
} from "@/lib/guides";
import {
  escalerasMaderaLandingConfig,
  peldanosChillanLandingConfig,
  peldanosConcretoLandingConfig,
} from "@/lib/peldanos-cluster";
import { elegirMaderaPeldanosGuideConfig, medidasPeldanosGuideConfig } from "@/lib/peldanos-guides";
import { maderaMesonQuinchoGuideConfig } from "@/lib/quincho-guide";
import { galleryImagesForProduct } from "@/lib/product-gallery";
import {
  mesasComedorAMedidaLandingConfig,
  peldanosFlotantesLandingConfig,
  puertasLocalesLandingConfig,
  puertasVidrioLandingConfig,
} from "@/lib/ronda2-landings";
import { SITE_URL } from "@/lib/seo";
import type { ServiceLandingConfig } from "@/lib/service-landings";
import {
  contactoLandingConfig,
  cubiertasLandingConfig,
  mueblesAMedidaLandingConfig,
  mueblesChillanLandingConfig,
  mueblesCocinaChillanLandingConfig,
  peldanosLandingConfig,
  puertasLandingConfig,
  quienesSomosLandingConfig,
} from "@/lib/service-landings";

/** Fotos que la página de inicio muestra (HeroBanner y FabricaVideo). */
const HOME_IMAGES = ["/hero-bg.webp", "/images/taller-idea-madera.webp"];

/** Fotos que la página del kit muestra. No viven en un ServiceLandingConfig. */
const KIT_PERGOLA_IMAGES = ["/images/kit-pergola-instalada.webp", "/images/kit-pergola-sistema.png"];

/** Fotos que la página de tiny house muestra en su código. */
const TINY_HOUSE_IMAGES = [
  "/images/tiny-house-dlt-madera.webp",
  "/images/proyecto-refugio-fabricacion-dlt.webp",
  "/images/tiny-house-montaje-obra-hq.webp",
];

/** Ids de productos cuya foto de tarjeta (`imageUrl`) se muestra en landings de catálogo. */
const PRODUCT_LANDING_IDS: Array<{ route: string; ids: readonly string[] }> = [
  {
    route: "/mesas-de-comedor",
    ids: [
      "mesa-comedor-tripode",
      "mesa-comedor-tripode-negra",
      "mesa-comedor-tripode-redonda",
      "mesa-tripode-redonda-negra",
      "mesa-comedor-redonda-ferrara",
      "mesa-comedor-redonda-novara",
      "mesa-comedor-niza",
      "mesa-comedor-roma-natural",
      "mesa-comedor-roma-negra",
      "mesa-comedor-cantabria",
      "mesa-comedor-bolonia",
      "mesa-nordica",
    ],
  },
  {
    route: "/mesas-de-centro",
    ids: [
      "set-mesas-centro-nido-cruz",
      "mesa-centro-nido-cruz-grande",
      "mesa-centro-nido-cruz-chica",
      "mesa-tripode-ratona",
      "mesa-centro-roma",
      "mesa-centro-ferrara",
      "mesa-centro-hairpin",
      "mesa-centro-bali",
      "mesa-centro-seul",
      "mesa-centro-taipei",
    ],
  },
  {
    route: "/mesas-redondas-de-madera",
    ids: [
      "mesa-comedor-tripode-redonda",
      "mesa-comedor-redonda-ferrara",
      "mesa-frida-redonda",
      "mesa-tripode-redonda-negra",
      "mesa-comedor-redonda-novara",
    ],
  },
  {
    route: "/comedores-nordicos",
    ids: [
      "mesa-nordica",
      "silla-milan-lenga",
      "banca-capri",
      "banca-capri-negra",
      "banca-griega",
      "mesa-comedor-niza",
      "mesa-comedor-bolonia",
    ],
  },
];

const landingConfigs: ServiceLandingConfig[] = [
  peldanosLandingConfig,
  cubiertasLandingConfig,
  puertasLandingConfig,
  quienesSomosLandingConfig,
  contactoLandingConfig,
  mueblesCocinaChillanLandingConfig,
  mueblesChillanLandingConfig,
  mueblesAMedidaLandingConfig,
  puertasInterioresLandingConfig,
  puertasExterioresLandingConfig,
  puertasCorrederasLandingConfig,
  puertasMaderaNativaLandingConfig,
  puertasVidrioLandingConfig,
  puertasLocalesLandingConfig,
  peldanosFlotantesLandingConfig,
  mesasComedorAMedidaLandingConfig,
  peldanosChillanLandingConfig,
  peldanosConcretoLandingConfig,
  escalerasMaderaLandingConfig,
];

function absolutePublicImage(src: string): string | null {
  if (!src.startsWith("/") || src.startsWith("//")) return null;
  const filePath = path.join(process.cwd(), "public", src);
  if (!existsSync(filePath)) return null;
  return `${SITE_URL}${src}`;
}

function uniqueExisting(srcs: Array<string | undefined>): string[] {
  const seen = new Set<string>();
  const images: string[] = [];
  for (const src of srcs) {
    if (!src) continue;
    const absolute = absolutePublicImage(src);
    if (!absolute || seen.has(absolute)) continue;
    seen.add(absolute);
    images.push(absolute);
  }
  return images;
}

function imagesFromLanding(config: ServiceLandingConfig): string[] {
  return uniqueExisting([
    config.heroImage?.src,
    ...(config.gallery ?? []).map((image) => image.src),
  ]);
}

const imagesByRoute = new Map<string, string[]>();

for (const config of landingConfigs) {
  const images = imagesFromLanding(config);
  if (images.length > 0) imagesByRoute.set(config.canonicalPath, images);
}

const homeImages = uniqueExisting(HOME_IMAGES);
if (homeImages.length > 0) imagesByRoute.set("/", homeImages);

const kitImages = uniqueExisting(KIT_PERGOLA_IMAGES);
if (kitImages.length > 0) imagesByRoute.set("/kit-pergola", kitImages);

const tinyHouseImages = uniqueExisting(TINY_HOUSE_IMAGES);
if (tinyHouseImages.length > 0) imagesByRoute.set("/tiny-house-dlt", tinyHouseImages);

for (const { route, ids } of PRODUCT_LANDING_IDS) {
  const images = uniqueExisting(
    products
      .filter((product) => ids.includes(product.id) && hasProductImage(product))
      .map((product) => product.imageUrl),
  );
  if (images.length > 0) imagesByRoute.set(route, images);
}

const guideConfigs: GuideConfig[] = [
  cuidadoMueblesGuideConfig,
  medidasMesaGuideConfig,
  medidasMesaCentroGuideConfig,
  cotizarMueblesGuideConfig,
  elegirSillasGuideConfig,
  maderaMesonQuinchoGuideConfig,
  medidasMaderaPuertasGuideConfig,
  medidasPeldanosGuideConfig,
  elegirMaderaPeldanosGuideConfig,
  medidasVeladorGuideConfig,
];

for (const config of guideConfigs) {
  const images = uniqueExisting([config.heroImage?.src]);
  if (images.length > 0) imagesByRoute.set(config.canonicalPath, images);
}

export function sitemapImagesForRoute(route: string): string[] | undefined {
  const images = imagesByRoute.get(route);
  return images && images.length > 0 ? images : undefined;
}

export function sitemapImagesForProduct(product: Product): string[] | undefined {
  const images = uniqueExisting(galleryImagesForProduct(product));
  return images.length > 0 ? images : undefined;
}
