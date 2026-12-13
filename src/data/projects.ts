export type ProjectImage = {
  src: string;
  alt: string;
};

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
  images?: ProjectImage[];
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
    images: [{ src: '/projects/FakeGundamWikiAPI.png', alt: 'FakeGundamWikiAPI' }],
  },
  {
    id: 'esquema',
    name: 'Esquema',
    type: 'Herramienta / Terminal',
    summary: 'Consultar bases de datos desde un cliente SQL de terminal para SQL Server, MySQL y PostgreSQL.',
    objective: 'Trabajar con distintos motores de bases de datos sin salir de la terminal.',
    stack: 'Go; SQL Server, MySQL y PostgreSQL',
    scope: 'Cliente de terminal, no una interfaz web.',
    repository: 'https://github.com/dcaceresc/esquema',
    images: [{ src: '/projects/Esquema.png', alt: 'Editor SQL y resultados de una consulta en Esquema' }],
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
    images: [
      { src: '/projects/SPPB1.png', alt: 'Prueba de equilibrio con pies juntos y cronómetro' },
      { src: '/projects/SPPB2.png', alt: 'Prueba de velocidad de marcha con cronómetro para un recorrido de cuatro metros' },
      { src: '/projects/SPPB3.png', alt: 'Prueba de levantarse de la silla con cronómetro para cinco repeticiones' },
      { src: '/projects/SPPB4.png', alt: 'Resultados finales con el puntaje total y el desglose de las tres pruebas' },
    ],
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
    images: [{ src: '/projects/Pulso.png', alt: 'Pulso' }],
  },
  {
    id: 'buzon',
    name: 'Buzón',
    type: 'Correo / Terminal',
    summary: 'Cliente de correo para la terminal con Google Chat integrado.',
    objective: 'Leer, redactar y enviar correos y acceder a conversaciones de Google Chat desde la terminal.',
    stack: 'Go y Bubble Tea',
    scope: 'Fork de Matcha con configuración propia. Google Chat requiere conectar una cuenta mediante OAuth.',
    repository: 'https://github.com/dcaceresc/buzon',
    images: [
      { src: '/projects/Buzon.png', alt: 'Bandeja de entrada de Buzón con carpetas y correos de ejemplo' },
      { src: '/projects/Buzon-redactar.png', alt: 'Editor de Buzón con un correo de ejemplo y la opción de adjuntar archivos' },
    ],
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
    images: [{ src: '/projects/under-construction.png', alt: 'BuscaTuHobby: proyecto en desarrollo' }],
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
    images: [{ src: '/projects/under-construction.png', alt: 'DeckHub: proyecto en desarrollo' }],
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
