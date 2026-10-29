import { defineArrayMember, defineField, defineType } from "sanity";

export const configuracionSitio = defineType({
  name: "configuracionSitio",
  title: "Configuración del sitio",
  type: "document",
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
      name: "enlaceTransmision",
      title: "Enlace de transmisión en vivo",
      type: "url",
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
