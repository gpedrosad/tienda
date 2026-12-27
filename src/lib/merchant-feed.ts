import { products, type Product } from "@/data/products";
import { foldText, hasListPrice, hasProductImage } from "@/lib/catalog";
import { getImageDimensions } from "@/lib/image-fit";
import { plainTextFromInlineLinks } from "@/lib/inline-link-text";
import { COFFEE_TABLE_IDS, DINING_TABLE_IDS } from "@/lib/mesa-groups";
import { galleryImagesForProduct } from "@/lib/product-gallery";
import { REPISA_J60_ID, REPISA_J60_PRESETS } from "@/lib/repisa-j60";
import { absoluteUrl, DEFAULT_PRODUCTION_DAYS, SITE_NAME, SITE_URL } from "@/lib/seo";
import { formatCLP, getProductPath } from "@/lib/whatsapp";

/**
 * Feed RSS 2.0 de Google Merchant (fichas gratuitas).
 * Solo entran productos con foto real y precio de lista. No se inventan GTIN,
 * medidas, colores, precios de oferta ni tarifa de envío: el envío se configura
 * en la cuenta porque el sitio no publica un monto fijo.
 *
 * IDs de taxonomía: google_product_taxonomy en-US (numéricos, válidos en es-CL).
 * 4355 Kitchen & Dining Room Tables · 1395 Coffee Tables · 447 Buffets & Sideboards
 * 6392 Tables · 5886 Kitchen & Dining Room Chairs · 6499 Arm Chairs, Recliners & Sleeper Chairs
 * 1463 Table & Bar Stools · 6850 Kitchen & Dining Benches · 462 Nightstands
 * 5708 Coat & Hat Racks · 6372 Wall Shelves & Ledges · 4163 Room Dividers
 * 450 Futons · 457 Entertainment Centers & TV Stands · 4191 Desks
 * 4634 Home Doors · 499885 Stair Treads · 436 Furniture
 */

const TITLE_LIMIT = 150;
const MAX_ADDITIONAL_IMAGES = 10;
const MIN_SQUARE_PX = 800;

/** Misma ficha, otro color, con foto y precio propios. */
const COLOR_VARIANT_GROUP: Record<string, string> = {
  "banca-capri": "banca-capri",
  "banca-capri-negra": "banca-capri",
  "sitial-hank-nogal": "sitial-hank",
  "sitial-hank-negro": "sitial-hank",
  "mesa-comedor-tripode": "mesa-comedor-tripode",
  "mesa-comedor-tripode-negra": "mesa-comedor-tripode",
  "mesa-comedor-roma-natural": "mesa-comedor-roma",
  "mesa-comedor-roma-negra": "mesa-comedor-roma",
};

const GOOGLE_CATEGORY_BY_STORE_CATEGORY: Record<string, string> = {
  Sillas: "5886",
  Bancas: "6850",
  Veladores: "462",
  Racks: "457",
  Escritorios: "4191",
  Repisas: "6372",
  Separadores: "4163",
  Futon: "450",
  Sitiales: "6499",
  Pisos: "1463",
  Percheros: "5708",
};

/**
 * Líneas a medida que el dueño prioriza y que no pueden entrar al feed:
 * tienen fotos de referencia, no un precio de catálogo.
 */
export const QUOTE_ONLY_OFFERINGS = [
  {
    name: "Puertas a medida",
    path: "/puertas-a-medida",
    reason:
      "Cotización por vano. Hay fotos de referencia en las landings de puertas, no una ficha con precio de lista.",
  },
  {
    name: "Peldaños a medida",
    path: "/peldanos-a-medida",
    reason:
      "Cotización de huellas. Hay fotos de obra en las landings de peldaños, no una ficha con precio de lista.",
  },
] as const;

export type SkippedMerchantProduct = {
  id: string;
  name: string;
  reason: string;
};

export type MerchantFeedEntry = {
  id: string;
  title: string;
  description: string;
  link: string;
  imageLink: string;
  additionalImageLinks: string[];
  availability: "in_stock" | "out_of_stock";
  price: string;
  priceAmount: number;
  unitPricingMeasure?: string;
  unitPricingBaseMeasure?: string;
  condition: "new";
  brand: string;
  identifierExists: "no";
  googleProductCategory: string;
  productType: string;
  itemGroupId?: string;
  color?: string;
  size?: string;
  material?: string;
  productLength?: string;
  productWidth?: string;
  productHeight?: string;
  customLabel0: string;
  customLabel1?: string;
  minHandlingTime: string;
  maxHandlingTime: string;
  catalogId: string;
};

type Expansion = {
  id: string;
  price: number;
  size?: string;
  lengthCm?: number;
  groupId?: string;
};

export function isMerchantPriority(product: Pick<Product, "id" | "name" | "category">) {
  const haystack = foldText(`${product.id} ${product.name} ${product.category}`);
  return haystack.includes("puerta") || haystack.includes("peldano");
}

function cmValue(value?: string) {
  const match = value?.match(/(\d+(?:[.,]\d+)?)/);
  return match ? match[1].replace(",", ".") : undefined;
}

function withUnit(value?: string) {
  return value ? `${value} cm` : undefined;
}

function isTechnicalDrawing(src: string) {
  return /plano/i.test(src);
}

function shortSide(src: string) {
  const size = getImageDimensions(src);
  if (!size) return undefined;
  return Math.min(size[0], size[1]);
}

/** Fotos de producto para Merchant, sin planos técnicos. La primera es image_link. */
export function feedImagePaths(product: Product) {
  const gallery = galleryImagesForProduct(product).filter(Boolean);
  const photos = gallery.filter((src) => !isTechnicalDrawing(src));
  const pool = photos.length > 0 ? photos : gallery;
  if (pool.length === 0) return [];

  const hero = pool[0];
  const heroSide = shortSide(hero) ?? 0;
  let primary = hero;
  if (heroSide < MIN_SQUARE_PX) {
    let bestSide = heroSide;
    for (const src of pool) {
      const side = shortSide(src) ?? 0;
      if (side > bestSide) {
        bestSide = side;
        primary = src;
      }
    }
  }
  const rest = pool.filter((src) => src !== primary).slice(0, MAX_ADDITIONAL_IMAGES);
  return [primary, ...rest];
}

/**
 * Orden de `image` en el JSON-LD: la misma foto principal del feed, luego el resto
 * de la galería (incluidos los planos, que sí están en la ficha).
 */
export function merchantImagePaths(product: Product) {
  const gallery = galleryImagesForProduct(product).filter(Boolean);
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const src of [...feedImagePaths(product), ...gallery]) {
    if (!src || seen.has(src)) continue;
    seen.add(src);
    ordered.push(src);
  }
  return ordered;
}

function isArrimo(product: Product) {
  return foldText(product.name).includes("arrimo");
}

function mesaKind(product: Product): "arrimo" | "coffee" | "ratona" | "dining" | "table" {
  if (isArrimo(product)) return "arrimo";
  const name = foldText(product.name);
  if (name.includes("ratona")) return "ratona";
  if (COFFEE_TABLE_IDS.has(product.id) || name.includes("centro")) return "coffee";
  if (DINING_TABLE_IDS.has(product.id) || name.includes("comedor")) return "dining";
  return "table";
}

function categoryGroup(product: Product) {
  if (isMerchantPriority(product)) {
    return foldText(`${product.id} ${product.name} ${product.category}`).includes("peldano")
      ? "Peldaños"
      : "Puertas";
  }
  if (product.category === "Mesas") {
    const kind = mesaKind(product);
    if (kind === "arrimo") return "Arrimos";
    if (kind === "coffee" || kind === "ratona") return "Mesas de centro";
    if (kind === "dining") return "Mesas de comedor";
    return "Mesas";
  }
  if (product.category === "Sillas") {
    return product.id === "silla-kentucky" ? "Sillas de descanso" : "Sillas de comedor";
  }
  if (product.category === "Futon") return "Futón";
  return product.category;
}

function googleProductCategory(product: Product) {
  if (isMerchantPriority(product)) {
    return foldText(`${product.id} ${product.name} ${product.category}`).includes("peldano") ? "499885" : "4634";
  }
  if (product.category === "Mesas") {
    const kind = mesaKind(product);
    if (kind === "arrimo") return "447";
    if (kind === "coffee" || kind === "ratona") return "1395";
    if (kind === "dining") return "4355";
    return "6392";
  }
  if (product.category === "Sillas" && product.id === "silla-kentucky") return "6499";
  return GOOGLE_CATEGORY_BY_STORE_CATEGORY[product.category] ?? "436";
}

function productTypePath(product: Product) {
  if (product.category === "Mesas") {
    return `Muebles > Mesas > ${categoryGroup(product)}`;
  }
  if (isMerchantPriority(product)) {
    return `Muebles > ${categoryGroup(product)}`;
  }
  return `Muebles > ${product.category}`;
}

function typeLead(product: Product) {
  const name = foldText(product.name);
  if (isMerchantPriority(product)) {
    return name.includes("peldano") ? "Peldaño de madera" : "Puerta de madera";
  }
  if (name.startsWith("set ")) return "Set de mesas de centro";
  if (name.includes("arrimo")) return "Arrimo";
  if (product.category === "Mesas") {
    const kind = mesaKind(product);
    if (kind === "ratona") return "Mesa ratona";
    if (kind === "dining") return "Mesa de comedor";
    if (kind === "coffee") return "Mesa de centro";
    return "Mesa";
  }
  if (product.category === "Sillas") {
    return product.id === "silla-kentucky" ? "Silla de descanso" : "Silla de comedor";
  }
  if (product.category === "Pisos") return "Piso alto";
  if (product.category === "Futon") return "Futón";
  if (product.category === "Bancas") return "Banca";
  if (product.category === "Veladores") return "Velador";
  if (product.category === "Percheros") return "Perchero";
  if (product.category === "Sitiales") return "Sitial";
  if (product.category === "Repisas") return "Repisa";
  if (product.category === "Separadores") return "Separador de ambientes";
  if (product.category === "Racks") return "Rack";
  if (product.category === "Escritorios") return "Escritorio";
  return product.name.split(" ")[0] ?? product.category;
}

function modelName(product: Product) {
  let rest = product.name.trim();
  const patterns = [
    /^set\s+mesas\s+de\s+centro(?:\s+redondas)?\s+/i,
    /^mesa(?:\s+de)?\s+comedor(?:\s+redonda)?(?:\s+madera)?(?:\s+modelo)?\s+/i,
    /^mesa\s+de\s+centro(?:\s+modelo)?\s+/i,
    /^mesa\s+centro\s+/i,
    /^mesa\s+ratona\s+/i,
    /^mesa\s+/i,
    /^silla\s+/i,
    /^banca\s+/i,
    /^velador\s+/i,
    /^perchero(?:\s+de\s+madera)?(?:\s+modelo)?\s+/i,
    /^sitial\s+/i,
    /^repisa\s+/i,
    /^separador\s+de\s+ambientes\s*/i,
    /^piso\s+/i,
    /^fut[oó]n\s+/i,
    /^arrimo\s+/i,
    /^rack\s+/i,
    /^escritorio\s+/i,
  ];
  for (const pattern of patterns) {
    if (pattern.test(rest)) {
      rest = rest.replace(pattern, "");
      break;
    }
  }
  return rest
    .replace(/\bmodelo\b\s*/gi, "")
    .replace(/\bmadera\b\s*/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function withRoundWord(head: string, type: string, name: string) {
  const round = /\bredondas\b/i.test(name) ? "redondas" : /\bredonda\b/i.test(name) ? "redonda" : undefined;
  if (!round || new RegExp(`\\b${round}\\b`, "i").test(head)) return head;
  return head.replace(type, `${type} ${round}`);
}

function withWoodPreposition(head: string, material?: string) {
  const foldedMaterial = foldText(material ?? "");
  for (const wood of ["lenga", "nogal", "pino", "roble"]) {
    if (!foldedMaterial.includes(wood)) continue;
    if (new RegExp(`\\bde ${wood}\\b`, "i").test(head)) return head;
    if (new RegExp(`\\b${wood}\\b`, "i").test(head)) {
      return head.replace(new RegExp(`\\b${wood}\\b`, "i"), `de ${wood}`);
    }
  }
  return head;
}

function materialPhrase(material?: string) {
  if (!material) return "";
  const trimmed = material.trim();
  const folded = foldText(trimmed);
  if (folded.startsWith("madera de ")) {
    return `de ${trimmed.slice(trimmed.toLowerCase().indexOf("de ") + 3)}`.replace(/\s+/g, " ").trim();
  }
  if (folded === "madera nogal" || folded.startsWith("madera nogal ")) return "de nogal";
  const lower = trimmed.charAt(0).toLowerCase() + trimmed.slice(1);
  return `de ${lower}`;
}

function materialAlreadyIn(title: string, material?: string) {
  if (!material) return true;
  const titleFold = foldText(title);
  const materialFold = foldText(material);
  const token = ["lenga", "nogal", "pino", "roble", "maciza", "solida"].find((item) => materialFold.includes(item));
  if (token) return titleFold.includes(token);
  return titleFold.includes("madera") && materialFold.includes("madera");
}

function sizeLabel(product: Product, lengthCm?: number) {
  if (lengthCm) return `${lengthCm} cm`;
  const { width, depth, height, diameter } = product.dimensions ?? {};
  const diameterValue = cmValue(diameter);
  const heightValue = cmValue(height);
  if (diameterValue && heightValue) return `Ø${diameterValue} × ${heightValue} cm`;
  if (diameterValue) return `Ø${diameterValue} cm`;
  const parts = [width, depth, height].map(cmValue).filter(Boolean);
  return parts.length === 3 ? `${parts.join(" × ")} cm` : undefined;
}

function assembleTitle(head: string, material: string, size?: string) {
  const build = (opts: { material: boolean; size: boolean; brand: boolean }) =>
    [head, opts.material ? material : "", opts.size ? size : "", opts.brand ? "| Idea Madera" : ""]
      .filter(Boolean)
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();

  const candidates = [
    { material: true, size: true, brand: true },
    { material: true, size: true, brand: false },
    { material: false, size: true, brand: true },
    { material: true, size: false, brand: true },
    { material: false, size: false, brand: true },
    { material: true, size: false, brand: false },
    { material: false, size: true, brand: false },
    { material: false, size: false, brand: false },
  ];

  for (const opts of candidates) {
    const title = build(opts);
    if ([...title].length <= TITLE_LIMIT) return title;
  }
  return [...head].slice(0, TITLE_LIMIT).join("").trim();
}

function feedTitle(product: Product, lengthCm?: number) {
  const type = typeLead(product);
  let head = `${type} ${modelName(product)}`.replace(/\s+/g, " ").trim();
  head = withRoundWord(head, type, product.name);
  head = withWoodPreposition(head, product.material);
  const phrase = materialAlreadyIn(head, product.material) ? "" : materialPhrase(product.material);
  return assembleTitle(head, phrase, sizeLabel(product, lengthCm));
}

function cleanDescription(source: string) {
  const withoutMarkup = plainTextFromInlineLinks(source)
    .replace(/<[^>]+>/g, " ")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\b(env[ií]o|despacho|flete)\s+gratis\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  const sentences = withoutMarkup.split(/(?<=[.!?])\s+/);
  const kept = sentences.filter((sentence) => {
    const folded = foldText(sentence);
    const startsAsCta = /^(cotiza|escribenos|contactanos|consulta)\b/.test(folded);
    return !(startsAsCta && !/\d/.test(sentence));
  });

  return kept
    .join(" ")
    .replace(/\b[A-ZÁÉÍÓÚÑÜ]{4,}\b/g, (word) => word.charAt(0) + word.slice(1).toLowerCase())
    .replace(/\s+/g, " ")
    .trim();
}

function appendFact(text: string, fact: string, token: string) {
  if (!token || foldText(text).includes(foldText(token))) return text;
  return `${text} ${fact}`.replace(/\s+/g, " ").trim();
}

function feedDescription(product: Product, expansion: Expansion) {
  if (product.id === REPISA_J60_ID && expansion.lengthCm) {
    return [
      "Repisa J60 Small de pino natural con labio frontal, para libros y cuadros.",
      `Tramo de ${expansion.lengthCm} cm: ${formatCLP(expansion.price)}.`,
      "En la ficha están los largos de 60, 90 y 120 cm, o un largo a medida.",
      "Fondo 10 cm y respaldo 8 cm son del plano de referencia.",
      "Acabado mate. Fabricación en Chillán.",
    ].join(" ");
  }

  const source = product.description ?? product.shortPitch ?? product.name;
  let text = cleanDescription(source);
  if (!text) text = product.name;

  if (product.material) {
    text = appendFact(text, `Material: ${product.material}.`, product.material);
  }
  const size = sizeLabel(product, expansion.lengthCm);
  if (size) {
    const token = cmValue(size) ?? size;
    text = appendFact(text, `Medidas: ${size}.`, token);
  }
  if (product.finish) {
    text = appendFact(text, `Terminación: ${product.finish}.`, product.finish);
  }

  return text.slice(0, 5000);
}

function singleColor(product: Product) {
  const name = foldText(product.name);
  const finish = foldText(product.finish ?? "");
  const finishIsChoice = /\so\s/.test(finish) || finish.includes("a eleccion");
  if (name.includes("nogal")) return "Nogal";
  if (/\bnegra?\b/.test(name) || (!finishIsChoice && finish.includes("negro"))) return "Negro";
  if (!finishIsChoice && finish.includes("natural")) return "Natural";
  return undefined;
}

export function extractProductDimensionsCm(product: Pick<Product, "dimensions">) {
  const dims = product.dimensions;
  const toNumber = (value?: string) => {
    if (!value) return undefined;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  };

  const width = cmValue(dims?.width ?? dims?.diameter);
  const depth = cmValue(dims?.depth ?? (dims?.diameter && !dims?.width ? dims.diameter : undefined));
  const height = cmValue(dims?.height);

  return {
    width: toNumber(width),
    depth: toNumber(depth),
    height: toNumber(height),
  };
}

function dimensionAttributes(product: Product, expansion: Expansion) {
  const { width, depth, height } = extractProductDimensionsCm(product);
  const widthStr = width !== undefined ? String(width) : undefined;
  const depthStr = depth !== undefined ? String(depth) : undefined;
  const heightStr = height !== undefined ? String(height) : undefined;

  if (expansion.lengthCm) {
    return {
      productLength: `${expansion.lengthCm} cm`,
      productWidth: withUnit(depthStr),
      productHeight: withUnit(heightStr),
    };
  }
  return {
    productLength: withUnit(widthStr),
    productWidth: withUnit(depthStr),
    productHeight: withUnit(heightStr),
  };
}

/**
 * Fichas excluidas explícitamente de cualquier feed de productos (Merchant Center u otros):
 * son productos solo a cotizar con imágenes referenciales, sin precio de lista.
 */
export const EXCLUDED_FROM_FEED_IDS = new Set([
  "peldanos-de-madera-a-medida",
  "puerta-interior-de-madera",
  "puerta-de-madera-con-vidrio",
  "meson-de-madera-para-quincho",
]);

export function isExcludedFromFeed(product: Pick<Product, "id" | "handle" | "quoteOnly" | "excludeFromFeed">) {
  return Boolean(
    product.excludeFromFeed ||
      product.quoteOnly ||
      EXCLUDED_FROM_FEED_IDS.has(product.id) ||
      (product.handle && EXCLUDED_FROM_FEED_IDS.has(product.handle)),
  );
}

function skipReason(product: Product) {
  if (isExcludedFromFeed(product)) return "solo a cotizar / excluido del feed";
  if (!hasProductImage(product)) return "sin foto";
  if (!hasListPrice(product)) return "sin precio de lista";
  if (product.priceNote === "desde" && product.id !== REPISA_J60_ID) {
    return "precio desde, sin tramo con precio cerrado";
  }
  return undefined;
}

function expansionsFor(product: Product): Expansion[] {
  if (product.id === REPISA_J60_ID) {
    return REPISA_J60_PRESETS.map((preset) => ({
      id: `${product.id}-${preset.cm}`,
      price: preset.price,
      size: `${preset.cm} cm`,
      lengthCm: preset.cm,
      groupId: product.id,
    }));
  }
  if (!hasListPrice(product)) return [];
  return [
    {
      id: product.id,
      price: product.price,
      groupId: COLOR_VARIANT_GROUP[product.id],
    },
  ];
}

export function isPerLinearMeter(product: Pick<Product, "priceNote">) {
  return Boolean(product.priceNote && /metro\s+lineal/i.test(product.priceNote));
}

function toEntry(product: Product, expansion: Expansion): MerchantFeedEntry {
  const images = feedImagePaths(product).map((src) => absoluteUrl(src));
  const [imageLink, ...additionalImageLinks] = images;
  const handlingDays = String(product.productionDays ?? DEFAULT_PRODUCTION_DAYS);
  const dimensions = dimensionAttributes(product, expansion);
  const perMeter = isPerLinearMeter(product);

  return {
    id: expansion.id,
    title: feedTitle(product, expansion.lengthCm),
    description: feedDescription(product, expansion),
    link: absoluteUrl(getProductPath(product)),
    imageLink,
    additionalImageLinks,
    availability: product.inStock === false ? "out_of_stock" : "in_stock",
    price: `${expansion.price} CLP`,
    priceAmount: expansion.price,
    ...(perMeter ? { unitPricingMeasure: "1 m", unitPricingBaseMeasure: "1 m" } : {}),
    condition: "new",
    brand: SITE_NAME,
    identifierExists: "no",
    googleProductCategory: googleProductCategory(product),
    productType: productTypePath(product),
    itemGroupId: expansion.groupId,
    color: singleColor(product),
    size: expansion.size,
    material: product.material,
    ...dimensions,
    customLabel0: categoryGroup(product),
    ...(isMerchantPriority(product) ? { customLabel1: "prioridad" } : {}),
    minHandlingTime: handlingDays,
    maxHandlingTime: handlingDays,
    catalogId: product.id,
  };
}

export function listMerchantCatalog(items: Product[] = products) {
  const skipped: SkippedMerchantProduct[] = [];
  const entries: MerchantFeedEntry[] = [];

  for (const product of items) {
    const reason = skipReason(product);
    if (reason) {
      skipped.push({ id: product.id, name: product.name, reason });
      continue;
    }
    if (feedImagePaths(product).length === 0) {
      skipped.push({ id: product.id, name: product.name, reason: "sin foto" });
      continue;
    }
    for (const expansion of expansionsFor(product)) {
      entries.push(toEntry(product, expansion));
    }
  }

  const groupCounts = new Map<string, number>();
  for (const entry of entries) {
    if (!entry.itemGroupId) continue;
    groupCounts.set(entry.itemGroupId, (groupCounts.get(entry.itemGroupId) ?? 0) + 1);
  }
  for (const entry of entries) {
    if (entry.itemGroupId && (groupCounts.get(entry.itemGroupId) ?? 0) < 2) {
      entry.itemGroupId = undefined;
    }
  }

  return { entries, skipped };
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderEntry(entry: MerchantFeedEntry) {
  const fields: Array<[string, string | undefined]> = [
    ["g:id", entry.id],
    ["g:title", entry.title],
    ["g:description", entry.description],
    ["g:link", entry.link],
    ["g:image_link", entry.imageLink],
    ...entry.additionalImageLinks.map((src): [string, string] => ["g:additional_image_link", src]),
    ["g:availability", entry.availability],
    ["g:price", entry.price],
    ["g:unit_pricing_measure", entry.unitPricingMeasure],
    ["g:unit_pricing_base_measure", entry.unitPricingBaseMeasure],
    ["g:condition", entry.condition],
    ["g:brand", entry.brand],
    ["g:identifier_exists", entry.identifierExists],
    ["g:google_product_category", entry.googleProductCategory],
    ["g:product_type", entry.productType],
    ["g:item_group_id", entry.itemGroupId],
    ["g:color", entry.color],
    ["g:size", entry.size],
    ["g:material", entry.material],
    ["g:product_length", entry.productLength],
    ["g:product_width", entry.productWidth],
    ["g:product_height", entry.productHeight],
    ["g:custom_label_0", entry.customLabel0],
    ["g:custom_label_1", entry.customLabel1],
    ["g:min_handling_time", entry.minHandlingTime],
    ["g:max_handling_time", entry.maxHandlingTime],
  ];

  const body = fields
    .filter((field): field is [string, string] => Boolean(field[1]))
    .map(([tag, value]) => `      <${tag}>${escapeXml(value)}</${tag}>`)
    .join("\n");
  return `    <item>\n${body}\n    </item>`;
}

export function buildMerchantFeed(items: Product[] = products) {
  const { entries } = listMerchantCatalog(items);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>Muebles de madera fabricados en Chillán. Precios con IVA incluido.</description>
${entries.map(renderEntry).join("\n")}
  </channel>
</rss>
`;
}
