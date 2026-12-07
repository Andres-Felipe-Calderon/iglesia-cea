import Link from "next/link";
import { obtenerEventos } from "@/lib/data";
import { EditorFlyer } from "@/components/flyer/editor-flyer";

/** Generador de flyers con la identidad de la iglesia (uso interno). */
export default async function FlyerPage() {
  const eventos = await obtenerEventos();
  const lista = eventos.map((e) => ({
    id: e._id,
    titulo: e.titulo,
    inicio: e.inicio,
    lugar: e.lugar,
    imagen: e.imagen?.url,
  }));

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-fuego-1">Herramientas</p>
          <h1 className="mt-1 font-display text-4xl font-extrabold">Generador de flyers</h1>
          <p className="mt-2 max-w-xl text-white/65">
            Elige formato y estilo, sube la foto, escribe los datos y descarga la imagen lista para
            Instagram o WhatsApp.
          </p>
        </div>
        <Link href="/" className="text-sm font-semibold text-fuego-1 hover:underline">
          ← Volver a la página
        </Link>
      </div>
      <EditorFlyer eventos={lista} />
    </main>
  );
}
