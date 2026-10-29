# Iglesia CEA — Sitio web

Landing page informativa para la **Iglesia CEA**: horarios de culto, eventos,
anuncios, galería, ministerios e información de contacto. Construida con
**Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4** y **Sanity** como
gestor de contenido (CMS), con el Studio embebido en `/studio`.

El sitio **funciona sin credenciales**: si no hay un proyecto de Sanity
configurado, usa datos de ejemplo locales para que puedas verlo de inmediato.

Instagram de la iglesia: [@iglesiacea](https://instagram.com/iglesiacea)

---

## Requisitos

- Node.js 20 o superior
- npm (incluido con Node)

---

## 1. Correr el proyecto en local

```bash
# Instalar dependencias
npm install

# Levantar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

Sin configurar nada más, el sitio mostrará **contenido de ejemplo**
(los datos están en `src/lib/mock-data.ts`, con marcas `TODO` en todo lo que
la iglesia debe completar: dirección, teléfono, nombres, horarios, etc.).

Comandos útiles:

```bash
npm run dev     # desarrollo
npm run build   # compilación de producción
npm run start   # servir la compilación de producción
npm run lint    # análisis de ESLint
```

---

## 2. Crear el proyecto de Sanity y conectar las variables

El contenido real se gestiona con [Sanity](https://www.sanity.io). Pasos:

1. Crea una cuenta y un proyecto gratuito en
   [sanity.io/get-started](https://www.sanity.io/get-started).
2. Anota el **Project ID** y el **dataset** (normalmente `production`).
3. Copia la plantilla de variables de entorno:

   ```bash
   cp .env.example .env.local
   ```

4. Edita `.env.local` con tus datos:

   ```bash
   NEXT_PUBLIC_SANITY_PROJECT_ID=tu_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2024-10-01
   # Token de SOLO lectura (opcional, para contenido en borrador/privado).
   # Nunca subas tu token real al repositorio.
   SANITY_API_READ_TOKEN=TU_TOKEN_AQUI
   ```

5. En el panel de Sanity (sanity.io), dentro de tu proyecto, añade
   `http://localhost:3000` y la URL de producción a **CORS origins**
   (API → CORS origins), marcando *Allow credentials*.
6. Reinicia el servidor (`npm run dev`). A partir de ese momento el sitio leerá
   el contenido desde Sanity; si una colección está vacía, seguirá mostrando los
   datos de ejemplo como respaldo.

> **Seguridad:** `.env.local` está en `.gitignore` y nunca debe subirse.
> Solo se versiona `.env.example` (sin valores secretos).

---

## 3. Cómo publica contenido el equipo de la iglesia (`/studio`)

El **Sanity Studio** está embebido en la ruta `/studio` del propio sitio.

- Con el proyecto de Sanity configurado, entra a
  [http://localhost:3000/studio](http://localhost:3000/studio) (o
  `https://TU-DOMINIO/studio` en producción) e inicia sesión con la cuenta de
  Sanity.
- Si todavía no hay proyecto configurado, `/studio` muestra una pantalla con las
  instrucciones para activarlo.

Desde el Studio, el equipo puede crear y editar, **sin tocar código**:

| Tipo de contenido           | Para qué sirve                                             |
| --------------------------- | ---------------------------------------------------------- |
| **Configuración del sitio** | Nombre, lema, dirección, horarios, teléfono, correo, redes, enlace de transmisión, mapa, imagen principal y versículo. Es un documento único (singleton). |
| **Anuncios**                | Avisos y novedades (con opción de marcarlos como destacados). |
| **Eventos**                 | Actividades con fecha/hora, lugar, imagen y enlace de inscripción. |
| **Galería**                 | Álbumes de fotos con texto alternativo por imagen.         |
| **Ministerios**             | Áreas de servicio con descripción, imagen y responsable.   |

Los cambios publicados aparecen en el sitio automáticamente.

### Modelo de contenido

Los esquemas están en `src/sanity/schemas/`. La capa de datos
(`src/lib/data.ts`) consulta Sanity y, si no hay proyecto o no hay documentos,
recurre a `src/lib/mock-data.ts`.

---

## 4. Desplegar en Vercel

1. Sube el repositorio a GitHub (o GitLab/Bitbucket).
2. En [vercel.com](https://vercel.com), crea un nuevo proyecto e importa el
   repositorio. Vercel detectará Next.js automáticamente.
3. En **Settings → Environment Variables**, añade las mismas variables de
   `.env.local`:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - `NEXT_PUBLIC_SANITY_API_VERSION`
   - `SANITY_API_READ_TOKEN` (opcional)
4. Despliega. El sitio quedará disponible en la URL de Vercel.
5. Añade el dominio de producción a los **CORS origins** del proyecto de Sanity.
6. Actualiza `url` en `src/lib/site-config.ts` con el dominio real (se usa para
   el `sitemap.xml`, `robots.txt` y las etiquetas Open Graph / JSON-LD).

> El Studio (`/studio`) también queda disponible en producción para que el
> equipo publique contenido desde cualquier lugar.

---

## Estructura del proyecto

```
src/
├─ app/
│  ├─ (sitio)/            # Sitio público (header + footer compartidos)
│  │  ├─ page.tsx         # Inicio
│  │  ├─ eventos/         # Listado + detalle (.ics)
│  │  ├─ anuncios/        # Listado + detalle
│  │  ├─ galeria/         # Álbumes + lightbox accesible
│  │  ├─ nosotros/        # Historia, visión, misión, creencias, equipo
│  │  ├─ contacto/        # Datos, mapa y formulario (mailto/WhatsApp)
│  │  └─ not-found.tsx    # Página 404
│  ├─ studio/             # Sanity Studio embebido (/studio)
│  ├─ sitemap.ts          # sitemap.xml
│  ├─ robots.ts           # robots.txt
│  ├─ layout.tsx          # Layout raíz (fuentes, metadata, tema)
│  └─ globals.css         # Sistema de diseño (tokens)
├─ components/            # Header, Footer, cards, UI, lightbox, etc.
├─ lib/                   # Tipos, datos, utilidades, configuración
└─ sanity/                # Cliente, esquemas y helpers de Sanity
```

La guía de diseño que rige toda la interfaz está en
`.kiro/skills/frontend-designer-senior/SKILL.md`.

---

## Accesibilidad y rendimiento

- HTML semántico, foco visible, navegación por teclado y *skip link*.
- Modo claro/oscuro con conmutador y sin parpadeo al cargar.
- Imágenes optimizadas con `next/image` (relaciones de aspecto fijas).
- Animaciones sutiles que respetan `prefers-reduced-motion`.
- Metadata, Open Graph, datos estructurados JSON-LD, `sitemap.xml` y
  `robots.txt`.

---

## Notas

- Las imágenes de ejemplo provienen de [Unsplash](https://unsplash.com) y están
  habilitadas en `next.config.ts`.
- Todo el contenido de ejemplo usa **placeholders evidentes** (p. ej.
  «Dirección por confirmar», «Pastor/a por confirmar»). Busca los comentarios
  `TODO` en `src/lib/mock-data.ts` y `src/lib/nosotros-data.ts`.
