import { writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { products } from "../src/data/products";
import { hasProductImage } from "../src/lib/catalog";
import { getImageDimensions } from "../src/lib/image-fit";
import {
  EXCLUDED_FROM_FEED_IDS,
  QUOTE_ONLY_OFFERINGS,
  buildMerchantFeed,
  isMerchantPriority,
  listMerchantCatalog,
  merchantImagePaths,
  type MerchantFeedEntry,
} from "../src/lib/merchant-feed";
import { galleryImagesForProduct } from "../src/lib/product-gallery";
import { REPISA_J60_ID, REPISA_J60_PRESETS } from "../src/lib/repisa-j60";
import { SITE_URL } from "../src/lib/seo";
import { getProductPath } from "../src/lib/whatsapp";

const REQUIRED = [
  "id",
  "title",
  "description",
  "link",
  "imageLink",
  "availability",
  "price",
  "condition",
  "brand",
  "identifierExists",
  "googleProductCategory",
  "productType",
  "customLabel0",
] as const;

const TYPE_TOKENS = [
  "mesa",
  "silla",
  "banca",
  "velador",
  "perchero",
  "sitial",
  "repisa",
  "separador",
  "piso",
  "futon",
  "arrimo",
  "rack",
  "escritorio",
  "puerta",
  "peldano",
  "set",
];

function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

const errors: string[] = [];
const warnings: string[] = [];
const { entries, skipped } = listMerchantCatalog();
const xml = buildMerchantFeed();
const byId = new Map(products.map((product) => [product.id, product]));

if (!isMerchantPriority({ id: "puerta-interior", name: "Puerta de dormitorio", category: "Puertas" })) {
  errors.push("puertas deberían marcarse prioridad");
}
if (!isMerchantPriority({ id: "peldano-huella", name: "Peldaño de madera", category: "Peldaños" })) {
  errors.push("peldaños deberían marcarse prioridad");
}
if (isMerchantPriority({ id: "mesa-nordica", name: "Mesa Nórdica", category: "Mesas" })) {
  errors.push("una mesa no es prioridad de puertas/peldaños");
}

const ids = new Set<string>();
for (const entry of entries) {
  if (ids.has(entry.id)) errors.push(`id duplicado: ${entry.id}`);
  ids.add(entry.id);

  for (const field of REQUIRED) {
    const value = entry[field as keyof MerchantFeedEntry];
    if (typeof value !== "string" || value.trim() === "") errors.push(`${entry.id} sin ${field}`);
  }

  if ([...entry.title].length > 150) errors.push(`${entry.id} title > 150`);
  const lead = fold([...entry.title].slice(0, 70).join(""));
  if (!TYPE_TOKENS.some((token) => lead.includes(token))) {
    errors.push(`${entry.id} sin tipo de producto en los primeros 70: ${entry.title.slice(0, 70)}`);
  }
  if (/[A-ZÁÉÍÓÚÑÜ]{4,}/.test(entry.title) || /[A-ZÁÉÍÓÚÑÜ]{4,}/.test(entry.description)) {
    errors.push(`${entry.id} tiene texto en mayúsculas`);
  }
  if (/<|>/.test(entry.description) || /env[ií]o gratis|despacho gratis/i.test(entry.description)) {
    errors.push(`${entry.id} descripción con HTML o promo de envío gratis`);
  }
  if (!/^https:\/\/www\.ideamadera\.cl\/products\/[a-z0-9-]+$/.test(entry.link)) {
    errors.push(`${entry.id} link no canónico: ${entry.link}`);
  }
  if (!entry.imageLink.startsWith("https://www.ideamadera.cl/images/")) {
    errors.push(`${entry.id} image_link no es foto original: ${entry.imageLink}`);
  }
  if (entry.additionalImageLinks.includes(entry.imageLink)) {
    errors.push(`${entry.id} repite image_link en additional`);
  }
  if (!/^\d+ CLP$/.test(entry.price)) errors.push(`${entry.id} precio mal formado: ${entry.price}`);
  if (!/^\d+$/.test(entry.googleProductCategory)) {
    errors.push(`${entry.id} categoría de Google no numérica`);
  }
  if (entry.brand !== "Idea Madera" || entry.condition !== "new" || entry.identifierExists !== "no") {
    errors.push(`${entry.id} brand/condition/identifier incorrectos`);
  }
  if (entry.availability !== "in_stock" && entry.availability !== "out_of_stock") {
    errors.push(`${entry.id} availability inválida`);
  }

  const product = byId.get(entry.catalogId);
  if (!product) {
    errors.push(`${entry.id} sin producto de catálogo`);
    continue;
  }
  if (entry.link !== `${SITE_URL}${getProductPath(product)}`) {
    errors.push(`${entry.id} link distinto del canónico de la ficha`);
  }
  const schemaImages = merchantImagePaths(product).map((src) =>
    src.startsWith("http") ? src : `${SITE_URL}${src}`,
  );
  if (schemaImages[0] !== entry.imageLink) {
    errors.push(`${entry.id} image_link distinto de la primera imagen del JSON-LD`);
  }
  const expectedAvailability = product.inStock === false ? "out_of_stock" : "in_stock";
  if (entry.availability !== expectedAvailability) {
    errors.push(`${entry.id} availability distinta del JSON-LD`);
  }

  if (product.id === REPISA_J60_ID) {
    const preset = REPISA_J60_PRESETS.find((item) => item.price === entry.priceAmount);
    if (!preset) errors.push(`${entry.id} precio de repisa que no está en la ficha`);
  } else if (entry.priceAmount !== product.price) {
    errors.push(`${entry.id} precio ${entry.priceAmount} distinto de la ficha ${product.price}`);
  }

  const primaryPath = entry.imageLink.replace(SITE_URL, "");
  const side = (() => {
    const size = getImageDimensions(primaryPath);
    return size ? Math.min(size[0], size[1]) : undefined;
  })();
  if (side !== undefined && side < 800) {
    const bigger = galleryImagesForProduct(product).find((src) => {
      const size = getImageDimensions(src);
      return size ? Math.min(size[0], size[1]) >= 800 && !/plano/i.test(src) : false;
    });
    if (bigger) errors.push(`${entry.id} usa foto chica habiendo una de 800 px: ${bigger}`);
    else warnings.push(`${entry.id} foto principal ${side}px (no hay otra de 800 px en la ficha)`);
  }
}

const repisa = entries.filter((entry) => entry.catalogId === REPISA_J60_ID);
if (repisa.length !== 3) errors.push(`repisa J60 debería tener 3 ítems, tiene ${repisa.length}`);
if (new Set(repisa.map((entry) => entry.itemGroupId)).size !== 1 || repisa[0]?.itemGroupId !== REPISA_J60_ID) {
  errors.push("repisa J60 sin item_group_id común");
}
if (repisa.some((entry) => !entry.size)) errors.push("repisa J60 sin size");

for (const group of ["banca-capri", "sitial-hank", "mesa-comedor-tripode", "mesa-comedor-roma"]) {
  const members = entries.filter((entry) => entry.itemGroupId === group);
  if (members.length !== 2) errors.push(`${group} debería agrupar 2 variantes, agrupa ${members.length}`);
  const colors = new Set(members.map((entry) => entry.color));
  if (colors.size !== 2) errors.push(`${group} no distingue color: ${[...colors].join(", ")}`);
}

if (entries.some((entry) => entry.customLabel1)) {
  errors.push("custom_label_1 debería estar vacío: no hay puertas ni peldaños con precio");
}
for (const excludedId of EXCLUDED_FROM_FEED_IDS) {
  if (entries.some((entry) => entry.catalogId === excludedId || entry.id === excludedId)) {
    errors.push(`${excludedId} está excluido explícitamente pero apareció en el feed`);
  }
}
if (xml.includes("<g:shipping>") || xml.includes("<g:sale_price>")) {
  errors.push("el feed incluye envío o sale_price sin datos reales");
}
if (xml.includes("<g:gtin>") || xml.includes("<g:mpn>")) errors.push("el feed incluye GTIN o MPN");

const imaged = products.filter(hasProductImage);
const includedCatalogIds = new Set(entries.map((entry) => entry.catalogId));
for (const product of imaged) {
  if (!includedCatalogIds.has(product.id)) {
    const skip = skipped.find((item) => item.id === product.id);
    if (!skip) errors.push(`${product.id} tiene foto y no está ni incluido ni en omitidos`);
  }
}
for (const product of products) {
  if (!hasProductImage(product) && !skipped.some((item) => item.id === product.id && item.reason === "sin foto")) {
    errors.push(`${product.id} sin foto no quedó en omitidos`);
  }
}

const xmlPath = "/tmp/google-merchant.xml";
writeFileSync(xmlPath, xml);
const parsed = spawnSync("python3", ["-c", `
import xml.etree.ElementTree as ET
tree = ET.parse(${JSON.stringify(xmlPath)})
root = tree.getroot()
ns = {"g": "http://base.google.com/ns/1.0"}
items = root.findall("./channel/item")
ids = [item.findtext("g:id", namespaces=ns) for item in items]
print(len(items))
print(len(set(ids)))
missing = []
required = ["id","title","description","link","image_link","availability","price","condition","brand","identifier_exists","google_product_category","product_type"]
for item in items:
    for tag in required:
        if not (item.findtext(f"g:{tag}", namespaces=ns) or "").strip():
            missing.append(tag)
print(len(missing))
`], { encoding: "utf8" });

if (parsed.status !== 0) {
  errors.push(`XML inválido: ${parsed.stderr}`);
} else {
  const [count, unique, missing] = parsed.stdout.trim().split("\n");
  if (Number(count) !== entries.length) errors.push(`XML tiene ${count} ítems y el modelo ${entries.length}`);
  if (count !== unique) errors.push("XML con ids duplicados");
  if (Number(missing) !== 0) errors.push(`XML con ${missing} campos obligatorios vacíos`);
}

const samples = ["mesa-nordica", "silla-milan-lenga", "repisa-j60-90", "banca-capri-negra"]
  .map((id) => entries.find((entry) => entry.id === id))
  .filter((entry): entry is MerchantFeedEntry => Boolean(entry));

console.log(JSON.stringify({
  itemCount: entries.length,
  catalogWithPhoto: imaged.length,
  skipped,
  quoteOnly: QUOTE_ONLY_OFFERINGS,
  warnings,
  errors,
  titles: entries.map((entry) => ({
    id: entry.id,
    title: entry.title,
    chars: [...entry.title].length,
    first70: [...entry.title].slice(0, 70).join(""),
    price: entry.price,
    category: entry.googleProductCategory,
    group: entry.customLabel0,
    itemGroupId: entry.itemGroupId ?? null,
    color: entry.color ?? null,
    size: entry.size ?? null,
    image: entry.imageLink,
    extraImages: entry.additionalImageLinks.length,
  })),
  samples,
}, null, 2));

if (errors.length > 0) process.exit(1);
