import type { Metadata } from "next";
import { obtenerEventos } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/ui/section";
import { EventosLista } from "@/components/eventos-lista";

export const metadata: Metadata = {
  title: "Eventos",
  description:
    "Descubre los próximos eventos de Iglesia CEA y revive los que ya pasaron.",
  alternates: { canonical: "/eventos" },
};

export default async function EventosPage() {
  const eventos = await obtenerEventos();

  return (
    <>
      <PageHeader
        eyebrow="Agenda"
        title={
          <>
            Vive cada <span className="texto-fuego">encuentro</span>
          </>
        }
        description="Noches de avivamiento, jornadas de evangelismo, encuentros de jóvenes y más. Reserva la fecha e invita a alguien."
        imagen="https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=2000&h=1100&q=75"
        palabraGigante="Agenda"
      />
      <Section tono="base">
        <EventosLista eventos={eventos} />
      </Section>
    </>
  );
}
