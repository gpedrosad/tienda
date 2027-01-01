/**
 * CATÁLOGO DE PRODUCTOS
 * 
 * Este archivo contiene todos los productos de la tienda.
 * No requiere backend ni base de datos - todo es estático.
 * 
 * CÓMO AGREGAR UN NUEVO PRODUCTO:
 * --------------------------------
 * Copia y pega este formato al final del array:
 * 
 * {
 *   id: "producto-unico-id",
 *   name: "Nombre del Producto",
 *   price: 99990,
 *   category: "Mesas" | "Sillas" | "Veladores" | "Racks" | "Repisas" | "Separadores" | "Percheros" | "Bancas" | "Sitiales" | "Escritorios" | "Futon",
 *   description: "Descripción breve del producto", // Opcional
 *   imageUrl: "/ruta/a/imagen.jpg", // Opcional
 *   handle: "producto-unico-id", // Opcional, URL amigable si difiere del id
 *   shortPitch: "Resumen comercial breve", // Opcional, 1-2 líneas para PDP
 *   features: ["Madera seleccionada", "Terminación resistente"], // Opcional
 *   dimensions: { width: "120 cm", depth: "60 cm", height: "45 cm" }, // Opcional
 *   material: "Madera de lenga", // Opcional
 *   finish: "Barniz natural", // Opcional
 *   productionDays: 15, // Opcional, días hábiles de fabricación
 *   inStock: true, // Opcional
 *   stockNote: "Fabricación a pedido" // Opcional
 * },
 * 
 * CÓMO EDITAR UN PRODUCTO:
 * ------------------------
 * Busca el producto por su nombre o id y modifica los campos que necesites.
 * 
 * CÓMO ELIMINAR UN PRODUCTO:
 * --------------------------
 * Busca el producto y elimina todo el objeto {} incluyendo la coma.
 * 
 * NOTAS:
 * - El precio debe ser un número sin puntos ni comas (ej: 369000 para $369.000)
 * - El id debe ser único y sin espacios (usa guiones)
 * - La categoría ayuda a filtrar productos (puedes agregar más categorías si lo necesitas)
 * - imageUrl es opcional - si no lo agregas, se mostrará un placeholder
 * - Los campos de ficha técnica son opcionales; la PDP solo muestra datos disponibles
 */

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductRelatedLink {
  href: string;
  title: string;
  description: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductDetailSection {
  heading: string;
  body: string;
}

export interface ProductBreadcrumbItem {
  name: string;
  path: string;
}

export interface Product {
  id: string;
  name: string;
  /** Precio de lista en CLP. Omitir en productos solo a cotizar (`quoteOnly: true`). */
  price?: number;
  /** Producto solo a cotizar: no muestra precio ni entra en feeds de productos. */
  quoteOnly?: boolean;
  /** Excluye explícitamente el producto de Google Merchant y cualquier feed. */
  excludeFromFeed?: boolean;
  category: string;
  description?: string;
  imageUrl?: string;
  handle?: string; // URL-friendly identifier para las páginas de producto
  shortPitch?: string;
  features?: string[];
  dimensions?: { width?: string; depth?: string; height?: string; diameter?: string };
  material?: string;
  finish?: string;
  productionDays?: number;
  /** Texto de plazo cuando la fabricación varía según proyecto y se confirma al cotizar. */
  productionNote?: string;
  inStock?: boolean;
  stockNote?: string;
  /** Aclaración del precio de lista, por ejemplo "desde" o "por metro lineal". */
  priceNote?: string;
  /** Frase visible bajo el precio (o bajo "A cotizar") en la ficha. */
  priceDetail?: string;
  /** Aviso visible bajo la galería (p. ej. imágenes referenciales). */
  galleryNotice?: string;
  /** Textos alt descriptivos por ruta de imagen en la galería. */
  imageAlts?: Record<string, string>;
  /** Filas personalizadas para la ficha técnica (reemplazan las genéricas si existen). */
  specRows?: ProductSpecRow[];
  /** Encabezado H2 para los bloques semánticos adicionales (medidas, madera, instalación, cuidados, despacho). */
  detailSectionsTitle?: string;
  /** Bloques semánticos H3 adicionales dentro de la ficha. */
  detailSections?: ProductDetailSection[];
  /** Preguntas frecuentes propias de la ficha. */
  faqs?: ProductFaq[];
  /** Enlaces relacionados (páginas de servicio y guías) visibles en la ficha. */
  relatedLinks?: ProductRelatedLink[];
  /** IDs explícitos de fichas relacionadas para cruces entre categorías. */
  relatedProductIds?: string[];
  /** Campos guiados para el mensaje prellenado de WhatsApp en productos a cotizar. */
  whatsappFields?: string[];
  /** Ruta de migas de pan padre (entre Inicio y la ficha) para productos ligados a landings. */
  breadcrumbTrail?: ProductBreadcrumbItem[];
  seoTitle?: string;
  seoDescription?: string;
  /** H1 de la ficha. Si falta, la página usa `name` (el nombre de catálogo). */
  h1?: string;
  /** Fecha ISO de la última edición de esta ficha. El sitemap la usa como lastmod. */
  updatedAt?: string;
}

export function getAllProducts(): Product[] {
  return products;
}

export const products: Product[] = [
  {
    id: "mesa-nordica",
    updatedAt: "2026-10-17",
    name: "Mesa Nórdica",
    price: 369000,
    category: "Mesas",
    imageUrl: "/images/mesa-nordica-1.jpg",
    shortPitch:
      "Mesa nórdica de madera para comedor: 160 × 90 × 75 cm, líneas simples y barniz a elección.",
    description:
      "Mesa nórdica de madera para comedor. Mide 160 × 90 × 75 cm y vale $369.000. Líneas simples, madera maciza y barniz natural o a elección. Fabricada en Chillán; si necesitas otra medida, cotiza por WhatsApp. El despacho se confirma aparte según comuna. Esta ficha es la mesa nórdica de 160 × 90 cm; el conjunto de mesas nórdicas, sillas y bancas está en [comedores nórdicos](/comedores-nordicos).",
    features: [
      "Mesa de comedor estilo nórdico",
      "160 × 90 × 75 cm",
      "Madera maciza, barniz a elección",
      "Fabricación en Chillán",
    ],
    dimensions: { width: "160 cm", depth: "90 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz natural o a elección",
    productionDays: 15,
    seoTitle: "Mesa Nórdica de Comedor de 160×90 cm | Madera Maciza",
    seoDescription:
      "La mesa nórdica de comedor mide 160×90×75 cm, es de madera maciza con barniz a elección y vale $369.000. Cotiza por WhatsApp.",
  },
  {
    id: "piso-osaka",
    updatedAt: "2026-09-06",
    name: "Piso Osaka",
    price: 139990,
    category: "Pisos",
    imageUrl: "/images/piso-osaka-main.jpg",
    shortPitch: "Piso alto de madera modelo Osaka, con asiento firme y acabado natural, para barras y mesadas.",
    description:
      "El Piso Osaka de Idea Madera es un asiento alto de madera pensado para barras de cocina, mesadas y espacios de estar. Su diseño limpio y su acabado natural se adaptan a interiores contemporáneos. Cotiza por WhatsApp cantidad, terminación y despacho según tu comuna.",
    features: [
      "Asiento alto de madera con acabado natural",
      "Ideal para barras de cocina y mesadas",
      "Diseño limpio y atemporal",
      "Cotización por unidad según cantidad y terminación",
    ],
    material: "Madera seleccionada",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Piso Osaka de Madera | Asiento Alto para Barra",
    seoDescription:
      "Piso Osaka de madera: asiento alto para barra de cocina o mesada, fabricado en Chile. Cotiza cantidad y terminación por WhatsApp con envío a todo el país.",
  },
  {
    id: "silla-kentucky",
    updatedAt: "2026-11-09",
    name: "Silla Kentucky",
    price: 279000,
    category: "Sillas",
    imageUrl: "/images/silla-kentucky-1.jpg",
    shortPitch:
      "Silla Kentucky de madera: silla de descanso reclinada, de listones y estructura maciza, con terminación artesanal.",
    description:
      "La Silla Kentucky es una silla de descanso de listones de madera, reclinada, fabricada en Chillán. Cuesta $279.000 y viene en barniz natural o negro. Cotiza cantidad y terminación por WhatsApp; retiro en taller o envío a todo Chile.",
    features: [
      "Silla de descanso reclinada",
      "Listones de madera maciza",
      "Terminación barniz natural o negro",
      "Fabricación en Chillán",
    ],
    material: "Madera maciza",
    finish: "Barniz natural o negro",
    productionDays: 15,
    seoTitle: "Silla Kentucky de madera reclinada",
    seoDescription:
      "Silla Kentucky de madera maciza, reclinada y de listones, $279.000. Fabricada en Chillán; retiro en taller o envío a todo Chile. Cotiza por WhatsApp.",
  },
  {
    id: "mesa-comedor-tripode",
    updatedAt: "2026-12-09",
    name: "Mesa de comedor Trípode",
    price: 699000,
    category: "Mesas",
    imageUrl: "/images/mesa-tripode-1.jpg",
    shortPitch:
      "Mesa de comedor Trípode rectangular en madera natural: 220 × 100 × 75 cm, patas inclinadas para 6 a 8 comensales.",
    description:
      "La Mesa de comedor Trípode es una de las piezas más reconocidas de Idea Madera: patas inclinadas y tablero rectangular de 220 × 100 × 75 cm en madera maciza con barniz natural. Ideal para 6 a 8 comensales en comedores amplios. Distinta de la Trípode negra (misma medida, terminación oscura) y de las Trípode redondas. Revisa la guía de medidas de mesa de comedor o explora otras mesas de la colección. Cotiza terminación y despacho por WhatsApp.",
    features: [
      "Patas trípode de diseño icónico",
      "Tablero rectangular 220 × 100 cm",
      "Ideal para 6 a 8 comensales",
      "Barniz natural, fabricación a pedido en Chile",
    ],
    dimensions: { width: "220 cm", depth: "100 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Mesa Comedor Trípode 220×100 cm | Madera Natural",
    seoDescription:
      "Mesa de comedor Trípode en madera maciza, 220×100 cm con barniz natural. Patas inclinadas para 6 a 8 comensales. Desde $699.000, cotiza por WhatsApp.",
  },
  {
    id: "sillon-lombardo-dos-cuerpos",
    updatedAt: "2026-01-17",
    name: "Sillón Lombardo dos cuerpos",
    price: 495990,
    category: "Sitiales",
  },
  {
    id: "mesa-comedor-liguria",
    updatedAt: "2026-01-17",
    name: "Mesa Comedor Liguria",
    price: 497000,
    category: "Mesas",
  },
  {
    id: "mesa-centro-hairpin",
    updatedAt: "2026-10-17",
    name: "Mesa de Centro Modelo Hairpin",
    price: 159990,
    category: "Mesas",
    imageUrl: "/images/mesa-de-centro-hairpin-main.webp",
    shortPitch:
      "Mesa de centro Hairpin de 100 × 50 × 45 cm: patas metálicas mid-century y tablero de madera maciza para living.",
    description:
      "La Mesa de Centro Hairpin mide 100 × 50 × 45 cm: tablero de madera maciza con barniz natural y patas metálicas tipo hairpin, el clásico mid-century para living. Es compacta y liviana visualmente, distinta de la Roma (120 × 60 × 45 cm) y de la Trípode ratona (100 × 60 × 40 cm, patas inclinadas). Mira otras piezas en [mesas de centro](/mesas-de-centro) o cotiza por WhatsApp.",
    features: [
      "Estilo mid-century con patas hairpin",
      "Tablero en madera maciza",
      "100 × 50 × 45 cm",
      "Formato compacto para living",
    ],
    dimensions: { width: "100 cm", depth: "50 cm", height: "45 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Mesa Centro Hairpin 100×50 cm | Living Mid-Century",
    seoDescription:
      "Mesa de centro Hairpin en madera maciza, 100×50×45 cm, patas metálicas mid-century y barniz natural para living. Desde $159.990, cotiza por WhatsApp.",
  },
  {
    id: "repisa-madera-moderna",
    updatedAt: "2026-01-17",
    name: "Repisa de madera moderna",
    price: 59990,
    category: "Repisas",
  },
  {
    id: "repisa-madera-catania",
    updatedAt: "2026-01-17",
    name: "Repisa de madera modelo Catania",
    price: 59990,
    category: "Repisas",
  },
  {
    id: "mesa-comedor-genova",
    updatedAt: "2026-01-17",
    name: "Mesa Comedor Genova",
    price: 467000,
    category: "Mesas",
  },
  {
    id: "mesa-comedor-frida",
    updatedAt: "2026-01-17",
    name: "Mesa Comedor Frida",
    price: 679000,
    category: "Mesas",
  },
  {
    id: "mesa-comedor-frida-negra",
    updatedAt: "2026-01-17",
    name: "Mesa Comedor Frida Negra",
    price: 670000,
    category: "Mesas",
  },
  {
    id: "mesa-comedor-niza",
    updatedAt: "2026-10-17",
    name: "Mesa Comedor Niza",
    price: 689900,
    category: "Mesas",
    imageUrl: "/images/mesa-madera-niza-main.jpg",
    shortPitch: "Mesa de comedor rectangular en madera con línea sobria y terminación premium.",
    description:
      "La Mesa Comedor Niza ofrece un diseño rectangular equilibrado para familias y espacios de reunión. Su construcción en madera maciza prioriza durabilidad y una superficie amplia para el día a día. Es una opción versátil para quienes buscan elegancia sin exceso de ornamentación.",
    features: [
      "Formato rectangular amplio",
      "Madera maciza de alta resistencia",
      "Estilo sobrio para comedores modernos",
      "Terminación cuidada en taller propio",
    ],
    dimensions: { width: "200 cm", depth: "100 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Mesa Comedor Niza 200×100×75 cm | Madera Maciza",
    seoDescription:
      "Mesa de comedor Niza, 200×100×75 cm, madera maciza y barniz natural. Desde $689.900, cotiza por WhatsApp con envío a todo Chile.",
  },
  {
    id: "mesa-comedor-tripode-redonda",
    updatedAt: "2026-12-09",
    name: "Mesa de comedor Trípode redonda",
    price: 729900,
    category: "Mesas",
    imageUrl: "/images/mesa-tripode-redonda-vista-1.jpg",
    shortPitch:
      "Mesa de comedor Trípode redonda en madera natural: Ø140 × 75 cm, patas inclinadas y tablero circular.",
    description:
      "La Mesa Trípode Redonda es una mesa de comedor circular de madera maciza de Ø140 cm y 75 cm de alto, con patas inclinadas y barniz natural, fabricada en Chile por Idea Madera. El tablero redondo favorece la conversación; la guía de medidas usa Ø140 cm como referencia para 6-8 personas. Distinta de la Trípode rectangular (220 × 100 cm) y de la Trípode redonda negra (Ø150 cm). Explora otras mesas de la colección o cotiza por WhatsApp con envío a todo Chile.",
    features: [
      "Formato redondo Ø140 cm con patas trípode",
      "Madera maciza con barniz natural",
      "Referencia 6-8 personas (guía de medidas)",
      "Diseño icónico Idea Madera",
    ],
    dimensions: { diameter: "140 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Mesa de Comedor Redonda de Madera 140 cm | Trípode",
    seoDescription:
      "Mesa redonda de comedor en madera maciza, Ø140 × 75 cm, patas trípode y barniz natural. Para 6-8 personas. Desde $729.900, cotiza por WhatsApp.",
  },
  {
    id: "silla-milan-lenga",
    updatedAt: "2026-10-26",
    name: "Silla Milán Lenga",
    price: 199000,
    category: "Sillas",
    shortPitch: "Silla de lenga con diseño contemporáneo, liviana y resistente para comedor diario.",
    description:
      "La Silla Milán en madera de lenga es una pieza contemporánea fabricada en Chile para comedores y espacios de estar. Con diseño liviano, líneas limpias y madera de lenga seleccionada, aporta tonos cálidos y durabilidad para el uso diario. Ideal para combinar con mesas de comedor de madera maciza. Cotiza cantidad, terminación y despacho por WhatsApp.",
    features: [
      "Madera de lenga seleccionada",
      "Diseño contemporáneo liviano",
      "Resistente al uso diario",
      "Combina con mesas Idea Madera",
    ],
    material: "Madera de lenga",
    finish: "Barniz natural",
    productionDays: 15,
    imageUrl: "/images/silla-milan-lenga-main.jpg",
    seoTitle: "Silla Milán Lenga | Comedor Madera Maciza",
    seoDescription:
      "Silla Milán en madera de lenga, diseño contemporáneo liviano para comedor diario. Desde $199.000. Cotiza por WhatsApp con envío a todo Chile.",
  },
  {
    id: "perchero-madera-verona",
    updatedAt: "2027-01-01",
    name: "Perchero de madera modelo Verona",
    price: 149990,
    category: "Percheros",
    imageUrl: "/images/perchero-verona-1.jpg",
    shortPitch: "Perchero de madera para recibidor con diseño funcional y terminación artesanal.",
    description:
      "El Perchero Verona organiza abrigos, bolsos y accesorios en el recibidor con la calidez de la madera. Su estructura estable y líneas simples aportan orden sin recargar el espacio. Una pieza práctica con acabado cuidado, ideal para entradas de casa u oficina.",
    features: [
      "Estructura estable en madera",
      "Diseño funcional para recibidor",
      "Terminación artesanal",
      "Combina con muebles Idea Madera",
    ],
    dimensions: { width: "90 cm", depth: "45 cm", height: "180 cm" },
    seoTitle: "Perchero de Madera Maciza Verona 90×180 cm",
    seoDescription:
      "Perchero de madera maciza con barniz natural: 90 cm de ancho, 45 de fondo y 180 de alto. $149.990, hecho en Chillán. Cotiza el despacho por WhatsApp.",
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
  },
  {
    id: "mesa-comedor-redonda-ferrara",
    updatedAt: "2026-10-17",
    name: "Mesa de comedor redonda modelo Ferrara",
    price: 799000,
    category: "Mesas",
    imageUrl: "/images/mesa-ferrara-redonda-3.jpg",
    shortPitch:
      "Mesa de comedor redonda Ferrara, Ø140 cm y 75 cm de alto, en madera maciza con base estable.",
    description:
      "La Mesa Ferrara redonda mide Ø140 cm y 75 cm de alto, en madera maciza con barniz natural y base estable. El formato circular favorece la cercanía y la circulación en espacios compactos. Comparte el diámetro con la Trípode redonda (Ø140 cm, patas inclinadas) y es más chica que la Novara (Ø150 cm). Cotiza por WhatsApp.",
    features: [
      "Formato redondo Ø140 cm",
      "Base estable en madera maciza",
      "Ideal para espacios compactos",
      "Terminación artesanal Idea Madera",
    ],
    dimensions: { diameter: "140 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Mesa Comedor Ferrara Redonda Ø140 cm | Madera Maciza",
    seoDescription:
      "Mesa de comedor redonda Ferrara, Ø140×75 cm, en madera maciza con barniz natural, desde $799.000. Cotiza por WhatsApp.",
  },
  {
    id: "banca-griega",
    updatedAt: "2026-06-15",
    name: "Banca Griega",
    price: 279000,
    category: "Bancas",
    imageUrl: "/images/banca-griega-1.jpg",
    shortPitch: "Banca de madera estilo griego para comedor, hall o pie de cama con líneas clásicas.",
    description:
      "La Banca Griega destaca por su silueta clásica y construcción sólida en madera maciza. Funciona como asiento extra en comedor, recibidor o dormitorio. Su diseño atemporal combina con mesas y sillas de la línea Idea Madera.",
    features: [
      "Silueta clásica estilo griego",
      "Madera maciza resistente",
      "Versátil para comedor o recibidor",
      "Terminación natural cuidada",
    ],
    dimensions: { width: "130 cm", depth: "40 cm", height: "45 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
  },
  {
    id: "banca-griega-negra",
    updatedAt: "2026-01-17",
    name: "Banca Griega Negra",
    price: 279000,
    category: "Bancas",
  },
  {
    id: "sitial-hank-nogal",
    updatedAt: "2026-06-15",
    name: "Sitial Hank Nogal",
    price: 459990,
    category: "Sitiales",
    imageUrl: "/images/sitial-hank-nogal-main.jpg",
    shortPitch: "Sitial de madera nogal con diseño robusto para living, hall o espacios de descanso.",
    description:
      "El Sitial Hank en nogal aporta presencia y comodidad a living y espacios de estar. Su madera nogal ofrece tonos profundos y una construcción sólida pensada para el uso diario. Una pieza de autor que eleva la estética del ambiente.",
    features: [
      "Madera nogal con tonos profundos",
      "Construcción robusta y cómoda",
      "Ideal para living o hall",
      "Diseño con presencia visual",
    ],
    material: "Madera nogal",
    finish: "Barniz natural",
    productionDays: 15,
  },
  {
    id: "sitial-hank-negro",
    updatedAt: "2026-10-13",
    name: "Sitial Hank Negro",
    price: 459990,
    category: "Sitiales",
    imageUrl: "/images/sitial-hank-nero-main.jpg",
    shortPitch: "Sitial Hank en terminación negra, elegante y versátil para living contemporáneo.",
    description:
      "El Sitial Hank Negro es un sillón individual de madera maciza con terminación en barniz negro, fabricado en Chile por Idea Madera. Estructura robusta y cómoda ideal para living, sala de lectura, oficina o dormitorio principal en espacios que buscan un acento sofisticado sin perder la calidez de la madera. Complementa con otros sitiales de madera de la colección. Cotiza por WhatsApp con envío a todo Chile.",
    features: [
      "Terminación negra elegante",
      "Estructura sólida y cómoda",
      "Ideal para interiores modernos",
      "Pieza de autor Idea Madera",
    ],
    material: "Madera maciza",
    finish: "Barniz negro",
    productionDays: 15,
    seoTitle: "Sitial Hank Negro | Sillón Madera Maciza Living",
    seoDescription:
      "Sitial Hank Negro en madera maciza con terminación elegante para living, oficina o dormitorio. Desde $459.990, cotiza por WhatsApp con envío a todo Chile.",
  },
  {
    id: "banca-capri",
    updatedAt: "2026-06-15",
    name: "Banca Capri",
    price: 259000,
    category: "Bancas",
    imageUrl: "/images/banca-capri-madera-main.jpg",
    shortPitch: "Banca de madera natural para comedor, recibidor o pie de cama con estilo minimalista.",
    description:
      "La Banca Capri suma asientos extra con un diseño simple y funcional. Funciona en comedores, recibidores o al pie de la cama. Su madera natural aporta calidez y combina con la línea de mesas y sillas Idea Madera. Cotiza medidas y terminación según tu espacio.",
    features: [
      "Diseño minimalista versátil",
      "Madera natural con buena resistencia",
      "Ideal para comedor o recibidor",
      "Combina con línea Capri",
    ],
    dimensions: { width: "120 cm", depth: "35 cm", height: "45 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
  },
  {
    id: "banca-capri-negra",
    updatedAt: "2026-06-15",
    name: "Banca Capri Negra",
    price: 259000,
    category: "Bancas",
    imageUrl: "/images/banca-capri-negra-main.jpg",
    shortPitch: "Banca Capri en madera negra, minimalista y versátil para comedor o recibidor.",
    description:
      "La Banca Capri Negra ofrece el mismo diseño funcional de la línea Capri con una terminación oscura contemporánea. Perfecta para sumar asientos en comedor, recibidor o pie de cama. Combina con mesas y sillas de terminación negra Idea Madera.",
    features: [
      "Terminación negra contemporánea",
      "Diseño minimalista Capri",
      "Versátil para varios espacios",
      "Madera maciza resistente",
    ],
    dimensions: { width: "120 cm", depth: "35 cm", height: "45 cm" },
    material: "Madera maciza",
    finish: "Barniz negro",
    productionDays: 15,
  },
  {
    id: "mesa-centro-ferrara",
    updatedAt: "2026-10-17",
    name: "Mesa Centro Ferrara",
    price: 379000,
    category: "Mesas",
    imageUrl: "/images/mesa-centro-ferrara-main.webp",
    shortPitch: "Mesa de centro Ferrara en madera con diseño elegante para living y sala de estar.",
    description:
      "La Mesa Centro Ferrara complementa la línea Ferrara con un formato pensado para living. Su madera maciza y proporciones equilibradas permiten apoyar decoración y objetos del día a día con estilo. Terminación artesanal Idea Madera.",
    features: [
      "Línea Ferrara para living",
      "Madera maciza con acabado prolijo",
      "Proporciones equilibradas",
      "Superficie resistente al uso diario",
    ],
    dimensions: { width: "110 cm", depth: "60 cm", height: "45 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
  },
  {
    id: "mesa-centro-roma",
    updatedAt: "2026-11-10",
    name: "Mesa de centro Roma",
    h1: "Mesa de centro Roma de madera",
    price: 359990,
    category: "Mesas",
    imageUrl: "/images/mesa-centro-roma-main.jpg",
    shortPitch:
      "Mesa de centro Roma de madera maciza para el living: 120 × 60 × 45 cm, barniz natural, frente al sofá. No es la mesa de comedor Roma.",
    description:
      "La mesa de centro Roma es una mesa ratona de madera maciza para el living, fabricada en Chillán, de 120 × 60 × 45 cm. Pieza baja frente al sofá, con barniz natural. No es la mesa de comedor Roma. Las otras mesas ratonas están en [mesas de centro](/mesas-de-centro). Cotiza terminación y despacho por WhatsApp.",
    features: [
      "Mesa de centro / ratona para living",
      "120 × 60 × 45 cm",
      "Madera maciza, barniz natural",
      "No es la mesa de comedor Roma",
    ],
    dimensions: { width: "120 cm", depth: "60 cm", height: "45 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Mesa de Centro Roma de Madera | 120×60×45",
    seoDescription:
      "Mesa de centro Roma de madera maciza, 120×60×45 cm, para el living. No es la mesa de comedor Roma. Desde $359.990. Cotiza por WhatsApp.",
  },
  {
    id: "mesa-frida-redonda",
    updatedAt: "2026-10-17",
    name: "Mesa Frida Redonda",
    price: 699990,
    category: "Mesas",
    imageUrl: "/images/mesa-frida-redonda-main.jpg",
    shortPitch: "Mesa de comedor redonda Frida en madera, diseño cálido para reuniones familiares.",
    description:
      "La Mesa Frida Redonda convoca a la mesa con un formato circular en madera maciza. Su diseño cálido y base estable la hacen ideal para comedores familiares y espacios de convivencia. Cotiza medidas y terminación por WhatsApp.",
    features: [
      "Formato redondo para convivencia",
      "Madera maciza de alta calidad",
      "Base estable y diseño cálido",
      "Ideal para comedor familiar",
    ],
    dimensions: { diameter: "150 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
  },
  {
    id: "velador-cubo",
    updatedAt: "2026-11-17",
    name: "Velador Cubo",
    price: 270000,
    category: "Veladores",
    imageUrl: "/images/velador-cubo-main.jpg",
    shortPitch: "Velador de madera con diseño cúbico minimalista para dormitorio contemporáneo.",
    description:
      "El Velador Cubo aporta funcionalidad y estética limpia al dormitorio. Su forma cúbica en madera maciza ofrece superficie de apoyo y un diseño que combina con interiores modernos. Terminación cuidada y fabricación chilena Idea Madera.",
    features: [
      "Diseño cúbico minimalista",
      "Madera maciza resistente",
      "Ideal para dormitorio moderno",
      "Superficie práctica de apoyo",
    ],
    dimensions: { width: "45 cm", depth: "45 cm", height: "50 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Velador de Madera para Dormitorio Moderno | Cubo 45×45 cm",
    seoDescription:
      "Velador de madera maciza para dormitorio moderno, medidas 45×45×50 cm y barniz natural. Desde $270.000. Cotiza por WhatsApp con envío a todo Chile.",
  },
  {
    id: "arrimo-griego",
    updatedAt: "2026-06-15",
    name: "Arrimo Griego",
    price: 289000,
    category: "Mesas",
    imageUrl: "/images/arrimo-griego-main.jpg",
    shortPitch: "Arrimo de madera estilo griego para hall, living o comedor con almacenamiento elegante.",
    description:
      "El Arrimo Griego combina la estética clásica de la línea griega con funcionalidad de apoyo y almacenamiento. Ideal para hall, living o comedor como pieza decorativa y práctica. Fabricado en madera maciza con terminación artesanal.",
    features: [
      "Estilo clásico línea Griega",
      "Función de apoyo y almacenamiento",
      "Madera maciza con buena resistencia",
      "Versátil para hall o living",
    ],
    dimensions: { width: "120 cm", depth: "40 cm", height: "85 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
  },
  {
    id: "mesa-tripode-redonda-negra",
    updatedAt: "2026-12-09",
    name: "Mesa Trípode Redonda Negra",
    price: 820000,
    category: "Mesas",
    imageUrl: "/images/mesa-roma-redonda-negra-main.jpg",
    shortPitch:
      "Mesa Trípode redonda negra para comedor: Ø150 × 75 cm, patas inclinadas y terminación oscura.",
    description:
      "La Mesa Trípode Redonda Negra lleva el diseño de patas inclinadas a un tablero circular de Ø150 cm y 75 cm de alto, con terminación en barniz negro. Pieza de comedor contemporánea, distinta de la Trípode redonda en barniz natural (Ø140 cm) y de la Trípode rectangular negra (220 × 100 cm). Revisa la guía de medidas de mesa de comedor o explora otras mesas de la colección. Cotiza por WhatsApp con envío a todo Chile.",
    features: [
      "Patas trípode en terminación negra",
      "Tablero redondo Ø150 cm en madera maciza",
      "Barniz negro para comedores modernos",
      "Diseño icónico de la casa",
    ],
    dimensions: { diameter: "150 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz negro",
    productionDays: 15,
    seoTitle: "Mesa Trípode Redonda Negra Ø150 cm | Madera Maciza",
    seoDescription:
      "Mesa Trípode redonda negra en madera maciza, Ø150 cm con patas inclinadas. Terminación oscura para comedor. Desde $820.000, cotiza por WhatsApp.",
  },
  {
    id: "mesa-tripode-ratona",
    updatedAt: "2026-11-10",
    name: "Mesa ratona trípode",
    h1: "Mesa trípode ratona de madera",
    price: 399990,
    category: "Mesas",
    imageUrl: "/images/mesa-tripode-ratona-vista-1.jpg",
    shortPitch:
      "Mesa trípode ratona de madera maciza para el living: patas inclinadas, 100 × 60 × 40 cm y barniz natural. Fabricada en Chillán.",
    description:
      "Esta mesa trípode ratona es una mesa de centro de madera maciza para el living: tres patas inclinadas y barniz natural. Mide 100 × 60 × 40 cm y vale $399.990. Va frente al sofá; las patas dejan espacio para las piernas y la pieza se ve liviana. Las mesas ratonas del catálogo están en [mesas de centro](/mesas-de-centro). El largo, el fondo y la altura se explican en la [guía de medidas de mesa de centro](/guias/medidas-mesa-de-centro). Fabricada en Chillán; cotiza terminación y despacho por WhatsApp.",
    features: [
      "Mesa trípode de madera maciza",
      "Mesa ratona y mesa de centro baja",
      "Patas inclinadas estilo trípode orgánico",
      "100 × 60 × 40 cm",
      "Fabricación en Chillán",
    ],
    dimensions: { width: "100 cm", depth: "60 cm", height: "40 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Mesa Trípode Ratona de Madera | 100×60×40",
    seoDescription:
      "Mesa trípode ratona de madera maciza, 100×60×40 cm, patas inclinadas y barniz natural. $399.990. Cotiza por WhatsApp, envío a todo Chile.",
  },
  {
    id: "mesa-comedor-tripode-negra",
    updatedAt: "2026-12-09",
    name: "Mesa de comedor Trípode Negra",
    price: 699000,
    category: "Mesas",
    imageUrl: "/images/mesa-tripode-negra-2.jpg",
    shortPitch: "Mesa de comedor trípode en madera negra, pieza central con diseño contemporáneo.",
    description:
      "La Mesa de Comedor Trípode Negra es una pieza de madera maciza de 220×100 cm con patas inclinadas y terminación en barniz negro, fabricada en Chile por Idea Madera. Diseño icónico que combina presencia visual y calidez natural para comedores modernos y contemporáneos. Ideal para proyectos de interiorismo que buscan una mesa de comedor con carácter. Consulta la guía de medidas para mesa de comedor o explora otras mesas de la colección. Fabricación a pedido, cotiza por WhatsApp con envío a todo Chile.",
    features: [
      "Patas trípode en terminación negra",
      "Tablero macizo resistente",
      "Ideal para comedores modernos",
      "Diseño distintivo Idea Madera",
    ],
    dimensions: { width: "220 cm", depth: "100 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz negro",
    productionDays: 15,
    seoTitle: "Mesa Comedor Trípode Negra 220×100 cm | Madera Maciza",
    seoDescription:
      "Mesa de comedor Trípode Negra en madera maciza, 220×100 cm con terminación negra. Diseño contemporáneo para 6-8 personas. Desde $699.000.",
  },
  {
    id: "mesa-comedor-roma-negra",
    updatedAt: "2026-10-17",
    name: "Mesa Comedor Roma Madera Negra",
    price: 699000,
    category: "Mesas",
    imageUrl: "/images/mesa-roma-negra-main.jpg",
    shortPitch: "Mesa de comedor Roma en madera negra, elegante y robusta para espacios contemporáneos.",
    description:
      "La Mesa de Comedor Roma Negra es una pieza de madera maciza de 200×100 cm con terminación en barniz oscuro, fabricada en Chile por Idea Madera. Construcción robusta para uso diario en comedores familiares o proyectos de interiorismo moderno. La línea Roma también está disponible en madera natural. Complementa con sillas de comedor de madera o revisa la guía para elegir medidas de mesa de comedor. Cotiza por WhatsApp con envío a todo Chile.",
    features: [
      "Línea Roma en terminación negra",
      "Madera maciza de alta resistencia",
      "Ideal para comedores contemporáneos",
      "Fabricación chilena Idea Madera",
    ],
    dimensions: { width: "200 cm", depth: "100 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz negro",
    productionDays: 15,
    seoTitle: "Mesa Comedor Roma Negra 200×100 cm | Madera Maciza",
    seoDescription:
      "Mesa de comedor Roma Negra en madera maciza, 200×100 cm con terminación oscura. Robusta para 6-8 personas. Desde $699.000, cotiza por WhatsApp.",
  },
  {
    id: "mesa-comedor-roma-natural",
    updatedAt: "2026-10-17",
    name: "Mesa Comedor Roma Madera Natural",
    price: 699000,
    category: "Mesas",
    imageUrl: "/images/mesa-comedor-roma-madera-main.jpg",
    shortPitch: "Mesa de comedor Roma en madera natural, cálida y resistente para el uso diario.",
    description:
      "La Mesa Comedor Roma Natural realza la veta y tono de la madera maciza en un formato amplio para comedores. Es una pieza central duradera con estética cálida, pensada para familias y espacios de reunión frecuente.",
    features: [
      "Madera natural con veta visible",
      "Formato amplio para comedor",
      "Construcción sólida y duradera",
      "Terminación artesanal Idea Madera",
    ],
    dimensions: { width: "200 cm", depth: "100 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
  },
  {
    id: "mesa-comedor-cantabria",
    updatedAt: "2026-11-17",
    name: "Mesa Comedor Madera Modelo Cantabria",
    price: 999000,
    category: "Mesas",
    imageUrl: "/images/mesa-comedor-madera-modelo-cantabria-main.jpg",
    shortPitch:
      "Mesa de comedor Cantabria de gran formato, 240 × 110 × 75 cm, en madera maciza para reuniones grandes.",
    description:
      "La Mesa Cantabria es una pieza de gran formato: 240 × 110 × 75 cm en madera maciza con barniz natural, para comedores que reciben familia y visitas. El tablero es más largo que la Roma (200 × 100 cm) y que la Trípode rectangular (220 × 100 cm). Cotiza por WhatsApp.",
    features: [
      "Gran formato para comedor amplio",
      "240 × 110 × 75 cm",
      "Tablero macizo de alta resistencia",
      "Fabricación a pedido en taller propio",
    ],
    dimensions: { width: "240 cm", depth: "110 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Mesa Comedor 240 cm Larga de Madera Maciza | Cantabria",
    seoDescription:
      "Mesa comedor 240×110×75 cm en madera maciza con barniz natural, más larga que Roma y Trípode. Desde $999.000, cotiza por WhatsApp con envío a todo Chile.",
  },
  {
    id: "mesa-comedor-redonda-novara",
    updatedAt: "2026-10-17",
    name: "Mesa Comedor Redonda Modelo Novara",
    price: 719990,
    category: "Mesas",
    imageUrl: "/images/mesa-comedor-redonda-modelo-novara-main.jpg",
    shortPitch: "Mesa de comedor redonda en madera con estilo moderno y base robusta.",
    description:
      "La Mesa de Comedor Redonda Novara es una pieza de madera maciza con diámetro de 150 cm y diseño moderno, fabricada en Chile por Idea Madera. Su base estable y tablero circular favorecen la conversación y optimizan el espacio en comedores integrados, cocinas abiertas o salones familiares. El formato redondo permite acomodar de 6 a 8 personas cómodamente. Explora otras mesas de comedor de madera o consulta la guía de medidas para elegir el tamaño ideal. Cotiza por WhatsApp con envío a todo Chile.",
    features: [
      "Diseño redondo moderno",
      "Base robusta en madera maciza",
      "Ideal para comedores integrados",
      "Terminación premium Idea Madera",
    ],
    dimensions: { diameter: "150 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
    seoTitle: "Mesa Comedor Redonda Novara Ø150 cm | Madera Maciza",
    seoDescription:
      "Mesa de comedor redonda Novara en madera maciza, Ø150 cm para 6-8 personas. Diseño moderno con base robusta. Desde $719.990, cotiza por WhatsApp.",
  },
  {
    id: "futon-noruega",
    updatedAt: "2026-12-09",
    name: "Futón Noruega",
    price: 499990,
    category: "Futon",
    imageUrl: "/images/futon-madera-modelo-noruega-main.jpg",
    shortPitch: "Futón de madera modelo Noruega, funcional y cálido para living o dormitorio de visitas.",
    description:
      "El Futón Noruega combina estructura en madera con un diseño funcional para living o dormitorio de visitas. Aporta asiento extra y posibilidad de descanso sin perder la estética cálida de Idea Madera. Cotiza terminación y medidas por WhatsApp.",
    features: [
      "Estructura en madera maciza",
      "Funcional para living o visitas",
      "Diseño nórdico inspirado",
      "Terminación cuidada en taller propio",
    ],
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
  },
  {
    id: "mesa-comedor-bolonia",
    updatedAt: "2026-10-17",
    name: "Mesa de comedor Bolonia",
    price: 679900,
    category: "Mesas",
    imageUrl: "/images/mesa-bolonia-main.jpg",
    shortPitch: "Mesa de comedor Bolonia en madera maciza, equilibrio entre elegancia y uso diario.",
    description:
      "La Mesa de comedor Bolonia ofrece un diseño equilibrado para familias y espacios de reunión. Su tablero en madera maciza y líneas sobrias la convierten en una opción versátil para comedores clásicos y contemporáneos. Fabricada en Chile por Idea Madera.",
    features: [
      "Diseño sobrio y versátil",
      "Tablero en madera maciza",
      "Ideal para comedor familiar",
      "Terminación premium en taller propio",
    ],
    dimensions: { width: "200 cm", depth: "100 cm", height: "75 cm" },
    material: "Madera maciza",
    finish: "Barniz natural",
    productionDays: 15,
  },
  {
    id: "perchero-sofia",
    updatedAt: "2026-01-17",
    name: "Perchero Sofía",
    price: 229990,
    category: "Percheros",
  },
  {
    id: "banca-luisa",
    updatedAt: "2026-01-17",
    name: "Banca Luisa",
    price: 289990,
    category: "Bancas",
  },
  {
    id: "rack-oslo",
    updatedAt: "2026-01-17",
    name: "Rack Oslo",
    price: 719990,
    category: "Racks",
  },
  {
    id: "repisa-taipei",
    updatedAt: "2026-01-17",
    name: "Repisa Taipei",
    price: 69990,
    category: "Repisas",
  },
  {
    id: "mesa-centro-taipei",
    updatedAt: "2026-01-17",
    name: "Mesa centro Taipei",
    price: 379990,
    category: "Mesas",
  },
  {
    id: "rack-bali",
    updatedAt: "2026-01-17",
    name: "Rack Bali",
    price: 279990,
    category: "Racks",
  },
  {
    id: "mesa-centro-bali",
    updatedAt: "2026-01-17",
    name: "Mesa de centro Bali",
    price: 419990,
    category: "Mesas",
  },
  {
    id: "rack-osaka",
    updatedAt: "2026-01-17",
    name: "Rack Osaka",
    price: 529990,
    category: "Racks",
  },
  {
    id: "rack-tokio",
    updatedAt: "2026-01-17",
    name: "Rack Tokio",
    price: 569990,
    category: "Racks",
  },
  {
    id: "velador-tokio",
    updatedAt: "2026-01-17",
    name: "Velador Tokio",
    price: 379990,
    category: "Veladores",
  },
  {
    id: "mesa-comedor-osaka",
    updatedAt: "2026-01-17",
    name: "Mesa de comedor Osaka",
    price: 879990,
    category: "Mesas",
  },
  {
    id: "mesa-comedor-luisa",
    updatedAt: "2026-01-17",
    name: "Mesa de comedor Luisa",
    price: 789990,
    category: "Mesas",
  },
  {
    id: "rack-kyoto",
    updatedAt: "2026-01-17",
    name: "Rack Kyoto",
    price: 789990,
    category: "Racks",
  },
  {
    id: "rack-helsinki",
    updatedAt: "2026-01-17",
    name: "Rack Helsinki",
    price: 639990,
    category: "Racks",
  },
  {
    id: "escritorio-mid-century",
    updatedAt: "2026-01-17",
    name: "Escritorio Mid Century",
    price: 469990,
    category: "Escritorios",
  },
  {
    id: "escritorio-mid-century-negro",
    updatedAt: "2026-01-17",
    name: "Escritorio Mid Century Negro",
    price: 469990,
    category: "Escritorios",
  },
  {
    id: "mesa-comedor-praga",
    updatedAt: "2026-01-17",
    name: "Mesa de comedor Praga",
    price: 759990,
    category: "Mesas",
  },
  {
    id: "mesa-centro-seul",
    updatedAt: "2026-01-17",
    name: "Mesa de centro Seúl",
    price: 369990,
    category: "Mesas",
  },
  {
    id: "set-mesas-centro-nido-cruz",
    updatedAt: "2026-11-04",
    name: "Set Mesas de Centro Redondas Nido Cruz",
    price: 419990,
    category: "Mesas",
    imageUrl: "/images/mesas-nido-cruz-1.webp",
    shortPitch:
      "Set de dos mesas de centro redondas anidables, en madera tono roble y base en cruz.",
    description:
      "El set Nido Cruz reúne dos mesas de centro redondas de madera tono roble, con base en cruz de paneles y cubierta de canto grueso. La mesa chica se corre bajo la grande o se usa sola junto al sofá. El set vale $419.990. También se venden por separado la [mesa grande](/products/mesa-centro-nido-cruz-grande) ($269.990) y la [mesa chica](/products/mesa-centro-nido-cruz-chica) ($189.990). La especie de la madera, la terminación, el diámetro y el alto se confirman al cotizar. Fabricación en Chillán. Otras mesas bajas están en [mesas de centro](/mesas-de-centro).",
    features: [
      "Set de dos mesas redondas anidables",
      "Base en cruz de paneles de madera",
      "Cubierta de canto grueso y veta visible",
      "Madera tono roble, para living",
    ],
    material: "Madera tono roble",
    productionDays: 15,
    seoTitle: "Set Mesas de Centro Redondas Nido Cruz",
    seoDescription:
      "Set de dos mesas de centro redondas anidables, madera tono roble y base en cruz. $419.990. Fabricadas en Chillán. Cotiza por WhatsApp.",
  },
  {
    id: "mesa-centro-nido-cruz-grande",
    updatedAt: "2026-11-04",
    name: "Mesa de Centro Nido Cruz Grande",
    price: 269990,
    category: "Mesas",
    imageUrl: "/images/mesas-nido-cruz-grande.webp",
    shortPitch: "Mesa de centro redonda grande del set Nido Cruz: madera tono roble y base en cruz.",
    description:
      "La mesa grande del Nido Cruz es la pieza alta del par anidable: cubierta redonda de canto grueso, base en cruz y madera tono roble. Vale $269.990. La [mesa chica](/products/mesa-centro-nido-cruz-chica) se corre debajo o se compra sola, y el [set completo](/products/set-mesas-centro-nido-cruz) sale $419.990. El diámetro, el alto, la especie y la terminación se confirman al cotizar. Fabricación en Chillán. Mira el resto en [mesas de centro](/mesas-de-centro).",
    features: [
      "Mesa de centro redonda, la grande del par",
      "Base en cruz de paneles de madera",
      "Cubierta de canto grueso y veta visible",
      "Se anida con la mesa chica",
    ],
    material: "Madera tono roble",
    productionDays: 15,
    seoTitle: "Mesa de Centro Nido Cruz Grande",
    seoDescription:
      "Mesa de centro redonda Nido Cruz, la grande del set anidable. Madera tono roble y base en cruz. $269.990. Cotiza por WhatsApp.",
  },
  {
    id: "mesa-centro-nido-cruz-chica",
    updatedAt: "2027-01-01",
    name: "Mesa de Centro Nido Cruz Chica",
    price: 189990,
    category: "Mesas",
    imageUrl: "/images/mesas-nido-cruz-chica.webp",
    shortPitch: "Mesa de centro redonda chica del set Nido Cruz. También sirve como mesa auxiliar junto al sofá.",
    description:
      "La mesa chica del Nido Cruz es la pieza baja del par anidable: cubierta redonda de canto grueso, base en cruz y madera tono roble. Vale $189.990. Se corre bajo la [mesa grande](/products/mesa-centro-nido-cruz-grande) o se usa sola junto al sofá. El [set completo](/products/set-mesas-centro-nido-cruz) sale $419.990. El diámetro, el alto, la especie y la terminación se confirman al cotizar. Fabricación en Chillán. Mira el resto en [mesas de centro](/mesas-de-centro).",
    features: [
      "Mesa de centro redonda, la chica del par",
      "También se usa como mesa auxiliar",
      "Base en cruz de paneles de madera",
      "Se anida bajo la mesa grande",
    ],
    material: "Madera tono roble",
    productionDays: 15,
    seoTitle: "Mesa de Centro Chica de Madera Nido Cruz",
    seoDescription:
      "Mesa chica de centro en madera tono roble, redonda, con base en cruz. Va sola junto al sofá o bajo la mesa grande del set. $189.990. Cotiza por WhatsApp.",
  },
  {
    id: "separador-ambientes-listones",
    updatedAt: "2027-01-01",
    name: "Separador de ambientes de listones",
    price: 149990,
    priceNote: "por metro lineal",
    priceDetail:
      "El precio es por metro lineal de ancho. El alto llega hasta 2,6 m. La instalación se cotiza aparte.",
    category: "Separadores",
    imageUrl: "/images/separador-listones-1.webp",
    shortPitch:
      "Listones verticales de madera sólida, de piso a cielo. $149.990 por metro lineal; la instalación va aparte.",
    description:
      "Divide sin cerrar. Listones verticales de madera sólida, de piso a cielo, que separan living, entrada u oficina y dejan pasar la luz, el aire y la vista. El precio es $149.990 por metro lineal de ancho. El alto llega hasta 2,6 m. La instalación se cotiza aparte y no está incluida. Se fabrica a medida, en tono roble natural o nogal. La sección del listón y la separación entre ellos se confirman según el vano. Limpieza con paño seco o apenas húmedo. Fabricación en Chillán.",
    features: [
      "Precio por metro lineal de ancho",
      "Alto hasta 2,6 m, de piso a cielo",
      "Madera sólida en tono natural o nogal",
      "La instalación se cotiza aparte",
    ],
    material: "Madera sólida",
    finish: "Tono roble natural o nogal",
    detailSectionsTitle: "Cómo preparar tu separador de ambientes de madera",
    detailSections: [
      {
        heading: "Separador de ambientes de madera: cómo medir el espacio",
        body: "Mide en centímetros el ancho que quieres cubrir y el alto de piso a cielo. Toma el alto en los dos extremos, porque el piso o el cielo pueden no estar parejos. El ancho define el valor, ya que el precio es por metro lineal, y el alto llega hasta 2,6 m. Si tu cielo es más alto, cuéntalo antes de cotizar para revisar el caso. La instalación se cotiza aparte. El despacho se cotiza según tu comuna y lo paga el comprador.",
      },
      {
        heading: "Separador de listones de madera: qué definir antes de encargarlo",
        body: "Marca en el piso la línea donde iría el separador y revisa que quede paso libre y que no tope con puertas, interruptores ni muebles. Después elige el tono, roble natural o nogal, mirando el piso y los muebles que ya tienes. La sección del listón y la separación entre ellos se confirman según el vano. Para cotizar por WhatsApp, manda las medidas, una foto del espacio y tu comuna. Puedes ver dónde se usa en [separadores de ambientes](/collections/separadores) o cotizar otra pieza en [muebles a medida](/muebles-a-medida).",
      },
    ],
    productionDays: 15,
    seoTitle: "Separador de Ambientes de Listones",
    seoDescription:
      "Separador de ambientes de listones de madera, de piso a cielo. $149.990 por metro lineal, alto hasta 2,6 m. Instalación aparte. Cotiza por WhatsApp.",
  },
  {
    id: "velador-lenga-austral",
    updatedAt: "2026-11-04",
    name: "Velador Lenga Austral con cajón",
    price: 289990,
    category: "Veladores",
    imageUrl: "/images/velador-lenga-austral-1.webp",
    shortPitch:
      "Velador de lenga austral maciza con cajón y repisa abierta. Medidas de referencia 55 × 38 × 46 cm.",
    description:
      "Velador de lenga austral maciza, la madera nativa del sur de Chile. Líneas simples: cubierta gruesa, un cajón con frente limpio y tirador rebajado oculto, y una repisa abierta abajo. Terminación con aceite natural mate. Las medidas son las del plano, de referencia, y se validan en el taller antes de fabricar: 55 cm de ancho, 38 cm de fondo y 46 cm de alto. En ese plano la cubierta y los laterales figuran en 3 cm, el frente del cajón en 13,5 cm y el alto libre sobre la repisa en 21 cm. Vale $289.990. Fabricación en Chillán. Otra mesita de noche del catálogo es el [Velador Cubo](/products/velador-cubo).",
    features: [
      "Lenga austral maciza",
      "Cajón con tirador rebajado oculto",
      "Repisa abierta bajo el cajón",
      "Aceite natural mate",
    ],
    dimensions: { width: "55 cm", depth: "38 cm", height: "46 cm" },
    material: "Lenga austral maciza",
    finish: "Aceite natural mate",
    productionDays: 15,
    seoTitle: "Velador Lenga Austral con Cajón",
    seoDescription:
      "Velador de lenga austral maciza con cajón y repisa abierta. Aceite natural. Referencia 55×38×46 cm. $289.990. Cotiza por WhatsApp.",
  },
  {
    id: "repisa-j60",
    updatedAt: "2026-11-04",
    name: "Repisa J60 Small",
    price: 69990,
    priceNote: "desde",
    category: "Repisas",
    imageUrl: "/images/repisa-j60-1.webp",
    shortPitch:
      "Repisa delgada de pino natural con labio frontal, para libros y cuadros. Desde $69.990 el tramo de 60 cm.",
    description:
      "La Repisa J60 Small pone los cuentos y los cuadros de frente. Es de pino natural, con perfil en L y labio frontal, para dormitorio, pasillo o living. El tramo de 60 cm sale desde $69.990. En esta ficha eliges 60, 90 o 120 cm, o un largo a medida entre 40 y 200 cm, y el precio se calcula al momento. Las medidas del plano son de referencia para el tramo de 60 cm: largo 60 cm, fondo 10 cm, respaldo 8 cm, labio frontal 3 cm y espesor 1,5 cm. El canal útil de ese plano es de unos 7 cm. Sirve para libros, cuadros livianos y decoración. La capacidad de carga no está publicada y se confirma al cotizar, porque también depende del muro y de la fijación. La fijación y si la instalación va incluida se confirman al cotizar. Otros tonos se consultan. Fabricación en Chillán.",
    features: [
      "Labio frontal para libros y cuadros de frente",
      "Pino natural con acabado mate",
      "Largos de 60, 90 y 120 cm, o a medida",
      "Medidas de referencia del plano de 60 cm",
    ],
    dimensions: { width: "60 cm", depth: "10 cm", height: "8 cm" },
    material: "Pino natural",
    finish: "Acabado mate",
    productionDays: 15,
    seoTitle: "Repisa J60 Small para Libros y Cuadros",
    seoDescription:
      "Repisa J60 Small de pino natural con labio frontal, para libros y cuadros. Desde $69.990 el tramo de 60 cm. Elige el largo en la ficha.",
  },
  {
    id: "peldanos-de-madera-a-medida",
    updatedAt: "2026-12-27",
    name: "Peldaños de madera a medida",
    h1: "Peldaño macizo de lenga o pino con terminación a elección",
    quoteOnly: true,
    excludeFromFeed: true,
    category: "Peldaños",
    imageUrl: "/images/peldanos-lenga-cuadrada.webp",
    shortPitch:
      "Peldaños de madera a medida fabricados en Chillán en lenga austral o pino premium secos en cámara, para escaleras de concreto, hierro o interior. Contrahuella opcional.",
    description:
      "Fabricamos peldaños de madera a medida —la huella o pisada horizontal de madera maciza, también buscada como escalón o tablón para escalera— cortados al largo (ancho de la escalera), fondo y espesor exactos de tu proyecto. Trabajamos lenga austral y pino premium secos en cámara; la especie y la terminación (natural, oscura, según referencia o sin terminación) se confirman al cotizar según el tránsito de tu escalera. Sirven para escaleras interiores nuevas o en remodelación, para revestir [escaleras de concreto](/peldanos-escalera-concreto) o para instalar sobre estructura metálica como [peldaños flotantes](/peldanos-flotantes). Si necesitas la contrahuella, se fabrica solo si la pides al cotizar indicando altura y espesor. No vendemos la escalera armada, las zancas, la estructura metálica ni el pasamanos o barandas, y el montaje no se asume incluido salvo confirmación expresa. Si en el mismo proyecto también necesitas una cubierta en lenga o pino, revisa nuestro [mesón de madera para quincho](/products/meson-de-madera-para-quincho). Fabricamos en nuestro taller de Chillán con retiro en taller o despacho a regiones de todo Chile cotizado por comuna a cargo del comprador. Para revisar el alcance del servicio visita [peldaños a medida](/peldanos-a-medida) o [escaleras de madera](/escaleras-de-madera), y antes de medir revisa nuestras guías de [medidas de huella y contrahuella](/guias/medidas-peldanos-escalera) y [cómo elegir madera para peldaños](/guias/elegir-madera-peldanos).",
    features: [
      "Huella de madera maciza cortada a medida (largo, fondo y espesor)",
      "Lenga austral o pino premium secos en cámara (confirmados al cotizar)",
      "Para escalera de concreto, hierro o interior; contrahuella opcional",
      "No incluye escalera armada, zancas, pasamanos ni instalación",
    ],
    material: "Lenga austral o pino premium secos en cámara",
    finish: "Natural, oscura, según referencia o sin terminación",
    productionNote: "Plazo según cantidad y terminación, confirmado al cotizar",
    stockNote: "Fabricación a medida en Chillán · Cotización por WhatsApp según medidas y cantidad.",
    priceDetail:
      "Cotiza peldaños de madera a medida según largo, fondo, espesor, madera y cantidad de huellas. Contrahuella disponible como opción al cotizar.",
    galleryNotice:
      "Imágenes referenciales de diseño y aplicación (no corresponden a trabajos entregados). Fabricamos solo las huellas de madera a medida; la escalera armada, las zancas, el pasamanos, la contrahuella y la instalación no están incluidos salvo confirmación al cotizar.",
    imageAlts: {
      "/images/peldanos-lenga-escalera-concreto-hero.webp":
        "Escalera de concreto revestida con peldaños y contrahuellas de lenga, con pasamanos de madera y luz natural.",
      "/images/peldanos-lenga-flotantes-ambiente.webp":
        "Escalera con peldaños flotantes de lenga anclados a una pared blanca y baranda de metal negro, junto a un living.",
      "/images/peldanos-detalle-veta-canto.webp":
        "Detalle de la veta y el canto de un peldaño de lenga instalado sobre una escalera de concreto.",
      "/images/peldanos-pino-escalera-concreto.webp":
        "Peldaños de pino con nudos naturales instalados sobre una escalera de concreto, junto a un pasamanos negro.",
      "/images/peldanos-lenga-cuadrada.webp":
        "Vista cercana de peldaños de lenga que suben hasta un descanso, entre una pared blanca y un muro de concreto.",
    },
    specRows: [
      { label: "Pieza fabricada", value: "Huella (pisada horizontal) de madera maciza a medida" },
      { label: "Medidas", value: "A medida según largo, fondo y espesor que confirmes" },
      { label: "Maderas del taller", value: "Lenga austral o pino premium, secos en cámara (se confirma al cotizar)" },
      { label: "Terminación", value: "Natural, oscura, según referencia o sin terminación" },
      { label: "Contrahuella", value: "Opcional: se fabrica solo si la solicitas al cotizar" },
      { label: "Usos compatibles", value: "Escalera interior nueva o remodelación, concreto u hormigón, o estructura de hierro" },
      { label: "No incluye", value: "Escalera armada, zancas, estructura metálica, pasamanos, barandas ni montaje" },
      { label: "Origen y despacho", value: "Fabricación en Chillán · Retiro en taller o envío a regiones cotizado por comuna (paga el comprador)" },
    ],
    detailSectionsTitle: "Medidas, tipos de madera, instalación, cuidados y despacho de peldaños",
    detailSections: [
      {
        heading: "Medidas de huella, contrahuella y espesor",
        body: "No trabajamos medidas fijas de stock: cortamos cada huella según el largo (ancho de la escalera), fondo de la pisada y espesor de tu proyecto. Si revistes hormigón o una escalera existente, mide más de un peldaño por si varían en obra y anota cada medida si cambia el primer o el último tramo. La contrahuella se fabrica solo si la pides al cotizar. Revisa cómo tomar bien las cotas en la guía de [medidas de huella y contrahuella](/guias/medidas-peldanos-escalera).",
      },
      {
        heading: "Tipos de madera: lenga austral o pino premium",
        body: "Para peldaños trabajamos lenga austral y pino premium, ambos seleccionados y secos en cámara para una mayor estabilidad dimensional. La especie y la terminación (natural, oscura, según referencia o sin terminación) se confirman al cotizar según el tránsito de la escalera. Compara criterios en [cómo elegir madera para peldaños](/guias/elegir-madera-peldanos). Si tu obra también contempla cubiertas en estas maderas, revisa nuestro [mesón de madera para quincho](/products/meson-de-madera-para-quincho).",
      },
      {
        heading: "Instalación y alcance del encargo",
        body: "El encargo corresponde a las huellas de madera maciza (y la contrahuella solo si la solicitas). No vendemos la escalera armada, las zancas, la estructura metálica ni pasamanos o barandas, y la instalación en obra no se asume incluida salvo confirmación expresa al cotizar. El espesor de la tabla conviene definirlo con quien instalará sobre tu losa de concreto o estructura de hierro.",
      },
      {
        heading: "Cuidados y mantención de los peldaños",
        body: "Para la limpieza habitual usa un paño seco o levemente húmedo sin empapar la madera y seca de inmediato; evita esponjas abrasivas y productos con amoníaco. Con el uso diario y el tránsito, el barniz puede desgastarse en las zonas de mayor roce: revisa periódicamente la capa protectora para renovarla cuando sea necesario. Más pautas en la [guía de cuidado de muebles de madera](/guias/cuidado-muebles-madera).",
      },
      {
        heading: "Despacho a regiones desde Chillán",
        body: "Fabricamos en nuestro taller familiar en Chillán (Ñuble) y coordinamos envíos a regiones de todo Chile. El despacho se cotiza aparte según tu comuna y lo paga el comprador; también puedes retirar directamente en taller una vez terminada la fabricación.",
      },
    ],
    breadcrumbTrail: [{ name: "Peldaños a medida", path: "/peldanos-a-medida" }],
    whatsappFields: [
      "Quiero cotizar peldaños de madera a medida (indicaré cantidad, largo, fondo, espesor, si necesito contrahuellas, tipo de escalera, comuna de despacho y foto o plano).",
    ],
    relatedProductIds: ["meson-de-madera-para-quincho"],
    relatedLinks: [
      {
        href: "/peldanos-a-medida",
        title: "Servicio de peldaños a medida",
        description: "Detalle completo del servicio de fabricación de huellas para escaleras en todo Chile.",
      },
      {
        href: "/guias/medidas-peldanos-escalera",
        title: "Guía de medidas: huella y contrahuella",
        description: "Cómo medir cada escalón y referencia general de confort antes de cotizar.",
      },
      {
        href: "/guias/elegir-madera-peldanos",
        title: "Cómo elegir madera para peldaños",
        description: "Diferencias entre lenga austral y pino premium según tránsito y terminación.",
      },
      {
        href: "/products/meson-de-madera-para-quincho",
        title: "Mesón de madera para quincho",
        description: "Cubierta maciza a medida en lenga austral o pino premium desde el mismo taller.",
      },
      {
        href: "/peldanos-escalera-concreto",
        title: "Peldaños para escalera de concreto",
        description: "Cómo pedir huellas de madera para revestir una escalera de hormigón existente.",
      },
      {
        href: "/peldanos-flotantes",
        title: "Peldaños flotantes de madera",
        description: "Huellas a medida para estructura metálica abierta (la estructura no está incluida).",
      },
    ],
    faqs: [
      {
        question: "¿Incluyen la contrahuella o solo la huella?",
        answer:
          "Esta ficha corresponde a la huella (la pieza horizontal donde pisas). La contrahuella se fabrica solo si la pides al cotizar, indicando su altura y espesor en el mismo mensaje.",
      },
      {
        question: "¿Venden la escalera armada, las zancas o el pasamanos?",
        answer:
          "No. En Idea Madera fabricamos los peldaños de madera a medida (huellas de madera maciza). No vendemos la escalera armada, las zancas, la estructura metálica ni el pasamanos o barandas. El montaje en obra tampoco se asume incluido salvo confirmación expresa al cotizar.",
      },
      {
        question: "¿Qué maderas trabajan y sirven para escalera de concreto o de hierro?",
        answer:
          "Trabajamos lenga austral y pino premium secos en cámara, y cortamos las huellas a la medida de tu escalera de hormigón o de tu estructura metálica de hierro. Si es concreto, mide más de un peldaño por si varían en obra. Revisa también [peldaños para escalera de concreto](/peldanos-escalera-concreto) y [peldaños flotantes](/peldanos-flotantes).",
      },
      {
        question: "¿Qué datos necesito enviar para cotizar?",
        answer:
          "Envía por WhatsApp la cantidad de huellas, el largo (ancho de la escalera), el fondo de la pisada, el espesor que necesitas, si requiere contrahuellas, tu comuna de despacho y una foto o plano. Si necesitas ayuda para medir, revisa la [guía de medidas de peldaños](/guias/medidas-peldanos-escalera).",
      },
      {
        question: "¿Cómo funciona el despacho a regiones fuera de Chillán?",
        answer:
          "Fabricamos en nuestro taller en Chillán (Ñuble) y despachamos a regiones de todo Chile. El despacho se cotiza aparte según tu comuna y lo paga el comprador; también puedes retirar directamente en taller.",
      },
    ],
    seoTitle: "Peldaño Macizo de Lenga o Pino | Cotiza | Idea Madera",
    seoDescription: "Huella maciza de lenga o pino con terminación natural, oscura o sin terminar. Contrahuella opcional. Cotiza tus medidas por WhatsApp.",
  },
  {
    id: "puerta-interior-de-madera",
    updatedAt: "2026-12-27",
    name: "Puerta interior de madera",
    h1: "Puerta interior de madera nativa con tablas horizontales",
    quoteOnly: true,
    excludeFromFeed: true,
    category: "Puertas",
    imageUrl: "/images/puerta-interior-cuadrada.webp",
    shortPitch:
      "Puerta interior de madera nativa seca en cámara, fabricada a medida en Chillán para dormitorio, pieza, baño o cocina. Diseño moderno de tablas horizontales, liso o con paneles según tu referencia.",
    description:
      "Hoja de puerta interior de madera nativa seca en cámara fabricada a medida en nuestro taller de Chillán para dormitorio, pieza, baño, cocina u oficina (uso bajo techo). En puertas publicamos madera nativa seca en cámara (maderas nobles del sur de Chile), sin listado fijo de especies; la especie y el acabado se confirman al cotizar según el ambiente, indicando especialmente si es baño o cocina por la mayor presencia de vapor y humedad. El diseño puede ser hoja lisa, de líneas modernas con tablas horizontales o con paneles, en hoja simple o doble según tu referencia visual (incluso con detalles acotados como ranuras finas de vidrio o montante superior si tu proyecto lo incluye, siempre confirmando el vidrio aparte). Si buscas una puerta protagonizada por paños de vidrio para dejar pasar luz, revisa nuestra ficha de [puerta de madera con vidrio](/products/puerta-de-madera-con-vidrio). No trabajamos medidas fijas de stock: cortamos la hoja a las medidas reales de tu vano (como referencia general en Chile se ven seguido hojas de 70×200, 75×200, 80×200 y 90×200 cm, pero tu vano manda). La cotización parte por la hoja: marco, herrajes (bisagras, manillas, tiradores o cerraduras), vidrio, montantes e instalación no se asumen incluidos y se confirman aparte si los necesitas. Esta ficha es solo para interior; para entrada principal revisa [puertas de entrada y exteriores](/puertas-exteriores). Retiro en taller en Chillán o despacho a regiones de todo Chile cotizado por comuna a cargo del comprador. Consulta el detalle del servicio en [puertas interiores](/puertas-interiores), la fábrica general en [puertas a medida](/puertas-a-medida) y cómo tomar las medidas del vano en la [guía de medidas y madera para puertas](/guias/medidas-y-madera-puertas).",
    features: [
      "Hoja de puerta interior a medida (simple o doble) para dormitorio, baño, pieza o cocina",
      "Madera nativa seca en cámara (especie y acabado confirmados al cotizar)",
      "Diseño moderno con tablas horizontales, hoja lisa o con paneles según tu referencia",
      "Marco, herrajes, vidrio e instalación no se asumen incluidos (se consultan aparte)",
    ],
    material: "Madera nativa seca en cámara",
    finish: "Según ambiente (dormitorio, baño o cocina), confirmado al cotizar",
    productionNote: "Plazo según diseño y cantidad, confirmado al cotizar",
    stockNote: "Fabricación a medida en Chillán · Cotización por WhatsApp según medidas del vano.",
    priceDetail:
      "Cotiza tu puerta interior de madera por hoja según alto, ancho, espesor, diseño y ambiente. Marco, herrajes, vidrio e instalación se confirman aparte.",
    galleryNotice:
      "Imágenes referenciales de diseño moderno (no corresponden a trabajos entregados), incluyendo ejemplos de hoja simple de tablas horizontales, baño con ranuras finas de vidrio y puerta doble con montante superior. La cotización parte por la hoja a medida; el marco, las bisagras, las manillas o tiradores, el vidrio, los montantes y la instalación no se asumen incluidos salvo confirmación al cotizar.",
    imageAlts: {
      "/images/puerta-interior-lenga-dormitorio-hero.webp":
        "Puerta interior de lenga con tablas horizontales y manilla negra, entreabierta hacia un dormitorio luminoso.",
      "/images/puerta-interior-bano-ambiente.webp":
        "Puerta de baño de madera cálida con tablas horizontales, dos ranuras finas de vidrio esmerilado y tirador vertical negro, vista completa con su marco.",
      "/images/puerta-interior-detalle-marco-bisagras.webp":
        "Detalle de una puerta de tablas horizontales de madera satinada, su marco y una bisagra negra.",
      "/images/puerta-interior-pino-pasillo.webp":
        "Puerta doble interior de madera con tablas horizontales, montante superior de vidrio y tiradores negros, al fondo de un pasillo.",
      "/images/puerta-interior-cuadrada.webp":
        "Vista frontal de una puerta de lenga con tablas horizontales, marco a juego y manilla negra.",
    },
    specRows: [
      { label: "Pieza fabricada", value: "Hoja de puerta interior de madera a medida (simple o doble)" },
      { label: "Uso recomendado", value: "Dormitorio, habitación, baño, cocina u oficina (bajo techo)" },
      { label: "Medidas", value: "A medida del vano (en Chile se ven seguido 70, 75, 80 y 90 × 200 cm como referencia)" },
      { label: "Material", value: "Madera nativa seca en cámara (especie confirmada al cotizar)" },
      { label: "Diseño", value: "Tablas horizontales, hoja lisa o con paneles según foto o croquis de referencia" },
      { label: "Acabado", value: "Confirmado al cotizar según humedad y uso de la pieza" },
      { label: "No se asume incluido", value: "Marco, herrajes (bisagras, cerradura, manilla o tirador), vidrio, montante ni instalación" },
      { label: "Origen y despacho", value: "Fabricación en Chillán · Retiro en taller o envío a regiones cotizado por comuna (paga el comprador)" },
    ],
    detailSectionsTitle: "Medidas, madera, instalación, cuidados y despacho de puertas interiores",
    detailSections: [
      {
        heading: "Medidas del vano y referencias habituales en Chile",
        body: "No vendemos modelos fijos de stock: cortamos cada hoja a la medida exacta de tu vano. Como referencia general en Chile se ven seguido hojas de 70, 75, 80 y 90 × 200 cm (y de 60 cm en pasos angostos), pero tu vano manda. Mide el ancho arriba, al medio y abajo —quedándote con la medida menor— y el alto a ambos lados, más el espesor. Consulta el paso a paso en la [guía de medidas y madera para puertas](/guias/medidas-y-madera-puertas).",
      },
      {
        heading: "Madera nativa seca en cámara para puertas interiores",
        body: "Para puertas trabajamos madera nativa seca en cámara (maderas nobles del sur de Chile), sin publicar un listado fijo de especies. El secado en cámara ayuda a reducir el movimiento natural de la madera frente a cambios de humedad. La especie y la terminación se confirman al cotizar según si la hoja va en dormitorio, oficina, baño o cocina. Más contexto en [puertas de madera nativa](/puertas-madera-nativa).",
      },
      {
        heading: "Instalación, marco, herrajes y variantes con vidrio",
        body: "La cotización parte por la hoja de madera a medida. Marco, bisagras, manillas, tiradores, cerraduras, montante superior, detalles de vidrio e instalación no se asumen incluidos y se confirman aparte si los solicitas. Si tu proyecto busca una puerta protagonizada por paños vidriados para dar paso a la luz, revisa nuestra ficha de [puerta de madera con vidrio](/products/puerta-de-madera-con-vidrio).",
      },
      {
        heading: "Cuidados y mantención en dormitorio y baño",
        body: "Limpia la hoja con un paño seco o levemente húmedo sin empapar la superficie y seca de inmediato; evita productos abrasivos o con amoníaco que dañan el acabado. En baños y cocinas hay más vapor que en un dormitorio: indica ese uso al cotizar para definir la terminación adecuada y ventila el ambiente para prolongar la protección del acabado.",
      },
      {
        heading: "Despacho a regiones desde Chillán",
        body: "Fabricamos en nuestro taller familiar en Chillán (Ñuble) con opción de retiro en taller o despacho a regiones de todo Chile. El despacho se cotiza aparte según tu comuna y lo paga el comprador.",
      },
    ],
    breadcrumbTrail: [
      { name: "Puertas a medida", path: "/puertas-a-medida" },
      { name: "Puertas interiores", path: "/puertas-interiores" },
    ],
    whatsappFields: [
      "Quiero cotizar una puerta interior de madera a medida (indicaré alto, ancho y espesor del vano o de la hoja, si es para dormitorio, baño o cocina, hoja simple o doble, si necesito marco aparte, comuna de despacho y foto de referencia).",
    ],
    relatedProductIds: ["puerta-de-madera-con-vidrio"],
    relatedLinks: [
      {
        href: "/puertas-interiores",
        title: "Servicio de puertas interiores",
        description: "Detalle de fabricación de puertas interiores a medida para hogar y oficina.",
      },
      {
        href: "/guias/medidas-y-madera-puertas",
        title: "Guía de medidas y madera para puertas",
        description: "Cómo medir vano y hoja, referencias 70/80/90×200 cm y criterios de madera.",
      },
      {
        href: "/products/puerta-de-madera-con-vidrio",
        title: "Puerta de madera con vidrio",
        description: "Si buscas una hoja con paños de vidrio para dejar pasar luz natural.",
      },
      {
        href: "/puertas-a-medida",
        title: "Fábrica de puertas a medida",
        description: "Todas las líneas de puertas fabricadas en nuestro taller de Chillán.",
      },
      {
        href: "/puertas-madera-nativa",
        title: "Puertas de madera nativa",
        description: "Qué significa trabajar madera nativa seca en cámara en el taller.",
      },
    ],
    faqs: [
      {
        question: "¿La puerta interior incluye marco, bisagras o instalación?",
        answer:
          "No se asumen incluidos. La cotización parte por la hoja de madera a medida. Si necesitas marco, herrajes, montante superior, detalles de vidrio o instalación, indícalo al escribir por WhatsApp para confirmarlo aparte en tu propuesta.",
      },
      {
        question: "¿Fabrican medidas de 70×200, 80×200 o 90×200 cm?",
        answer:
          "Esas son medidas habituales en Chile como referencia general, pero no vendemos modelos fijos de stock. Fabricamos la hoja a la medida exacta de tu vano: mide el ancho arriba, al medio y abajo (quédate con el menor) y el alto a ambos lados. Revisa la [guía de medidas y madera para puertas](/guias/medidas-y-madera-puertas).",
      },
      {
        question: "¿Qué madera usan y sirve igual para dormitorio y para baño?",
        answer:
          "Para puertas trabajamos madera nativa seca en cámara (sin listado fijo de especies; la especie se confirma al cotizar). Dormitorio y baño son usos interiores bajo techo, pero baño y cocina tienen más vapor y humedad, por eso debes indicar en qué pieza irá la puerta para definir la madera y terminación adecuadas.",
      },
      {
        question: "¿Qué diferencia tiene esta ficha con la puerta de madera con vidrio?",
        answer:
          "Esta ficha es para hojas interiores de madera (de tablas horizontales, lisas o con paneles, pensadas para privacidad en dormitorios, piezas y baños; incluso con ranuras mínimas si tu referencia las trae). Si quieres una puerta protagonizada por paños de vidrio para dar paso a la luz, revisa la ficha de [puerta de madera con vidrio](/products/puerta-de-madera-con-vidrio).",
      },
      {
        question: "¿Cómo se coordina el despacho a otras regiones?",
        answer:
          "Fabricamos en Chillán (Ñuble) y despachamos a regiones de todo Chile. El despacho se cotiza aparte según tu comuna y lo paga el comprador, o puedes retirar directo en taller.",
      },
    ],
    seoTitle: "Puerta Interior de Tablas Horizontales | Idea Madera",
    seoDescription: "Hoja de madera nativa con tablas horizontales, lisa o con paneles, y acabado a elección. Cotiza tu puerta por WhatsApp.",
  },
  {
    id: "puerta-de-madera-con-vidrio",
    updatedAt: "2026-12-27",
    name: "Puerta de madera con vidrio",
    h1: "Puerta de madera nativa con franjas horizontales de vidrio",
    quoteOnly: true,
    excludeFromFeed: true,
    category: "Puertas",
    imageUrl: "/images/puerta-vidrio-esmerilado-bano.webp",
    shortPitch:
      "Puerta de madera con vidrio fabricada a medida en madera nativa seca en cámara, para interior o entrada según tu referencia (franjas horizontales, vidrio arriba o repartido). Vidrio y marco se confirman aparte.",
    description:
      "Fabricamos tu puerta de madera con vidrio a medida en madera nativa seca en cámara en nuestro taller de Chillán para diseños con franjas horizontales modernas, un paño amplio, vidrio solo en la parte superior o paños repartidos, en hoja simple o doble según la foto o croquis que nos envíes. Esta ficha parte por la hoja abatible (con bisagras) para interior —como comedor, cocina, pasillo, escritorio o baño— y también para entrada principal si indicas uso exterior al cotizar (cambia la madera y el acabado; no prometemos resistencia a la intemperie sin revisar el vano). Si tu proyecto requiere una hoja corredera con vidrio (como las dos referencias correderas con panel lateral fijo que incluimos en la galería), también fabricamos la hoja corredera a medida, pero se cotiza aparte porque el sistema de apertura cambia; revisa [puertas correderas](/puertas-correderas) (el riel y el panel fijo no se asumen incluidos). No publicamos un catálogo de modelos ni un tipo, marca o espesor fijo de cristal (no vendemos termopanel ni templado como producto de stock): el vidrio —sea transparente o esmerilado según tu proyecto— no se asume incluido y se confirma al cotizar si entra en la propuesta o si lo coloca tu vidriero. Cortamos la hoja a la medida exacta de tu vano (las hojas de 70×200, 80×200 o 90×200 cm son solo una referencia habitual en Chile, no medidas de stock). Marco, herrajes e instalación tampoco se asumen incluidos y se consultan aparte. Si buscas una hoja interior de madera sin protagonismo de vidrio para dormitorio o baño revisa la [puerta interior de madera](/products/puerta-interior-de-madera). Retiro en taller en Chillán o despacho a regiones de todo Chile cotizado por comuna a cargo del comprador. Más detalle en el servicio de [puertas de madera con vidrio](/puertas-de-madera-con-vidrio), en [puertas a medida](/puertas-a-medida) y en la [guía de medidas y madera para puertas](/guias/medidas-y-madera-puertas).",
    features: [
      "Hoja de madera nativa seca en cámara con paños para vidrio a medida",
      "Repartición según tu referencia: franjas horizontales, paño superior o repartido (simple o doble)",
      "Para interior (comedor, cocina, estudio, baño) o entrada exterior según uso",
      "Vidrio, marco, herrajes, riel e instalación no se asumen incluidos (se confirman al cotizar)",
    ],
    material: "Madera nativa seca en cámara",
    finish: "Según uso interior o entrada, confirmado al cotizar",
    productionNote: "Plazo según repartición y cantidad, confirmado al cotizar",
    stockNote: "Fabricación a medida en Chillán · Cotización por WhatsApp con vano y foto de repartición.",
    priceDetail:
      "Cotiza tu puerta de madera con vidrio según vano, apertura, repartición de paños y uso (interior o entrada). Vidrio, marco, herrajes e instalación aparte.",
    galleryNotice:
      "Imágenes referenciales de diseño moderno y repartición de paños (no corresponden a trabajos entregados). Las tres primeras muestran hojas abatibles con franjas horizontales de vidrio; las dos últimas muestran referencias de puerta corredera con panel lateral fijo (apertura corredera de cotización diferenciada; ver Puertas correderas). La cotización parte por la hoja de madera a medida; el vidrio (tipo y espesor), el marco, el panel lateral fijo, el riel, los tiradores y la instalación no se asumen incluidos y se confirman aparte al cotizar.",
    imageAlts: {
      "/images/puerta-vidrio-lenga-comedor-hero.webp":
        "Puerta doble interior de lenga con franjas horizontales de vidrio y tiradores negros, que deja ver un comedor.",
      "/images/puerta-vidrio-esmerilado-bano.webp":
        "Puerta de madera con cinco franjas horizontales de vidrio esmerilado y tirador vertical negro, en un pasillo luminoso.",
      "/images/puerta-vidrio-detalle-junquillos.webp":
        "Detalle de una puerta de madera satinada con paños horizontales de vidrio, junquillos y tirador negro.",
      "/images/puerta-vidrio-pino-estudio.webp":
        "Puerta corredera de madera con paños horizontales de vidrio y panel lateral fijo integrado en el mismo marco, que da a un estudio.",
      "/images/puerta-vidrio-cuadrada.webp":
        "Vista frontal de una puerta corredera de madera con paños horizontales de vidrio esmerilado, panel lateral fijo y tirador negro.",
    },
    specRows: [
      { label: "Pieza fabricada", value: "Hoja de madera a medida para vidrio (abatible simple o doble; si corre en riel, indícalo al cotizar)" },
      { label: "Repartición de paños", value: "Según tu foto o referencia (franjas horizontales, vidrio arriba, completo o repartido)" },
      { label: "Usos", value: "Interior (comedor, cocina, estudio, baño) o entrada exterior (cambia madera y acabado)" },
      { label: "Medidas", value: "A medida del vano (70, 80 y 90 × 200 cm son solo referencia habitual en Chile)" },
      { label: "Material", value: "Madera nativa seca en cámara (especie confirmada al cotizar)" },
      { label: "Vidrio", value: "No se asume incluido ni hay catálogo fijo de cristales; se consulta y confirma al cotizar" },
      { label: "No se asume incluido", value: "Vidrio, marco, panel lateral fijo, riel, herrajes (bisagras, cerradura, tirador) ni instalación" },
      { label: "Origen y despacho", value: "Fabricación en Chillán · Retiro en taller o envío a regiones cotizado por comuna (paga el comprador)" },
    ],
    detailSectionsTitle: "Medidas, madera, instalación, cuidados y despacho de puertas con vidrio",
    detailSections: [
      {
        heading: "Medidas del vano y repartición de paños",
        body: "Cortamos la hoja al vano real de tu proyecto (70, 80 y 90 × 200 cm son solo medidas habituales de referencia en Chile). Al cotizar envía el ancho del vano arriba, al medio y abajo (quédate con el menor), el alto a ambos lados, el espesor, si es hoja simple o doble y una foto con la repartición de paños que buscas. Más detalle en la [guía de medidas y madera para puertas](/guias/medidas-y-madera-puertas).",
      },
      {
        heading: "Madera nativa seca en cámara para interior o entrada",
        body: "Trabajamos madera nativa seca en cámara (maderas nobles del sur de Chile), sin publicar un listado fijo de especies. Al cotizar confirmamos la especie y el acabado según el uso: una hoja interior (comedor, cocina, pasillo, estudio o baño) no lleva el mismo criterio que una entrada principal exterior, y no prometemos resistencia a la intemperie sin revisar el vano. Revisa [puertas de madera nativa](/puertas-madera-nativa).",
      },
      {
        heading: "Instalación, vidrio, marco y tipo de apertura",
        body: "La cotización parte por la hoja de madera abatible (con bisagras); si buscas una hoja corredera con vidrio como las dos referencias correderas de la galería, se cotiza aparte en [puertas correderas](/puertas-correderas). No tenemos catálogo fijo de cristales (ni termopanel ni templado de stock): vidrio, marco, panel lateral fijo, riel, herrajes e instalación no se asumen incluidos y se confirman aparte. Si prefieres una hoja interior sin protagonismo de vidrio, mira la [puerta interior de madera](/products/puerta-interior-de-madera).",
      },
      {
        heading: "Cuidados de la madera y los junquillos",
        body: "Limpia la superficie de madera y los junquillos con un paño seco o levemente húmedo sin empapar, secando de inmediato; evita que limpiavidrios con alcohol o amoníaco escurran sobre la madera o dañen el barniz. Si la puerta está en baño, cocina o entrada con mayor exposición, revisa periódicamente la terminación para mantener la protección.",
      },
      {
        heading: "Despacho a regiones desde Chillán",
        body: "Fabricamos en nuestro taller en Chillán (Ñuble) con retiro en taller o despacho a regiones de todo Chile. El despacho se cotiza aparte según tu comuna y lo paga el comprador.",
      },
    ],
    breadcrumbTrail: [
      { name: "Puertas a medida", path: "/puertas-a-medida" },
      { name: "Puertas con vidrio", path: "/puertas-de-madera-con-vidrio" },
    ],
    whatsappFields: [
      "Quiero cotizar una puerta de madera con vidrio a medida (indicaré alto, ancho y espesor del vano, si es abatible o corredera, interior o entrada, hoja simple o doble, si consulto incluir vidrio o marco, comuna de despacho y foto de la repartición).",
    ],
    relatedProductIds: ["puerta-interior-de-madera"],
    relatedLinks: [
      {
        href: "/puertas-de-madera-con-vidrio",
        title: "Servicio de puertas de madera con vidrio",
        description: "Detalle de fabricación de hojas con paños de vidrio y qué revisar antes de cotizar.",
      },
      {
        href: "/guias/medidas-y-madera-puertas",
        title: "Guía de medidas y madera para puertas",
        description: "Cómo medir vano y hoja antes de pedir tu cotización.",
      },
      {
        href: "/products/puerta-interior-de-madera",
        title: "Puerta interior de madera",
        description: "Hoja de tablas horizontales, lisa o con paneles para dormitorio, pieza o baño.",
      },
      {
        href: "/puertas-correderas",
        title: "Puertas correderas de madera y vidrio",
        description: "Si la hoja debe correr en riel (como las referencias correderas de la galería).",
      },
      {
        href: "/puertas-a-medida",
        title: "Fábrica de puertas a medida",
        description: "Taller propio en Chillán para puertas de hogar y negocio a medida.",
      },
    ],
    faqs: [
      {
        question: "¿La puerta incluye el vidrio o venden vidrio esmerilado/templado?",
        answer:
          "La cotización parte por la hoja de madera a medida. No tenemos un catálogo de tipos, espesores ni marcas de cristal (no vendemos termopanel ni templado como modelo fijo). Si necesitas incluir el vidrio —por ejemplo transparente o esmerilado— indícalo al cotizar para confirmar si entra en la propuesta.",
      },
      {
        question: "¿Pueden fabricar una puerta con franjas horizontales, vidrio solo arriba o vidrios repartidos?",
        answer:
          "Sí. Partimos de la foto o croquis que nos envíes: franjas horizontales de vidrio, un paño arriba, varios paños repartidos o paño amplio, en hoja simple o doble. Te confirmamos la factibilidad en el taller junto con tus medidas.",
      },
      {
        question: "¿Qué madera usan y sirve para interior o para entrada exterior?",
        answer:
          "Trabajamos madera nativa seca en cámara (la especie se confirma al cotizar). Sirve para interior —cocina, comedor, escritorio o baño— y también para entrada exterior si lo indicas al cotizar, ya que cambia madera y acabado. No prometemos resistencia a la intemperie sin ver el vano.",
      },
      {
        question: "¿Por qué hay referencias de puerta corredera en la galería? ¿También las fabrican?",
        answer:
          "Esta ficha parte por hojas abatibles (con bisagras), pero también fabricamos hojas correderas de madera con vidrio a medida —como las dos últimas referencias de la galería con panel lateral fijo— y se cotizan aparte porque el sistema de apertura cambia. Si tu hoja corre, revisa [puertas correderas](/puertas-correderas) e indícalo al escribir; el riel y el panel fijo no se asumen incluidos.",
      },
      {
        question: "¿Incluyen marco, herrajes, instalación o despacho a regiones?",
        answer:
          "Marco, herrajes, riel, vidrio e instalación no se asumen incluidos y se confirman aparte si los pides. Fabricamos en Chillán con retiro en taller o despacho a regiones de todo Chile cotizado por comuna a cargo del comprador.",
      },
    ],
    seoTitle: "Puerta Nativa con Franjas de Vidrio | Idea Madera",
    seoDescription: "Hoja abatible de madera nativa con franjas de vidrio y acabado a elección. Vidrio y marco aparte. Cotiza tu puerta por WhatsApp.",
  },
  {
    id: "meson-de-madera-para-quincho",
    updatedAt: "2026-12-27",
    name: "Mesón de madera para quincho",
    h1: "Tablero macizo de lenga o pino para quincho, barnizado o aceitado",
    quoteOnly: true,
    excludeFromFeed: true,
    category: "Cubiertas",
    imageUrl: "/images/meson-cubierta-cuadrada.webp",
    shortPitch:
      "Mesón de madera para quincho fabricado a medida en Chillán, en lenga austral o pino premium secos en cámara, como tablero macizo para quincho, barra o cocina. Cotiza por WhatsApp según largo, ancho, uso y comuna.",
    description:
      "Fabricamos tu mesón de madera para quincho como cubierta o tablero macizo de tablones encolados a medida en nuestro taller de Chillán, ideal también para barras, islas y cubiertas de cocina. Trabajamos lenga austral y pino premium, seleccionados y secos en cámara para una mayor estabilidad dimensional; la madera y la terminación (barniz, aceite natural o sellado para exterior según corresponda) se confirman al cotizar de acuerdo con el uso y si el mesón quedará bajo techo, a medio techo o al aire libre. No publicamos largos estándar de stock: cortamos la cubierta según el largo y el ancho exactos de tu espacio (y el espesor que necesites). No prometemos resistencia al calor de la parrilla ni a la intemperie o lluvia; cuando el mesón queda expuesto al aire libre requiere sellado adecuado y mantención periódica (cada 6 a 12 meses según exposición). El encargo corresponde únicamente al tablero de madera: no es un quincho armado ni incluye muebles inferiores, base de concreto o metálica, parrilla, lavaplatos, taburetes ni instalación. Si tu proyecto también incluye escaleras en lenga o pino, revisa nuestros [peldaños de madera a medida](/products/peldanos-de-madera-a-medida). Retiro en taller en Chillán o despacho a regiones de todo Chile cotizado por comuna a cargo del comprador. Revisa el alcance completo del servicio en [cubiertas a medida](/cubiertas-a-medida), las diferencias entre especies en la guía de [madera para mesón de quincho](/guias/madera-para-meson-quincho) y opciones para cocina en [muebles de cocina en Chillán](/muebles-de-cocina-chillan).",
    features: [
      "Tablero de madera maciza a medida según largo, ancho y espesor de tu espacio",
      "Lenga austral o pino premium secos en cámara (confirmados al cotizar)",
      "Para mesón de quincho, barra, cubierta de cocina o proyecto comercial",
      "Solo la cubierta: no incluye quincho armado, estructura, parrilla ni instalación",
    ],
    material: "Lenga austral o pino premium secos en cámara",
    finish: "Confirmado al cotizar según uso (bajo techo o expuesto)",
    productionNote: "Plazo según medidas y terminación, confirmado al cotizar",
    stockNote: "Fabricación a medida en Chillán · Cotización por WhatsApp según largo, ancho, uso y comuna.",
    priceDetail:
      "Cotiza tu mesón de madera para quincho según largo, ancho, espesor, madera (lenga austral o pino premium) y uso. Despacho por comuna a cargo del comprador.",
    galleryNotice:
      "Imágenes referenciales de diseño y aplicación (no corresponden a trabajos entregados). Fabricamos únicamente la cubierta o tablero de madera a medida; no incluye quincho armado, muebles base, estructura de concreto, soportes, parrilla, lavaplatos, taburetes ni instalación.",
    imageAlts: {
      "/images/meson-quincho-lenga-hero.webp":
        "Mesón macizo de tablones de lenga en un quincho moderno, con una parrilla al fondo y vista al jardín.",
      "/images/meson-barra-quincho-taburetes.webp":
        "Barra de quincho con cubierta maciza de pino sobre una base de concreto, acompañada por tres taburetes.",
      "/images/meson-cubierta-cocina.webp":
        "Cubierta de cocina de lenga maciza con lavaplatos de acero y grifería negra, sobre muebles grises junto a una ventana.",
      "/images/meson-detalle-canto-veta.webp":
        "Detalle del canto y la veta de una cubierta de lenga maciza, con las uniones entre los tablones encolados.",
      "/images/meson-cubierta-cuadrada.webp":
        "Cubierta rectangular de pino macizo formada por tablones encolados, aislada sobre un fondo claro.",
    },
    specRows: [
      { label: "Pieza fabricada", value: "Tablero / cubierta de madera maciza a medida (tablones encolados)" },
      { label: "Medidas", value: "A medida según largo, ancho y espesor que indiques al cotizar" },
      { label: "Maderas del taller", value: "Lenga austral o pino premium, secos en cámara" },
      { label: "Usos compatibles", value: "Mesón de quincho, barra, cubierta de cocina, isla o mesón comercial" },
      { label: "Acabado y exposición", value: "Se confirma al cotizar según si va bajo techo o al aire (no prometemos resistencia al calor ni a la intemperie)" },
      { label: "No incluye", value: "Quincho armado, muebles base, estructura de concreto o metal, parrilla, lavaplatos, taburetes ni instalación" },
      { label: "Origen y despacho", value: "Fabricación en Chillán · Retiro en taller o envío a regiones cotizado por comuna (paga el comprador)" },
    ],
    detailSectionsTitle: "Medidas, tipos de madera, instalación, cuidados y despacho del mesón",
    detailSections: [
      {
        heading: "Medidas a pedido: largo, ancho y espesor",
        body: "No publicamos largos estándar de stock: cortamos la cubierta al largo y ancho exactos de tu quincho, barra o cocina (como referencia general, en quinchos familiares suelen verse 200 a 250 cm de largo × 60 a 70 cm de ancho y espesores de 3 a 4 cm, pero tu espacio manda). Si ya tienes definido el espesor, súmalo al escribir; si no, lo revisamos contigo al cotizar.",
      },
      {
        heading: "Tipos de madera: lenga austral o pino premium",
        body: "Trabajamos dos maderas para cubiertas y mesones: lenga austral y pino premium, ambas seleccionadas y secas en cámara para mayor estabilidad. Cuál conviene se define al cotizar según el uso y el ambiente. Revisa la comparación en la guía de [madera para mesón de quincho](/guias/madera-para-meson-quincho). Si además buscas piezas para escalera en las mismas maderas, mira nuestros [peldaños de madera a medida](/products/peldanos-de-madera-a-medida).",
      },
      {
        heading: "Instalación y alcance de la cubierta",
        body: "El encargo corresponde únicamente a la cubierta o tablero de madera maciza a medida. No es un quincho armado ni incluye muebles inferiores, base de concreto o metal, soportes, parrilla, lavaplatos, taburetes ni instalación en terreno.",
      },
      {
        heading: "Cuidados, mantención y límites de uso",
        body: "No prometemos resistencia al calor directo de la parrilla ni a la intemperie o lluvia. Bajo techo se trabaja con barniz o aceite; si el mesón queda al aire libre necesita sellado para exterior y mantención periódica cada 6 a 12 meses según exposición. Limpia derrames de inmediato con paño seco o levemente húmedo sin abrasivos y utiliza protectores para evitar marcas de calor o humedad. Más recomendaciones en [cuidado de muebles de madera](/guias/cuidado-muebles-madera).",
      },
      {
        heading: "Despacho a regiones desde Chillán",
        body: "Fabricamos en nuestro taller familiar en Chillán (Ñuble) con retiro en taller o despacho a regiones de todo Chile. El despacho se cotiza aparte según tu comuna y lo paga el comprador.",
      },
    ],
    breadcrumbTrail: [{ name: "Cubiertas a medida", path: "/cubiertas-a-medida" }],
    whatsappFields: [
      "Quiero cotizar un mesón de madera para quincho a medida (indicaré largo, ancho, espesor si lo tengo, uso —quincho bajo techo o al aire, barra o cocina—, preferencia entre lenga austral o pino premium, comuna de despacho y foto del espacio).",
    ],
    relatedProductIds: ["peldanos-de-madera-a-medida"],
    relatedLinks: [
      {
        href: "/cubiertas-a-medida",
        title: "Servicio de cubiertas a medida",
        description: "Mesones para quinchos, barras, cubiertas de cocina y proyectos comerciales.",
      },
      {
        href: "/guias/madera-para-meson-quincho",
        title: "Guía: madera para mesón de quincho",
        description: "Cómo elegir entre lenga austral y pino premium y qué considerar si va bajo techo o al aire.",
      },
      {
        href: "/products/peldanos-de-madera-a-medida",
        title: "Peldaños de madera a medida",
        description: "Huellas macizas en lenga austral o pino premium para escaleras interiores.",
      },
      {
        href: "/muebles-de-cocina-chillan",
        title: "Muebles de cocina en Chillán",
        description: "Mesones, cubiertas e islas de madera a medida para cocina.",
      },
      {
        href: "/guias/cuidado-muebles-madera",
        title: "Cómo cuidar muebles y cubiertas de madera",
        description: "Limpieza, protección y mantención del barniz para conservar la superficie.",
      },
    ],
    faqs: [
      {
        question: "¿Qué maderas trabajan para un mesón de quincho?",
        answer:
          "Trabajamos dos maderas para cubiertas y mesones: lenga austral y pino premium, ambas seleccionadas y secas en cámara. Cuál conviene se define al cotizar según el uso y el lugar. Más detalle en la guía de [madera para mesón de quincho](/guias/madera-para-meson-quincho).",
      },
      {
        question: "¿El mesón resiste el calor directo de la parrilla o la intemperie?",
        answer:
          "No prometemos resistencia al calor de la parrilla ni a la intemperie o lluvia. Al cotizar debes indicar si el mesón irá bajo techo, a medio techo o al aire libre para definir el acabado; al aire libre requiere sellado para exterior y mantención periódica (cada 6 a 12 meses según exposición).",
      },
      {
        question: "¿Incluye el quincho armado, muebles base, parrilla o instalación?",
        answer:
          "No. Esta ficha corresponde únicamente a la cubierta o tablero de madera maciza a medida. No incluye el quincho armado, la estructura de concreto o metal, los muebles inferiores, la parrilla, el lavaplatos ni la instalación.",
      },
      {
        question: "¿También fabrican esta cubierta para barra o mesón de cocina?",
        answer:
          "Sí. Cortamos el tablero a la medida que necesites para quincho, barra, cubierta de cocina, isla o mesón comercial. Revisa también [cubiertas a medida](/cubiertas-a-medida) y [muebles de cocina en Chillán](/muebles-de-cocina-chillan).",
      },
      {
        question: "¿Qué datos envío para cotizar y cómo funciona el despacho a regiones?",
        answer:
          "Envía por WhatsApp largo, ancho (y espesor si ya lo tienes), uso (quincho bajo techo o al aire, barra o cocina), tu comuna y una foto del espacio o base actual. Fabricamos en Chillán con retiro en taller o despacho a regiones de todo Chile cotizado por comuna a cargo del comprador.",
      },
    ],
    seoTitle: "Tablero de Lenga o Pino para Quincho | Idea Madera",
    seoDescription: "Cubierta maciza de lenga o pino con barniz, aceite o sellado según el uso. Solo la cubierta. Cotiza tus medidas por WhatsApp.",
  },
];
