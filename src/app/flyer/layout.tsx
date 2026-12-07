import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Generador de flyers",
  robots: { index: false, follow: false },
};

/** Herramienta interna: sin header ni footer del sitio público. */
export default function FlyerLayout({ children }: { children: React.ReactNode }) {
  return <div className="dark min-h-screen bg-cea-noche-2 text-white">{children}</div>;
}
