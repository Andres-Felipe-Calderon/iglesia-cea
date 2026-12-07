"""Genera guion-presentacion.html con los estilos de la guía del equipo."""
from pathlib import Path

AQUI = Path(__file__).parent
src = (AQUI.parent / "guia" / "guia-iglesia-cea.html").read_text(encoding="utf-8")
estilos = src[src.index("<style>"): src.index("</style>") + len("</style>")]

extra = """<style>
  .frase {
    position: relative; margin: 2.5mm 0 3.5mm; padding: 3.2mm 5mm 3.2mm 9mm;
    background: var(--fondo-suave); border-radius: 3.5mm; font-size: 10.6pt; line-height: 1.55;
    color: var(--texto); break-inside: avoid;
  }
  .frase::before {
    content: "\\201C"; position: absolute; left: 2.2mm; top: -1.5mm;
    font-family: "Bricolage Grotesque"; font-weight: 800; font-size: 26pt; color: var(--fuego-2);
  }
  .accion {
    display: inline-flex; align-items: center; gap: 1.5mm; font-size: 8.5pt; font-weight: 700;
    color: var(--azul); background: #e6e6f7; border-radius: 2mm; padding: .6mm 2.4mm; margin: 1mm 0 1.5mm;
  }
  .seccion { break-inside: avoid; margin-bottom: 2mm; }
  .seccion h3 { display: flex; align-items: center; gap: 2.5mm; margin: 4mm 0 1.5mm; }
  .seccion h3 .n {
    display: inline-grid; place-items: center; width: 7mm; height: 7mm; border-radius: 50%;
    background: var(--fuego); color: var(--noche); font-size: 9.5pt; font-weight: 800;
  }
  .tiempo { font-size: 8.5pt; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--fuego-3); }
</style>"""


def seccion(n, titulo, accion, frases):
    acc = f'<div class="accion">&#9654; {accion}</div>' if accion else ""
    fs = "".join(f'<div class="frase">{f}</div>' for f in frases)
    return f'<div class="seccion"><h3><span class="n">{n}</span>{titulo}</h3>{acc}{fs}</div>'


def pie(t):
    return f'<div class="pie"><span>Iglesia CEA · Guion de presentación</span><span>{t}</span></div>'


recorrido1 = "".join([
    seccion(1, "La portada", "Quédate unos segundos sin bajar, para que vea las brasas y los colores.", [
        "Los colores salen del logo: el azul del libro y el fuego del avivamiento. Por eso el mensaje principal es <b>«La Palabra que enciende tu vida»</b>: la Biblia abierta y el fuego, igual que en el logo.",
        "En 5 segundos la persona ya sabe quiénes somos, <b>cuándo nos reunimos</b> (los horarios de abajo) y <b>cómo llegar</b>. Es lo que más busca un visitante.",
        "Este botón cambia solo: cuando transmitimos dice <b>«Estamos en vivo»</b> en rojo, y arriba sale el aviso EN VIVO en toda la página.",
    ]),
    seccion(2, "La franja de los ministerios", "", [
        "Esta franja en movimiento muestra lo que somos: Evangelismo, Niños, Cultos, Artes, Jóvenes, Oración. Le da vida a la página.",
    ]),
])

recorrido2 = "".join([
    seccion(3, "Quiénes somos", "", [
        "Presenta a la iglesia en pocas palabras: una iglesia evangélica de avivamiento, una familia encendida por la Palabra. Los números son reales: 3 encuentros por semana y 4 ministerios. El texto lo ajustamos con sus palabras.",
    ]),
    seccion(4, "Los horarios", "", [
        "Cada culto tiene su tarjeta. La página sabe cuál es el próximo y lo marca sola con «Próximo». Y deja claro algo clave para el que llega por primera vez: <b>entrada libre, toda la familia, sin reserva</b>. Si tiene dudas, este botón lo lleva a escribirnos por WhatsApp.",
    ]),
    seccion(5, "El Campamento Enraizados", "Haz una pausa aquí: es lo que más llama la atención.", [
        "Cuando hay un evento grande sale con una <b>cuenta regresiva en vivo</b>: días, horas y minutos. Genera expectativa, y quien quiera ir reserva su cupo con un clic por WhatsApp. Cuando pase el campamento ponemos el siguiente evento.",
    ]),
    seccion(6, "Lo que viene y los ministerios", "", [
        "Aquí está la agenda: el próximo evento en grande y los siguientes en lista. Luego los ministerios, para que la persona vea <b>dónde puede servir</b>: no solo venir, sino integrarse.",
    ]),
    seccion(7, "El versículo", "", [
        "Jeremías 23:29: <b>«¿No es mi palabra como fuego?»</b>. Es el corazón de la página. Si prefiere otro versículo, se cambia en un minuto.",
    ]),
    seccion(8, "Anuncios y galería", "", [
        "Aquí salen los anuncios importantes, como la Santa Cena, y las fotos de los cultos y actividades. Quien no estuvo ve que somos una iglesia viva.",
    ]),
    seccion(9, "El cierre", "", [
        "Termina invitando: <b>«Te esperamos este domingo»</b>, con el WhatsApp, el Instagram y el mapa para llegar.",
    ]),
])

html = f"""<!doctype html>
<html lang="es"><head><meta charset="utf-8"><title>Guion de presentación — Iglesia CEA</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
{estilos}
{extra}
</head><body>

<section class="pagina oscura portada">
  <span class="brasa" style="width:2mm;height:2mm;left:150mm;top:40mm"></span>
  <span class="brasa" style="width:1.4mm;height:1.4mm;left:172mm;top:70mm"></span>
  <span class="brasa" style="width:1.8mm;height:1.8mm;left:120mm;top:210mm"></span>
  <span class="brasa" style="width:2.2mm;height:2.2mm;left:30mm;top:250mm"></span>
  <div style="display:flex;align-items:center;gap:5mm">
    <div class="ficha-logo"><img src="logo-cea.png" alt=""></div>
    <div>
      <div class="display" style="font-size:20pt;font-weight:800;line-height:1">Iglesia CEA</div>
      <div style="font-size:8pt;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.7);margin-top:1.5mm">Centro Evangelístico en Avivamiento</div>
    </div>
  </div>
  <div>
    <span class="eyebrow">Guion de presentación</span>
    <h1 class="titulo-portada">Presentando la <span class="fuego-texto">página web</span> al pastor</h1>
    <p class="sub-portada">Qué decir, en qué orden y qué pedir al final. Un recorrido de 5 a 7 minutos por la página de inicio, en el orden en que aparece al bajar.</p>
  </div>
  <div class="indice-portada">
    <div><b>1 · Apertura</b><span>Para qué sirve, en 30 s</span></div>
    <div><b>2 · Recorrido</b><span>El inicio, sección por sección</span></div>
    <div><b>3 · Panel y cierre</b><span>Transmisión y lo que se pide</span></div>
  </div>
</section>

<section class="pagina">
  <div class="capitulo">
    <div class="numero">PARTE 1 Y 2</div>
    <h1>Apertura y recorrido</h1>
    <p>Antes de mostrar nada, para qué sirve la página. Luego, el inicio de arriba abajo.</p>
  </div>
  <p class="tiempo">Apertura · 30 segundos</p>
  <div class="frase" style="font-size:11.5pt">Pastor, esta página es <b>la puerta de entrada de la iglesia en internet</b>. Cuando alguien escucha de CEA, lo primero que hace es buscarnos en el celular. Con solo un Instagram ve fotos sueltas; aquí encuentra todo: quiénes somos, cuándo nos reunimos, cómo llegar, qué viene y los cultos en vivo. Está pensada para <b>el que todavía no nos conoce</b>, y también para la iglesia.</div>
  <h2>Recorrido del inicio</h2>
  <p>Baja la página despacio y detén el mouse en cada parte mientras hablas.</p>
  {recorrido1}
  {pie("Apertura y recorrido")}
</section>

<section class="pagina">
  {recorrido2}
  {pie("Recorrido del inicio")}
</section>

<section class="pagina">
  <div class="capitulo">
    <div class="numero">PARTE 3</div>
    <h1>El panel y la transmisión</h1>
    <p>Lo más importante para el pastor: la página no depende de un programador.</p>
  </div>
  <div class="frase">Hay un <b>panel muy sencillo</b> donde la persona encargada sube eventos, anuncios y fotos desde el celular, le da «Publicar» y en un minuto está en la página. Ya hay una guía en PDF, paso a paso, para el equipo.</div>
  <div class="frase">Para la transmisión, desde el mismo panel se pone el nombre de quien predica y los versículos en pantalla. La gente que no puede venir, como <b>los enfermos, los que trabajan o los que están lejos</b>, ve el culto completo y nos escribe para pedir oración.</div>
  <div class="frase">No tiene costo mensual: la página y el panel funcionan en planes gratuitos. El único gasto opcional es el <b>dominio propio</b>, que se paga una vez al año.</div>
  <div class="consejo alerta"><b>Antes del domingo:</b> confirma el precio del dominio que elijan; depende del nombre y del proveedor.</div>

  <h2>Consejos para presentar</h2>
  <div class="grilla-2">
    <div class="tarjeta"><b class="t">Muéstrala en el celular</b><p>Así la verá la mayoría. Si ya está publicada, pásale el enlace para que la abra él mismo.</p></div>
    <div class="tarjeta"><b class="t">Habla de personas</b><p>«El que nos busca por primera vez», «el enfermo que no puede venir». No de tecnología.</p></div>
    <div class="tarjeta"><b class="t">Deja espacio a preguntas</b><p>En el banner del campamento y en los horarios: es lo que más llama la atención.</p></div>
    <div class="tarjeta"><b class="t">Lleva la guía del equipo</b><p>Impresa o en el celular, por si pregunta cómo se actualiza.</p></div>
  </div>
  {pie("Panel y transmisión")}
</section>

<section class="pagina">
  <div class="capitulo">
    <div class="numero">PARTE 4</div>
    <h1>Cierre</h1>
    <p>Termina pidiéndole al pastor lo que hace falta para dejarla lista.</p>
  </div>
  <div class="frase">Para dejarla lista necesito que me ayude con unas cosas.</div>
  <div class="bloque-check">
    <ul class="check">
      <li><b>Datos oficiales:</b> dirección completa con barrio y ciudad, correo, nombres del equipo pastoral y una historia breve de la iglesia.</li>
      <li><b>Fotos reales</b> de la iglesia (las de ahora son de ejemplo) y el <b>logo en buena calidad</b>.</li>
      <li><b>Nombre del dominio</b>, por ejemplo iglesiacea.com o iglesiacea.org.</li>
      <li><b>Quiénes van a manejar</b> el panel y la transmisión, para invitarlos.</li>
      <li><b>El canal de YouTube</b> de la iglesia: si ya existe o si lo creamos.</li>
    </ul>
  </div>

  {pie("Cierre")}
</section>

</body></html>"""

(AQUI / "guion-presentacion.html").write_text(html, encoding="utf-8")
print("HTML generado")
