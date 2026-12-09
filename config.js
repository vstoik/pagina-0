/* Editá este archivo para actualizar datos y enlaces sin tocar el diseño. */
window.SANTI_CONFIG = {
  whatsapp: "5493547304917",
  github: "https://github.com/vstoik",
  /* Búho: poses = imágenes PNG con fondo transparente (si falta una, usa "idle").
     stops = qué dice y dónde aparece. side: "left" o "right". pose: nombre de una pose. */
  owl: {
    poses: {
      idle: "owl/idle.png"
      /* saludo: "owl/saludo.png",
         hablar: "owl/hablar.png",
         feliz: "owl/feliz.png",
         senalar: "owl/senalar.png",
         pensar: "owl/pensar.png",
         guino: "owl/guino.png" */
    },
    stops: [
      { target: "#hero", side: "right", pose: "saludo", text: "¡Hola! Soy el búho de Vstoik. Te acompaño mientras mirás la página." },
      { target: "#trabajos", side: "left", pose: "senalar", text: "Deslizá los círculos y tocá uno: te llevo a la página de verdad." },
      { target: "#precios", side: "right", pose: "pensar", text: "¿Pago único o mensual? Si dudás, escribile a Santi y lo charlan." },
      { target: "#story", side: "left", pose: "feliz", text: "Mirá el celular: así es como tus clientes van a llegar a tu web." },
      { target: "#rubros", side: "right", pose: "hablar", text: "Cada rubro se busca distinto, por eso cada web se piensa distinto." },
      { target: ".cta", side: "left", pose: "guino", text: "¿Te gustó? Un mensajito por WhatsApp y arrancamos." }
    ],
    tips: [
      "¡Ey, me hiciste cosquillas!",
      "Tocá los círculos de arriba, están buenísimos.",
      "Santi responde rápido por WhatsApp.",
      "Hu hu... digo, ¡hola!"
    ]
  },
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
