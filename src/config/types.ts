export type IconName =
  | "truck"
  | "hammer"
  | "ruler"
  | "shield"
  | "flame"
  | "star"
  | "clock"
  | "uruguay"
  | "whatsapp"
  | "instagram"
  | "facebook";

export type Img = { src: string; alt: string };

/** Foto del hero. `position` = object-position CSS (ej. "center 30%", "left center") */
export type HeroPhoto = Img & { position?: string };

export type SiteConfig = {
  /** Datos del negocio */
  brand: {
    name: string;
    /** Texto del logo (navbar y footer), ej. "PRÁCTICOS" */
    logoText: string;
    tagline: string;
    /** Si logo es null se muestra el nombre en texto */
    logo: Img | null;
    /** Ícono de la pestaña, ej: /cliente/favicon.png */
    favicon: string;
    instagram?: { handle: string; url: string };
    /** Si no hay URL, el dato no se muestra en Contacto */
    facebook?: { handle: string; url: string };
    location?: string;
  };

  /** Metadata / SEO */
  meta: {
    title: string;
    description: string;
    lang: string;
  };

  seo: {
    /** false = noindex/nofollow (sitio en construcción). true = indexable */
    indexar: boolean;
  };

  /** Colores (se inyectan como variables CSS) */
  theme: {
    background: string;
    surface: string;
    surfaceAlt: string;
    /** Fondo de las cards (sobre las bandas blanca/gris) */
    card: string;
    border: string;
    text: string;
    muted: string;
    accent: string;
    accentHover: string;
    /** Acento más claro, para usar sobre fotos oscuras */
    accentLight: string;
    /** Capa oscura sobre fotos (hero, cards) y color del texto encima */
    overlay: string;
    onImage: string;
    /** Color del texto sobre botones de acento */
    onAccent: string;
    /** Footer oscuro (carbón), su texto y su texto secundario */
    footer: string;
    onFooter: string;
    onFooterMuted: string;
  };

  whatsapp: {
    /** Solo dígitos, con código de país. Ej: 59894444517 */
    number: string;
    /** Cómo se muestra el número en Contacto. Ej: 094 444 517 */
    display: string;
    /** Texto del botón del header / flotante */
    buttonLabel: string;
    /** aria-label del botón flotante */
    floatingAriaLabel: string;
    /** Botón flotante */
    floating: {
      /** Texto de la píldora (solo desktop) */
      pillLabel: string;
      /** Globito que aparece una vez */
      bubbleText: string;
      bubbleCloseLabel: string;
      bubbleDelaySeconds: number;
      /** Px de scroll para que aparezca el botón */
      showAfterScroll: number;
    };
    /** Mensajes prearmados */
    messages: {
      general: string;
      floating: string;
      /** Se usa {producto} como variable en las cards */
      product: string;
    };
  };

  /** Textos de la navegación del header */
  nav: {
    ariaLabel: string;
    productos: string;
    trabajos: string;
    nosotros: string;
    contacto: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };

  /** Prender / apagar secciones */
  sections: {
    header: boolean;
    hero: boolean;
    marquee: boolean;
    categories: boolean;
    beforeAfter: boolean;
    gallery: boolean;
    whyUs: boolean;
    kpis: boolean;
    reviews: boolean;
    contact: boolean;
    footer: boolean;
    floatingWhatsapp: boolean;
  };

  /** Cinta que se desplaza bajo el hero (fondo = acento) */
  marquee: {
    items: string[];
    /** Segundos por vuelta completa (default 30; más alto = más lento) */
    durationSeconds?: number;
  };

  hero: {
    title: string;
    highlight: string; // parte del título resaltada con el acento
    subtitle: string;
    /** Una sola foto = fija. Varias = carrusel (crossfade). */
    fotos: HeroPhoto[];
    /** Segundos entre fotos (default 5) */
    intervalSeconds?: number;
    /** aria-label de los puntitos. {n} = número de foto */
    dotLabel: string;
    cta: string;
    secondaryCta?: { label: string; href: string };
  };

  categories: {
    title: string;
    /** Párrafo bajo el título (opcional; vacío = no se muestra) */
    intro?: string;
    cardCta: string;
    items: {
      name: string;
      description: string;
      products: string[];
      image: Img;
      images?: Img[];
      /** object-position CSS de la foto en la card (ej. "30% center") */
      position?: string;
      /** Mensaje de WhatsApp propio; si falta usa whatsapp.messages.product */
      message?: string;
    }[];
  };

  beforeAfter: {
    title: string;
    intro: string;
    before: Img;
    after: Img;
    beforeLabel: string;
    afterLabel: string;
    instruction: string;
  };

  gallery: {
    title: string;
    /** Párrafo bajo el título (opcional; vacío = no se muestra) */
    intro?: string;
    items: Img[];
  };

  whyUs: {
    title: string;
    /** Párrafo bajo el título (opcional; vacío = no se muestra) */
    intro?: string;
    items: { icon: IconName; title: string; text: string }[];
  };

  /** Franja de números (fondo = acento). Si valor tiene dígitos, se anima de 0 al valor */
  kpis: { valor: string; etiqueta: string }[];
  /** Párrafo sobre los números (opcional; vacío = no se muestra) */
  kpisIntro?: string;

  /** Reseñas. Si el array está vacío, la sección no se muestra. */
  reviews: {
    texto: string;
    nombre: string;
    localidad: string;
    estrellas: number; // 1-5
    origen?: string; // ej. "Google"
    ejemplo?: boolean; // muestra la etiqueta "Ejemplo"
  }[];
  /** Link a más reseñas (Google, etc.). null = no se muestra el link */
  reviewsUrl: string | null;
  reviewsSection: {
    title: string;
    /** Párrafo bajo el título (opcional; vacío = no se muestra) */
    intro?: string;
    exampleLabel: string;
    prevLabel: string;
    nextLabel: string;
    moreLabel: string;
    starsLabel: string; // {n} = cantidad
  };

  contact: {
    title: string;
    text: string;
    /** Foto a sangre, columna izquierda */
    foto: Img & { position?: string };
    form: {
      nameLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      requiredError: string;
      /** Variables: {nombre} {mensaje} */
      messageTemplate: string;
    };
  };

  footer: {
    text: string;
    contactTitle: string;
    /** Variables: {year} {name} */
    copyright: string;
    shipping: string;
  };
};
