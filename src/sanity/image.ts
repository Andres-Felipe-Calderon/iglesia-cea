import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId, sanityHabilitado } from "./env";

/** Fuente de imagen de Sanity (objeto con asset o referencia). */
type SanityImageSource = Parameters<
  ReturnType<typeof createImageUrlBuilder>["image"]
>[0];

const builder = sanityHabilitado
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

/** Construye una URL de imagen de Sanity, o cadena vacía si no aplica. */
export function urlParaImagen(source: SanityImageSource): string {
  if (!builder) return "";
  return builder.image(source).auto("format").fit("crop").url();
}
