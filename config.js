/* Editá este archivo para actualizar datos y enlaces sin tocar el diseño. */
window.SANTI_CONFIG = {
  whatsapp: "5493547304917",
  github: "https://github.com/vstoik",
  /* Búho: poses = imágenes PNG con fondo transparente (si falta una, usa "idle").
     stops = qué dice y dónde aparece. side: "left" o "right". pose: nombre de una pose. */
  owl: {
    poses: {
  idle: "owl/idle.png",
  saludo: "owl/saludo.png",
  hablar: "owl/hablar.png",
  feliz: "owl/feliz.png",
  senalar: "owl/senalar.png",
  pensar: "owl/pensar.png",
  guino: "owl/guino.png"
},
    stops: [
      { target: "#hero", side: "right", pose: "saludo", text: "¡Hola! Soy el búho de Vstoik. Te acompaño mientras mirás la página." },
      { target: "#opciones", side: "right", pose: "senalar", text: "Tocá una carpeta y te muestro qué incluye y cuánto sale. Si no sabés cuál, llamame." },
      { target: "#trabajos", side: "left", pose: "senalar", text: "Deslizá los círculos y tocá uno: te llevo a la página de verdad." },
      { target: "#story", side: "left", pose: "feliz", text: "Mirá el celular: así es como tus clientes van a llegar a tu web." },
      { target: "#precios", side: "right", pose: "pensar", text: "¿Pagás de una o con suscripción? Si dudás, escribile a Santi y lo charlan." },
      { target: ".cta", side: "left", pose: "guino", text: "¿Te gustó? Un mensajito por WhatsApp y arrancamos." }
    ],
    /* "Ayudame a elegir": la pregunta, y qué opción recomienda el búho.
       opcion = id de una de las opciones de más abajo. */
    pick: [
      { texto: "Tengo un bar o un restaurante", opcion: "menu", dice: "Para un local gastronómico te conviene el Menú QR: el cliente escanea en la mesa y ya ve la carta." },
      { texto: "Quiero mostrar mi trabajo o mi marca", opcion: "presentacion", dice: "Lo tuyo es una Presentación: una página linda y con onda para mostrar quién sos y qué hacés." },
      { texto: "Necesito herramientas, como calcular o pedir cotizaciones", opcion: "medida", dice: "Eso se arma A medida: calculadoras, formularios y lo que necesite tu negocio." },
      { texto: "Quiero vender mis productos", opcion: "tienda", dice: "Una Tienda online: el cliente elige sus productos y te pide por WhatsApp, o compra directo." },
      { texto: "Quiero vender, pero lo más económico posible", opcion: "nube", dice: "Tienda Nube es la opción más económica para vender: yo la armo y te la dejo lista." }
    ],
    tips: [
      "¡Ey, me hiciste cosquillas!",
      "Tocá los círculos de arriba, están buenísimos.",
      "Santi responde rápido por WhatsApp.",
      "Hu hu... digo, ¡hola!"
    ]
  },
  /* ---------- Opciones de páginas, precios y formas de pago ----------
     Precios: números sin puntos ni signo (ej. 150000). Si dejás null, la página
     muestra "Consultá el precio" en ese lugar.
       pagoUnico = precio total pagando de una (se muestra también dividido en cuotas)
       mensual   = valor de la suscripción por mes
     Cada opción puede tener varias "variantes", cada una con su propio precio.
     size: xl (grande), w (ancho), s (chico). color: blue, sun, ink, mint, card. */
  moneda: "ARS",
  pagos: {
    cuotas: 3,
    deUna: [
      "Primero te muestro un demo de cómo quedaría.",
      "Si te gusta, pagás la primera cuota y arranco a armarla."
    ],
    suscripcion: [
      "Primero ves un demo; si te gusta, pagás la primera cuota y arranco.",
      "Es la forma más liviana de empezar: pagás un valor por mes en lugar de la página entera.",
      "Si dejás de pagar, tenés 2 meses de gracia. Después la página se pausa.",
      "Con la página pausada podés comprarla con descuento, o retomar la suscripción y vuelve a estar online."
    ]
  },
  opciones: [
    {
      id: "menu", size: "xl", color: "blue",
      titulo: "Menú QR",
      resumen: "La carta de tu local en el celular de cada cliente.",
      descripcion: "Tus clientes escanean el QR de la mesa y ven la carta al instante, sin descargar nada. Si cambia un precio, se actualiza en la carta digital y no hay que reimprimir.",
      espera: [
        "Carta por categorías, con fotos y precios",
        "QR listo para imprimir y pegar en las mesas",
        "Se ve bien en cualquier celular",
        "Tus datos: horarios, dirección y botón de WhatsApp"
      ],
      variantes: [
        { nombre: "Carta digital", detalle: "Para que el cliente vea el menú.", pagoUnico: null, mensual: null },
        { nombre: "Carta con pedidos", detalle: "El cliente arma su pedido y te llega por WhatsApp.", pagoUnico: null, mensual: null }
      ]
    },
    {
      id: "presentacion", size: "w", color: "sun",
      titulo: "Presentación",
      resumen: "Una página linda para mostrar quién sos y qué hacés.",
      descripcion: "Una página elegante y divertida para presentar tu negocio como se merece: tu marca, tus trabajos y la forma de contactarte.",
      espera: [
        "Diseño propio, con tu estilo y tus colores",
        "Animaciones suaves mientras se recorre la página",
        "Galería de fotos o de trabajos",
        "Botón de WhatsApp y mapa"
      ],
      pagoUnico: null, mensual: null
    },
    {
      id: "medida", size: "s", color: "ink",
      titulo: "A medida",
      resumen: "Herramientas hechas para lo que necesita tu negocio.",
      descripcion: "Sumamos a la página las herramientas que te ahorran trabajo, según lo que necesites. Lo charlamos y lo armamos juntos.",
      espera: [
        "Calculadora de presupuesto, por ejemplo por hectárea o por pieza",
        "Formularios para pedir cotización o subir archivos",
        "Botones que arman el mensaje de WhatsApp con los datos del cliente",
        "Antes de empezar definimos juntos qué herramientas lleva"
      ],
      desde: true,
      nota: "El precio final depende de las herramientas que elijas.",
      pagoUnico: null, mensual: null
    },
    {
      id: "tienda", size: "s", color: "mint",
      titulo: "Tienda online",
      resumen: "Tus productos con fotos y precios, listos para pedir.",
      descripcion: "Mostrás tus productos y el cliente los pide con un toque, por WhatsApp o comprando directo en la página.",
      espera: [
        "Catálogo con fotos, precios y categorías",
        "Carrito o botón de pedido",
        "Se ve bien en cualquier celular",
        "Tus datos de contacto y de envíos"
      ],
      variantes: [
        { nombre: "Pedido por WhatsApp", detalle: "El pedido te llega por WhatsApp con lo que eligió el cliente.", pagoUnico: null, mensual: null },
        { nombre: "Compra directa", detalle: "El cliente compra y paga en la misma página.", pagoUnico: null, mensual: null }
      ]
    },
    {
      id: "nube", size: "w", color: "card",
      titulo: "Tienda Nube",
      resumen: "Tu tienda armada en Tienda Nube. La opción más económica.",
      descripcion: "Armo tu tienda en Tienda Nube, que ya trae carrito, medios de pago y envíos. Yo la configuro y la dejo con tu estilo.",
      espera: [
        "Tienda configurada con tu logo y tus colores",
        "Categorías y productos bien organizados",
        "Te explico cómo cargar y manejar tus productos"
      ],
      nota: "El plan de Tienda Nube se paga aparte, directo a ellos.",
      pagoUnico: null, mensual: null
    }
  ],
  projects: [
    {
      category: "Impresión 3D",
      title: "Memi",
      description: "Galería de trabajos y productos de impresión 3D.",
      url: "https://pagina-memi.pages.dev/",
      status: "Sitio publicado"
    },
    {
      category: "Servicios del campo",
      title: "Aplicación con drones",
      description: "Presentación del servicio, zona de trabajo y contacto para consultas.",
      url: "https://gs-agroquimicos.pages.dev/",
      status: "Sitio publicado"
    },
    {
      category: "Gastronomía",
      title: "Menú QR",
      description: "Carta digital para que los clientes consulten el menú desde la mesa.",
      url: "https://vstoik.github.io/menu/",
      status: "Demo"
    },
    {
      category: "Joyería y Relojería",
      title: "Relojeria",
      description: "Presentacion visual y rapida.",
      url: "https://wsegado.pages.dev/",
      status: "Sitio publicado"
    },
    {
      category: "Rediseño",
      title: "Grafitoil",
      description: "Rediseño de una página para presentar el negocio de forma más clara.",
      url: "https://vstoik.github.io/grafitoil/",
      status: "Demo"
    },
    {
      category: "Joyería",
      title: "LV Joyas",
      description: "Catálogo digital para mostrar productos y facilitar consultas.",
      url: "https://vstoik.github.io/lv-joyas/",
      status: "Demo"
    }
  ]
};
