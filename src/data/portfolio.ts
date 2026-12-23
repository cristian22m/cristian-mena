import anatomLogo from '../assets/projects/anatom-ar.webp'
import fitosanaLogo from '../assets/projects/fitosana-logo.webp'
import multimaqLogo from '../assets/projects/multimaq.png'
import tallanesLogo from '../assets/projects/tallanes-logo.webp'
import vsmLogo from '../assets/projects/vsm.svg'
import type { TechnologyId } from './technologies'
import type { Screenshot } from './screenshots'

export const identity = {
  name: 'Cristian Jesús Mena Gutierrez',
  shortName: 'Cristian Mena',
  initials: 'CM',
  portraitUrl: '',
  institution: 'Universidad César Vallejo',
}

export const sectionIds = {
  home: 'inicio',
  main: 'contenido-principal',
  projects: 'proyectos',
  experience: 'experiencia',
  profile: 'perfil',
  about: 'sobre-mi',
  contact: 'contacto',
}

export const navigation = ['projects', 'experience', 'profile', 'about', 'contact'] as const

export type ProjectKind = 'commerce' | 'portal' | 'analytics' | 'planning' | 'commercialLanding' | 'landing' | 'ar'

interface ProjectEntry {
  id: string
  name: string
  kind: ProjectKind
  privateAccess?: boolean
  website?: string
  repository?: string
  logoUrl: string
  screenshots: readonly Screenshot[]
  technologies: readonly TechnologyId[]
}

export const projects = [
  {
    id: 'fitosana',
    logoUrl: fitosanaLogo,
    name: 'FitoSana',
    website: 'https://fitosana.com.pe/',
    kind: 'commerce',
    screenshots: [
      '/images/fitosana/inicio.webp',
      '/images/fitosana/catalogo.webp',
      '/images/fitosana/producto.webp',
      '/images/fitosana/pack.webp',
      '/images/fitosana/carrito.webp',
      '/images/fitosana/entrega.webp',
      '/images/fitosana/distribuidores.webp',
    ],
    technologies: ['react', 'tailwind', 'php', 'laravel', 'mysql'],
  },
  {
    id: 'tallanes-360',
    logoUrl: tallanesLogo,
    name: 'Tallanes 360',
    kind: 'portal',
    privateAccess: true,
    screenshots: [],
    technologies: ['react', 'typescript', 'inertia', 'laravel', 'mysql', 'docker'],
  },
  {
    id: 'tallanes-analytics',
    logoUrl: tallanesLogo,
    name: 'Tallanes Analytics',
    kind: 'analytics',
    privateAccess: true,
    screenshots: [],
    technologies: ['react', 'javascript', 'tailwind', 'php', 'sql'],
  },
  {
    id: 'multimaq-technical',
    logoUrl: multimaqLogo,
    name: 'MULTIMAQ Technical',
    website: 'https://multimaq-tech.com/',
    kind: 'commercialLanding',
    screenshots: [
      '/images/multimaq-technical/inicio.webp',
      '/images/multimaq-technical/p1646.webp',
      '/images/multimaq-technical/componentes.webp',
      '/images/multimaq-technical/catalogo.webp',
      '/images/multimaq-technical/servicios.webp',
      '/images/multimaq-technical/sectores.webp',
      '/images/multimaq-technical/contacto.webp',
    ],
    technologies: ['react', 'typescript', 'tailwind', 'motion'],
  },
  {
    id: 'tallanes-assistant',
    logoUrl: tallanesLogo,
    name: 'Tallanes Assistant',
    kind: 'planning',
    privateAccess: true,
    screenshots: [],
    technologies: ['react', 'tailwind', 'php', 'laravel', 'mariadb'],
  },
  {
    id: 'vsm-peru',
    logoUrl: vsmLogo,
    name: 'VSM Perú',
    website: 'https://vallesanmiguel.com/',
    kind: 'landing',
    screenshots: [
      '/images/vsm-peru/inicio.webp',
      '/images/vsm-peru/catalogo.webp',
      '/images/vsm-peru/calendario.webp',
      '/images/vsm-peru/destinos.webp',
      '/images/vsm-peru/documentos.webp',
      '/images/vsm-peru/galeria.webp',
      '/images/vsm-peru/blog.webp',
    ],
    technologies: ['react', 'javascript', 'tailwind', 'motion'],
  },
  {
    id: 'tallanes-packers',
    logoUrl: tallanesLogo,
    name: 'Tallanes Packers',
    website: 'https://tallanespackers.pe/',
    kind: 'landing',
    screenshots: [
      '/images/tallanes-packers/catalogo.webp',
      '/images/tallanes-packers/destinos.webp',
      '/images/tallanes-packers/galeria.webp',
      '/images/tallanes-packers/documentos.webp',
      '/images/tallanes-packers/empaque.webp',
      '/images/tallanes-packers/historia.webp',
      '/images/tallanes-packers/contacto.webp',
    ],
    technologies: ['react', 'javascript', 'tailwind', 'motion'],
  },
  {
    id: 'anatom-ar',
    repository: 'https://github.com/cristian22m/AnatomAR-project',
    logoUrl: anatomLogo,
    name: 'Anatom AR',
    kind: 'ar',
    screenshots: [
      { src: '/images/anatom-ar/pulmones.webp', width: 576, height: 1280 },
      { src: '/images/anatom-ar/sistemas.webp', width: 576, height: 1280 },
      { src: '/images/anatom-ar/intestinos.webp', width: 576, height: 1280 },
      { src: '/images/anatom-ar/craneo.webp', width: 1280, height: 576 },
      { src: '/images/anatom-ar/asistente.webp', width: 576, height: 1280 },
      { src: '/images/anatom-ar/cuestionario.webp', width: 576, height: 1280 },
      { src: '/images/anatom-ar/respuesta.webp', width: 576, height: 1280 },
    ],
    technologies: ['unity', 'csharp', 'arcore', 'arFoundation'],
  },
] as const satisfies readonly ProjectEntry[]

export type ProjectId = (typeof projects)[number]['id']
export type Project = ProjectEntry & { id: ProjectId }

export const internship = {
  company: 'Tallanes Packers',
  logo: tallanesLogo,
} as const

export const contact = {
  web3FormsKey: 'e3ef0cb3-b538-44a6-b36e-fa9fe850b69d',
  email: 'menagutierrezcristianjesus@gmail.com',
  cvUrl: '/CV-Cristian-Mena.pdf',
  socials: [
    { name: 'GitHub', url: 'https://github.com/cristian22m', kind: 'github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/cristian-jesus-mena-gutierrez-538502352/', kind: 'linkedin' },
  ],
} as const
