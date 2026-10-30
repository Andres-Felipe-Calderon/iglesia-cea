import type { SchemaTypeDefinition } from "sanity";
import { anuncio } from "./anuncio";
import { evento } from "./evento";
import { album } from "./album";
import { ministerio } from "./ministerio";
import { configuracionSitio } from "./configuracion-sitio";
import { predicacion } from "./predicacion";

export const schemaTypes: SchemaTypeDefinition[] = [
  configuracionSitio,
  anuncio,
  evento,
  album,
  ministerio,
  predicacion,
];
