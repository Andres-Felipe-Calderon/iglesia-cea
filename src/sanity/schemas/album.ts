import { defineField, defineType } from "sanity";

export const album = defineType({
  name: "album",
  title: "Álbum de galería",
  type: "document",
  fields: [
    defineField({
      name: "titulo",
      title: "Título",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Enlace (slug)",
      type: "slug",
      options: { source: "titulo", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "fecha",
      title: "Fecha",
      type: "datetime",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "fotos",
      title: "Fotos",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Texto alternativo",
              type: "string",
              description: "Obligatorio para accesibilidad.",
              validation: (r) => r.required(),
            }),
          ],
        },
      ],
      validation: (r) => r.min(1),
    }),
  ],
  orderings: [
    {
      title: "Más recientes primero",
      name: "fechaDesc",
      by: [{ field: "fecha", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "titulo", subtitle: "fecha", media: "fotos.0" },
  },
});
