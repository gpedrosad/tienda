import type { GuideConfig } from "@/lib/guides";

const clusterAndWorkshop = [
  {
    href: "/products/peldanos-de-madera-a-medida",
    title: "Ficha: peldaños de madera a medida",
    description: "Huellas de madera maciza a medida con contrahuella opcional para cotizar por WhatsApp.",
  },
  {
    href: "/peldanos-a-medida",
    title: "Peldaños a medida",
    description: "Cotiza las huellas de madera con largo, fondo, espesor y cantidad.",
  },
  {
    href: "/peldanos-madera-chillan",
    title: "Peldaños en Chillán",
    description: "El mismo encargo, fabricado en el taller de Chillán.",
  },
  {
    href: "/peldanos-escalera-concreto",
    title: "Escalera de concreto",
    description: "Huellas para revestir una escalera de hormigón que ya existe.",
  },
  {
    href: "/escaleras-de-madera",
    title: "Escaleras de madera",
    description: "Qué pieza fabricamos cuando buscas una escalera de madera.",
  },
  {
    href: "/muebles-a-medida",
    title: "Muebles a medida",
    description: "Otros proyectos de madera del mismo taller en Chillán.",
  },
];

export const medidasPeldanosGuideConfig: GuideConfig = {
  canonicalPath: "/guias/medidas-peldanos-escalera",
  updatedAt: "2026-12-23",
  pageTitle: "Huella y contrahuella: cómo medir tu escalera | Idea Madera",
  pageDescription:
    "Qué son la huella y la contrahuella, cómo medirlas en tu escalera, cómo calcular los peldaños y los errores frecuentes al medir. Incluye tabla.",
  keywords: [
    "medidas de peldaños",
    "huella y contrahuella",
    "medida de huella de escalera",
    "contrahuella escalera",
    "regla de confort escalera",
  ],
  eyebrow: "Guía de medidas",
  h1: "Cómo medir la huella y la contrahuella",
  intro:
    "Como referencia general de confort, la huella (donde apoyas el pie) suele quedar cerca de 25 a 30 cm y la contrahuella (la altura entre peldaños) cerca de 15 a 18 cm. Dos contrahuellas más una huella deben caer cerca de 63 cm, dentro de una banda cómoda de 60 a 64 cm. Idea Madera no impone esas cifras: cortamos la huella de madera al largo, al fondo y al espesor que cotizas.",
  heroImage: {
    src: "/images/peldanos/peldanos-madera-a-medida-taller.webp",
    alt: "Peldaños de madera clara a medida recién cepillados en el taller",
    width: 1200,
    height: 1600,
    caption: "La pieza que sale del taller mide lo que nos confirmas.",
  },
  updatedDate: "2026-10-17",
  serviceName: "Fabricación de peldaños de madera a medida",
  serviceType: "Huellas de madera según las medidas del proyecto",
  sections: [
    {
      title: "Huella y contrahuella: qué son y cómo se miden",
      content: [
        "La huella es la superficie de apoyo del peldaño, la cara horizontal donde apoyas el pie, y como referencia de confort el fondo queda cerca de 25 a 30 cm. La contrahuella es la altura entre peldaños, cerca de 15 a 18 cm, y cierra el frente en vertical. En [peldaños a medida](/peldanos-a-medida) fabricamos la huella; la contrahuella no viene incluida y, si la necesitas, la pides en el mismo mensaje.",
        "Dos palabras del pedido se prestan a confusión. El largo del peldaño es el ancho de la escalera, de muro a muro o de zanca a zanca. El ancho o fondo es la profundidad de la pisada, lo que el pie recorre hacia adelante. Cuando escribas por WhatsApp, usa las dos cifras con su nombre.",
      ],
      bullets: [
        "Largo: ancho de la escalera, en centímetros",
        "Fondo (ancho de huella): profundidad de la pisada",
        "Contrahuella: altura de un escalón al siguiente",
        "Espesor: grueso de la tabla de madera, lo defines tú",
        "Cantidad de huellas, no solo de alturas",
      ],
    },
    {
      title: "Referencia general de confort",
      content: [
        "Una regla usada desde hace siglos para que la pisada no quede ni muy corta ni muy alta es la de Blondel: dos contrahuellas más una huella deben caer cerca de 63 cm. El rango que se maneja como banda cómoda es de 60 a 64 cm. No es la ordenanza de tu comuna ni un plano, y no reemplaza lo que defina tu arquitecto.",
        "Dentro de esa banda, en escaleras de vivienda se trabaja a menudo con contrahuellas de unos 15 a 18 cm y huellas de unos 25 a 30 cm de fondo. Son cifras de referencia para conversar el proyecto. La pieza que sale del taller mide lo que nos confirmas, aunque no caiga en el centro de la tabla.",
        "Ejemplo, no una medida de fábrica: si la contrahuella mide 17 cm, una huella de 29 cm deja 2 × 17 + 29 = 63 cm, dentro de la banda. Si tu escalera ya está hecha, no fuerces el ejemplo: mide lo que hay.",
      ],
      table: {
        headers: ["Pieza", "Qué mide", "Referencia general"],
        rows: [
          ["Huella", "Fondo de la pisada", "Cerca de 25 a 30 cm"],
          ["Contrahuella", "Altura entre peldaños", "Cerca de 15 a 18 cm"],
          ["Relación", "2 × contrahuella + huella", "Cerca de 60 a 64 cm"],
        ],
      },
    },
    {
      title: "Cómo medir una escalera que ya existe",
      content: [
        "Mide el fondo en la huella actual, desde la punta hasta donde termina la pisada, y la altura en vertical entre la cara de un peldaño y la del siguiente. El largo se toma de lado a lado, en el claro donde tiene que entrar la madera.",
        "Repite la medición en el primer peldaño, en uno del medio y en el último. En una [escalera de concreto](/peldanos-escalera-concreto) es habitual que no sean idénticos. Si varían, anota cada uno: cortamos la huella con el dato que llega, no con un promedio que inventemos.",
        "En un tramo recto, lo cómodo es que las contrahuellas sean iguales entre sí y las huellas también. Si el proyecto trae un descanso, mide cada tramo por separado. El tablero del descanso no es una huella y no se asume en el pedido de [escaleras de madera](/escaleras-de-madera).",
      ],
      bullets: [
        "Fondo, altura y largo, en centímetros",
        "Al menos tres peldaños del mismo tramo",
        "Aviso si alguno es distinto",
        "Foto de costado, donde se vea la altura",
        "Foto desde arriba, donde se vea el fondo",
      ],
    },
    {
      title: "Qué hacer con el espesor",
      content: [
        "El espesor no sale de la regla de confort. Es el grueso de la tabla y lo eliges al cotizar. No publicamos un espesor estándar para peldaños.",
        "Si la madera va sobre una escalera que ya existe, ese grueso se suma a la pisada. Cambia la relación del primer y del último escalón con el piso o con la puerta. Quien instala tiene que considerarlo; en el taller necesitamos el espesor ya decidido para cortar.",
        "Si la huella lleva vuelo —la punta que sobresale de la contrahuella—, márcalo en la foto e indica cuántos centímetros son. El vuelo se corta según ese dato, no con una medida fija del taller.",
      ],
    },
    {
      title: "Errores frecuentes al medir huella y contrahuella",
      content: [
        "Qué es cada pieza y cómo se mide ya está explicado más arriba. Lo que suele fallar es la toma de datos: qué se anota y con qué nombre. En el taller cortamos exactamente lo que nos llega. Un dato cruzado o incompleto termina en una huella que no entra o que no apoya bien.",
        "Revisa esta lista antes de enviar las medidas. Si la obra es una [escalera de concreto](/peldanos-escalera-concreto) y el piso de abajo o el de arriba todavía no tiene su terminación, avísalo en el mensaje. Cuando llegue ese revestimiento, la altura del primer y del último escalón puede cambiar, y quien instala debería tenerlo resuelto antes de confirmar el pedido.",
      ],
      bullets: [
        "Mezclar largo y fondo: si se invierten, la pieza no sirve",
        "Medir un solo peldaño y repetir esa cifra para todos, aunque los escalones varíen",
        "Olvidar el vuelo, o no aclarar si el fondo que mediste lo incluye",
        "No anotar la terminación pendiente del piso de abajo o de arriba",
      ],
    },
    {
      title: "Cómo calcular cuántos peldaños lleva una escalera",
      content: [
        "El método general parte de la altura total, medida de piso terminado a piso terminado. Esa altura se divide por una contrahuella de referencia dentro del rango de 15 a 18 cm. Rara vez el resultado da exacto. Por eso se redondea a un número entero de contrahuellas y luego se divide la altura total por ese número. Así la altura queda repartida en partes iguales y todas las contrahuellas del tramo miden lo mismo.",
        "Con la contrahuella ya calculada, se verifica con la regla de confort de más arriba: 2 × contrahuella + huella debe caer en la banda de 60 a 64 cm, con una huella de unos 25 a 30 cm de fondo. Es un cálculo de referencia, no una norma. La medida final la confirma quien diseña o instala la escalera. En [peldaños a medida](/peldanos-a-medida) fabricamos las huellas de madera con las medidas que nos envías; no diseñamos ni construimos la estructura.",
      ],
      bullets: [
        "Mide la altura total de piso terminado a piso terminado",
        "Divídela por una contrahuella de referencia de 15 a 18 cm",
        "Redondea a un número entero de contrahuellas",
        "Divide la altura total por ese número: esa es la contrahuella de cada escalón",
        "Verifica que 2 × contrahuella + huella quede dentro de 60 a 64 cm",
        "Cuenta las huellas: si el piso de arriba hace de última pisada, hay una huella menos que contrahuellas",
      ],
    },
    {
      title: "De la medida a la cotización",
      content: [
        "Con largo, fondo, espesor, cantidad y comuna se puede cotizar en [peldaños a medida](/peldanos-a-medida) o revisar las especificaciones de la pieza en la [ficha de peldaños de madera a medida](/products/peldanos-de-madera-a-medida). Si la obra está en Chillán o en Ñuble, la página de [peldaños en Chillán](/peldanos-madera-chillan) es el mismo encargo con el taller a la vista. Para la especie y la terminación, sigue la guía de [cómo elegir madera para peldaños](/guias/elegir-madera-peldanos).",
        "Otros encargos del taller —cubiertas, puertas— parten en [muebles a medida](/muebles-a-medida). Esta guía no los cubre.",
      ],
    },
  ],
  faqs: [
    {
      question: "¿Cuánto mide una contrahuella?",
      answer:
        "Como referencia general de confort, la contrahuella queda cerca de 15 a 18 cm. Dos contrahuellas más una huella deben caer cerca de 63 cm, en una banda de 60 a 64 cm. No es una norma que el taller imponga ni la ordenanza de tu comuna: fabricamos la medida que cotizas.",
    },
    {
      question: "¿Cuál es una medida correcta de huella y contrahuella?",
      answer:
        "Como referencia general de confort, la huella queda cerca de 25 a 30 cm, la contrahuella cerca de 15 a 18 cm, y 2 × contrahuella + huella cerca de 60 a 64 cm. No es una norma que el taller imponga ni la ordenanza de tu comuna. Fabricamos la medida que cotizas.",
    },
    {
      question: "¿La regla de 60 a 64 cm es obligatoria?",
      answer:
        "No. Es una banda de confort para que el paso no quede incómodo. Si tu arquitecto o tu escalera existente traen otra cifra, esa es la que hay que cortar. Confírmala antes de fabricar.",
    },
    {
      question: "¿Qué dato es el largo y cuál es el ancho?",
      answer:
        "El largo es el ancho de la escalera, el largo de la tabla. El ancho o fondo es la profundidad de la pisada. En el mensaje de WhatsApp nómbralos así para no invertirlos.",
    },
    {
      question: "¿Fabrican la contrahuella con estas medidas?",
      answer:
        "No de forma automática. La página de peldaños es de huellas. Si quieres la pieza vertical, indícalo al cotizar junto con su altura y su espesor.",
    },
    {
      question: "¿Qué hago si los peldaños midieron distinto?",
      answer:
        "Envía la lista, no un promedio. Cada huella se corta con la medida que nos das. En escaleras de hormigón es frecuente que haya diferencias.",
    },
    {
      question: "¿Qué es el vuelo de un peldaño?",
      answer:
        "Si la huella lleva vuelo —la punta que sobresale de la contrahuella—, márcalo en la foto e indica cuántos centímetros son. El vuelo se corta según ese dato, no con una medida fija del taller.",
    },
    {
      question: "¿El espesor de la madera cambia la altura del escalón?",
      answer:
        "El espesor no sale de la regla de confort. Es el grueso de la tabla y lo eliges al cotizar. No publicamos un espesor estándar para peldaños. Si la madera va sobre una escalera que ya existe, ese grueso se suma a la pisada. Cambia la relación del primer y del último escalón con el piso o con la puerta.",
    },
    {
      question: "¿El descanso de la escalera se mide como una huella?",
      answer:
        "Si el proyecto trae un descanso, mide cada tramo por separado. El tablero del descanso no es una huella y no se asume en el pedido de escaleras de madera.",
    },
    {
      question: "¿Qué es la contrahuella de una escalera?",
      answer:
        "Es la altura entre un peldaño y el siguiente, medida en vertical desde la cara de una pisada hasta la de la siguiente. También se le dice contrahuella a la pieza vertical que cierra el frente del escalón. La huella, en cambio, es la superficie horizontal donde apoyas el pie.",
    },
    {
      question: "¿Cómo calculo cuántos peldaños necesito?",
      answer:
        "Divide la altura total, de piso terminado a piso terminado, por una contrahuella de referencia de 15 a 18 cm. Redondea a un número entero y divide la altura total por ese número para repartirla en partes iguales. Luego verifica que 2 × contrahuella + huella quede dentro de 60 a 64 cm. Es una referencia: la medida final la confirma quien diseña o instala la escalera.",
    },
    {
      question: "¿Qué datos envío para cotizar huellas de madera?",
      answer:
        "Por WhatsApp: el largo (ancho de la escalera), el fondo de la pisada, el espesor de la tabla, la cantidad de huellas, la comuna de la obra y fotos de la escalera, una de costado y otra desde arriba. Con esos datos cotizamos las huellas a medida.",
    },
  ],
  relatedLinks: [
    ...clusterAndWorkshop,
    {
      href: "/guias/elegir-madera-peldanos",
      title: "Elegir madera para peldaños",
      description: "Tránsito, espesor y las maderas que trabaja el taller.",
    },
  ],
  ctaTitle: "¿Ya tienes las medidas de la escalera?",
  ctaParagraph:
    "Escríbenos por WhatsApp con largo, fondo, espesor, cantidad y una foto. Cotizamos las huellas de madera, no una medida estándar.",
  whatsappLines: [
    "Vengo desde la guía de medidas de peldaños.",
    "Quiero cotizar huellas de madera para una escalera.",
    "Puedo enviar largo, fondo, espesor, cantidad, comuna y foto.",
  ],
};

export const elegirMaderaPeldanosGuideConfig: GuideConfig = {
  canonicalPath: "/guias/elegir-madera-peldanos",
  updatedAt: "2026-12-06",
  pageTitle: "Cómo Elegir Madera para Peldaños | Idea Madera",
  pageDescription:
    "Criterios para peldaños: tránsito, espesor y terminación. Lenga austral o pino premium se confirman al cotizar. Escríbenos por WhatsApp.",
  keywords: [
    "madera para peldaños",
    "qué madera usar para escalera",
    "peldaños de madera maciza",
    "lenga o pino para peldaños",
    "elegir madera para huellas de escalera",
  ],
  eyebrow: "Guía de madera",
  h1: "Cómo elegir la madera de un peldaño",
  intro:
    "Esta guía es para elegir la madera para escaleras interiores, en peldaños y escalones. En una huella pesan el tránsito, el espesor y la terminación. En el taller de Chillán trabajamos lenga austral y pino premium, secos en cámara. Cuál de las dos va en tus peldaños se confirma al cotizar, según el uso y el acabado que buscas. No hay una recomendación cerrada.",
  heroImage: {
    src: "/images/peldanos/peldanos-gruesos-madera-maciza.webp",
    alt: "Peldaños gruesos de madera maciza apilados en el taller",
    width: 1200,
    height: 1600,
    caption:
      "En las fotos del taller hay peldaños gruesos de madera maciza y tablas más delgadas recién cepilladas: son referencias de fabricación, no dos modelos con nombre.",
  },
  heroImageAfterSection: 0,
  updatedDate: "2026-12-06",
  serviceName: "Asesoría y fabricación de peldaños de madera",
  serviceType: "Huellas de madera maciza a medida",
  sections: [
    {
      title: "Empieza por el uso, no por el nombre",
      content: [
        "Una escalera de uso diario —la que sube al segundo piso de una casa— pide una huella estable y una terminación que aguante el roce del calzado. Una escalera de poco paso puede aceptar otra combinación. Esa diferencia se conversa al cotizar; no hay una ficha única de peldaño en el catálogo.",
        "La pieza es de madera maciza, como las huellas gruesas y las tablas cepilladas que se ven en [peldaños a medida](/peldanos-a-medida). No trabajamos el peldaño como un tablero de mueble: es una tabla que se pisa.",
      ],
    },
    {
      title: "Lenga austral y pino premium",
      content: [
        "El taller publica esas dos para los encargos a medida: lenga austral y pino premium, secas en cámara. El secado en cámara deja la madera más estable antes de cortarla. Para peldaños, la especie se elige en la cotización, no en una lista cerrada de esta página.",
        "Como orientación general —la misma que usamos al hablar de muebles— el pino es más liviano y toma bien el barniz; la lenga es más dura y más pesada. En una escalera eso no alcanza para elegir solo: si es el paso principal de la casa, cuéntalo. Si buscas un tono claro o uno oscuro, manda una referencia.",
        "No ofrecemos, en esta línea, otras especies que no estén confirmadas al cotizar. Si tu proyecto nombra una madera distinta, pregúntalo en el mensaje y vemos si podemos hacerla. Si no queda confirmada, no cuentes con ella.",
      ],
      bullets: [
        "Lenga austral, seca en cámara",
        "Pino premium, seco en cámara",
        "La especie del peldaño se cierra al cotizar",
        "Sin una madera única publicada para escaleras",
      ],
    },
    {
      title: "Espesor y terminación",
      content: [
        "El espesor lo indicas tú. No hay un mínimo publicado para huellas. En las fotos del taller hay peldaños gruesos de madera maciza y tablas más delgadas recién cepilladas: son referencias de fabricación, no dos modelos con nombre.",
        "La terminación puede ir natural, oscura o parecida a una muestra que nos envíes. El acabado se confirma en la cotización, igual que en el resto de los encargos a medida. No prometemos un barniz concreto ni un comportamiento al agua sin ver el uso.",
        "Si la madera va sobre una [escalera de concreto](/peldanos-escalera-concreto), el espesor cambia la altura útil del primer y del último peldaño. Elígela junto con quien instala, y mándanos la cifra ya definida. Cómo se relaciona eso con la contrahuella está en la guía de [medidas de peldaños](/guias/medidas-peldanos-escalera).",
      ],
    },
    {
      title: "Madera para escalera interior, y exterior solo si lo dices",
      content: [
        "Las escaleras de las fotos son de interior, con huella barnizada. Esta guía está pensada para ese uso. Una escalera a la intemperie pide otra conversación: no prometemos resistencia al sol o a la lluvia sin conocer el proyecto, el mismo criterio que usamos cuando una cubierta queda expuesta.",
        "El pasamanos no ayuda a elegir la madera de la huella, y además no es una línea del taller. Si lo estás buscando junto con la escalera, míralo en [escaleras de madera](/escaleras-de-madera): ahí queda dicho que la baranda no se asume incluida.",
      ],
    },
    {
      title: "Madera para escaleras interiores: qué pesa más en la decisión",
      content: [
        "Al elegir madera para escaleras de una casa, el primer criterio es cuánto se usa. La escalera principal se pisa todos los días. Un tramo secundario se usa de vez en cuando. No es lo mismo pedir madera para escalera interior de paso diario que para un tramo de poco uso, así que dinos cuál es tu caso antes de hablar de especies.",
        "El segundo criterio es la terminación. Si quieres el peldaño claro u oscuro, la madera y el acabado se definen juntos. Entre lenga austral y pino premium no hay una mejor en abstracto. Pesa más lo que buscas para tu escalera que una lista cerrada.",
        "El tercero es el espesor y quién instala. La madera para peldaños de escalera se corta al grosor que definas con la persona que va a montar las huellas, sobre todo si van sobre una escalera que ya existe. Con el tránsito, la terminación y el espesor, la especie se confirma al cotizar.",
      ],
    },
    {
      title: "¿Sirve cualquier tabla o tablón como peldaño?",
      content: [
        "Una tabla o un tablón de uso general se vende para muchos destinos. No está pensado como peldaño ni viene cortado a la medida de tu huella. Si estás buscando tablones de madera para escalera, conviene partir por las medidas de tu proyecto y no por una pieza estándar.",
        "En el taller fabricamos la huella de madera maciza a medida, con el largo, el fondo y el espesor que nos indiques. Puedes ver cómo pedirla en [peldaños a medida](/peldanos-a-medida).",
      ],
    },
    {
      title: "Según el tipo de escalera",
      content: [
        "Si ya sabes qué escalera tienes o cuál quieres, estas páginas ordenan el pedido según el caso.",
      ],
      bullets: [
        "Escalera completa de madera: [escaleras de madera](/escaleras-de-madera).",
        "Huellas de madera sobre una escalera de concreto: [peldaños sobre escalera de concreto](/peldanos-escalera-concreto).",
        "Peldaños flotantes: [peldaños flotantes](/peldanos-flotantes).",
        "Huella y contrahuella antes de cotizar: [guía de medidas](/guias/medidas-peldanos-escalera).",
      ],
    },
    {
      title: "Qué enviar para que la recomendación sea útil",
      content: [
        "Cuéntanos si la escalera es el paso de todos los días o un tramo secundario, si la quieres clara u oscura, y en qué comuna se instala. Con el largo, el fondo, el espesor y la cantidad cotizamos en [peldaños a medida](/peldanos-a-medida) y puedes revisar el detalle de la pieza en la [ficha de peldaños de madera a medida](/products/peldanos-de-madera-a-medida). Si estás en Chillán, puedes partir por [peldaños en Chillán](/peldanos-madera-chillan).",
        "Si además necesitas una cubierta, una puerta o un mueble del mismo proyecto, el punto de partida es [muebles a medida](/muebles-a-medida). La madera de ese encargo se confirma por separado.",
      ],
      bullets: [
        "Uso: diario o esporádico",
        "Referencia de color o foto del espacio",
        "Largo, fondo, espesor y cantidad",
        "Si es interior o está a la intemperie",
        "Comuna de despacho",
      ],
    },
  ],
  faqs: [
    {
      question: "¿Qué madera recomiendan para peldaños y escalones de escalera?",
      answer:
        "Depende del tránsito y de la terminación. En el taller trabajamos lenga austral y pino premium, secos en cámara. El pino es más liviano y toma bien el barniz; la lenga es más dura y más pesada. Eso no alcanza para elegir solo: la especie del peldaño se confirma al cotizar y no publicamos una sola recomendación cerrada.",
    },
    {
      question: "¿Los peldaños son de madera maciza?",
      answer:
        "Sí. Las huellas que fabricamos son de madera maciza, cortadas a la medida del proyecto. Las fotos del taller muestran tanto tablas cepilladas como peldaños gruesos.",
    },
    {
      question: "¿Puedo elegir el color?",
      answer:
        "Puedes pedir una terminación natural, oscura o parecida a una referencia. El acabado se confirma en la cotización, no queda fijo en esta guía.",
    },
    {
      question: "¿Qué espesor debo pedir?",
      answer:
        "El que necesite tu escalera. No publicamos un espesor estándar. Si la huella va sobre un peldaño que ya existe, recuerda que el grueso suma altura.",
    },
    {
      question: "¿Sirven para una escalera exterior?",
      answer:
        "Las referencias son de interior. Si la escalera queda a la intemperie, dilo al cotizar. No prometemos ese uso sin ver el proyecto.",
    },
    {
      question: "¿La madera incluye el pasamanos?",
      answer:
        "No. Elegir la madera de la huella no incluye pasamanos ni baranda. Esas piezas no son una línea de producto del taller.",
    },
    {
      question: "¿Cuál es la mejor madera para escaleras interiores?",
      answer:
        "No hay una sola. En el taller trabajamos lenga austral y pino premium, secos en cámara. Cuál conviene depende del tránsito de tu escalera y de la terminación que buscas, y se confirma al cotizar.",
    },
    {
      question: "¿Puedo poner peldaños de madera sobre una escalera de concreto?",
      answer:
        "Sí. Lo explicamos en [peldaños sobre escalera de concreto](/peldanos-escalera-concreto). Ten en cuenta que el espesor de la madera suma altura, así que defínelo con quien instala antes de cotizar.",
    },
    {
      question: "¿Sirve una tabla o tablón cualquiera como peldaño?",
      answer:
        "Una tabla de uso general no está pensada como peldaño. En el taller la huella se fabrica de madera maciza, a la medida de tu escalera. Puedes cotizarla en [peldaños a medida](/peldanos-a-medida).",
    },
  ],
  relatedLinks: [
    {
      href: "/guias/medidas-peldanos-escalera",
      title: "Medidas de huella y contrahuella",
      description: "Referencia general de confort y cómo anotar el pedido.",
    },
    ...clusterAndWorkshop,
  ],
  ctaTitle: "¿Dudas qué madera pedir para los peldaños?",
  ctaParagraph:
    "Escríbenos por WhatsApp con el uso de la escalera, una referencia de color y las medidas. Te orientamos entre lenga austral y pino premium al cotizar.",
  whatsappLines: [
    "Vengo desde la guía para elegir madera de peldaños.",
    "Quiero orientación de madera para huellas de escalera.",
    "Puedo contar el uso, la terminación, las medidas y la comuna.",
  ],
};

export const peldanosGuidePaths = [
  medidasPeldanosGuideConfig.canonicalPath,
  elegirMaderaPeldanosGuideConfig.canonicalPath,
] as const;
