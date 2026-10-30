import { defineField, defineType } from "sanity";

/**
 * Predicación grabada. El video vive en YouTube: aquí solo se guarda el
 * enlace (nunca se suben videos a Sanity, para no gastar almacenamiento).
 */
export const predicacion = defineType({
  name: "predicacion",
  title: "Predicación",
  type: "document",
  fields: [
    defineField({
      name: "titulo",
      title: "Título",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "youtube",
      title: "Enlace de YouTube",
      description:
        "Pega el enlace del video en YouTube. La miniatura se toma automáticamente.",
      type: "url",
      validation: (r) =>
        r
          .required()
          .custom((v?: string) =>
            !v || /youtu\.?be/.test(v) ? true : "Debe ser un enlace de YouTube",
          ),
    }),
    defineField({
      name: "fecha",
      title: "Fecha",
      type: "date",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "predicador",
      title: "Predicador/a",
      type: "string",
    }),
    defineField({
      name: "serie",
      title: "Serie (opcional)",
      description: "Ej.: «Enraizados» o «Avivamiento».",
      type: "string",
    }),
    defineField({
      name: "resumen",
      title: "Resumen",
      type: "text",
      rows: 3,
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
    select: { title: "titulo", subtitle: "fecha" },
  },
});
