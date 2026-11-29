import CoolviewIMG from '../assets/Projects/Coolview.svg'
import SolkosConsoleIMG from '../assets/Projects/Console.svg'
import VaultIMG from '../assets/Projects/Vault.svg'

export interface ProjectItem {
  id: string;
  title: string;
  clientContext: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  iconFallback: string;
  tags: string[];
  highlights: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export const PROJECTS_HEADER = {
  title: 'Proyectos Destacados',
  subtitle:
    'Plataformas empresariales y aplicaciones web diseñadas para monitoreo operativo, diagnóstico y alto rendimiento, ademas de seguimiento y generación de reportes de telemetría, con arquitectura modular y escalable.',
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'solkos-console',
    title: 'Solkos Console',
    clientContext: 'Imbera Latinoamérica · Clientes: Coca-Cola, Heineken',
    description:
      'Plataforma web para monitorear ubicación, telemetría y estado operativo de miles de enfriadores comerciales en México e internacionalmente, optimizando la distribución de activos, reduciendo pérdidas y generando ganancias para la empresa y sus clientes. La plataforma está diseñada para ser escalable, modular y de alto rendimiento, con una arquitectura basada en microservicios y APIs RESTful.',
    imageUrl: SolkosConsoleIMG,
    imageAlt: 'Representación visual de la plataforma IoT Solkos Console en la nube',
    iconFallback: 'monitoring',
    tags: ['React', 'TypeScript', 'FastAPI', 'Python', 'GCP Cloud Run', 'PostgreSQL','Redux Toolkit', 'Mantine', 'REST API'],
    highlights: [
      'Ingestión y visualización en tiempo real de miles de dispositivos alrededor del mundo , filtrados por cliente y zona geográfica.',
      'Visualización de reportes de telemetría y alertas de dispositivos, con generación de reportes históricos y dashboards interactivos.',
      'Envio de comandos remotos a dispositivos para optimización de operaciones y reducción de pérdidas.',
      'Traking de ubicación de dispositivos y geocercas para optimización de rutas de distribución y logística, ademas de recuperación de activos robados o extraviados.',
      'Autenticación segura basada en estándares JWT / OAuth2.',
    ],
  },
  {
    id: 'Coolview',
    title: 'Coolview',
    clientContext: 'Imbera Latinoamérica · Coca-Cola FEMSA, Heineken y mas',
    description:
      'Plataforma web para monitoreo de telemetría y análisis de datos históricos de enfriadores comerciales, para generar informes sobre el comportamiento de los equipos y justificar decisiones de manteninimiento y servicios realizados por los tecnicos de campo, con arquitectura modular y escalable basada en microservicios y APIs RESTful.',
    imageUrl: CoolviewIMG,
    imageAlt: 'Representación visual de la plataforma Coolview para análisis de telemetría',
    iconFallback: 'analytics',
    tags: ['Angular', 'TypeScript','Python','Google Cloud Platform' ,'Plotly', 'Docker', 'GitHub Actions','Buckets', 'REST API','Pandas','Polars','Cloud Run'],
    highlights: [
      'Graficación de telemetría y análisis histórico de datos.',
      'Integración de APIs de alto rendimiento para consultas de telemetría y alertas.',
      'Generación de reportes y dashboards interactivos para monitoreo de enfriadores comerciales y toma de deciciones.',
      'Pipelines automatizados CI/CD con reducción del 40%-50% en tiempos de entrega.',
    ],
  },
  {
    id: 'Vault',
    title: 'Vault',
    clientContext: 'Imbera Latinoamérica · Coca-Cola FEMSA, Heineken y mas',
    description:
      'Plataforma web para rastreo de enfriadores y envio de comandos remotos para su bloqueo o desbloqueo , ademas de generar reportes sobre estos para la recuperación de dichos enfriadores generando asi ganancias para la empresa y sus clientes, con arquitectura modular y escalable basada en microservicios y APIs RESTful.',
    imageUrl: VaultIMG,
    imageAlt: 'Representación visual de la plataforma Vault para rastreo de enfriadores',
    iconFallback: 'analytics and reporting',
    tags: ['React', 'TypeScript','Python','Google Cloud Platform' ,'Docker', 'GitHub Actions', 'REST API','Cloud Run'],
    highlights: [
      'Localización y rastreo de enfriadores comerciales en tiempo real, con geocercas y alertas de ubicación.',
      'Integración de APIs de alto rendimiento para el envio de comandos remotos a los enfriadores y su bloqueo o desbloqueo.',
      'Pipelines automatizados CI/CD con reducción del 40%-50% en tiempos de despliegue.',
    ],
  },
  {
    id: 'comovie',
    title: 'CoMovie',
    clientContext: 'Proyecto Personal · Arquitectura Frontend Modular',
    description:
      'Plataforma web responsiva para gestión de listas personales de películas, seguimiento de catálogo y conexión social entre usuarios con arquitectura limpia basada en componentes.',
    iconFallback: 'movie',
    tags: ['React', 'TypeScript', 'Redux Toolkit', 'Mantine', 'REST API'],
    highlights: [
      'Gestión de estado predecible y sincronización eficiente de listas.',
      'Diseño responsive orientado a rendimiento y experiencia de usuario fluida.',
    ],
  },
];