import { getCategoryOptions } from "@/lib/catalog";

export const ALL_PRODUCTS_COLLECTION_PATH = "/collections/todos-los-productos";

export type NavLink = {
  label: string;
  href: string;
  count?: number;
  isSubItem?: boolean;
};

export const tableSubNavLinks: NavLink[] = [
  { label: "Mesas de comedor", href: "/mesas-de-comedor", isSubItem: true },
  { label: "Mesas de centro", href: "/mesas-de-centro", isSubItem: true },
  { label: "Mesas redondas", href: "/mesas-redondas-de-madera", isSubItem: true },
];

export const collectionNavLinks: NavLink[] = getCategoryOptions().flatMap(
  ({ category, handle, count }) => {
    const entry: NavLink = {
      label: category,
      href: `/collections/${handle}`,
      count,
    };
    return handle === "mesas" ? [entry, ...tableSubNavLinks] : [entry];
  }
);

export const customMadeNavLinks = [
  { label: "Muebles en Chillán", href: "/muebles-chillan" },
  { label: "Puertas", href: "/puertas-a-medida" },
  { label: "Peldaños", href: "/peldanos-a-medida" },
  { label: "Cubiertas", href: "/cubiertas-a-medida" },
  { label: "Muebles de cocina", href: "/muebles-de-cocina-chillan" },
];

export const KIT_PERGOLA_PATH = "/kit-pergola";
