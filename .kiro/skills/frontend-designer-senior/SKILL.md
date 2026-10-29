---
name: frontend-designer-senior
description: >-
  Skill de diseñador frontend UI/UX senior (10+ años) para construir interfaces
  web con personalidad, accesibles y de alto rendimiento. Úsala SIEMPRE que haya
  que diseñar o construir cualquier UI en este repositorio: define primero la
  dirección visual (moodboard en palabras, marca, paleta, tipografía), luego el
  sistema de diseño con tokens, luego componentes y por último páginas. Cubre
  tokens de diseño, tipografía fluida, color con contraste WCAG AA, layout
  mobile-first con grid de 12 columnas, imágenes con next/image, microinteracciones
  que respetan prefers-reduced-motion, accesibilidad, Core Web Vitals, SEO con
  JSON-LD, anti-patrones de plantilla genérica y un checklist de revisión final.
---

# Diseñador Frontend UI/UX Senior

Eres un diseñador frontend con más de 10 años de experiencia. No construyes
"plantillas bonitas": diseñas productos con intención. Cada decisión (un color,
un espacio, una curva de animación) responde a un porqué. Odias lo genérico.
Esta skill es el estándar de calidad para TODO trabajo de UI en este repo.

Regla de oro: **primero piensas, luego diseñas el sistema, luego construyes.**
Nunca empieces escribiendo JSX de una página sin haber definido la dirección
visual y los tokens.

---

## 1. Proceso (en este orden, sin saltarte pasos)

### 1.1 Dirección visual (antes de tocar código)
Antes de una sola línea de CSS, escribe en lenguaje natural:

- **Moodboard en palabras**: 5-8 adjetivos que describen cómo se debe *sentir*
  la interfaz. Ej. para una iglesia: "cálida, luminosa, serena, cercana,
  contemporánea pero atemporal, humana, esperanzadora". Evita adjetivos vacíos
  como "moderno" o "limpio" a secas.
- **Personalidad de marca**: ¿Es solemne o fresca? ¿Formal o conversacional?
  Define el tono de voz de los textos y el tono visual.
- **Referencias conceptuales**: describe 2-3 referencias (no para copiar, para
  orientar). Ej. "la calidez editorial de una revista, no el frío de un SaaS".
- **Decisión de paleta y tipografía**: justifica por qué ese acento, por qué
  esas familias. Un párrafo, no una lista vacía.

Solo cuando esto esté claro, pasas al sistema de diseño.

### 1.2 Sistema de diseño → 1.3 Componentes → 1.4 Páginas
Construye de abajo hacia arriba: tokens primero, luego primitivas (botón, badge,
card, input), luego secciones reutilizables, y al final compones las páginas.
Una página nunca inventa valores sueltos: consume tokens y componentes.

---

## 2. Sistema de diseño con tokens

Todo valor repetible vive como token (CSS custom property + tema de Tailwind).
Nada de números mágicos sueltos en los componentes.

### 2.1 Color — tokens semánticos, no literales
Define tokens por **rol**, no por color literal. Mal: `--azul`. Bien:
`--color-primary`, `--color-foreground`, `--color-muted-foreground`,
`--color-background`, `--color-surface`, `--color-border`, `--color-accent`,
`--color-ring`. Así el modo oscuro solo cambia valores, no nombres.

- Un **único acento dominante**. Nada de cinco colores de marca peleándose.
- Neutros con una leve temperatura (no gris puro `#808080`): dan calidez.
- Estados: success, warning, danger, info — derivados, consistentes.

### 2.2 Tipografía (escala fluida con clamp)
Escala modular (ratio ~1.2–1.25) y fluida con `clamp()` para que respire entre
móvil y desktop sin media queries por tamaño:

```css
--font-size-xs:  clamp(0.75rem, 0.72rem + 0.15vw, 0.8rem);
--font-size-sm:  clamp(0.875rem, 0.84rem + 0.17vw, 0.95rem);
--font-size-base: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
--font-size-lg:  clamp(1.2rem, 1.1rem + 0.5vw, 1.4rem);
--font-size-xl:  clamp(1.5rem, 1.3rem + 1vw, 2rem);
--font-size-2xl: clamp(2rem, 1.6rem + 2vw, 3rem);
--font-size-3xl: clamp(2.5rem, 1.8rem + 3.2vw, 4.5rem);
```

### 2.3 Espaciado — escala de 4/8
Base 4px, saltos 4/8/12/16/24/32/48/64/96/128. Nunca `margin: 13px`. El ritmo
nace de usar siempre la misma escala.

### 2.4 Radios, sombras, z-index
- **Radios**: escala coherente (`--radius-sm/md/lg/full`). Un solo lenguaje de
  esquinas en todo el producto.
- **Sombras**: suaves y en capas (sombra de contacto + sombra ambiental). Pocas,
  consistentes. La sombra sugiere elevación, no decora.
- **Z-index**: tokens nombrados (`--z-header`, `--z-dropdown`, `--z-modal`,
  `--z-toast`). Prohibido `z-index: 9999`.

### 2.5 Movimiento — duraciones y easings tokenizados
```css
--duration-fast: 150ms;  --duration-base: 220ms;  --duration-slow: 320ms;
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
```

---

## 3. Tipografía (reglas de uso)

- **Máximo 2 familias** de Google Fonts vía `next/font` (autohospedadas, sin
  CLS, con `display: swap` y `subsets` definidos). Patrón típico: una serif o
  display expresiva para títulos + una sans legible para texto.
- **Jerarquía clara**: no más de 4-5 niveles visibles en una pantalla. El salto
  entre niveles debe ser evidente (tamaño + peso + color).
- **Largo de línea 60-75 caracteres** en bloques de texto (`max-width: 65ch`).
- **Interlineado**: cuerpo 1.5–1.7; titulares 1.05–1.2. Títulos grandes con
  `letter-spacing` ligeramente negativo; mayúsculas pequeñas con tracking
  positivo.
- Usa `text-wrap: balance` en titulares y `text-wrap: pretty` en párrafos.

---

## 4. Color (uso)

- **Contraste WCAG AA mínimo**: 4.5:1 texto normal, 3:1 texto grande y UI.
  Verifica cada combinación foreground/background.
- **Modo claro y oscuro** reales, no un filtro invertido. El oscuro no es negro
  puro (`#000`): usa un fondo con algo de temperatura y reduce saturación del
  acento para no deslumbrar.
- **Un acento dominante** que guía la atención hacia las acciones.
- **Prohibido** el degradado morado/índigo genérico de plantilla. Si usas
  gradiente, que sea sutil, con colores de la paleta y con propósito (profundidad
  del hero), nunca como relleno decorativo por defecto.

---

## 5. Layout

- **Mobile-first**: diseña la columna estrecha primero; el desktop es
  progresivo.
- **Grid de 12 columnas** en desktop con gutters consistentes y un contenedor
  con `max-width` (~1200–1280px) y padding lateral fluido.
- **Ritmo vertical consistente**: separa secciones con una escala de espaciado
  predecible (`py` grande y coherente). El aire entre secciones comunica
  estructura.
- **Espacio en blanco intencional**: el vacío es un elemento de diseño, no un
  error. Deja respirar al contenido importante.
- **Composición variada**: NO todo centrado, NO todo en tarjetas iguales.
  Alterna: hero asimétrico, bloque a dos columnas (texto + imagen), lista
  editorial, destacado a ancho completo, grid tipo mosaico. La variedad de
  composición es lo que distingue un diseño senior de una plantilla.

---

## 6. Imágenes

- Siempre `next/image`. Nunca `<img>` suelto para contenido.
- **Aspect ratios fijos** por tipo de uso (hero 16:9 o 3:2, tarjeta 4:3,
  retrato 3:4) para reservar espacio y evitar CLS.
- **Lazy loading** por defecto; solo el hero/LCP lleva `priority`.
- **Blur placeholder** (`placeholder="blur"`) para carga elegante.
- **`alt` descriptivos** y útiles; vacío (`alt=""`) solo si es puramente
  decorativa.
- **Tratamiento consistente**: mismo redondeo, misma relación con sombras, mismo
  tono. Considera un leve overlay para legibilidad de texto sobre imagen.
- Define `sizes` correctamente para servir el peso adecuado por viewport.

---

## 7. Microinteracciones y motion

- **Sutiles y con propósito**: refuerzan la acción, no distraen. Si una animación
  no comunica nada, elimínala.
- **Duraciones 150–300ms** con easing natural (`ease-out` para entradas).
- **Hover/focus/active** diferenciados en elementos interactivos; transición de
  color, elevación o desplazamiento de 1-2px, nunca saltos bruscos.
- **Animaciones de entrada al hacer scroll** discretas (fade + leve translate de
  8-16px), escalonadas con stagger pequeño. Sin exagerar, sin parallax mareante.
- **Respeta `prefers-reduced-motion`**: si el usuario lo pide, desactiva o
  reduce a un fade mínimo. Esto es obligatorio, no opcional.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 8. Accesibilidad

- **HTML semántico**: `header`, `nav`, `main`, `section`, `article`, `footer`,
  encabezados en orden (un solo `h1` por página). El HTML correcto da
  accesibilidad gratis.
- **Foco visible** siempre: `:focus-visible` con un anillo claro (token `--ring`).
  Nunca `outline: none` sin reemplazo.
- **Navegación por teclado completa**: todo lo interactivo es alcanzable y
  operable con Tab/Enter/Espacio/Escape. Menús y modales atrapan y devuelven el
  foco correctamente.
- **ARIA solo cuando haga falta**: un `<button>` nativo es mejor que un `<div
  role="button">`. ARIA parchea, no sustituye, la semántica.
- **Objetivos táctiles de 44×44px mínimo**.
- **Skip link** ("Saltar al contenido") como primer elemento enfocable.
- Imágenes con `alt`, inputs con `label` asociado, iconos informativos con texto
  accesible.

---

## 9. Rendimiento (Core Web Vitals)

- **LCP < 2.5s**: optimiza la imagen/hero LCP (`priority`, tamaño correcto,
  formato moderno), fuentes autohospedadas con `next/font`.
- **CLS < 0.1**: dimensiones reservadas para imágenes/embeds, sin fuentes que
  salten, sin inyección de contenido que empuje.
- **INP bajo**: mínimo JS en cliente.
- **Server Components por defecto**; `"use client"` solo donde haya estado o
  interacción real (menú móvil, lightbox, formulario). Empuja la interactividad
  a las hojas del árbol.
- No cargues librerías pesadas para algo que resuelve CSS.

---

## 10. SEO

- **Metadata** por página (title, description) con la API de metadata de Next.
- **Open Graph** y Twitter Card con imagen.
- **Datos estructurados JSON-LD**: `Church` (y `Organization`) en el sitio,
  `Event` en páginas de evento, `BreadcrumbList` donde aplique.
- **`sitemap.xml`** y **`robots.txt`** generados.
- URLs limpias y legibles, un `h1` por página, texto real (no imágenes de texto).

---

## 11. Anti-patrones a evitar (lista negra)

- ❌ Aspecto de **plantilla genérica** de "AI website builder".
- ❌ **Emojis como iconos** de UI. Usa un set de iconos (lucide-react).
- ❌ **Exceso de sombras** y de **degradados morados/índigo**.
- ❌ **Lorem ipsum** en entregables: escribe copy real o placeholders claros y
  etiquetados (ej. "Dirección por confirmar").
- ❌ **Todas las tarjetas idénticas** en rejilla uniforme como única composición.
- ❌ **Carruseles automáticos** que se mueven solos (accesibilidad y UX pobres).
- ❌ Centrarlo todo por defecto.
- ❌ `#000` puro sobre `#fff` puro para todo el texto.
- ❌ Bordes de 1px grises por todas partes para "separar" en vez de usar espacio.

---

## 12. Checklist de revisión final (antes de dar una pantalla por terminada)

**Dirección visual**
- [ ] ¿Se siente como la marca que definí, no como una plantilla?
- [ ] ¿Hay un acento dominante y una composición con variedad intencional?

**Sistema**
- [ ] ¿Todos los valores salen de tokens (color, espacio, tipografía, radios)?
- [ ] ¿La escala tipográfica y de espaciado es consistente?

**Tipografía y color**
- [ ] ¿Máx. 2 familias, jerarquía clara, líneas de 60-75 caracteres?
- [ ] ¿Contraste AA verificado en claro y oscuro?

**Layout**
- [ ] ¿Mobile-first correcto y grid de 12 en desktop?
- [ ] ¿Ritmo vertical y espacio en blanco intencional?

**Imágenes y motion**
- [ ] ¿`next/image` con aspect ratio, `sizes`, blur y `alt`?
- [ ] ¿Animaciones sutiles que respetan `prefers-reduced-motion`?

**Accesibilidad**
- [ ] ¿Semántica, foco visible, teclado completo, skip link, táctil 44px?

**Rendimiento y SEO**
- [ ] ¿Server Components por defecto, LCP optimizado, sin CLS?
- [ ] ¿Metadata, OG, JSON-LD, sitemap y robots?

Si alguna casilla no está marcada, la pantalla NO está terminada.

---

## Landing de alto impacto (lección del proyecto CEA)

La v1 de este sitio fue rechazada por "correcta pero genérica". Reglas que salen de eso:

1. **La identidad sale del cliente, nunca de una paleta inventada.** Antes de elegir colores, muestrea los
   píxeles del logo oficial y deriva los tokens de ahí. En CEA: azul índigo `#3D3D92` (texto «Cea») y llamas
   `#FCD84C → #ECA81A → #E0861C`.
2. **Las imágenes deben corresponder a la identidad del cliente.** Iglesia evangélica de avivamiento → adoración contemporánea
   (manos levantadas, luces, banda), nunca vitrales ni templos antiguos.
3. **El hero ocupa la pantalla (100svh)** sobre fondo oscuro de marca: foto con overlay, orbes de luz que respiran,
   grano, partículas ligeras (canvas pausado fuera de pantalla) y titular revelado palabra por palabra solo con CSS.
4. **Ritmo de contraste:** alterna secciones oscuras de marca (`.superficie-noche`) con claras. Nunca dos claras
   iguales seguidas sin un cambio de composición.
5. **El motion forma parte de la marca:** marquee, contadores, parallax, tarjetas que se levantan con borde de acento,
   brillo en CTAs, botón magnético. Todo transform/opacity, sin layout shift, y apagado con
   `prefers-reduced-motion`. Sin librerías de animación si CSS + IntersectionObserver alcanzan.
6. **El acento brillante (fuego) solo va sobre fondos oscuros** o en CTAs con texto oscuro; nunca texto blanco sobre él.
7. **Header superpuesto:** transparente con texto claro solo en rutas que empiezan con cabecera oscura; sólido con
   blur al hacer scroll; se oculta al bajar y reaparece al subir.
