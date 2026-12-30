import Link from "next/link";

/**
 * Índice de los gráficos para OBS: qué es cada uno, cómo agregarlo y una
 * vista previa en miniatura. Solo lo usa quien configura la transmisión.
 */
const ESCENAS = [
  { ruta: "comenzamos", nombre: "Comenzamos pronto", tipo: "Pantalla completa", uso: "Antes de iniciar: cuenta regresiva al culto." },
  { ruta: "espera", nombre: "Espera", tipo: "Pantalla completa", uso: "Frases que se turnan, antes del culto o entre momentos." },
  { ruta: "predicador", nombre: "Predicador", tipo: "Encima de la cámara", uso: "Franja con el nombre y cargo/tema." },
  { ruta: "versiculo", nombre: "Versículo", tipo: "Encima de la cámara", uso: "El versículo que se está leyendo." },
  { ruta: "versiculo-templo", nombre: "Versículo · templo", tipo: "Pantalla completa", uso: "El versículo grande para las pantallas del templo (Proyector de OBS)." },
  { ruta: "letras-templo", nombre: "Letras · templo", tipo: "Pantalla completa", uso: "Letra grande para las pantallas del templo (Proyector de OBS)." },
  { ruta: "alabanza", nombre: "Alabanza con marco", tipo: "Encima de la cámara", uso: "Cámara en el marco dorado y la estrofa del panel «Canciones» abajo." },
  { ruta: "letras", nombre: "Letras · transmisión", tipo: "Encima de la cámara", uso: "La misma estrofa, en franja, para quien ve en vivo." },
  { ruta: "diapositivas", nombre: "Diapositivas", tipo: "Encima de PowerPoint y cámara", uso: "Marcos dorados, predicador, versículo y redes alrededor de las diapositivas." },
  { ruta: "oracion", nombre: "Pedir oración", tipo: "Encima de la cámara", uso: "Invitación a escribir por WhatsApp." },
  { ruta: "logo", nombre: "Logo de esquina", tipo: "Encima de la cámara", uso: "Logo fijo durante toda la transmisión." },
  { ruta: "anuncio", nombre: "Anuncio del evento", tipo: "Pantalla completa", uso: "Evento destacado con cuenta regresiva." },
  { ruta: "cierre", nombre: "Gracias por acompañarnos", tipo: "Pantalla completa", uso: "Al terminar el culto." },
  { ruta: "respaldo", nombre: "Volvemos en un momento", tipo: "Pantalla completa", uso: "Si falla la cámara o el sonido." },
];

export default function OverlayIndice() {
  return (
    <div className="h-full overflow-y-auto bg-cea-noche-2 px-6 py-12 sm:px-12">
      <h1 className="font-display text-4xl font-extrabold">Gráficos para OBS</h1>
      <p className="mt-3 max-w-2xl text-white/70">
        En OBS: <b>Fuentes → + → Navegador</b>, pega la dirección, ancho <b>1920</b>, alto{" "}
        <b>1080</b>. Los textos se cambian en el panel, en «Pantallas de transmisión (OBS)», y se
        actualizan solos en unos segundos.
      </p>
      <div className="mt-6 max-w-2xl rounded-2xl border border-fuego-2/40 bg-fuego-2/10 p-5">
        <p className="font-display text-lg font-bold">Panel «Versículos» (control remoto)</p>
        <p className="mt-1 text-sm text-white/75">
          En OBS: <b>Acoplables → Acoplables de navegador personalizados</b>, nombre «Versículos» y
          dirección{" "}
          <Link href="/overlay/control" className="font-mono text-fuego-1 hover:underline">
            /overlay/control
          </Link>
          . Desde ahí se muestra cada versículo con un clic, al instante.
        </p>
      </div>
      <div className="mt-4 max-w-2xl rounded-2xl border border-fuego-2/40 bg-fuego-2/10 p-5">
        <p className="font-display text-lg font-bold">Panel «Canciones» (letras)</p>
        <p className="mt-1 text-sm text-white/75">
          Igual que el anterior, con nombre «Canciones» y dirección{" "}
          <Link href="/overlay/canciones" className="font-mono text-fuego-1 hover:underline">
            /overlay/canciones
          </Link>
          . Cada estrofa sale a la vez en «Letras · templo» y «Letras · transmisión». Para las
          pantallas del templo: clic derecho en la escena «Letras · templo» →{" "}
          <b>Proyector en pantalla completa</b> → la pantalla del templo.
        </p>
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {ESCENAS.map((e) => (
          <li key={e.ruta} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <div
              className="relative aspect-video overflow-hidden bg-[repeating-conic-gradient(#2a2a55_0%_25%,#1c1c40_0%_50%)] bg-[length:24px_24px]"
              aria-hidden="true"
            >
              <iframe
                src={`/overlay/${e.ruta}?vista=1`}
                title={e.nombre}
                tabIndex={-1}
                // Las escenas miden en vw: dentro del iframe se escalan solas.
                className="pointer-events-none absolute inset-0 h-full w-full border-0"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-fuego-1">{e.tipo}</p>
              <p className="mt-1 font-display text-xl font-bold">{e.nombre}</p>
              <p className="mt-1 text-sm text-white/65">{e.uso}</p>
              <Link
                href={`/overlay/${e.ruta}`}
                className="mt-3 block break-all rounded-lg bg-black/30 px-3 py-2 font-mono text-xs text-white/85 hover:text-fuego-1"
              >
                /overlay/{e.ruta}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
