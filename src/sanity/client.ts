import { createClient, type SanityClient } from "next-sanity";
import { apiVersion, dataset, projectId, sanityHabilitado } from "./env";

/**
 * Cliente de Sanity. Es `null` cuando no hay proyecto configurado,
 * de modo que la capa de datos pueda caer en los datos de ejemplo.
 */
export const client: SanityClient | null = sanityHabilitado
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;
