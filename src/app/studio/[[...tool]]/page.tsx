import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { sanityHabilitado } from "@/sanity/env";
import StudioClient from "./studio-client";
import { StudioNoConfigurado } from "./no-configurado";

export const metadata: Metadata = {
  title: "Studio — Iglesia CEA",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

async function StudioDinamico() {
  // El Studio es una app cliente que solo tiene sentido en el navegador.
  await connection();
  if (!sanityHabilitado) {
    return <StudioNoConfigurado />;
  }
  return <StudioClient />;
}

export default function StudioPage() {
  return (
    <Suspense fallback={null}>
      <StudioDinamico />
    </Suspense>
  );
}
