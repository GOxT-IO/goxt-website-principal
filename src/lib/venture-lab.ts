// Contenido central de GOXT Venture Lab.
// Regla: no publicar nombres de clientes sin autorización escrita.

export const BRAND = {
  name: "GOXT Venture Lab",
  tagline: "Del desafío al resultado",
  promise:
    "GOXT convierte desafíos e ideas en soluciones que funcionan y dan resultados: más eficiencia, más ventas o un negocio nuevo. Diagnosticamos, construimos la tecnología y te conectamos con la red, con un solo equipo.",
};

export type SegmentSlug = "instituciones" | "empresas" | "emprendedores";

export type Segment = {
  slug: SegmentSlug;
  selector: string;
  eyebrow: string;
  title: string;
  lead: string;
  buyer: string;
  jobs: string[];
  pains: string[];
  offer: { name: string; detail: string }[];
  gains: string[];
  valueMoment: { label: string; steps: string[]; days: string };
  cta: { label: string; href: string };
};

export const segments: Segment[] = [
  {
    slug: "instituciones",
    selector: "Soy una institución",
    eyebrow: "Universidades, institutos, colegios y centros de innovación",
    title: "Programas de emprendimiento que terminan en resultados que puedes reportar",
    lead:
      "Diseñamos y ejecutamos programas llave en mano: formación, mentoría, retos reales de empresas y un equipo técnico que prototipa los mejores proyectos.",
    buyer: "Direcciones de Innovación, Emprendimiento y Vinculación con el Medio",
    jobs: [
      "Diseñar y ejecutar programas de emprendimiento",
      "Conectar a estudiantes con empresas",
      "Demostrar impacto ante acreditación y autoridades",
    ],
    pains: [
      "Baja participación y proyectos que mueren tras el pitch",
      "Poca evidencia de impacto para reportar",
      "Falta de capacidad técnica para prototipar",
    ],
    offer: [
      { name: "Power Skills", detail: "Semestres, extracurriculares y bootcamps de innovación y emprendimiento." },
      { name: "Incubación de proyectos", detail: "Mentoría recurrente y seguimiento de KPIs para los mejores equipos." },
      { name: "Demo Day", detail: "Los proyectos se presentan frente a empresas, mentores e inversionistas." },
      { name: "Laboratorio de innovación abierta", detail: "Retos reales de empresas resueltos por tus estudiantes." },
    ],
    gains: [
      "Reporte de impacto listo para acreditación",
      "Convenios con empresas de la red",
      "Proyectos y startups nacidos en tu institución",
    ],
    valueMoment: {
      label: "Primer grupo de participantes con proyectos definidos",
      steps: ["Reunión de diseño del programa", "Convocatoria co-firmada", "Kick-off", "Primer reporte de avance"],
      days: "30 días desde la firma",
    },
    cta: { label: "Agenda una sesión de diseño de programa", href: "/diagnostico?service=Power%20Skills" },
  },
  {
    slug: "empresas",
    selector: "Soy una empresa",
    eyebrow: "Empresas que buscan eficiencia, más ventas o nuevos negocios",
    title: "Tu equipo de innovación y tecnología, del diagnóstico al resultado en producción",
    lead:
      "Un solo equipo que entiende tu negocio, valida la oportunidad y construye la solución. Sin informes que quedan en un cajón ni pilotos que no escalan.",
    buyer: "Gerencia General, Innovación, Operaciones y Personas",
    jobs: [
      "Ganar eficiencia y vender más",
      "Detectar oportunidades y lanzar nuevas líneas de negocio",
      "Digitalizar y ordenar la operación",
      "Formar intraemprendedores",
    ],
    pains: [
      "Pilotos que no escalan",
      "Consultoras que entregan informes y no resultados",
      "Proveedores de software que no entienden el negocio",
    ],
    offer: [
      { name: "Talleres de Power Skills", detail: "Capacitación en habilidades de innovación y emprendimiento para tus equipos, sobre sus desafíos reales." },
      { name: "Programa de innovación", detail: "Desafíos de tu empresa trabajados con método: diagnóstico, validación, prototipo y piloto." },
      { name: "Desarrollo de soluciones", detail: "Software, integraciones, automatización e IA para resolver tus desafíos, o soluciones del portafolio cuando calzan." },
      { name: "Departamento de innovación externo", detail: "GOXT opera tu innovación todo el año: cartera de desafíos, MVP, pilotos y resultados." },
      { name: "Entrenar talento interno", detail: "Formamos a tus intraemprendedores para que la innovación quede instalada en la empresa." },
    ],
    gains: [
      "Nuevos ingresos y eficiencia medible",
      "Acceso a talento y startups de la red",
      "Cultura de innovación que se nota",
    ],
    valueMoment: {
      label: "Primer entregable tangible: mapa de oportunidades o prototipo navegable",
      steps: ["Diagnóstico en 24 h", "Taller con la gerencia", "Sprint de 2 semanas", "Demo a la gerencia"],
      days: "21 días",
    },
    cta: { label: "Pide tu diagnóstico de oportunidades", href: "/diagnostico?service=Desarrollo" },
  },
  {
    slug: "emprendedores",
    selector: "Tengo una idea o un negocio",
    eyebrow: "Emprendedores, profesionales y pymes",
    title: "De la idea al negocio, sin arriesgar todos tus ahorros",
    lead:
      "Te acompañamos a validar tu idea antes de programar, construir tu MVP con un equipo técnico real y llegar a tus primeros clientes.",
    buyer: "Fundadores, profesionales que quieren independizarse y dueños de pymes",
    jobs: ["Validar la idea", "Construir el producto", "Conseguir clientes y financiamiento"],
    pains: [
      "No saber por dónde partir",
      "No tener socio técnico",
      "Miedo a perder los ahorros",
    ],
    offer: [
      { name: "Taller abierto de validación", detail: "Una sesión online mensual y gratuita para ordenar tu idea." },
      { name: "Sprint de validación", detail: "4 semanas de diagnóstico, entrevistas y prototipo." },
      { name: "Programa de incubación", detail: "12 semanas en grupo, con mentor asignado y Demo Day." },
      { name: "MVP sobre plataforma GOXT", detail: "Tu producto construido sobre tecnología probada." },
    ],
    gains: [
      "Primeras ventas",
      "Comunidad y mentores",
      "Credibilidad ante inversionistas y fondos",
    ],
    valueMoment: {
      label: "Idea validada con 10 entrevistas y un prototipo",
      steps: ["Bienvenida por WhatsApp", "Perfil del proyecto", "Asignación de mentor", "Primera sesión de validación"],
      days: "14 días",
    },
    cta: { label: "Postula al próximo programa", href: "/diagnostico?service=Mentor%C3%ADa" },
  },
];

export const pillars = [
  {
    title: "Construimos, no solo aconsejamos",
    text: "Entregamos producto funcionando, no informes. Ya lo hicimos con nuestras propias plataformas.",
  },
  {
    title: "Todo en un equipo",
    text: "Consultoría, desarrollo tecnológico, formación y redes integradas en un mismo equipo.",
  },
  {
    title: "Una red que abre puertas",
    text: "Empresas, universidades, centros de innovación, instituciones y mentores en Latinoamérica.",
  },
];

export const methodSteps = [
  {
    name: "Descubrir",
    text: "Diagnóstico del desafío o de la idea: qué problema vale la pena resolver y para quién.",
    deliverable: "Mapa de oportunidades y KPIs",
  },
  {
    name: "Validar e iterar",
    text: "Entrevistas, prototipo y prueba con usuarios reales. Iteramos hasta tener evidencia, antes de invertir en desarrollo.",
    deliverable: "Prototipo validado",
  },
  {
    name: "Construir",
    text: "MVP o plataforma con el equipo de desarrollo de GOXT, sobre tecnología probada.",
    deliverable: "Producto funcionando",
  },
  {
    name: "Lanzar",
    text: "Primeros clientes, Demo Day y conexión con la red de empresas e instituciones.",
    deliverable: "Primeros usuarios y ventas",
  },
  {
    name: "Escalar",
    text: "Mentoría, seguimiento de KPIs, financiamiento y nuevos mercados.",
    deliverable: "Crecimiento medible",
  },
];

// Portafolio: proyectos incubados en GOXT Venture Lab, clasificados por fase.
// Cada uno tiene su propia web e identidad; sus precios, demos y registro viven allí.
// Regla: sin cifras ni logos de terceros sin autorización.

export type VentureKind = "startup" | "proyecto";

export const phases: Record<VentureKind, string[]> = {
  startup: ["Idea", "Validación", "MVP", "Tracción", "Escala"],
  proyecto: ["Idea", "Diseño", "Piloto", "Implementación", "Operación"],
};

export type Venture = {
  name: string;
  kind: VentureKind;
  phase: number; // índice en phases[kind]
  category: string;
  text: string;
  url: string;
  image?: string; // captura real del producto; sin imagen se muestra solo el nombre
};

// Fases asignadas por GOXT a partir de lo que muestra cada web (27-nov-2026); Rodrigo las confirma.
export const ventures: Venture[] = [
  {
    name: "NETGROW",
    kind: "startup",
    phase: 3,
    category: "CRM con IA",
    text: "Reúne WhatsApp, correo, formularios y calendario en una sola ficha por persona para no perder oportunidades.",
    url: "https://netgrow.goxt.io",
    image: "/assets/vl/netgrow.jpg",
  },
  {
    name: "CARGO",
    kind: "startup",
    phase: 3,
    category: "Logística y transporte",
    text: "Plataforma de gestión logística para dadores de carga: contratos de transporte, despachos y seguimiento.",
    url: "https://cargo.goxt.io",
    image: "/assets/vl/cargo.jpg",
  },
  {
    name: "BI",
    kind: "startup",
    phase: 2,
    category: "Inteligencia de negocio",
    text: "Todos tus datos en un solo lugar: tableros ejecutivos y reportes automáticos en tiempo real.",
    url: "https://bi.goxt.io",
    image: "/assets/vl/bi.jpg",
  },
  {
    name: "Prohabla",
    kind: "proyecto",
    phase: 4,
    category: "Empleabilidad · Costa Rica",
    text: "Portal de empleo y ferias gratuitas que conectan a estudiantes y jóvenes profesionales con empresas.",
    url: "https://prohabla.org",
    image: "/assets/vl/prohabla.jpg",
  },
  {
    name: "NODO OMCPL",
    kind: "proyecto",
    phase: 3,
    category: "Innovación logística",
    text: "Centro de innovación que conecta desafíos logísticos con soluciones para Latinoamérica.",
    url: "https://nodoomcpl.org",
    image: "/assets/vl/nodo.jpg",
  },
  {
    name: "Respira",
    kind: "startup",
    phase: 2,
    category: "Bienestar",
    text: "Terapias complementarias y bienestar para personas, colegios y empresas, presencial y online.",
    url: "https://respira.soy",
    image: "/assets/vl/respira.jpg",
  },
  {
    name: "ContaFácil",
    kind: "startup",
    phase: 2,
    category: "Contabilidad y control de gestión",
    text: "Contabilidad, facturación SII, tesorería y control de gestión en un solo lugar, con un asistente que propone y una persona que aprueba.",
    url: "",
    image: "/assets/vl/contafacil.jpg",
  },
  {
    name: "Radar de licitaciones",
    kind: "startup",
    phase: 2,
    category: "Inteligencia comercial · Mercado Público",
    text: "Monitorea licitaciones y compras ágiles, y alerta con IA las oportunidades que calzan con tu negocio antes de que cierren.",
    url: "",
    image: "/assets/vl/radar.jpg",
  },
  {
    name: "Espacio Violeta",
    kind: "proyecto",
    phase: 2,
    category: "Bienestar · Talca",
    text: "Centro de medicina complementaria con sesiones, cursos y programas de autocuidado para personas, comunidades e instituciones.",
    url: "https://espaciovioleta.cl",
    image: "/assets/vl/espacio-violeta.jpg",
  },
];

// Instituciones donde ya ejecutamos programas de emprendimiento (Rodrigo autorizó nombrarlas el 4-dic-2026).
export const programInstitutions: { name: string; place: string; text: string; image?: string }[] = [
  { name: "Universidad Autónoma de Chile", place: "Chile", text: "Programa de innovación y emprendimiento con estudiantes de pregrado." },
  { name: "UDLA", place: "Chile", text: "Talleres, mentoría y Pitch Day: de observar un problema a validar el primer MVP.", image: "/assets/vl/programas/udla.jpg" },
  { name: "Tecnológico de Piedras Negras", place: "México", text: "Implementación de Power Skills junto al Centro de Innovación NODO OMCPL." },
  { name: "Universidad de Valparaíso", place: "Chile", text: "Programa con estudiantes de Negocios Internacionales." },
  { name: "UNAD", place: "Colombia", text: "Sesiones de Power Skills con estudiantes de la Universidad Nacional Abierta y a Distancia.", image: "/assets/vl/programas/unad.jpg" },
  { name: "NODO OMCPL", place: "México · España", text: "Power Skills para 300 estudiantes y profesionales en Coahuila, y la red llevada al Foro Mundial de Valenciaport.", image: "/assets/vl/programas/nodo.jpg" },
];

// Startup mundial apoyada por el lab; se destaca al inicio del portafolio.
export const collaborations = [
  {
    name: "WPLO",
    category: "Logística preventiva · Presencia global",
    text: "Observatorio Mundial de Logística Preventiva: monitorea eventos en el mundo y alerta cuando pueden afectar puertos, aeropuertos y ciudades de los que depende una operación.",
    url: "https://wplo.org",
    image: "/assets/vl/wplo.jpg",
  },
];

export const networkGroups = [
  {
    title: "Universidades e institutos",
    text: "Instituciones de Chile, México y Colombia con las que diseñamos y ejecutamos programas de emprendimiento.",
  },
  {
    title: "Centros de innovación",
    text: "Aliados que levantan desafíos de empresas y conectan ecosistemas, como NODO Centro de Innovación.",
  },
  {
    title: "Empresas",
    text: "Compañías que traen retos reales, presupuesto y la posibilidad de ser primeros clientes.",
  },
  {
    title: "Mentores y expertos",
    text: "Más de 100 mentores y especialistas que acompañan a los equipos en cada etapa.",
  },
];
