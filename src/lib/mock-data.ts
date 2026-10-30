import type {
  Anuncio,
  Evento,
  Album,
  Ministerio,
  ConfiguracionSitio,
  Predicacion,
} from "./types";

/**
 * DATOS DE EJEMPLO (placeholders).
 *
 * Se usan cuando NO hay un proyecto de Sanity configurado
 * (NEXT_PUBLIC_SANITY_PROJECT_ID vacío). La iglesia debe reemplazar
 * todos los valores marcados con "TODO" por información real desde /studio.
 * Los marcados "TODO VERIFICAR" se tomaron del Instagram público de la
 * iglesia (@iglesiacea) y deben confirmarse antes de publicar.
 *
 * Las fechas son fijas (no se calculan con `new Date()`) para ser
 * compatibles con el prerender de Next.js (cacheComponents).
 * Las imágenes provienen de Unsplash (ver next.config remotePatterns).
 */

// Imágenes de Unsplash con parámetros de recorte estables.
const img = (id: string, w = 1200, h = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const configuracionMock: ConfiguracionSitio = {
  nombre: "Iglesia CEA",
  // TODO: confirmar lema oficial de la iglesia.
  lema: "La Palabra que enciende tu vida",
  descripcion:
    "Somos el Centro Evangelístico en Avivamiento: una familia que adora, ora y lleva el evangelio a su ciudad. Aquí hay un lugar para ti.",
  // TODO VERIFICAR con la iglesia (Instagram público): barrio y ciudad.
  direccion: "Calle 42 #18D-108",
  horarios: [
    // TODO VERIFICAR con la iglesia (Instagram público).
    { dia: "Miércoles", hora: "7:00 p. m.", nombre: "Servicio de oración" },
    { dia: "Sábado", hora: "6:30 p. m.", nombre: "Actividad juvenil" },
    // Ningún culto requiere reserva (solo los campamentos y eventos especiales).
    { dia: "Domingo", hora: "8:30 a. m.", nombre: "Culto dominical" },
  ],
  // TODO VERIFICAR con la iglesia (Instagram público).
  telefono: "+57 300 207 1662",
  // TODO: correo real por confirmar.
  correo: "contacto@iglesiacea.example.com",
  redes: [
    { plataforma: "instagram", url: "https://www.instagram.com/iglesiacea/" },
    // TODO VERIFICAR con la iglesia.
    { plataforma: "whatsapp", url: "https://wa.me/573002071662" },
  ],
  // TODO: canal de YouTube por crear/confirmar para las transmisiones.
  enlaceTransmision: "https://www.instagram.com/iglesiacea/",
  enVivo: false,
  // TODO: reemplazar por el mapa real de Google Maps (modo "Insertar mapa").
  mapaEmbedUrl:
    "https://www.google.com/maps?q=Calle+42+%2318D-108&output=embed",
  heroImagen: {
    url: img("photo-1438232992991-995b7058bbb3", 2400, 1600),
    alt: "Congregación con las manos levantadas en adoración bajo una luz cálida",
    width: 2400,
    height: 1600,
  },
  versiculo: {
    // TODO: la iglesia puede elegir su versículo destacado.
    texto:
      "¿No es mi palabra como fuego, dice Jehová, y como martillo que quebranta la piedra?",
    referencia: "Jeremías 23:29",
  },
};

export const anunciosMock: Anuncio[] = [
  {
    _id: "a1",
    titulo: "Santa Cena: prepara tu corazón",
    slug: "santa-cena",
    resumen:
      "Este mes celebramos juntos la Santa Cena. Te invitamos a prepararte en oración durante la semana.",
    cuerpo: [
      "La Santa Cena es un tiempo para recordar el sacrificio de Jesús y renovar nuestro compromiso con Él como iglesia.",
      "Durante la semana tendremos tiempos de oración para prepararnos juntos. ¡Te esperamos!",
    ],
    imagen: {
      url: img("photo-1445445290350-18a3b86e0b5a"),
      alt: "Biblia abierta sobre una mesa junto a una taza",
    },
    // TODO: fecha real por confirmar.
    fechaPublicacion: "2025-09-01T09:00:00.000Z",
    destacado: true,
  },
  {
    _id: "a2",
    titulo: "Entrada libre: te esperamos cada domingo",
    slug: "te-esperamos-cada-domingo",
    resumen:
      "Nuestros cultos son abiertos a todos y no necesitas reservar. Ven con tu familia y tus amigos.",
    cuerpo: [
      "Cada domingo a las 8:30 a. m. nos reunimos para adorar, orar y escuchar la Palabra. No necesitas reservar ni prepararte de ninguna forma especial.",
      "Si es tu primera vez, escríbenos por WhatsApp y alguien del equipo te recibirá en la puerta.",
    ],
    imagen: {
      url: img("photo-1524368535928-5b5e00ddc76b"),
      alt: "Escenario iluminado con la congregación levantando las manos",
    },
    fechaPublicacion: "2025-08-20T09:00:00.000Z",
    destacado: true,
  },
  {
    _id: "a3",
    titulo: "Bienvenida a nuevas familias",
    slug: "bienvenida-nuevas-familias",
    resumen:
      "Si es tu primera vez con nosotros, queremos conocerte. Pasa por el punto de bienvenida.",
    cuerpo: [
      "Sabemos que llegar a un lugar nuevo puede dar un poco de vértigo. Por eso tenemos un equipo dedicado a acompañarte.",
      "Acércate al punto de bienvenida a la entrada; estaremos encantados de responder tus preguntas.",
    ],
    imagen: {
      url: img("photo-1515168833906-d2a3b82b302a"),
      alt: "Grupo de personas reunidas escuchando atentamente en un encuentro",
    },
    fechaPublicacion: "2025-08-05T09:00:00.000Z",
    destacado: false,
  },
];

export const eventosMock: Evento[] = [
  {
    _id: "e0",
    titulo: "Campamento Enraizados",
    slug: "campamento-enraizados",
    descripcion: [
      "Días para apartarnos, crecer en la Palabra y echar raíces profundas en Cristo. Alabanza, enseñanza, fogatas y comunión en un solo lugar.",
      "«Arraigados y sobreedificados en él, y confirmados en la fe» (Colosenses 2:7). Reserva tu cupo e invita a tu familia y amigos.",
    ],
    // TODO: confirmar hora de salida, fecha de cierre y lugar del campamento.
    inicio: "2027-01-07T13:00:00.000Z",
    lugar: "Lugar por confirmar",
    imagen: {
      // TODO: reemplazar por el flyer oficial del campamento desde /studio.
      url: img("photo-1496080174650-637e3f22fa03", 2000, 1300),
      alt: "Carpa iluminada en medio de un bosque de noche",
    },
    enlaceInscripcion: "https://wa.me/573002071662",
    cuentaRegresiva: true,
  },
  {
    _id: "e1",
    titulo: "Encuentro de jóvenes",
    slug: "encuentro-de-jovenes",
    descripcion: [
      "Una noche de música, palabra y amistad pensada para los jóvenes de la iglesia y sus invitados.",
      "Habrá espacio para conocer gente nueva, compartir y crecer juntos en la fe.",
    ],
    inicio: "2026-11-14T23:30:00.000Z",
    fin: "2026-11-15T02:00:00.000Z",
    // TODO: lugar real por confirmar.
    lugar: "Templo principal, Iglesia CEA",
    imagen: {
      url: img("photo-1501386761578-eac5c94b800a"),
      alt: "Jóvenes celebrando con alegría y las manos en alto",
    },
    enlaceInscripcion: "https://wa.me/573002071662",
  },
  {
    _id: "e2",
    titulo: "Jornada de evangelismo",
    slug: "jornada-de-evangelismo",
    descripcion: [
      "Salimos juntos a compartir el evangelio y servir a nuestro barrio.",
      "Trae ropa cómoda y un corazón dispuesto. La cita es en la entrada principal.",
    ],
    inicio: "2026-12-06T14:00:00.000Z",
    fin: "2026-12-06T18:00:00.000Z",
    lugar: "Punto de encuentro: entrada principal",
    imagen: {
      url: img("photo-1504052434569-70ad5836ab65"),
      alt: "Persona sosteniendo una Biblia abierta",
    },
  },
  {
    _id: "e3",
    titulo: "Noche de avivamiento",
    slug: "noche-de-avivamiento",
    descripcion: [
      "Una noche abierta a toda la ciudad para adorar juntos con música en vivo y oración.",
      "Entrada libre. Invita a tu familia y amigos.",
    ],
    inicio: "2026-12-20T00:00:00.000Z",
    fin: "2026-12-20T03:00:00.000Z",
    lugar: "Templo principal, Iglesia CEA",
    imagen: {
      url: img("photo-1524368535928-5b5e00ddc76b"),
      alt: "Escenario iluminado con la congregación levantando las manos",
    },
    enlaceInscripcion: "https://wa.me/573002071662",
  },
  {
    _id: "e4",
    titulo: "Retiro de familias (edición anterior)",
    slug: "retiro-de-familias",
    descripcion: [
      "Un fin de semana para desconectar de la rutina y reconectar como familia y como iglesia.",
      "Gracias a todos los que participaron en esta edición.",
    ],
    inicio: "2025-05-17T13:00:00.000Z",
    fin: "2025-05-18T22:00:00.000Z",
    lugar: "Casa de retiros (por confirmar)",
    imagen: {
      url: img("photo-1529333166437-7750a6dd5a70"),
      alt: "Personas celebrando con los brazos en alto al atardecer",
    },
  },
];

export const albumesMock: Album[] = [
  {
    _id: "g1",
    titulo: "Noche de alabanza",
    slug: "noche-de-alabanza",
    fecha: "2025-07-13T00:00:00.000Z",
    portada: {
      url: img("photo-1544427920-c49ccfb85579"),
      alt: "Escenario con haces de luz durante una noche de alabanza",
    },
    fotos: [
      {
        url: img("photo-1544427920-c49ccfb85579"),
        alt: "Escenario con haces de luz durante una noche de alabanza",
      },
      {
        url: img("photo-1549213783-8284d0336c4f"),
        alt: "Músicos tocando guitarra y bajo durante la alabanza",
      },
      {
        url: img("photo-1524368535928-5b5e00ddc76b"),
        alt: "Congregación levantando las manos durante la adoración",
      },
      {
        url: img("photo-1511671782779-c97d3d27a1d4"),
        alt: "Micrófono en primer plano con luces de escenario desenfocadas",
      },
    ],
  },
  {
    _id: "g2",
    titulo: "Domingo en familia",
    slug: "domingo-en-familia",
    fecha: "2025-06-21T00:00:00.000Z",
    portada: {
      url: img("photo-1515168833906-d2a3b82b302a"),
      alt: "Grupo de personas reunidas escuchando atentamente",
    },
    fotos: [
      {
        url: img("photo-1515168833906-d2a3b82b302a"),
        alt: "Grupo de personas reunidas escuchando atentamente",
      },
      {
        url: img("photo-1529070538774-1843cb3265df"),
        alt: "Personas tomando apuntes durante la enseñanza",
      },
      {
        url: img("photo-1503454537195-1dcabb73ffb9"),
        alt: "Niña sonriente con la cara pintada en una actividad infantil",
      },
      {
        url: img("photo-1489710437720-ebb67ec84dd2"),
        alt: "Niño corriendo feliz bajo el agua en un día soleado",
      },
    ],
  },
  {
    _id: "g3",
    titulo: "Noche de oración",
    slug: "noche-de-oracion",
    fecha: "2025-05-28T00:00:00.000Z",
    portada: {
      url: img("photo-1478147427282-58a87a120781"),
      alt: "Manos levantadas en oración bajo un haz de luz",
    },
    fotos: [
      {
        url: img("photo-1478147427282-58a87a120781"),
        alt: "Manos levantadas en oración bajo un haz de luz",
      },
      {
        url: img("photo-1504052434569-70ad5836ab65"),
        alt: "Persona leyendo la Biblia abierta entre sus manos",
      },
      {
        url: img("photo-1529333166437-7750a6dd5a70"),
        alt: "Jóvenes celebrando con los brazos en alto al atardecer",
      },
    ],
  },
];

export const ministeriosMock: Ministerio[] = [
  // Ministerios destacados en el Instagram de la iglesia.
  // TODO: descripciones y líderes por confirmar con la iglesia.
  {
    _id: "m1",
    nombre: "Evangelismo",
    slug: "evangelismo",
    descripcion:
      "Llevamos las buenas noticias a las calles, a los hogares y a cada persona que necesita esperanza.",
    imagen: {
      url: img("photo-1504052434569-70ad5836ab65", 900, 1200),
      alt: "Persona sosteniendo una Biblia abierta",
    },
    lider: "Líder por confirmar",
  },
  {
    _id: "m2",
    nombre: "Niños",
    slug: "ninos",
    descripcion:
      "Los más pequeños descubren el amor de Dios con juegos, historias bíblicas y mucho cariño.",
    imagen: {
      url: img("photo-1503454537195-1dcabb73ffb9", 900, 1200),
      alt: "Niña sonriente con la cara pintada en una actividad",
    },
    lider: "Líder por confirmar",
  },
  {
    _id: "m3",
    nombre: "Cultos",
    slug: "cultos",
    descripcion:
      "Nos reunimos a adorar, orar y escuchar la Palabra con un corazón encendido por el avivamiento.",
    imagen: {
      url: img("photo-1478147427282-58a87a120781", 900, 1200),
      alt: "Manos levantadas en adoración bajo un haz de luz",
    },
    lider: "Líder por confirmar",
  },
  {
    _id: "m4",
    nombre: "Artes",
    slug: "artes",
    descripcion:
      "Música, danza y creatividad al servicio de Dios. Si tienes un talento, aquí tiene propósito.",
    imagen: {
      url: img("photo-1549213783-8284d0336c4f", 900, 1200),
      alt: "Músicos tocando guitarra y bajo durante la alabanza",
    },
    lider: "Líder por confirmar",
  },
];

// Sin predicaciones de ejemplo: no se inventan videos. La sección muestra
// un estado vacío hasta que la iglesia publique la primera desde /studio.
export const predicacionesMock: Predicacion[] = [];
