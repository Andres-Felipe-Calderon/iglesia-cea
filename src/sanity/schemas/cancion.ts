import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Canción para proyectar la letra desde OBS (panel «Canciones»). Las
 * estrofas se escriben en el orden en que se cantan: si el coro se repite,
 * se agrega otra vez (botón «Duplicar»), así las flechas siguen el orden.
 */
export const cancion = defineType({
  name: "cancion",
  title: "Canción",
  type: "document",
  fields: [
    defineField({
      name: "titulo",
      title: "Título",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "autor",
      title: "Autor o ministerio (opcional)",
      type: "string",
    }),
    defineField({
      name: "estrofas",
      title: "Estrofas",
      description:
        "En el orden en que se cantan. Cada estrofa es una pantalla; si tiene más de 4 líneas se divide sola en dos.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "estrofa",
          fields: [
            defineField({
              name: "etiqueta",
              title: "Etiqueta",
              description: "Ej.: «Verso 1», «Coro», «Puente».",
              type: "string",
            }),
            defineField({
              name: "texto",
              title: "Letra",
              description: "Una línea por renglón, tal como debe verse en pantalla.",
              type: "text",
              rows: 5,
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: "etiqueta", subtitle: "texto" } },
        }),
      ],
      validation: (r) => r.min(1),
    }),
  ],
  orderings: [
    { title: "Título (A–Z)", name: "tituloAsc", by: [{ field: "titulo", direction: "asc" }] },
  ],
  preview: { select: { title: "titulo", subtitle: "autor" } },
});
