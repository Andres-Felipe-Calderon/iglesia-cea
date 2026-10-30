import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import {
  obtenerAnuncios,
  obtenerAlbumes,
  obtenerEventos,
} from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/$/, "");

  const rutasFijas = [
    "",
    "/eventos",
    "/anuncios",
    "/galeria",
    "/nosotros",
    "/contacto",
    "/en-vivo",
  ].map((ruta) => ({
    url: `${base}${ruta}`,
    changeFrequency: "weekly" as const,
    priority: ruta === "" ? 1 : 0.7,
  }));

  const [eventos, anuncios, albumes] = await Promise.all([
    obtenerEventos(),
    obtenerAnuncios(),
    obtenerAlbumes(),
  ]);

  const rutasEventos = eventos.map((e) => ({
    url: `${base}/eventos/${e.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const rutasAnuncios = anuncios.map((a) => ({
    url: `${base}/anuncios/${a.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const rutasGaleria = albumes.map((al) => ({
    url: `${base}/galeria/${al.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [
    ...rutasFijas,
    ...rutasEventos,
    ...rutasAnuncios,
    ...rutasGaleria,
  ];
}
