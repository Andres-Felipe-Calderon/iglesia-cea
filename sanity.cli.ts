/**
 * Configuración de la CLI de Sanity (npx sanity ...), usada para tareas
 * como importar contenido o autorizar orígenes CORS. Lee el mismo
 * proyecto que el sitio desde .env.local.
 */
import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "5f06gs18",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  },
});
