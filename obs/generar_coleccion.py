"""
Genera la colección de escenas de OBS de Iglesia CEA (para importar en
OBS → Colección de escenas → Importar).

Uso:
    python obs/generar_coleccion.py                       # local (pruebas)
    python obs/generar_coleccion.py https://iglesiacea.com # producción

Crea `obs/Iglesia_CEA_<destino>.json`. Las escenas usan los gráficos del
sitio (/overlay/*) como «Fuente de navegador» 1920×1080. Al importarla solo
hay que elegir en OBS la cámara y la entrada de la consola de sonido.
"""

import json
import sys
import uuid
from pathlib import Path

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000").rstrip("/")
DESTINO = "local" if "localhost" in BASE else "produccion"

ANCHO, ALTO = 1920, 1080
# Huecos de la escena de diapositivas (x, y, ancho, alto). La cámara y
# PowerPoint van debajo del gráfico, que les recorta esquinas redondeadas.
# Deben coincidir con HUECO_CAMARA y HUECO_DIAPO de
# src/components/overlay/escenas.tsx.
CAMARA_PIP = (28, 200, 440, 248)
DIAPOSITIVAS = (510, 135, 1360, 765)
# Hueco de la cámara en la escena de predicación (más ancho que 16:9: la
# cámara lo llena y se recorta arriba y abajo). Debe coincidir con
# HUECO_PREDICACION de escenas.tsx.
CAMARA_PREDICACION = (30, 32, 1860, 808)


def fuente(nombre, tipo, settings, **extra):
    s = {
        "name": nombre,
        "uuid": str(uuid.uuid4()),
        "id": tipo,
        "versioned_id": tipo,
        "settings": settings,
        "mixers": 255 if tipo.startswith("wasapi") else 0,
        "sync": 0,
        "flags": 0,
        "volume": 1.0,
        "balance": 0.5,
        "enabled": True,
        "muted": False,
        "monitoring_type": 0,
        "private_settings": {},
    }
    s.update(extra)
    return s


def navegador(nombre, ruta, reiniciar=True):
    return fuente(
        nombre,
        "browser_source",
        {
            "url": f"{BASE}/overlay/{ruta}",
            "width": ANCHO,
            "height": ALTO,
            "css": "body { background-color: rgba(0, 0, 0, 0); margin: 0px auto; overflow: hidden; }",
            # Que el gráfico arranque animado cada vez que se muestra la escena.
            "restart_when_active": reiniciar,
            "shutdown": False,
        },
    )


# --- Fuentes (cada una se crea una vez y se reutiliza en varias escenas) ---
camara = fuente("Cámara", "dshow_input", {"active": True})
# Diapositivas: captura de la ventana de la presentación de PowerPoint. En
# PowerPoint: Presentación con diapositivas → Configuración → «Examinada de
# forma individual (ventana)», así la presentación queda en una ventana que
# OBS captura sin ocupar otra pantalla. Método 2 = Windows Graphics Capture
# (el que funciona con PowerPoint; BitBlt la ve en negro).
# Imágenes de eventos (obs/imagenes): la ruta se arma en cada PC al generar.
IMAGENES = Path(__file__).with_name("imagenes")
accion_de_gracias = fuente(
    "Imagen · Acción de Gracias",
    "image_source",
    {"file": str(IMAGENES / "accion-de-gracias.jpg"), "unload": False},
)
powerpoint = fuente(
    "PowerPoint · Diapositivas",
    "window_capture",
    {"window": "", "method": 2, "priority": 2, "cursor": False, "client_area": True},
)
# Azul noche de la marca (#12123f) detrás de las diapositivas, para las
# franjas si la presentación es 4:3. OBS guarda el color como 0xAABBGGRR.
fondo_diapositivas = fuente(
    "Fondo · Azul noche", "color_source_v3", {"color": 0xFF3F1212, "width": ANCHO, "height": ALTO}
)
graficos = {
    "espera": navegador("Gráfico · Espera", "espera"),
    "diapositivas": navegador("Gráfico · Marco de diapositivas", "diapositivas"),
    # Letras: las maneja el acoplable «Canciones» (/overlay/canciones). Sin
    # «restart_when_active» para que no se recarguen al cambiar de escena.
    "letras_templo": navegador("Letras · templo", "letras-templo", reiniciar=False),
    "letras": navegador("Letras · transmisión", "letras", reiniciar=False),
    "alabanza": navegador("Gráfico · Alabanza con marco", "alabanza", reiniciar=False),
    "versiculo_templo": navegador("Versículo · templo", "versiculo-templo", reiniciar=False),
    "comenzamos": navegador("Gráfico · Comenzamos pronto", "comenzamos"),
    "predicador": navegador("Gráfico · Predicador", "predicador"),
    "versiculo": navegador("Gráfico · Versículo", "versiculo"),
    "oracion": navegador("Gráfico · Pedir oración", "oracion"),
    "logo": navegador("Gráfico · Logo de esquina", "logo"),
    "anuncio": navegador("Gráfico · Anuncio del evento", "anuncio"),
    "cierre": navegador("Gráfico · Gracias por acompañarnos", "cierre"),
    "respaldo": navegador("Gráfico · Volvemos en un momento", "respaldo"),
}


def item(src, idx, llenar=False, blend="normal", ajustar=False, caja=None):
    it = {
        "name": src["name"],
        "source_uuid": src["uuid"],
        "visible": True,
        "locked": False,
        "rot": 0.0,
        "align": 5,
        "id": idx,
        "pos": {"x": 0.0, "y": 0.0},
        "scale": {"x": 1.0, "y": 1.0},
        "bounds_type": 0,
        "bounds_align": 0,
        "bounds": {"x": 0.0, "y": 0.0},
        "bounds_crop": False,
        "crop_left": 0,
        "crop_top": 0,
        "crop_right": 0,
        "crop_bottom": 0,
        "scale_filter": "disable",
        "blend_method": "default",
        "blend_type": blend,
        "private_settings": {},
    }
    if llenar:
        # La cámara llena el lienzo 1920×1080 (escala y recorta lo que sobre).
        it.update({"bounds_type": 3, "bounds": {"x": float(ANCHO), "y": float(ALTO)}, "bounds_crop": True})
    if ajustar:
        # Cabe completa en el lienzo sin recortar (las diapositivas 4:3 quedan
        # con franjas a los lados).
        it.update({"bounds_type": 2, "bounds": {"x": float(ANCHO), "y": float(ALTO)}, "bounds_align": 0})
    if caja:
        # Recuadro fijo (x, y, ancho, alto). Con «ajustar» cabe entera y
        # centrada (diapositivas); si no, llena la caja y recorta (cámara).
        x, y, w, h = caja
        it.update(
            {
                "pos": {"x": float(x), "y": float(y)},
                "bounds_type": 2 if ajustar else 3,
                "bounds": {"x": float(w), "y": float(h)},
                "bounds_align": 0,
                "bounds_crop": not ajustar,
            }
        )
    return it


def escena(nombre, capas, blends=None, cajas=None):
    """capas: lista de fuentes, de abajo hacia arriba.
    blends: dict opcional {nombre_fuente: blend_type} para fuentes con blend especial.
    cajas: dict opcional {nombre_fuente: (x, y, ancho, alto)} para fuentes en un recuadro.
    """
    blends = blends or {}
    cajas = cajas or {}
    items = [
        item(
            src,
            i + 1,
            llenar=(src is camara and src["name"] not in cajas),
            blend=blends.get(src["name"], "normal"),
            ajustar=(src is powerpoint or src["id"] == "image_source"),
            caja=cajas.get(src["name"]),
        )
        for i, src in enumerate(capas)
    ]
    return fuente(nombre, "scene", {"id_counter": len(items), "custom_size": False, "items": items})


g = graficos
escenas = [
    escena("0 · Espera", [g["espera"]]),
    escena("★ Acción de Gracias", [accion_de_gracias]),
    escena("1 · Comenzamos pronto", [g["comenzamos"]]),
    escena("2 · Alabanza", [camara, g["logo"]]),
    escena("2b · Alabanza con letras", [camara, g["letras"], g["logo"]]),
    # Prueba: cámara en el marco dorado y la estrofa del panel «Canciones» abajo.
    escena("2c · Alabanza con marco", [camara, g["alabanza"]], cajas={camara["name"]: CAMARA_PREDICACION}),
    # La cámara en el hueco del marco, debajo del gráfico (que ya trae el logo).
    escena("3 · Predicación", [camara, g["predicador"]], cajas={camara["name"]: CAMARA_PREDICACION}),
    # Mismo marco de cámara que la predicación, con la tarjeta del versículo.
    escena("4 · Lectura (versículo)", [camara, g["versiculo"]], cajas={camara["name"]: CAMARA_PREDICACION}),
    # PowerPoint y la cámara en sus huecos, debajo del gráfico que dibuja los
    # marcos dorados, el predicador, el versículo y las redes.
    escena(
        "3b · Diapositivas",
        [fondo_diapositivas, powerpoint, camara, g["diapositivas"]],
        cajas={camara["name"]: CAMARA_PIP, powerpoint["name"]: DIAPOSITIVAS},
    ),
    escena("5 · Anuncio del evento", [g["anuncio"]]),
    escena("6 · Oración", [camara, g["oracion"], g["logo"]]),
    escena("7 · Gracias por acompañarnos", [g["cierre"]]),
    escena("⚠ Volvemos en un momento", [g["respaldo"]]),
    # No va al aire: se proyecta a las pantallas del templo (clic derecho →
    # Proyector en pantalla completa).
    escena("🎵 Letras · templo", [g["letras_templo"]]),
    escena("📖 Versículo · templo", [g["versiculo_templo"]]),
]

coleccion = {
    "name": "Iglesia CEA",
    # Audio global (presente en todas las escenas): la consola por la entrada
    # «Mic/Aux»; el audio del PC queda silenciado para que no se cuelen
    # notificaciones durante el culto.
    "AuxAudioDevice1": fuente("Consola de sonido", "wasapi_input_capture", {"device_id": "default"}),
    "DesktopAudioDevice1": fuente(
        "Audio del PC", "wasapi_output_capture", {"device_id": "default"}, muted=True
    ),
    "current_scene": escenas[0]["name"],
    "current_program_scene": escenas[0]["name"],
    "scene_order": [{"name": e["name"]} for e in escenas],
    "sources": escenas + [camara, powerpoint, fondo_diapositivas, accion_de_gracias] + list(graficos.values()),
    "groups": [],
    "quick_transitions": [],
    "transitions": [],
    "saved_projectors": [],
    "current_transition": "Desvanecimiento",
    "transition_duration": 400,
    "preview_locked": False,
    "scaling_enabled": False,
    "scaling_level": 0,
    "scaling_off_x": 0.0,
    "scaling_off_y": 0.0,
    "modules": {},
    "resolution": {"x": ANCHO, "y": ALTO},
    "version": 2,
}

salida = Path(__file__).with_name(f"Iglesia_CEA_{DESTINO}.json")
salida.write_text(json.dumps(coleccion, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Colección generada: {salida}  (gráficos desde {BASE})")
