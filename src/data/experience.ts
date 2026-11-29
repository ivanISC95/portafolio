export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  stack: string[];
}

export const EXPERIENCE_HEADER = {
  title: 'Experiencia Profesional',
  subtitle:
    'Trayectoria construyendo software empresarial escalable, APIs de alta disponibilidad y automatización DevOps.',
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'imbera',
    role: 'Mid-Level Fullstack Developer',
    company: 'Imbera Latinoamérica',
    location: 'Querétaro, México',
    period: 'Noviembre 2023 – Presente',
    current: true,
    summary:
      'Desarrollo de plataformas cloud-native y soluciones de telemetría IoT para monitoreo comercial de clientes globales como Coca-Cola y Heineken.',
    achievements: [
      'Diseño y construcción de microservicios y APIs RESTful de baja latencia utilizando FastAPI (Python), Node.js y TypeScript.',
      'Desarrollo de interfaces web reactivas y tableros de visualización de datos con React, Angular y Plotly.',
      'Automatización de flujos CI/CD con Docker y GitHub Actions hacia Google Cloud Platform (Cloud Run y Firebase Hosting), reduciendo un 40% los tiempos de despliegue.',
      'Mentoría técnica a desarrolladores junior, revisión de código y estandarización de arquitectura.',
    ],
    stack: ['React', 'Angular', 'TypeScript', 'Python', 'FastAPI', 'GCP', 'Docker', 'GitHub Actions'],
  },
  {
    id: 'dataware',
    role: 'Junior Software Developer',
    company: 'Dataware Soluciones S.A. de C.V.',
    location: 'Querétaro, México',
    period: 'Agosto 2022 – Noviembre 2023',
    summary:
      'Desarrollo y mantenimiento de módulos empresariales web bajo metodologías ágiles, enfocado en rendimiento de bases de datos relacionales.',
    achievements: [
      'Implementación de módulos web full-stack en el ecosistema .NET y JavaScript (ES6+).',
      'Optimización de consultas críticas, índices y procedimientos almacenados en Microsoft SQL Server, mejorando en más de 30% los tiempos de respuesta.',
      'Colaboración continua bajo marco Agile/Scrum en levantamiento técnico, pruebas e integración de requerimientos.',
    ],
    stack: ['.NET', 'C#', 'JavaScript ES6+', 'SQL Server', 'HTML5', 'CSS3', 'Scrum'],
  },
];