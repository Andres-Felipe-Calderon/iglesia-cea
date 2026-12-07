import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Singleton con los textos que muestran los gráficos de OBS (/overlay/*).
 * Quien maneja la transmisión los cambia aquí durante el culto y OBS se
 * actualiza solo en unos segundos, sin tocar OBS.
 */
export const overlayTransmision = defineType({
  name: "overlayTransmision",
  title: "Pantallas de transmisión (OBS)",
  type: "document",
  fields: [
    defineField({
      name: "predicadorNombre",
      title: "Nombre de quien predica",
      description: "Aparece en la franja inferior de la escena «Predicación».",
      type: "string",
    }),
    defineField({
      name: "predicadorCargo",
      title: "Cargo o tema",
      description: "Ej.: «Pastor» o el título del mensaje.",
      type: "string",
    }),
    defineField({
      name: "versiculos",
      title: "Versículos del culto",
      description:
        "Agrégalos antes del culto, en orden. Durante la transmisión se muestran con un clic desde el panel «Versículos» de OBS. Los pasajes largos se dividen solos en partes.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "versiculo",
          fields: [
            defineField({
              name: "referencia",
              title: "Referencia",
              description: "Ej.: «Juan 3:16» o «Salmos 23:1-4».",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "texto",
              title: "Texto",
              type: "text",
              rows: 4,
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: "referencia", subtitle: "texto" } },
        }),
      ],
    }),
    defineField({
      name: "cancionesCulto",
      title: "Canciones del culto",
      description:
        "Opcional. Las que se van a cantar, en orden: salen de primeras en el panel «Canciones» de OBS. Las demás se encuentran con el buscador.",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "cancion" }] })],
    }),
    // Campos de la versión anterior (un solo versículo). Ocultos: su
    // contenido se migró a «Versículos del culto».
    defineField({ name: "versiculoTexto", type: "text", hidden: true }),
    defineField({ name: "versiculoReferencia", type: "string", hidden: true }),
    defineField({
      name: "mensajeEspera",
      title: "Mensaje de la pantalla «Comenzamos pronto»",
      description: "Opcional. Ej.: «Prepara tu corazón, ya empezamos».",
      type: "string",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Pantallas de transmisión (OBS)" }),
  },
});
