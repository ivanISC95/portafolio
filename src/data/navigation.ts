import type { NavItem } from '../components/Navbar/Navbar';

export const NAV_ITEMS: NavItem[] = [
  { id: 'sobre-mi', href: '#sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', href: '#proyectos', label: 'Proyectos' },
  { id: 'experiencia', href: '#experiencia', label: 'Experiencia' },
  { id: 'habilidades', href: '#habilidades', label: 'Habilidades' },
  { id: 'contacto', href: '#contacto', label: 'Contacto' },
];

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: string;
  handle: string;
}

export const CONTACT_INFO = {
  email: 'ivan2295isc@gmail.com',
  location: 'San Juan del Río, Querétaro, México',
  availability: 'Disponible para proyectos y oportunidades',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'email',
    label: 'Correo Electrónico',
    href: 'mailto:ivan2295isc@gmail.com',
    icon: 'mail',
    handle: 'ivan2295isc@gmail.com',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: 'work',
    handle: 'José Iván Pérez Ugalde',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com',
    icon: 'code',
    handle: '@pepeivan',
  },
];