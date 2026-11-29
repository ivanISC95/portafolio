export interface HeroMetric {
  id: string;
  value: string;
  accent: 'primary' | 'secondary';
  title: string;
  description: string;
}

export const HERO_DATA = {
  locationBadge: 'Querétaro, México · Disponible para proyectos y oportunidades',
  headline: 'Desarrollador de Software creando sistemas nativos de la nube y plataformas IoT.',
  summary:
    'Soy José Iván. Diseño y construyo plataformas distribuidas de telemetría en tiempo real, APIs escalables con TypeScript y Python (FastAPI), y aplicaciones web modernas desplegadas en Google Cloud Platform y Firebase Hosting para marcas globales como Imbera, Coca-Cola y Heineken.',
  primaryCta: {
    label: 'Ver proyectos destacados',
    href: '#proyectos',
    icon: 'rocket_launch',
  },
  secondaryCta: {
    label: 'Contactar por correo',
    href: 'mailto:ivan2295isc@gmail.com',
    icon: 'mail',
  },
};

export const HERO_METRICS: HeroMetric[] = [
  {
    id: 'experience-years',
    value: '+3 años',
    accent: 'primary',
    title: 'Ingeniería Full-Stack & Cloud',
    description: 'Sistemas distribuidos en producción con TypeScript y Python',
  },
  {
    id: 'cicd-speed',
    value: '-40%',
    accent: 'secondary',
    title: 'Tiempos de despliegue CI/CD',
    description: 'Automatización con GitHub Actions hacia Firebase Hosting, GCP Cloud Run y Chron en GCP.',
  },
  {
    id: 'sql-performance',
    value: '+30%',
    accent: 'primary',
    title: 'Rendimiento en PostgreSQL',
    description: 'Optimización de consultas complejas, vistas e índices.',
  },
];