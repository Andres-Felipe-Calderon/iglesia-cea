import { defineArrayMember, defineField, defineType } from "sanity";

export const configuracionSitio = defineType({
  name: "configuracionSitio",
  title: "Configuración del sitio",
  type: "document",
  // Pestaña rápida para quien maneja la transmisión; el resto de campos
  // sigue visible en «Todos los campos».
  groups: [{ name: "transmision", title: "🔴 Transmisión en vivo" }],
  // Singleton: se gestiona una sola instancia desde el Studio.
  fields: [
    defineField({
      name: "nombre",
      title: "Nombre de la iglesia",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "lema",
      title: "Lema",
      type: "string",
    }),
    defineField({
      name: "descripcion",
      title: "Descripción breve",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "direccion",
      title: "Dirección",
      type: "string",
    }),
    defineField({
      name: "horarios",
      title: "Horarios de culto",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "horario",
          fields: [
            defineField({ name: "dia", title: "Día", type: "string" }),
            defineField({ name: "hora", title: "Hora", type: "string" }),
            defineField({
              name: "nombre",
              title: "Nombre del culto",
              type: "string",
            }),
          ],
          preview: {
            select: { title: "nombre", subtitle: "dia" },
          },
        }),
      ],
    }),
    defineField({ name: "telefono", title: "Teléfono", type: "string" }),
    defineField({ name: "correo", title: "Correo", type: "string" }),
    defineField({
      name: "redes",
      title: "Redes sociales",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "red",
          fields: [
            defineField({
              name: "plataforma",
              title: "Plataforma",
              type: "string",
              options: {
                list: [
                  "instagram",
                  "facebook",
                  "youtube",
                  "whatsapp",
                  "tiktok",
                ],
              },
            }),
            defineField({ name: "url", title: "Enlace", type: "url" }),
          ],
          preview: { select: { title: "plataforma", subtitle: "url" } },
        }),
      ],
    }),
    defineField({
      name: "enVivo",
      title: "🔴 Estamos en vivo ahora",
      description:
        "Actívalo al iniciar la transmisión y desactívalo al terminar. Muestra el aviso «EN VIVO» en todo el sitio (tarda ~1 minuto en aparecer).",
      type: "boolean",
      initialValue: false,
      group: "transmision",
    }),
    defineField({
      name: "enVivoTitulo",
      title: "¿Qué se está transmitiendo?",
      description: "Ej.: «Culto dominical» o «Noche de avivamiento».",
      type: "string",
      group: "transmision",
    }),
    defineField({
      name: "videoEnVivo",
      title: "Enlace de la transmisión de hoy (YouTube)",
      description:
        "Pega el enlace del en vivo de YouTube (p. ej. https://youtube.com/live/...). Si lo dejas vacío se usa el canal.",
      type: "url",
      group: "transmision",
      validation: (r) =>
        r.custom((v?: string) =>
          !v || /youtu\.?be/.test(v) ? true : "Debe ser un enlace de YouTube",
        ),
    }),
    defineField({
      name: "youtubeCanal",
      title: "Canal de YouTube",
      description: "Ej.: https://www.youtube.com/@iglesiacea",
      type: "url",
      group: "transmision",
    }),
    defineField({
      name: "youtubeCanalId",
      title: "ID del canal de YouTube",
      description:
        "Empieza por «UC…». Se encuentra en YouTube → Configuración → Configuración avanzada. Permite mostrar el en vivo automáticamente.",
      type: "string",
      group: "transmision",
      validation: (r) =>
        r.custom((v?: string) =>
          !v || /^UC[\w-]{22}$/.test(v.trim())
            ? true
            : "Debe ser el ID del canal (empieza por «UC» y tiene 24 caracteres), no un enlace.",
        ),
    }),
    defineField({
      name: "enlaceTransmision",
      title: "Enlace alternativo de transmisión",
      description: "Opcional: Facebook o Instagram, si también transmiten allí.",
      type: "url",
      group: "transmision",
    }),
    defineField({
      name: "mapaEmbedUrl",
      title: "URL de mapa embebido (Google Maps)",
      type: "url",
    }),
    defineField({
      name: "heroImagen",
      title: "Imagen principal (hero)",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Texto alternativo",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "versiculo",
      title: "Versículo destacado",
      type: "object",
      fields: [
        defineField({ name: "texto", title: "Texto", type: "text", rows: 3 }),
        defineField({
          name: "referencia",
          title: "Referencia",
          type: "string",
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Configuración del sitio" }),
  },
});
