export interface SpecialtyChip {
  id: string;
  icon: string;
  label: string;
}

export const ABOUT_DATA = {
  profileTitle: 'Perfil Profesional',
  profileIcon: 'person',
  description:
    'Apasionado por el rendimiento de sistemas, arquitectura backend, microservicios y servicios de alta disponibilidad a escala. Cuento con sólida experiencia desarrollando plataformas impulsadas por telemetría IoT de extremo a extremo: desde la ingestión y seguridad por tokens (JWT/OAuth2) hasta tableros operativos en tiempo real.',
  specialties: [
    {
      id: 'microservices',
      icon: 'verified',
      label: 'Arquitectura de Microservicios',
    },
    {
      id: 'gcp',
      icon: 'cloud_done',
      label: 'Google Cloud Platform',
    },
    {
      id: 'iot',
      icon: 'sensors',
      label: 'Telemetría IoT Escalable',
    },
  ] satisfies SpecialtyChip[],
  education: {
    sectionTitle: 'Educación',
    icon: 'school',
    degree: 'Ingeniería en Sistemas Computacionales',
    institution: 'Instituto Tecnológico de San Juan del Río (ITSJR)',
    period: '2016 – 2021',
  },
};