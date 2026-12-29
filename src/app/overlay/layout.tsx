import type { Metadata } from "next";
import { Great_Vibes } from "next/font/google";

/** Letra manuscrita para acentos («Dios», «¡Síguenos!») en los gráficos. */
const manuscrita = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script" });

export const metadata: Metadata = {
  title: "Gráficos de transmisión",
  robots: { index: false, follow: false },
};

/**
 * Layout de los gráficos para OBS (Fuente de navegador 1920×1080).
 * Sin header ni footer, fondo transparente y todo dimensionado en vw para
 * que escale exacto al tamaño que tenga la fuente en OBS.
 */
export default function OverlayLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`html,body{background:transparent!important;overflow:hidden}`}</style>
      <div className={`${manuscrita.variable} dark fixed inset-0 overflow-hidden text-white`}>{children}</div>
    </>
  );
}
