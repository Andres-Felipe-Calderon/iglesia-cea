/**
 * Variables de entorno de Sanity.
 *
 * Si `NEXT_PUBLIC_SANITY_PROJECT_ID` NO está definido, el sitio funciona
 * con datos de ejemplo (mock) y `sanityHabilitado` es false.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-10-01";

/** Token de solo lectura opcional (para contenido en borrador/privado). */
export const readToken = process.env.SANITY_API_READ_TOKEN ?? "";

/** True solo si hay un proyecto de Sanity configurado. */
export const sanityHabilitado = projectId.length > 0;
