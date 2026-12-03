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
    title: "Productos Prácticos | Parrilleros a medida, estufas y herrería en Uruguay",
    description:
      "Parrilleros, puertas guillotina, estufas a leña, escaleras y portones a medida. Viajamos a todo el país para medir e instalar. Consultá por WhatsApp.",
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
      general: "Hola! Vi la página de Productos Prácticos y quiero hacer una consulta.",
      floating: "Hola! Quiero consultar por un trabajo en metal.",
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
    gallery: true,
    whyUs: true,
    kpis: true,
    reviews: true,
    contact: true,
    footer: true,
    floatingWhatsapp: true,
  },

  marquee: {
    items: ["Envíos a todo el país", "Fabricación propia"],
    durationSeconds: 30,
  },

  hero: {
    title: "Hecho en metal.",
    highlight: "Hecho para durar.",
    subtitle:
      "Parrilleros, puertas guillotina, estufas, campanas y asadores criollos. Diseñamos y fabricamos a tu medida, y te lo enviamos a donde estés.",
    fotos: [
      { ...img("hero-parrillero.jpg", "Parrillero de metal con cajonería negra bajo una pérgola de madera") },
      { ...img("hero-estufa.jpg", "Estufa a leña de metal con campana negra, encendida") },
      { ...img("hero-estructura-51.jpg", "Portón y reja de hierro negro fabricados a medida") },
      { ...img("hero-escalera-144.jpg", "Escalera metálica exterior con peldaños de chapa desplegada y baranda") },
      // Para ajustar un encuadre: { ...img("x.jpg", "alt"), position: "center 30%" }
    ],
    intervalSeconds: 5,
    dotLabel: "Ver foto {n}",
    cta: "Pedí tu presupuesto",
    secondaryCta: { label: "Ver productos", href: "#productos" },
  },

  categories: {
    title: "Lo que fabricamos",
    intro:
      "Cada espacio es distinto, por eso no trabajamos con modelos de catálogo. Venimos, medimos y diseñamos la pieza para tu parrillero, tu living o tu quincho, y la fabricamos en nuestro taller.",
    cardCta: "Consultar",
    items: [
      {
        name: "Parrilleros",
        description: "Robustos, hechos en metal y terminados a mano.",
        image: img("trabajo-07.jpg", "Parrilla de metal inclinada con brasero y asador dentro de un parrillero de ladrillo"),
        message: "Hola! Me interesa un parrillero. ¿Me pasan información y precio?",
        // position: "center",
      },
      {
        name: "Puertas guillotina y frentes",
        description: "Seguras, resistentes al calor y a medida de tu quincho.",
        image: img("cat-puertas-guillotina.jpg", "Frente de parrillero negro con puerta guillotina y cajonería"),
        message: "Hola! Me interesa una puerta guillotina o un frente para parrillero. ¿Me pasan información y precio?",
        // position: "center",
      },
      {
        name: "Estufas y campanas",
        description: "Calor para todo el invierno y humo afuera, a tu medida.",
        image: img("cat-campanas.jpg", "Estufa a leña con campana de metal negra, encendida"),
        message: "Hola! Me interesa una estufa o una campana. ¿Me pasan información y precio?",
        // position: "center",
      },
      {
        name: "Asadores criollos",
        description: "El clásico de la estaca, hecho para durar toda una vida.",
        image: img("cat-asadores-criollos.jpg", "Cordero al asador criollo de metal sobre el fuego, en un jardín"),
        message: "Hola! Me interesa un asador criollo. ¿Me pasan información y precio?",
        // position: "center",
      },
      {
        name: "Artículos para el fuego",
        description: "Accesorios y herramientas para trabajar la leña y las brasas como se debe.",
        image: img("cat-articulos-fuego.jpg", "Parrilla cilíndrica de metal con rejilla desplegada y puerta con pasador"),
        message: "Hola! Me interesan artículos para el fuego. ¿Me pasan información y precio?",
        // position: "center",
      },
      {
        name: "Escaleras",
        description: "Firmes, prolijas y a la medida de tu espacio.",
        image: img("cat-escaleras.png", "Escalera metálica con peldaños de madera y baranda"),
        message: "Hola! Me interesa una escalera metálica. ¿Me pasan información y presupuesto?",
        // position: "center",
      },
      {
        name: "Portones y rejas",
        description: "Seguros y a la medida de tu entrada.",
        image: img("hero-estructura-51.jpg", "Portón y reja de hierro negro en el frente de una casa"),
        message: "Hola! Me interesan portones o rejas. ¿Me pasan información y presupuesto?",
        // position: "center",
      },
      {
        name: "Muebles metálicos",
        description: "Mesas, estantes y banquetas: lo que imagines, en hierro.",
        image: img("cat-estructuras-muebles.jpg", "Estantería de estructura de metal negro con estantes de madera"),
        message: "Hola! Me interesa un mueble metálico. ¿Me pasan información y presupuesto?",
        // position: "center",
      },
    ],
  },

  gallery: {
    title: "Trabajos terminados",
    intro:
      "Cada foto es un proyecto real, hecho a medida para alguien que nos contó qué necesitaba. Mirá lo que entregamos en casas, quinchos y barbacoas de Uruguay.",
    items: [
      img("hero-parrillero.jpg", "Parrillero de metal con cajonería negra bajo una pérgola de madera"),
      img("trabajo-02.jpg", "Estufa de metal con campana encendida, con leña"),
      img("trabajo-03.jpg", "Parrillero de metal con cajonería negra y pared de ladrillo a la vista"),
      img("trabajo-04.png", "Leñeras de metal negro con malla, llenas de leña, en una terraza"),
      img("trabajo-05.jpg", "Puerta interior de metal negro y vidrio con manija larga"),
      img("trabajo-06.png", "Banquetas de metal con asiento de madera"),
      img("trabajo-porton.jpg", "Portón de metal fabricado a medida"),
      img("trabajo-08.jpg", "Cordero a la estaca sobre asador de metal junto al fuego"),
      img("cat-parrilleros.png", "Parrillero redondo de metal con rejilla y tapa"),
    ],
  },

  whyUs: {
    title: "Metal bien trabajado, de punta a punta",
    intro:
      "Lo que hacemos tiene que aguantar fuego, calor y años de uso. Por eso cuidamos cada soldadura, cada terminación y cada mano de pintura: un trabajo en metal bien hecho se usa toda la vida.",
    items: [
      {
        icon: "uruguay",
        title: "Envíos a todo el país",
        text: "Llegamos a cualquier departamento de Uruguay, con el producto bien embalado.",
      },
      {
        icon: "hammer",
        title: "Fabricación propia",
        text: "Hacemos todo nosotros: sin intermediarios y con control de calidad en cada pieza.",
      },
      {
        icon: "ruler",
        title: "A medida",
        text: "Adaptamos cada trabajo a tu espacio, tus gustos y tu presupuesto.",
      },
    ],
  },

  kpisIntro:
    "No importa dónde estés: viajamos a todo el país para medir e instalar. Y si preferís, coordinamos todo por WhatsApp y te lo enviamos listo.",
  kpis: [
    { valor: "19", etiqueta: "Departamentos con envío" },
    { valor: "+8", etiqueta: "Años de experiencia" }, // TODO confirmar con cliente
    { valor: "+300", etiqueta: "Trabajos realizados" }, // TODO confirmar con cliente
    { valor: "100%", etiqueta: "Fabricación propia" }, // TODO confirmar con cliente
  ],

  reviews: [
    { texto: "El parrillero quedó impecable y lo instalaron en el día. Se nota la calidad del material.", nombre: "Cliente de ejemplo", localidad: "—", estrellas: 5, ejemplo: true },
    { texto: "Hicimos la estufa a medida para el living y calienta toda la casa.", nombre: "Cliente de ejemplo", localidad: "—", estrellas: 5, ejemplo: true },
    { texto: "Nos mandaron la puerta guillotina al interior sin problema, llegó perfecta.", nombre: "Cliente de ejemplo", localidad: "—", estrellas: 5, ejemplo: true },
    { texto: "Muy buena atención por WhatsApp, nos asesoraron con las medidas.", nombre: "Cliente de ejemplo", localidad: "—", estrellas: 5, ejemplo: true },
    { texto: "La escalera quedó firme y prolija, cumplieron con los tiempos.", nombre: "Cliente de ejemplo", localidad: "—", estrellas: 5, ejemplo: true },
  ],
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
    title: "¿Tenés un proyecto en mente?",
    text: "Contanos qué necesitás y te asesoramos por WhatsApp. Hacemos envíos a todo el país.",
    foto: { ...img("hero-estufa.jpg", "Estufa de metal con campana encendida") },
    form: {
      nameLabel: "Nombre",
      messageLabel: "¿Qué necesitás?",
      messagePlaceholder: "Ej: parrillero de 1,20 m para el fondo",
      submit: "Enviar por WhatsApp",
      requiredError: "Completá este campo",
      messageTemplate: "Hola, soy {nombre}. {mensaje}",
    },
  },

  footer: {
    text: "Parrilleros, estufas y herrería a medida. Viajamos a todo el país.",
    contactTitle: "Contacto",
    copyright: "© {year} {name}",
    shipping: "Envíos a todo el país",
  },
};
