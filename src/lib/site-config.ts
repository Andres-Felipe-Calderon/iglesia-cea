/**
 * Configuración global del sitio (no proviene del CMS).
 * Ajusta `url` al dominio real cuando se despliegue.
 */
export const siteConfig = {
  name: "Iglesia CEA",
  nombreCompleto: "Centro Evangelístico en Avivamiento",
  // TODO: la iglesia debe confirmar su lema oficial.
  tagline: "La Palabra que enciende tu vida",
  description:
    "Iglesia CEA — Centro Evangelístico en Avivamiento. Una familia que adora, ora y sirve. Conoce nuestros horarios, eventos, anuncios y ministerios.",
  // TODO: reemplazar por el dominio real al desplegar.
  url: "https://iglesiacea.example.com",
  instagram: "https://www.instagram.com/iglesiacea/",
  instagramHandle: "@iglesiacea",
  // TODO VERIFICAR con la iglesia (tomado del Instagram público).
  whatsapp: "https://wa.me/573002071662",
} as const;
