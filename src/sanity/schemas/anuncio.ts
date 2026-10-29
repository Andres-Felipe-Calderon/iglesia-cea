import { defineField, defineType } from "sanity";

export const anuncio = defineType({
  name: "anuncio",
  title: "Anuncio",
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
      name: "resumen",
      title: "Resumen",
      type: "text",
      rows: 3,
      description: "Breve descripción que aparece en los listados.",
      validation: (r) => r.required().max(240),
    }),
    defineField({
      name: "cuerpo",
      title: "Cuerpo",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "imagen",
      title: "Imagen",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Texto alternativo",
          type: "string",
          description: "Describe la imagen para accesibilidad y SEO.",
        }),
      ],
    }),
    defineField({
      name: "fechaPublicacion",
      title: "Fecha de publicación",
      type: "datetime",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "destacado",
      title: "Destacado",
      type: "boolean",
      description: "Mostrar en la sección de anuncios destacados del inicio.",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Más recientes primero",
      name: "fechaDesc",
      by: [{ field: "fechaPublicacion", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "titulo", media: "imagen", subtitle: "fechaPublicacion" },
  },
});
