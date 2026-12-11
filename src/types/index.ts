export interface Service {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  image?: string;
  category: ServiceCategory;
  highlighted?: boolean;
  order: number;
  /** Slugs de servicios relacionados elegidos a mano; si falta, se usa la categoría. */
  related?: string[];
}

export type ServiceCategory =
  | "medicina-general"
  | "salud-mujer"
  | "examenes"
  | "laboratorio"
  | "tratamientos";

export interface ServiceFaq {
  question: string;
  answer: string;
  questionEn: string;
  answerEn: string;
}

export interface Promotion {
  slug: string;
  title: string;
  titleEn: string;
  price: string | null;
  blurb: string;
  blurbEn: string;
  includes: string[];
  includesEn: string[];
  alt: string;
  altEn: string;
  /** Último día de la promo (AAAA-MM-DD, hora de Houston). Pasado ese día deja de mostrarse en el próximo build. */
  validUntil?: string;
  /** Botón de WhatsApp del diálogo: número E.164 sin "+", texto prellenado y etiqueta del botón. */
  whatsapp?: { number: string; text: string; label: string; labelEn: string };
}

export interface Testimonial {
  id: string;
  name: string;
  service: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  quote: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  googleMapsUrl: string;
  googleReviewUrl: string;
}

export interface GreenCardFeature {
  id: string;
  text: string;
  included: boolean;
}

export interface BlogPost {
  slug: string;
  publishedAt: string;
  image?: string;
  author: {
    name: string;
    role: string;
  };
  keywords: string[];
  featured?: boolean;
}

