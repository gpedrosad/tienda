import type { Product } from "@/data/products";
import { foldText, hasListPrice } from "@/lib/catalog";
import { clampMetaDescription, DESCRIPTION_LIMIT } from "@/lib/seo";
import { formatCLP } from "@/lib/whatsapp";

const CATEGORY_TITLE_RULES: Record<
  string,
  {
    keyword: string;
    comedorSuffix: string;
    defaultSuffix: string;
    livingSuffix?: string;
  }
> = {
  Mesas: {
    keyword: "mesa",
    comedorSuffix: "de Comedor en Madera Maciza",
    defaultSuffix: "en Madera Maciza",
  },
  Sillas: {
    keyword: "silla",
    comedorSuffix: "de Comedor en Madera",
    defaultSuffix: "en Madera",
  },
  Bancas: {
    keyword: "banca",
    comedorSuffix: "de Madera para Comedor",
    defaultSuffix: "de Madera",
  },
  Veladores: {
    keyword: "velador",
    comedorSuffix: "de Madera para Dormitorio",
    defaultSuffix: "de Madera",
  },
  Sitiales: {
    keyword: "sitial",
    comedorSuffix: "de Madera para Living",
    defaultSuffix: "de Madera",
    livingSuffix: "de Madera para Living",
  },
  Percheros: {
    keyword: "perchero",
    comedorSuffix: "de Madera para Hogar",
    defaultSuffix: "de Madera",
  },
  Pisos: {
    keyword: "piso",
    comedorSuffix: "de Madera para Barra",
    defaultSuffix: "de Madera",
  },
  Futon: {
    keyword: "futon",
    comedorSuffix: "de Madera para Living",
    defaultSuffix: "de Madera",
  },
  Racks: {
    keyword: "rack",
    comedorSuffix: "de Madera para TV y Living",
    defaultSuffix: "de Madera",
  },
  Repisas: {
    keyword: "repisa",
    comedorSuffix: "de Madera para Muro",
    defaultSuffix: "de Madera",
  },
  Separadores: {
    keyword: "separador",
    comedorSuffix: "de Ambientes en Madera",
    defaultSuffix: "en Madera",
  },
  Escritorios: {
    keyword: "escritorio",
    comedorSuffix: "de Madera para Trabajo",
    defaultSuffix: "de Madera",
  },
};

function isSideboard(name: string) {
  return name.toLowerCase().includes("arrimo");
}

function isLivingRoomTable(name: string) {
  const lower = name.toLowerCase();
  return (
    lower.includes("centro") ||
    lower.includes("ratona") ||
    lower.includes("hairpin") ||
    isSideboard(name)
  );
}

function impliesDiningTable(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("comedor")) return true;
  return ["tripode", "trípode", "frida", "bolonia", "niza", "cantabria", "novara", "liguria", "praga", "genova"].some(
    (hint) => lower.includes(hint),
  );
}

function nameAlreadyDescriptive(name: string) {
  const lower = name.toLowerCase();
  return lower.includes("madera") && name.length >= 28;
}

export function buildProductMetadataTitle(product: Product): string {
  if (product.seoTitle) {
    return product.seoTitle;
  }

  const name = product.name;
  const hasMadera = foldText(name).includes("madera");

  if (nameAlreadyDescriptive(name)) {
    return name;
  }

  const rules = CATEGORY_TITLE_RULES[product.category];
  if (!rules) {
    return hasMadera ? name : `${name} en Madera`;
  }

  // Sin tildes: «Futón» debe seguir contando como keyword «futon» (el title no cambia por la tilde).
  const hasKeyword = foldText(name).includes(rules.keyword);

  if (product.category === "Mesas") {
    if (isSideboard(name)) {
      return hasMadera ? name : `${name} en Madera Maciza`;
    }
    if (hasKeyword) {
      if (hasMadera || (impliesDiningTable(name) && name.length >= 30)) {
        return name;
      }
      if (isLivingRoomTable(name) || impliesDiningTable(name)) {
        return `${name} ${rules.defaultSuffix}`;
      }
      return `${name} ${rules.comedorSuffix}`;
    }
    return `${name} — Mesa de Comedor en Madera Maciza`;
  }

  if (hasKeyword) {
    if (hasMadera) {
      return name;
    }
    const suffix =
      product.category === "Sitiales" && rules.livingSuffix
        ? rules.livingSuffix
        : rules.comedorSuffix;
    return `${name} ${suffix}`;
  }

  const fallbackByCategory: Record<string, string> = {
    Mesas: "Mesa de Comedor en Madera Maciza",
    Sillas: "Silla de Comedor en Madera",
    Bancas: "Banca de Madera",
    Veladores: "Velador de Madera",
    Sitiales: "Sitial de Madera",
    Percheros: "Perchero de Madera",
    Pisos: "Piso de Madera",
    Futon: "Futón de Madera",
    Racks: "Rack de Madera",
    Repisas: "Repisa de Madera",
    Separadores: "Separador de Madera",
    Escritorios: "Escritorio de Madera",
  };

  return `${name} — ${fallbackByCategory[product.category] ?? "Mueble en Madera"}`;
}

export function buildProductMetadataDescription(product: Product, shortPitch: string): string {
  if (product.seoDescription) {
    return clampMetaDescription(product.seoDescription);
  }

  const base = shortPitch.trim();
  const cta = " Cotiza por WhatsApp con envío a todo Chile.";

  const hasCta =
    base.toLowerCase().includes("whatsapp") || base.toLowerCase().includes("cotiza");

  let description = hasCta ? base : `${base}${cta}`;

  if (hasListPrice(product)) {
    const priceHint = `Desde ${formatCLP(product.price)}.`;
    if (
      !description.toLowerCase().includes("desde $") &&
      [...description].length + [...priceHint].length + 1 <= DESCRIPTION_LIMIT
    ) {
      description = `${base} ${priceHint}${hasCta ? "" : cta}`.trim();
    }
  }

  return clampMetaDescription(description);
}

export function getProductSeo(product: Product, shortPitch: string) {
  return {
    metadataTitle: buildProductMetadataTitle(product),
    description: buildProductMetadataDescription(product, shortPitch),
  };
}
