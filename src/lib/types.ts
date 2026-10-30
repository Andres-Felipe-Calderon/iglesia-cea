/**
 * Tipos de dominio compartidos entre la capa de datos de Sanity y los
 * datos de ejemplo (mock). Ambas fuentes devuelven estas mismas formas.
 */

export interface ImagenRef {
  url: string;
  alt: string;
  /** Relación de aspecto usada en la UI; informativa. */
  width?: number;
  height?: number;
}

export interface Anuncio {
  _id: string;
  titulo: string;
  slug: string;
  resumen: string;
  /** Cuerpo en texto plano por párrafos (mock) o Portable Text (Sanity). */
  cuerpo: string[];
  imagen?: ImagenRef;
  fechaPublicacion: string; // ISO
  destacado: boolean;
}

export interface Evento {
  _id: string;
  titulo: string;
  slug: string;
  descripcion: string[];
  inicio: string; // ISO
  fin?: string; // ISO
  lugar: string;
  imagen?: ImagenRef;
  enlaceInscripcion?: string;
  /** Si es true, el evento se anuncia con banner y cuenta regresiva. */
  cuentaRegresiva?: boolean;
}

export interface FotoGaleria {
  url: string;
  alt: string;
}

export interface Album {
  _id: string;
  titulo: string;
  slug: string;
  fecha: string; // ISO
  portada?: ImagenRef;
  fotos: FotoGaleria[];
}

export interface Ministerio {
  _id: string;
  nombre: string;
  slug: string;
  descripcion: string;
  imagen?: ImagenRef;
  lider: string;
}

export interface HorarioCulto {
  dia: string;
  hora: string;
  nombre: string;
}

export interface RedSocial {
  plataforma: "instagram" | "facebook" | "youtube" | "whatsapp" | "tiktok";
  url: string;
}

export interface ConfiguracionSitio {
  nombre: string;
  lema: string;
  descripcion: string;
  direccion: string;
  horarios: HorarioCulto[];
  telefono: string;
  correo: string;
  redes: RedSocial[];
  enlaceTransmision?: string;
  /** Interruptor «Estamos en vivo» del panel. */
  enVivo?: boolean;
  enVivoTitulo?: string;
  videoEnVivo?: string;
  youtubeCanal?: string;
  youtubeCanalId?: string;
  mapaEmbedUrl?: string;
  heroImagen: ImagenRef;
  versiculo?: {
    texto: string;
    referencia: string;
  };
}

export interface Predicacion {
  _id: string;
  titulo: string;
  youtubeId: string;
  fecha: string; // YYYY-MM-DD
  predicador?: string;
  serie?: string;
  resumen?: string;
}
