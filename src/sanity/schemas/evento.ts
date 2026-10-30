import { defineField, defineType } from "sanity";

export const evento = defineType({
  name: "evento",
  title: "Evento",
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
      name: "descripcion",
      title: "Descripción",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "inicio",
      title: "Fecha y hora de inicio",
      type: "datetime",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "fin",
      title: "Fecha y hora de fin",
      type: "datetime",
    }),
    defineField({
      name: "lugar",
      title: "Lugar",
      type: "string",
      validation: (r) => r.required(),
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
        }),
      ],
    }),
    defineField({
      name: "enlaceInscripcion",
      title: "Enlace de inscripción (opcional)",
      type: "url",
    }),
    defineField({
      name: "cuentaRegresiva",
      title: "Destacar con cuenta regresiva",
      description:
        "Muestra este evento en un banner grande con cuenta regresiva en el inicio y en Eventos. Úsalo para el evento más importante (p. ej. un campamento).",
      type: "boolean",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Próximos primero",
      name: "inicioAsc",
      by: [{ field: "inicio", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "titulo", subtitle: "inicio", media: "imagen" },
  },
});
