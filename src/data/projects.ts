export type ProjectCase = {
  id: string;
  name: string;
  type: string;
  summary: string;
  objective: string;
  stack: string;
  scope: string;
  repository: string;
  demo?: string;
  image?: string;
  imageAlt?: string;
  note?: string;
  status?: string;
};

/** Documented personal projects; every field is backed by the repository evidence. */
export const projectCases: ProjectCase[] = [
  {
    id: 'fake-gundam-wiki-api',
    name: 'FakeGundamWikiAPI',
    type: 'Backend / API REST',
    summary: 'Una API REST didáctica con datos ficticios de Gundam para practicar el consumo de APIs y realizar pruebas en un entorno simulado.',
    objective: 'Aprender consumo de APIs sobre un dominio concreto.',
    stack: '.NET 10',
    scope: 'Proyecto educativo con enlace público; no se atribuyen cifras de uso ni disponibilidad garantizada.',
    repository: 'https://github.com/dcaceresc/FakeGundamWikiAPI',
    demo: 'https://fakegundamwikiapi.onrender.com/',
    image: '/projects/FakeGundamWikiAPI.png',
    imageAlt: 'FakeGundamWikiAPI',
  },
  {
    id: 'sqlterm',
    name: 'SQLTerm',
    type: 'Herramienta / Terminal',
    summary: 'Consultar bases de datos desde un cliente SQL de terminal para SQL Server, MySQL y PostgreSQL.',
    objective: 'Trabajar con distintos motores de bases de datos sin salir de la terminal.',
    stack: 'Go; SQL Server, MySQL y PostgreSQL',
    scope: 'Cliente de terminal, no una interfaz web.',
    repository: 'https://github.com/dcaceresc/sqlterm',
    image: '/projects/SqlTerm.png',
    imageAlt: 'SQLTerm',
  },
  {
    id: 'sppb-exam',
    name: 'SPPB Exam',
    type: 'Aplicación / Evaluación física',
    summary: 'Ofrecer soporte móvil para la evaluación de equilibrio, velocidad de marcha y levantarse de una silla mediante la batería SPPB.',
    objective: 'Apoyar el registro de las pruebas de la batería SPPB.',
    stack: 'Angular, Ionic y Capacitor',
    scope: 'No se atribuyen certificaciones sanitarias ni distribución en tiendas de aplicaciones.',
    repository: 'https://github.com/dcaceresc/SPPB-Exam',
  },
  {
    id: 'pulso',
    name: 'Pulso',
    type: 'Integración / Música',
    summary: 'Reproducir música de Spotify desde la terminal. Requiere una cuenta Spotify Premium.',
    objective: 'Integrar Soloist y Spotify Web API en una herramienta de terminal.',
    stack: 'Go, Soloist y Spotify Web API',
    scope: 'Requiere Spotify Premium; depende de las plataformas que Spotify distribuye.',
    repository: 'https://github.com/dcaceresc/pulso',
    image: '/projects/Pulso.png',
    imageAlt: 'Pulso',
  },
];

/** Work in progress; summaries describe intent, not finished features. */
export const developmentCases: ProjectCase[] = [
  {
    id: 'busca-tu-hobby',
    name: 'BuscaTuHobby',
    type: 'En desarrollo',
    status: 'En desarrollo',
    summary: 'Crear una aplicación para buscar y comparar precios de Gunplas y maquetas.',
    objective: 'Comparar precios de Gunplas y maquetas entre tiendas.',
    stack: '.NET 10 y Angular',
    scope: 'Trabajo en curso, sin demo pública enlazada.',
    repository: 'https://github.com/dcaceresc/BuscaTuHobby',
    image: '/projects/under-construction.png',
    imageAlt: 'BuscaTuHobby: proyecto en desarrollo',
  },
  {
    id: 'deckhub',
    name: 'DeckHub',
    type: 'En desarrollo',
    status: 'En desarrollo',
    summary: 'Crear una plataforma para construir, organizar y compartir mazos de juegos de cartas coleccionables (TCG).',
    objective: 'Organizar y compartir mazos de TCG.',
    stack: 'Laravel',
    scope: 'Trabajo en curso, sin demo pública enlazada.',
    repository: 'https://github.com/dcaceresc/deckHub',
    image: '/projects/under-construction.png',
    imageAlt: 'DeckHub: proyecto en desarrollo',
  },
  {
    id: 'tcg4fun',
    name: 'TCG4Fun',
    type: 'En desarrollo · Secundario',
    status: 'En desarrollo',
    summary: 'Desarrollar un sitio web sobre TCG. La estructura del código incluye acceso de usuarios, administración y blog.',
    objective: 'Explorar un sitio web de TCG con autenticación y administración.',
    stack: 'Next.js, React, Supabase, PostgreSQL y Drizzle',
    scope: 'Proyecto secundario en curso, sin demo pública enlazada.',
    repository: 'https://github.com/dcaceresc/tcg4fun',
  },
];

export const allProjects = [...projectCases, ...developmentCases];
