export interface SkillGroup {
  id: string;
  category: string;
  icon: string;
  skills: string[];
}

export const SKILLS_HEADER = {
  title: 'Habilidades Técnicas',
  subtitle:
    'Stack tecnológico enfocado en rendimiento, escalabilidad en la nube y código mantenible de extremo a extremo.',
};

export const SKILLS_DATA: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend & UI Engineering',
    icon: 'web',
    skills: [
      'React',
      'TypeScript',
      'Angular',
      'JavaScript (ES6+)',
      'Zustand',
      'Redux Toolkit',
      'Mantine',
      'Plotly',
      'HTML5 & CSS3 puro',
    ],
  },
  {
    id: 'backend',
    category: 'Backend & APIs',
    icon: 'dns',
    skills: [
      'Python',
      'FastAPI',
      'Node.js',
      'Arquitectura de Microservicios',
      'RESTful APIs',
      'JWT & OAuth2',
      'Pandas / Polars'
    ],
  },
  {
    id: 'databases',
    category: 'Bases de Datos',
    icon: 'database',
    skills: [
      'PostgreSQL',
      'Microsoft SQL Server',
      'Optimización de Consultas e Índices',
      'Procedimientos Almacenados',
      'Vistas y Vistas Materializadas',
    ],
  },
  {
    id: 'cloud-devops',
    category: 'Cloud & DevOps',
    icon: 'cloud_sync',
    skills: [
      'Google Cloud Platform (GCP)',
      'Cloud Run',
      'Firebase Hosting',
      'Docker',
      'GitHub Actions (CI/CD)',
      'Git',
    ],
  },
];