import type { Product } from "@/data/products";

export type ProductImageAltInput = Pick<Product, "name" | "material" | "dimensions">;

/** Alt de una foto de producto usando solo nombre, material y medidas reales. */
export function productImageAlt(
  product: ProductImageAltInput,
  photo?: { index: number; total: number },
) {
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
