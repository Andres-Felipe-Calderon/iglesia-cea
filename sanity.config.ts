"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./src/sanity/schemas";
import {
  apiVersion,
  dataset,
  projectId,
} from "./src/sanity/env";

/**
 * Configuración del Sanity Studio embebido en /studio.
 * El singleton "configuracionSitio" se fija en el panel de estructura.
 */
export default defineConfig({
  name: "iglesia-cea-studio",
  title: "Iglesia CEA — Contenido",
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Contenido")
          .items([
            S.listItem()
              .title("Configuración del sitio")
              .id("configuracionSitio")
              .child(
                S.document()
                  .schemaType("configuracionSitio")
                  .documentId("configuracionSitio"),
              ),
            S.listItem()
              .title("Pantallas de transmisión (OBS)")
              .id("overlayTransmision")
              .child(
                S.document()
                  .schemaType("overlayTransmision")
                  .documentId("overlayTransmision"),
              ),
            S.divider(),
            S.documentTypeListItem("anuncio").title("Anuncios"),
            S.documentTypeListItem("evento").title("Eventos"),
            S.documentTypeListItem("album").title("Galería"),
            S.documentTypeListItem("ministerio").title("Ministerios"),
            S.documentTypeListItem("predicacion").title("Predicaciones"),
            S.documentTypeListItem("cancion").title("Canciones"),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
