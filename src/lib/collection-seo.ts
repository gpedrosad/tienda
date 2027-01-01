export type CollectionFaq = {
  question: string;
  answer: string;
};

export type CollectionRelatedLink = {
  href: string;
  title: string;
  description: string;
};

export type CollectionTextSection = {
  title: string;
  paragraphs: string[];
};

export type CollectionSeo = {
  /** Fecha ISO de la última edición del texto de la colección. */
  updatedAt?: string;
  h1: string;
  metadataTitle: string;
  description: string;
  intro?: string;
  guideTitle?: string;
  guideParagraphs?: string[];
  /** Bloques con H2 bajo el listado. El texto admite enlaces [ancla](/ruta). */
  textSections?: CollectionTextSection[];
  faqs?: CollectionFaq[];
  relatedLinks?: CollectionRelatedLink[];
  whatsappTitle?: string;
  whatsappLines?: string[];
};

export const ALL_PRODUCTS_HANDLE = "todos-los-productos";

export const collectionSeoByHandle: Record<string, CollectionSeo> = {
  [ALL_PRODUCTS_HANDLE]: {
    updatedAt: "2026-10-14",
    h1: "Todos los productos",
    metadataTitle: "Catálogo de Muebles de Madera en Chile",
    description:
      "Catálogo de muebles de madera fabricados en Chillán: mesas, sillas, bancas, veladores y más. Cotiza por WhatsApp con envío a todo Chile.",
  },
  mesas: {
    // QW-1 (2026-12-09): la colección pasa a ser el hub genérico «mesas de madera».
    // «Mesas de comedor» queda para /mesas-de-comedor (evita canibalización).
    updatedAt: "2026-12-09",
    h1: "Mesas de madera: comedor, centro y redondas",
    metadataTitle: "Mesas de Madera: Comedor, Centro y Redondas",
    description:
      "Mesas de madera maciza hechas en Chillán: de comedor, ratonas y redondas, con foto, medidas y precio desde $159.990. Cotiza por WhatsApp.",
    intro:
      "Catálogo de mesas de madera maciza fabricadas en Chillán: mesas de comedor rectangulares y redondas para 4, 6 u 8 personas, y mesas ratonas bajas para el sofá del living. Si buscas una mesa de comedor de madera, aquí encuentras opciones con distintos estilos y medidas. También ofrecemos mesas ratonas (también llamadas mesas de centro) para el living. Cada modelo incluye foto, precio vigente y medidas. Cotizamos medidas especiales, terminaciones y despacho por WhatsApp. Precio desde $159.990.",
    guideTitle: "Cómo elegir tu mesa de comedor de madera",
    guideParagraphs: [
      "Primero define el uso: mesa de comedor (alta, para comer) o mesa ratona (baja, para el living frente al sofá). Para [mesas de comedor de madera](/mesas-de-comedor), calcula el tamaño según cuántas personas comen: mesa de 160×90 cm para 4-6 personas, mesa de 200×100 cm para 6-8 personas. Si el comedor es cuadrado, considera una mesa redonda para optimizar el espacio visual y la conversación.",
      "Revisa nuestra [guía de medidas de mesa de comedor](/guias/medidas-mesa-comedor) para calcular el tamaño ideal según tu espacio y cantidad de personas. Si la mesa es baja, la [guía de medidas de mesa de centro](/guias/medidas-mesa-de-centro) ordena el largo respecto al sofá, la altura respecto al asiento y el espacio para caminar. Si buscas armar un comedor completo de estilo coordinado, revisa [comedores nórdicos](/comedores-nordicos) con mesas, sillas y bancas. La silla de comedor es la Milán Lenga. Las [sillas artesanales](/collections/sillas) de la Kentucky son de descanso y no van en la mesa.",
      "Para cotizar una [mesa de comedor a medida](/mesas-de-comedor-a-medida), escribe por WhatsApp el largo o diámetro que necesitas, la terminación preferida y tu comuna. Te confirmamos plazo de fabricación, precio y opciones de envío antes de que pagues.",
    ],
    faqs: [
      {
        question: "¿Qué tipos de mesas de madera fabrican?",
        answer:
          "Fabricamos mesas de comedor altas (para sentarse a comer), mesas ratonas bajas (para el living), mesas de centro y mesas redondas. Todas en madera maciza, con foto y precio en esta colección. También cotizamos medidas especiales.",
      },
      {
        question: "¿Qué medidas de mesa de comedor recomiendan?",
        answer:
          "Para 4-6 personas: mesa de 160×90 cm. Para 6-8 personas: mesa de 200×100 cm. Para 8-10 personas: mesa de 240×100 cm. Si tienes dudas, revisa nuestra guía de medidas de mesa de comedor o escribe por WhatsApp con las medidas de tu comedor.",
      },
      {
        question: "¿Qué es una mesa ratona?",
        answer:
          "Una mesa ratona es una mesa baja para el living, que va frente al sofá. En Chile se usan los nombres 'mesa ratona' y 'mesa de centro' indistintamente para referirse a la misma pieza. El largo respecto al sofá, la altura respecto al asiento y el espacio para caminar están en la guía de medidas de mesa de centro.",
      },
      {
        question: "¿Puedo pedir una mesa de comedor a medida?",
        answer:
          "Sí. Indica largo o diámetro, alto si aplica, terminación y comuna por WhatsApp. Te respondemos con plazo de fabricación, precio y opciones de despacho. El encargo está en mesas de comedor a medida.",
      },
      {
        question: "¿Cuánto cuesta una mesa de madera?",
        answer:
          "Los precios parten desde $159.990 según modelo y medidas. Cada ficha de producto incluye el precio vigente. Para mesas a medida, cotizamos por WhatsApp con tus especificaciones.",
      },
      {
        question: "¿Hacen envío de mesas a todo Chile?",
        answer:
          "Sí. Al cotizar te confirmamos costo y plazo de despacho según tu comuna o región.",
      },
    ],
    relatedLinks: [
      {
        href: "/mesas-de-comedor",
        title: "Mesas de comedor de madera",
        description: "Solo mesas de comedor: rectangulares y redondas, en natural o negro.",
      },
      {
        href: "/mesas-redondas-de-madera",
        title: "Mesas redondas de madera",
        description: "Los modelos redondos del catálogo, con diámetro y alto publicados.",
      },
      {
        href: "/guias/medidas-mesa-comedor",
        title: "Guía de medidas de mesa",
        description: "Cómo elegir el tamaño correcto según cantidad de personas.",
      },
      {
        href: "/guias/medidas-mesa-de-centro",
        title: "Medidas de mesa de centro y ratona",
        description:
          "El largo respecto al sofá, la altura respecto al asiento y el espacio para caminar.",
      },
      {
        href: "/mesas-de-centro",
        title: "Mesas ratonas y de centro",
        description: "Formatos bajos para living: trípode, Roma, Hairpin y Ferrara.",
      },
      {
        href: "/comedores-nordicos",
        title: "Comedores nórdicos",
        description: "Mesas, sillas y bancas de líneas simples para armar el comedor.",
      },
      {
        href: "/mesas-de-comedor-a-medida",
        title: "Mesa de comedor a medida",
        description: "Largo o diámetro fuera del catálogo. El precio se cotiza por WhatsApp.",
      },
      {
        href: "/muebles-a-medida",
        title: "Muebles a medida",
        description: "Si ninguna ficha calza, cotiza medidas y terminación desde el taller.",
      },
    ],
    whatsappTitle: "Mesas de madera",
    whatsappLines: [
      "Vengo desde la colección de mesas.",
      "Quiero cotizar una mesa de madera (comedor, ratona o centro).",
    ],
  },
  sillas: {
    updatedAt: "2026-10-24",
    h1: "Sillas de madera para comedor",
    metadataTitle: "Sillas de Madera para Comedor | Chile",
    description:
      "Sillas de comedor (Milán Lenga, en lenga) y Kentucky, silla de descanso reclinada de listones. Fabricadas en Chile. Cotiza por WhatsApp.",
    intro:
      "Las sillas de comedor de madera de este catálogo son la Milán Lenga: lenga, contemporánea y liviana, para el comedor diario, fabricada en Chile. Para sillas artesanales hechas en Chillán de descanso, la Kentucky es reclinada, de listones y terminación artesanal: no es de comedor. Cotiza cantidad, terminación y despacho por WhatsApp.",
    guideTitle: "Cómo elegir sillas de madera para tu comedor",
    guideParagraphs: [
      "Al elegir sillas de comedor de madera, considera la altura del asiento (debe permitir que tus piernas queden en ángulo de 90° con los pies apoyados), el ancho (mínimo 45 cm para comodidad) y la coordinación con la mesa (altura de mesa estándar: 75 cm; altura de asiento: 45-48 cm).",
      "Revisa cuántas sillas necesitas según el largo de la mesa: para mesa de 160 cm caben 4-6 sillas; para mesa de 200 cm caben 6-8 sillas. Si tienes dudas sobre medidas, revisa nuestra guía de medidas de mesa de comedor.",
      "La Milán Lenga es la silla de comedor. La Kentucky es de descanso y no se usa como silla de comedor. La altura del asiento, el ancho y cuántas caben están en la [guía para elegir sillas de madera de comedor](/guias/elegir-sillas-madera-comedor). Si quieres mesa y sillas juntas, mira [comedores nórdicos](/comedores-nordicos).",
    ],
    faqs: [
      {
        question: "¿Qué altura debe tener una silla de comedor?",
        answer:
          "La altura de asiento estándar es 45-48 cm desde el piso, compatible con mesas de comedor de 75 cm de alto. Esto permite sentarse cómodamente con las piernas en ángulo de 90°.",
      },
      {
        question: "¿Cuántas sillas necesito para mi mesa de comedor?",
        answer:
          "Depende del largo de la mesa. Para una mesa de 160 cm caben 4-6 sillas; para una de 200 cm caben 6-8 sillas. Deja al menos 60 cm de ancho por persona.",
      },
      {
        question: "¿Las sillas de madera son cómodas para uso diario?",
        answer:
          "Sí. Las sillas de madera maciza con diseño ergonómico son cómodas para comidas diarias. Si las usas para largas sobremesas, considera modelos con respaldo más alto o agrega cojines.",
      },
      {
        question: "¿Puedo pedir sillas de madera a medida?",
        answer:
          "Sí. Cotiza por WhatsApp indicando altura de asiento, ancho, estilo preferido y cantidad. Te confirmamos plazo de fabricación y precio.",
      },
      {
        question: "¿Las sillas vienen barnizadas?",
        answer:
          "Sí. Todas las sillas de este catálogo incluyen terminación barnizada lista para usar. Si prefieres otro acabado, indícalo al cotizar.",
      },
      {
        question: "¿La Silla Kentucky es de comedor?",
        answer:
          "No. La Silla Kentucky es una silla de descanso reclinada, de listones de madera maciza, con barniz natural o negro, fabricada en Chillán. La silla de comedor del catálogo es la Milán Lenga, de lenga.",
      },
      {
        question: "¿La ficha de la Milán Lenga trae la altura del asiento?",
        answer:
          "No. La ficha de la Milán Lenga no publica alto, ancho ni profundidad de asiento. Como referencia general, con una mesa de 75 cm el asiento suele quedar entre 45 y 48 cm. Esa cifra no es la medida de la Milán ni de la Kentucky.",
      },
    ],
    relatedLinks: [
      {
        href: "/collections/mesas",
        title: "Mesas de madera",
        description: "Mesas de comedor para coordinar con tus sillas.",
      },
      {
        href: "/comedores-nordicos",
        title: "Comedores nórdicos completos",
        description: "Conjuntos de mesa + sillas con diseño coordinado.",
      },
      {
        href: "/guias/elegir-sillas-madera-comedor",
        title: "Guía: Cómo elegir sillas de madera",
        description: "Altura, ancho, cantidad y medidas según tu mesa.",
      },
      {
        href: "/guias/medidas-mesa-comedor",
        title: "Guía de medidas de mesa",
        description: "Cuántas personas caben según el tamaño de tu mesa.",
      },
    ],
    whatsappTitle: "Sillas de madera",
    whatsappLines: [
      "Vengo desde la colección de sillas de madera.",
      "Quiero cotizar sillas de comedor (modelo, cantidad, comuna).",
    ],
  },
  bancas: {
    updatedAt: "2026-06-24",
    h1: "Bancas de madera",
    metadataTitle: "Bancas de Madera para Comedor e Interior",
    description:
      "Bancas de madera maciza para comedor, recibidor y living. Diseños clásicos y contemporáneos fabricados en Chile. Cotiza medidas y terminación por WhatsApp.",
  },
  veladores: {
    updatedAt: "2027-01-01",
    h1: "Veladores de madera para dormitorio",
    metadataTitle: "Veladores de Madera: Cubo y Lenga con Cajón",
    description:
      "Veladores de madera maciza para tu dormitorio: Cubo, de líneas simples, o Lenga Austral con cajón. Hechos en Chillán. ¿Otra medida? Cotiza por WhatsApp.",
    intro:
      "Veladores de madera maciza para dormitorio fabricados a medida en Chillán: mesitas de noche funcionales con diseño limpio y terminación artesanal. Un velador bien elegido suma orden, calidez y equilibrio visual al costado de la cama. Fabricamos veladores con medidas personalizadas según tu espacio y preferencias. Cada modelo incluye foto, precio y medidas. Cotiza medidas especiales, terminaciones y despacho por WhatsApp.",
    guideTitle: "Cómo elegir el velador ideal para tu dormitorio",
    guideParagraphs: [
      "La altura del velador debe permitir alcanzar cómodamente desde la cama: lo ideal es que quede a la misma altura del colchón o hasta 10 cm más arriba. Para una cama de 60 cm de alto, un velador de 50-70 cm funciona bien. Si la cama tiene colchón más grueso, suma esos centímetros.",
      "El ancho y la profundidad dependen del espacio disponible. Si el velador va entre la cama y la pared, deja al menos 10-15 cm de pasillo. Si tienes espacio limitado, un velador angosto de 30-35 cm de ancho es suficiente para apoyar lámpara, celular y un vaso de agua. Si tienes más espacio, un velador de 40-50 cm da mayor superficie útil.",
      "Los veladores de madera maciza son duraderos y fáciles de mantener. Cotiza por WhatsApp si necesitas un velador con medidas especiales o una terminación específica.",
    ],
    textSections: [
      {
        title: "Veladores de madera para dormitorio",
        paragraphs: [
          "En este listado, los veladores de madera con foto son el [Velador Cubo](/products/velador-cubo) y el [Velador Lenga Austral con cajón](/products/velador-lenga-austral). El Cubo es una mesita de noche de madera maciza, con barniz natural. El Lenga Austral es de lenga maciza, con cajón y repisa abierta; sus medidas son las del plano, de referencia. Si ninguna calza, se cotiza el mueble a medida.",
          "Las mesas de comedor y de living están en [mesas de madera](/collections/mesas). Otras piezas, en [muebles a medida](/muebles-a-medida).",
        ],
      },
      {
        title: "Medidas de un velador",
        paragraphs: [
          "El [Velador Cubo](/products/velador-cubo) mide 45 cm de ancho, 45 cm de fondo y 50 cm de alto. El [Velador Lenga Austral con cajón](/products/velador-lenga-austral) publica 55 × 38 × 46 cm como medidas de referencia del plano, a validar en el taller. No son una altura estándar única: si necesitas otro alto, otro ancho u otro fondo, se cotiza. Para elegir el alto según tu colchón y el espacio junto a la cama, revisa la [guía de medidas de velador](/guias/medidas-velador).",
        ],
      },
      {
        title: "Velador de madera: modelos y opciones a medida",
        paragraphs: [
          "Si buscas un velador de madera para el dormitorio, en este catálogo hay dos modelos con foto. El Velador Cubo es un velador de madera maciza con forma cúbica y barniz natural, de líneas simples para un dormitorio moderno. El Velador Lenga Austral con cajón es un velador en lenga maciza, la madera nativa del sur de Chile. Suma un cajón para guardar lo de uso diario y una repisa abierta abajo.",
          "Trabajamos la madera en nuestro taller de Chillán desde 1993. Si ninguno de los dos calza con tu dormitorio, puedes cotizar un velador a medida por WhatsApp. Cuéntanos qué necesitas, por ejemplo una terminación específica, y tu comuna. Para definir el alto, el ancho y el fondo antes de escribir, revisa la [guía de medidas de velador](/guias/medidas-velador).",
        ],
      },
      {
        title: "¿Buscas un velador alto?",
        paragraphs: [
          "Como referencia práctica, la altura del velador se compara con la altura del colchón. Así alcanzas la lámpara, el celular o el vaso de agua sin estirarte. Si tu cama es alta o tu colchón es grueso, es posible que necesites un velador más alto que los modelos con foto de este catálogo.",
          "En ese caso, el velador alto se cotiza a medida. Escríbenos por WhatsApp con el alto que buscas, por ejemplo 70 cm, y tu comuna. Con esos datos revisamos el diseño y te confirmamos cómo fabricarlo.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué altura debe tener un velador?",
        answer:
          "La altura ideal de un velador es entre 50 y 70 cm, a la misma altura del colchón o hasta 10 cm más arriba. Esto permite alcanzar cómodamente desde la cama sin tener que agacharse o estirarse.",
      },
      {
        question: "¿Qué tamaño de velador necesito para mi dormitorio?",
        answer:
          "Depende del espacio disponible. Un velador de 30-35 cm de ancho es funcional para espacios ajustados; un velador de 40-50 cm da mayor superficie útil si tienes espacio. La profundidad típica es 30-40 cm.",
      },
      {
        question: "¿Puedo pedir un velador a medida?",
        answer:
          "Sí. Fabricamos veladores con medidas personalizadas. Escríbenos por WhatsApp con alto, ancho y profundidad que necesitas, más tu comuna.",
      },
      {
        question: "¿Qué terminación tienen los veladores?",
        answer:
          "Los veladores de este catálogo tienen terminación barnizada lista para usar. Si necesitas una terminación específica o sin barniz, indícalo al cotizar y te confirmamos disponibilidad.",
      },
      {
        question: "¿Hacen envío de veladores a todo Chile?",
        answer:
          "Sí. Al cotizar te confirmamos costo y plazo de despacho según tu comuna o región.",
      },
      {
        question: "¿Pueden fabricar un velador alto, por ejemplo de 70 cm?",
        answer:
          "Sí, se cotiza a medida. Los modelos con foto del catálogo son más bajos, así que un velador alto se fabrica según tu pedido. Escríbenos por WhatsApp con el alto, el ancho y el fondo que necesitas, más tu comuna.",
      },
      {
        question: "¿Qué madera usan en sus veladores?",
        answer:
          "Depende del modelo. El Velador Cubo es de madera maciza con barniz natural. El Velador Lenga Austral con cajón es de lenga maciza, madera nativa del sur de Chile. Si tienes una preferencia de madera para un velador a medida, coméntala al cotizar por WhatsApp.",
      },
    ],
    relatedLinks: [
      {
        href: "/guias/cuidado-muebles-madera",
        title: "Guía de cuidado de madera",
        description: "Cómo mantener tus muebles de madera como nuevos.",
      },
      {
        href: "/collections/mesas",
        title: "Mesas de madera",
        description: "Mesas de comedor y living en distintos tamaños.",
      },
      {
        href: "/muebles-a-medida",
        title: "Muebles a medida",
        description: "Cotiza muebles con medidas personalizadas.",
      },
    ],
    whatsappTitle: "Veladores de madera",
    whatsappLines: [
      "Vengo desde la colección de veladores.",
      "Quiero cotizar un velador de madera para dormitorio.",
    ],
  },
  sitiales: {
    updatedAt: "2026-12-01",
    h1: "Sitiales de madera",
    metadataTitle: "Sitiales de Madera desde $459.990",
    description:
      "Sitiales de madera desde $459.990: Sitial Hank en nogal o barniz negro, para living, sala de lectura u oficina. Fabricación chilena. Cotiza por WhatsApp.",
    intro:
      "Los sitiales de madera de este catálogo son el Sitial Hank Nogal y el Sitial Hank Negro, para living, comedor y espacios de estar. El Hank Nogal es de madera nogal, para living, hall o espacios de descanso, y el Hank Negro es un sillón individual de madera maciza con barniz negro, para living, sala de lectura, oficina o dormitorio principal. Para cotizar, revisa [muebles a medida](/muebles-a-medida) o la [mueblería en Chillán](/muebles-chillan).",
  },
  percheros: {
    updatedAt: "2026-12-20",
    h1: "Percheros de madera",
    metadataTitle: "Perchero de Madera Artesanal para Recibidor",
    description:
      "Percheros de madera artesanales: modelos Verona y Sofía desde $149.990. Taller en Chillán desde 1993. Cotiza por WhatsApp; envío a todo Chile.",
    intro:
      "El perchero de madera con foto de este catálogo es el Perchero de madera modelo Verona. Está hecho en madera maciza con barniz natural, mide 90 × 45 × 180 cm y cuesta $149.990. Se fabrica en 15 días hábiles en nuestro taller de Chillán, que trabaja desde 1993 (33 años). Hacemos envíos a todo Chile y se cotiza por WhatsApp.",
    textSections: [
      {
        title: "Perchero de madera para recibidor, entrada u oficina",
        paragraphs: [
          "Un perchero de madera deja a mano abrigos, bolsos y accesorios justo donde se usan: en el recibidor, en la entrada de la casa o en la oficina. El Verona tiene una estructura estable y líneas simples. Ordena la entrada sin recargarla y combina con otros muebles de madera.",
          "Antes de elegir el lugar, compara el espacio con sus medidas: 90 cm de ancho, 45 cm de fondo y 180 cm de alto. Como referencia práctica, revisa que el muro tenga esos 90 cm libres. Calcula también el fondo con los abrigos ya colgados, para que no estorbe el paso ni la apertura de la puerta. Verifica además que no haya una repisa, un interruptor o una ventana por debajo de los 180 cm de alto.",
        ],
      },
      {
        title: "Perchero de madera modelo Verona: materiales, medidas y fabricación en Chillán",
        paragraphs: [
          "El [Perchero de madera modelo Verona](/products/perchero-madera-verona) se fabrica en madera maciza con barniz natural y terminación artesanal. Mide 90 cm de ancho, 45 cm de fondo y 180 cm de alto. Su precio es $149.990.",
          "Lo fabricamos en nuestro taller de Chillán, que trabaja desde 1993, con un plazo de 15 días hábiles. Si quieres entender en qué se diferencia la madera maciza de otros materiales, revisa la guía de [madera para muebles](/guias/madera-para-muebles).",
        ],
      },
      {
        title: "Cómo cotizar tu perchero de madera por WhatsApp",
        paragraphs: [
          "Para cotizar el Verona, escríbenos por WhatsApp e indica tu comuna. Con ese dato confirmamos la disponibilidad y las condiciones de despacho. Hacemos envíos a todo Chile.",
          "Si además necesitas otra pieza de madera para la entrada o el recibidor, revisa [muebles a medida](/muebles-a-medida). Para preparar los datos de cualquier proyecto, puedes ver [cómo cotizar muebles a medida](/guias/cotizar-muebles-a-medida).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué medidas y material tiene el Perchero Verona?",
        answer:
          "Mide 90 cm de ancho, 45 cm de fondo y 180 cm de alto. Es de madera maciza con barniz natural y terminación artesanal. Su precio es $149.990.",
      },
      {
        question: "¿Cuánto demora la fabricación y hacen envíos a regiones?",
        answer:
          "La fabricación toma 15 días hábiles en nuestro taller de Chillán. Hacemos envíos a todo Chile. El despacho a tu comuna se confirma al cotizar por WhatsApp.",
      },
      {
        question: "¿Cómo se cuida un perchero de madera maciza?",
        answer:
          "Como referencia práctica, límpialo con un paño seco o apenas húmedo y evita dejar ropa mojada colgada por mucho tiempo. Encontrarás más recomendaciones en la guía de [cuidado de muebles de madera](/guias/cuidado-muebles-madera).",
      },
    ],
    whatsappTitle: "Percheros de madera",
    whatsappLines: [
      "Vengo desde la colección de percheros.",
      "Quiero cotizar el Perchero de madera modelo Verona (90 × 45 × 180 cm). El precio de lista es $149.990.",
      "Mi comuna para el despacho es:",
    ],
  },
  pisos: {
    updatedAt: "2026-10-05",
    h1: "Pisos y asientos altos de madera",
    metadataTitle: "Pisos de Madera para Barra y Mesada",
    description:
      "Pisos y asientos altos de madera para barras de cocina. Fabricación en Chile. Cotiza por WhatsApp con envío nacional.",
  },
  futon: {
    updatedAt: "2026-10-31",
    h1: "Futones de madera",
    metadataTitle: "Futones de Madera para Living y Dormitorio",
    description:
      "Futones con estructura de madera para living o dormitorio de visitas. Diseño funcional con estética cálida. Cotiza medidas y terminación por WhatsApp.",
    intro:
      "El futón de madera de este catálogo es el Futón Noruega: estructura de madera maciza y diseño nórdico inspirado, para living o dormitorio de visitas. Aporta asiento extra y posibilidad de descanso, y la terminación y las medidas se cotizan. Para cotizar, revisa [muebles a medida](/muebles-a-medida) o la [mueblería en Chillán](/muebles-chillan).",
  },
  repisas: {
    updatedAt: "2026-11-04",
    h1: "Repisas de madera",
    metadataTitle: "Repisas de Madera para Muro",
    description:
      "Repisa J60 Small de pino natural con labio frontal, para libros y cuadros. Desde $69.990 el tramo de 60 cm. Elige el largo en la ficha y cotiza por WhatsApp.",
    intro:
      "La repisa con foto de este catálogo es la Repisa J60 Small: pino natural, perfil en L y labio frontal para apoyar libros, cuadros y fotos de frente. El tramo de 60 cm sale desde $69.990. En la ficha se elige 60, 90 o 120 cm, o un largo a medida entre 40 y 200 cm. Las medidas del plano son de referencia. La capacidad de carga se confirma al cotizar.",
    whatsappTitle: "Repisas de madera",
    whatsappLines: [
      "Vengo desde la colección de repisas.",
      "Quiero cotizar la Repisa J60 Small. El precio de lista es desde $69.990, según el largo.",
    ],
  },
  separadores: {
    updatedAt: "2026-12-10",
    h1: "Separadores de ambientes de listones",
    metadataTitle: "Separadores de Ambientes de Listones",
    description:
      "Separador de ambientes de listones de madera, de piso a cielo. $149.990 por metro lineal, alto hasta 2,6 m. La instalación se cotiza aparte.",
    intro:
      "El separador de ambientes de listones divide el living, la entrada o la oficina sin cerrarlos: listones verticales de madera sólida, de piso a cielo, que dejan pasar la luz y el aire. El precio es $149.990 por metro lineal de ancho. El alto llega hasta 2,6 m. La instalación se cotiza aparte y no está incluida en ese valor. Se fabrica a medida, en tono roble natural o nogal.",
    textSections: [
      {
        title: "Separador de ambientes de madera: dónde se usa",
        paragraphs: [
          "Un separador de ambientes de madera divide sin cerrar. Los listones verticales marcan el límite entre dos espacios y dejan pasar la luz, el aire y la vista. Sirve cuando quieres separar ambientes sin levantar un muro.",
          "Los usos más comunes son entre el living y el comedor, para ordenar un espacio abierto, y en la entrada, para que la puerta no dé directo al living. También se usa en la oficina, para separar zonas de trabajo, o en el dormitorio, para marcar un sector dentro de la misma pieza.",
        ],
      },
      {
        title: "Separador de listones a medida",
        paragraphs: [
          "El [Separador de ambientes de listones](/products/separador-ambientes-listones) se hace con listones verticales de madera sólida, de piso a cielo. El alto llega hasta 2,6 m y el ancho se cobra por metro lineal, según tu vano. La sección del listón y la separación entre ellos no son fijas: se confirman según el vano, al cotizar.",
          "Se fabrica en Chillán, en tono roble natural o nogal. La ficha indica un plazo de fabricación de 15 días hábiles. La instalación se cotiza aparte. Para la limpieza basta un paño seco o apenas húmedo.",
        ],
      },
      {
        title: "Cómo cotizar tu separador por WhatsApp",
        paragraphs: [
          "Para cotizar, envíanos por WhatsApp el ancho y el alto del vano donde va el separador, el tono que prefieres (roble natural o nogal), una foto del espacio y tu comuna. Con esos datos revisamos la medida y confirmamos la sección y la separación de los listones.",
          "Si además necesitas otra pieza de madera para el mismo espacio, revisa [muebles a medida](/muebles-a-medida). Para preparar los datos de cualquier proyecto, puedes ver [cómo cotizar muebles a medida](/guias/cotizar-muebles-a-medida).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿El precio del separador es por el mueble completo?",
        answer:
          "No. Los $149.990 son por metro lineal de ancho. El alto llega hasta 2,6 m. La instalación se cotiza aparte.",
      },
      {
        question: "¿Hasta qué alto se fabrica?",
        answer:
          "Hasta 2,6 m, de piso a cielo. El ancho se define según tu vano y se cobra por metro lineal. La sección del listón y la separación se confirman al cotizar.",
      },
      {
        question: "¿Se puede hacer un separador de ambientes a medida?",
        answer:
          "Sí. El separador de listones se fabrica a medida de tu vano: envías el ancho y el alto, y con esa medida se confirman la sección del listón y la separación entre ellos. Se cotiza por WhatsApp.",
      },
      {
        question: "¿Qué tonos de madera tiene el separador de listones?",
        answer:
          "Se fabrica en madera sólida, en tono roble natural o nogal. Si dudas cuál combina mejor con tu piso o tus muebles, envía una foto del espacio por WhatsApp.",
      },
      {
        question: "¿Sirve para separar el living del comedor o la entrada?",
        answer:
          "Sí, es uno de sus usos principales. Divide el living del comedor o de la entrada sin cerrarlos, porque los listones dejan pasar la luz y el aire. También se usa en oficinas y dormitorios.",
      },
    ],
    relatedLinks: [
      {
        href: "/products/separador-ambientes-listones",
        title: "Separador de ambientes de listones",
        description:
          "Listones verticales de madera sólida, de piso a cielo, en tono roble natural o nogal.",
      },
      {
        href: "/muebles-a-medida",
        title: "Muebles a medida",
        description: "Otras piezas de madera fabricadas según tu espacio. Se cotizan por WhatsApp.",
      },
      {
        href: "/quienes-somos",
        title: "Quiénes somos",
        description: "Taller de muebles de madera en Chillán desde 1993.",
      },
    ],
    whatsappTitle: "Separadores de ambientes",
    whatsappLines: [
      "Vengo desde la colección de separadores.",
      "Quiero cotizar un separador de listones. El precio de lista es por metro lineal y la instalación va aparte.",
    ],
  },
};

export function getCollectionSeo(handle: string, category?: string): CollectionSeo {
  const configured = collectionSeoByHandle[handle];
  if (configured) return configured;

  if (category) {
    return {
      h1: category,
      metadataTitle: `${category} de Madera en Chile`,
      description: `${category} de madera fabricados por Idea Madera en Chile. Cotiza por WhatsApp con envío a todo el país.`,
    };
  }

  return {
    h1: "Catálogo",
    metadataTitle: "Catálogo de Muebles de Madera",
    description: "Catálogo de muebles de madera Idea Madera. Cotiza por WhatsApp con envío a todo Chile.",
  };
}
