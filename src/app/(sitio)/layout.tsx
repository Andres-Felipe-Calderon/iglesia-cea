import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { obtenerConfiguracion } from "@/lib/data";

/**
 * Layout del sitio público: skip link, header, contenido y footer.
 * El Studio (/studio) queda fuera de este grupo.
 */
export default async function SitioLayout({
  children,
}: LayoutProps<"/">) {
  const config = await obtenerConfiguracion();

  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header enVivo={Boolean(config.enVivo)} />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <Footer config={config} />
    </>
  );
}
