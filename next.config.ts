import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Permite abrir el servidor de desarrollo desde otros equipos/celulares de
  // la red local (solo afecta a `next dev`). Ajusta la IP si cambia.
  allowedDevOrigins: [
    "192.168.1.12",
    "192.168.1.*",
    // Túnel temporal de ngrok para mostrar el sitio fuera de la red local.
    "*.ngrok-free.app",
    "*.ngrok-free.dev",
    "*.ngrok.app",
  ],
  partialPrefetching: true,
  // Sin el indicador «N» de desarrollo: se colaba en los gráficos de OBS.
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        // Miniaturas de las predicaciones (los videos viven en YouTube).
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
