import type { SiteConfig } from "./types";

const img = (file: string, alt: string) => ({ src: `/practicos/${file}`, alt });

export const practicos: SiteConfig = {
  brand: {
    name: "Productos Prácticos",
    logoText: "PRÁCTICOS",
    tagline: "Productos y Soluciones",
    logo: img("logo.png", "Logo de Productos Prácticos"),
    favicon: "/practicos/favicon.png",
    instagram: {
      handle: "@productos_practicos",
      url: "https://www.instagram.com/productos_practicos",
    },
    location: "Uruguay · Envíos a todo el país",
    facebook: { handle: "Productos Prácticos", url: "https://www.facebook.com/productosspracticos" },
  },

  meta: {
    title: "Productos Prácticos | Frentes de parrillero y productos para el asado",
    description:
      "Frentes de parrillero, parrilleros y accesorios para el asado, fabricados a medida en Uruguay. Consultá por WhatsApp.",
    lang: "es-UY",
  },

  seo: {
    indexar: false, // poné true cuando el sitio esté listo para salir en Google
  },

  theme: {
    // Secciones: blanco y gris claro, intercaladas automáticamente
    background: "#ffffff",
    surface: "#f5f2ee",
    surfaceAlt: "#e8e6e2",
    card: "#ffffff",
    border: "#dedbd6",
    text: "#1a1a1c",
    muted: "#5f5c58",
    accent: "#a35a24", // cobre: texto/links/botones sobre fondo claro
    accentHover: "#8a4a1c",
    accentLight: "#e8935a",
    overlay: "#0e0e0f",
    onImage: "#ffffff",
    onAccent: "#ffffff",
    footer: "#2a2a2c", // carbón
    onFooter: "#f5f2ee",
    onFooterMuted: "#b5b0a9",
  },

  whatsapp: {
    number: "59894444517",
    display: "094 444 517",
    buttonLabel: "Escribinos",
    floatingAriaLabel: "Escribinos por WhatsApp",
    floating: {
      pillLabel: "¿Consultas? Escribinos",
      bubbleText: "Hola 👋 ¿Te ayudamos con tu proyecto?",
      bubbleCloseLabel: "Cerrar mensaje",
      bubbleDelaySeconds: 8,
      showAfterScroll: 300,
    },
    messages: {
      general: "Hola! Vi la página de Productos Prácticos y quiero consultar por un producto para el asado.",
      floating: "Hola! Quiero consultar por un frente de parrillero o un producto para el asado.",
      product: "Hola! Me interesa {producto}. ¿Me pasan información y precio?",
    },
  },

  nav: {
    ariaLabel: "Principal",
    productos: "Productos",
    trabajos: "Trabajos",
    nosotros: "Nosotros",
    contacto: "Contacto",
    menuOpenLabel: "Abrir menú",
    menuCloseLabel: "Cerrar menú",
  },

  sections: {
    header: true,
    hero: true,
    marquee: true,
    categories: true,
    beforeAfter: true,
    gallery: true,
    whyUs: true,
    kpis: false,
    reviews: false,
    contact: true,
    footer: true,
    floatingWhatsapp: true,
  },

  marquee: {
    items: ["Frentes de parrillero a medida", "Productos para el fuego", "Envíos a todo el país"],
    durationSeconds: 30,
  },

  hero: {
    title: "Hecho en metal.",
    highlight: "Hecho para durar.",
    subtitle:
      "Puertas corredizas, guillotinas, cajones, carros y revestimientos para transformar tu parrillero. Diseñamos y fabricamos cada pieza a medida.",
    fotos: [
      { ...img("cat-puertas-guillotina.jpg", "Frente de parrillero negro con puerta guillotina y cajonería") },
      { ...img("hero-parrillero.jpg", "Parrillero de metal con cajonería negra bajo una pérgola de madera") },
      { ...img("trabajo-03.jpg", "Parrillero de metal con cajonería negra y pared de ladrillo a la vista") },
      { ...img("cat-parrilleros.png", "Parrillero redondo de metal con rejilla y tapa") },
      // Para ajustar un encuadre: { ...img("x.jpg", "alt"), position: "center 30%" }
    ],
    intervalSeconds: 5,
    dotLabel: "Ver foto {n}",
    cta: "Consultá por tu frente",
    secondaryCta: { label: "Ver productos", href: "#productos" },
  },

  categories: {
    title: "Productos para el fuego",
    intro:
      "Elegí la solución para tu quincho y contanos qué necesitás. Trabajamos cada producto pensando en el fuego, el uso y las medidas de tu espacio.",
    cardCta: "Consultar",
    items: [
      {
        name: "Frentes de parrillero",
        description:
          "Diseñamos y fabricamos frentes completos adaptados a las medidas y características de cada parrillero. Combinamos funcionalidad, resistencia y una terminación prolija para aprovechar mejor el espacio y facilitar el uso diario.",
        products: ["Puertas corredizas", "Puertas guillotina", "Cajones", "Carros", "Revestimientos a medida"],
        image: img("cat-puertas-guillotina.jpg", "Frente de parrillero negro con puerta guillotina y cajonería"),
        images: [
          img("frente1.jpeg", "Frente de parrillero 1"),
          img("frente2.jpeg", "Frente de parrillero 2"),
        ],
        message: "Hola! Me interesa un frente de parrillero. ¿Me pasan información y precio?",
      },
      {
        name: "Parrilleros",
        description:
          "Fabricamos parrilleros pensados para cada espacio y forma de cocinar. Pueden realizarse completamente a medida, tanto para espacios fijos como para quienes necesitan una solución práctica y transportable.",
        products: ["Parrilleros abiertos", "Parrilleros cerrados", "Parrilleros portátiles", "Parrilleros modulares"],
        image: img("cat-parrilleros.png", "Parrillero redondo de metal con rejilla y tapa"),
        images: [
          img("hero-parrillero.jpg", "Parrillero de metal con cajonería negra bajo una pérgola de madera"),
          img("trabajo-07.jpg", "Parrilla de metal inclinada con brasero y asador dentro de un parrillero de ladrillo"),
          img("cat-parrilleros.png", "Parrillero redondo de metal con rejilla y tapa"),
        ],
        message: "Hola! Me interesa un parrillero. ¿Me pasan información y precio?",
      },
      {
        name: "Accesorios para el asado",
        description:
          "Creamos accesorios resistentes y funcionales para acompañar distintos tipos de cocción al fuego. Cada pieza puede adaptarse en tamaño y terminación según las necesidades del cliente.",
        products: ["Cruces de asar", "Bandejas", "Otros complementos"],
        image: img("cat-articulos-fuego.jpg", "Parrilla cilíndrica de metal con rejilla desplegada y puerta con pasador"),
        images: [
          img("cat-asadores-criollos.jpg", "Cordero al asador criollo de metal sobre el fuego, en un jardín"),
          img("trabajo-04.png", "Leñeras de metal negro con malla, llenas de leña, en una terraza"),
        ],
        message: "Hola! Me interesan accesorios para el asado. ¿Me pasan información y precio?",
      },
    ],
  },

  beforeAfter: {
    title: "TRANSFORMAMOS TU PARRILLERO",
    intro:
      "Deslizá la imagen y descubrí cómo un frente fabricado a medida puede transformar por completo el espacio, mejorar su terminación y sumar soluciones prácticas de guardado.",
    before: img("vistafrente2.jpeg", "Parrillero de mampostería antes de colocar el frente"),
    after: img("vistafrente1.jpeg", "Parrillero terminado con frente negro fabricado a medida"),
    beforeLabel: "Antes",
    afterLabel: "Después",
    instruction: "Deslizá para comparar",
  },

  gallery: {
    title: "Trabajos hechos a medida",
    intro:
      "Cada proyecto parte de un espacio y una necesidad diferente. Mirá algunos de nuestros frentes, parrilleros y accesorios fabricados para acompañar momentos alrededor del fuego.",
    items: [
      img("hero-parrillero.jpg", "Parrillero de metal con cajonería negra bajo una pérgola de madera"),
      img("trabajo-08.jpg", "Cordero a la estaca sobre asador de metal junto al fuego"),
      img("cat-puertas-guillotina.jpg", "Frente de parrillero negro con puerta guillotina y cajonería"),
      img("trabajo-02.jpg", "Parrillero cerrado de metal con fuego encendido"),
      img("trabajo-03.jpg", "Parrillero de metal con cajonería negra y pared de ladrillo a la vista"),
      img("cat-articulos-fuego.jpg", "Parrilla cilíndrica de metal con rejilla desplegada y puerta con pasador"),
      img("cat-asadores-criollos.jpg", "Cordero al asador criollo de metal sobre el fuego, en un jardín"),
      img("trabajo-07.jpg", "Parrilla de metal inclinada con brasero y asador dentro de un parrillero de ladrillo"),
      img("trabajo-04.png", "Leñeras de metal negro con malla, llenas de leña, en una terraza"),
    ],
  },

  whyUs: {
    title: "Pensado para disfrutar el fuego",
    intro:
      "Cada producto está pensado para acompañar tus asados y adaptarse al espacio donde vas a disfrutarlo.",
    items: [
      {
        icon: "uruguay",
        title: "Envíos a todo el país",
        text: "Llegamos a cualquier departamento de Uruguay, con el producto bien embalado.",
      },
      {
        icon: "hammer",
        title: "Productos para el asado",
        text: "Trabajamos con soluciones enfocadas en frentes, parrilleros y accesorios para el fuego.",
      },
      {
        icon: "ruler",
        title: "A medida",
        text: "Adaptamos cada producto a las medidas y necesidades de tu quincho.",
      },
    ],
  },

  kpisIntro: "Coordinamos tu consulta por WhatsApp y te ayudamos a encontrar la solución adecuada para tu parrillero.",
  kpis: [],

  reviews: [],
  reviewsUrl: null, // ej. "https://g.page/..." para mostrar el link "Ver más reseñas"
  reviewsSection: {
    title: "Lo que dicen nuestros clientes",
    intro:
      "Para nosotros un trabajo termina cuando lo estás disfrutando. Esto cuentan quienes ya tienen el suyo.",
    exampleLabel: "Ejemplo",
    prevLabel: "Reseñas anteriores",
    nextLabel: "Reseñas siguientes",
    moreLabel: "Ver más reseñas en Google",
    starsLabel: "{n} de 5 estrellas",
  },

  contact: {
    title: "Armemos tu espacio para el asado",
    text: "Contanos qué producto estás buscando, qué medidas tiene tu parrillero y te asesoramos por WhatsApp.",
    foto: { ...img("cat-puertas-guillotina.jpg", "Frente de parrillero negro con puerta guillotina y cajonería") },
    form: {
      nameLabel: "Nombre",
      messageLabel: "¿Qué necesitás?",
      messagePlaceholder: "Ej: frente de parrillero de 1,20 m con guillotina",
      submit: "Enviar por WhatsApp",
      requiredError: "Completá este campo",
      messageTemplate: "Hola, soy {nombre}. {mensaje}",
    },
  },

  footer: {
    text: "Frentes de parrillero, parrilleros y accesorios para el asado.",
    contactTitle: "Contacto",
    copyright: "© {year} {name}",
    shipping: "Envíos a todo el país",
  },
};
