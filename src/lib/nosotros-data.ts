/**
 * Contenido de la página "Nosotros". Son placeholders: la iglesia debe
 * revisar y ajustar estos textos (marcados con TODO) a su realidad.
 * Si más adelante se desea gestionar desde el CMS, puede migrarse a Sanity.
 */

export const historia = [
  // TODO: la iglesia debe contar su historia real.
  "Iglesia CEA nació del deseo de un grupo de personas por vivir la fe en comunidad, con los brazos abiertos a quien quisiera acercarse.",
  "Desde entonces, hemos crecido como una familia diversa, unida por el amor de Dios y el compromiso de servir a nuestro entorno.",
];

export const vision = {
  // TODO: confirmar la visión oficial.
  titulo: "Nuestra visión",
  texto:
    "Ser una comunidad que refleja el amor de Cristo, donde cada persona encuentre un hogar, crezca en su fe y descubra su propósito.",
};

export const mision = {
  // TODO: confirmar la misión oficial.
  titulo: "Nuestra misión",
  texto:
    "Acercar a las personas a Dios y unas a otras, acompañándolas en su caminar de fe y sirviendo a nuestra ciudad con hechos concretos de amor.",
};

export interface Creencia {
  titulo: string;
  texto: string;
}

export const creencias: Creencia[] = [
  // TODO: adaptar a la declaración de fe de la iglesia.
  {
    titulo: "La Biblia",
    texto:
      "Creemos que la Biblia es la Palabra de Dios y nuestra guía para la vida y la fe.",
  },
  {
    titulo: "Dios",
    texto:
      "Creemos en un Dios bueno que se da a conocer y desea una relación cercana con cada persona.",
  },
  {
    titulo: "La gracia",
    texto:
      "Creemos que somos recibidos por gracia, no por mérito propio. Todos son bienvenidos.",
  },
  {
    titulo: "La comunidad",
    texto:
      "Creemos que la fe se vive mejor acompañados, cuidándonos y creciendo juntos.",
  },
];

export interface MiembroEquipo {
  nombre: string;
  rol: string;
}

export const equipoPastoral: MiembroEquipo[] = [
  // TODO: completar con el equipo real de la iglesia.
  { nombre: "Pastor/a por confirmar", rol: "Pastor/a principal" },
  { nombre: "Nombre por confirmar", rol: "Liderazgo de jóvenes" },
  { nombre: "Nombre por confirmar", rol: "Liderazgo de familias" },
];
