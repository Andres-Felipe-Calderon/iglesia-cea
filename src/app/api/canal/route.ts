import { connection, type NextRequest } from "next/server";

/**
 * Relevo entre los paneles acoplables de OBS (Versículos, Canciones) y los
 * gráficos. En OBS el acoplable y la fuente de navegador no comparten
 * almacenamiento, así que el panel publica aquí el último estado y los
 * gráficos lo consultan cada fracción de segundo.
 *
 * Guarda el estado en memoria del proceso: sirve con el servidor corriendo
 * en el PC de OBS (npm run dev / next start). En Vercel cada instancia
 * tendría su propia memoria, por eso OBS debe apuntar al servidor local.
 */

const CANALES = new Set(["cea-letra", "cea-versiculo"]);

// En globalThis para sobrevivir a la recarga en caliente de desarrollo.
const memoria = ((globalThis as { __ceaCanales?: Map<string, unknown> }).__ceaCanales ??= new Map());

function canal(req: NextRequest): string | null {
  const c = req.nextUrl.searchParams.get("c");
  return c && CANALES.has(c) ? c : null;
}

export async function GET(req: NextRequest) {
  await connection();
  const c = canal(req);
  if (!c) return Response.json({ error: "canal inválido" }, { status: 400 });
  return Response.json(memoria.get(c) ?? null, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  const c = canal(req);
  if (!c) return Response.json({ error: "canal inválido" }, { status: 400 });
  const texto = await req.text();
  // Estados pequeños (una estrofa o un pasaje); nada más grande.
  if (texto.length > 8000) return Response.json({ error: "demasiado grande" }, { status: 413 });
  try {
    const estado = JSON.parse(texto) as { t?: unknown };
    if (typeof estado?.t !== "number") throw new Error("sin marca de tiempo");
    memoria.set(c, estado);
    return new Response(null, { status: 204 });
  } catch {
    return Response.json({ error: "estado inválido" }, { status: 400 });
  }
}
