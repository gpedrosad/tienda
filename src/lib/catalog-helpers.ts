import type { Product } from "@/data/products";

export type ProductImageAltInput = Pick<Product, "name" | "material" | "dimensions" | "imageUrl" | "imageAlts">;

/** Devuelve true solo si el producto tiene precio de lista publicable (no es solo a cotizar). */
export function hasListPrice<T extends Pick<Product, "price" | "quoteOnly">>(
  product: T,
): product is T & { price: number } {
  return (
    !product.quoteOnly &&
    typeof product.price === "number" &&
    Number.isFinite(product.price) &&
    product.price > 0
  );
}

/** Alt de una foto de producto usando texto específico si existe, o nombre, material y medidas reales. */
export function productImageAlt(
  product: ProductImageAltInput,
  photo?: { index: number; total: number; src?: string },
) {
  const src = photo?.src ?? product.imageUrl;
  const customAlt = src ? product.imageAlts?.[src] : undefined;
  if (customAlt) return customAlt;

  const parts = [product.name];
  if (product.material) parts.push(product.material);
  if (product.dimensions?.diameter) {
    parts.push(`diámetro ${product.dimensions.diameter}`);
  } else if (product.dimensions?.width) {
    parts.push(`ancho ${product.dimensions.width}`);
  }

  let alt = parts.join(", ");
  if (photo && photo.total > 1) {
    alt += `, foto ${photo.index + 1} de ${photo.total}`;
  }
  return alt;
}

/** Minúsculas y sin tildes, para comparar textos («Trípode» = «tripode», «Futón» = «futon»). */
export function foldText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
