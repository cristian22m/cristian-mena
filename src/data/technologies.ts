import {
  siCss, siDocker, siGit, siGithub, siHtml5, siInertia, siJavascript, siJira, siLaravel,
  siMariadb, siMysql, siNestjs, siNextdotjs, siNodedotjs, siPhp, siPostgresql, siReact,
  siSpringboot, siTailwindcss, siTypescript, siUnity, siVite, siVuedotjs, siWordpress,
} from 'simple-icons'
import arCoreLogo from '../assets/arcore.svg'
import csharpLogo from '../assets/csharp-logo.svg'
import excelLogo from '../assets/excel.svg'
import javaLogo from '../assets/java-logo.svg'
import motionLogo from '../assets/motion-logo.png'
import powerBiLogo from '../assets/power-bi.svg'
import sqlIcon from '../assets/sql-icon.svg'
import vsCodeLogo from '../assets/vscode-logo.svg'
import wooCommerceLogo from '../assets/woocommerce-logo.svg'

export interface Technology {
  name: string
  icon?: string | { path: string; hex: string }
}

export const technologies = {
  html: { name: 'HTML', icon: siHtml5 },
  css: { name: 'CSS', icon: siCss },
  react: { name: 'React', icon: siReact },
  vue: { name: 'Vue.js', icon: siVuedotjs },
  nextjs: { name: 'Next.js', icon: siNextdotjs },
  typescript: { name: 'TypeScript', icon: siTypescript },
  javascript: { name: 'JavaScript', icon: siJavascript },
  tailwind: { name: 'Tailwind CSS', icon: siTailwindcss },
  inertia: { name: 'Inertia.js', icon: siInertia },
  motion: { name: 'Motion', icon: motionLogo },
  php: { name: 'PHP', icon: siPhp },
  laravel: { name: 'Laravel', icon: siLaravel },
  sql: { name: 'SQL', icon: sqlIcon },
  excel: { name: 'Excel', icon: excelLogo },
  powerBi: { name: 'Power BI', icon: powerBiLogo },
  mysql: { name: 'MySQL', icon: siMysql },
  mariadb: { name: 'MariaDB', icon: siMariadb },
  postgresql: { name: 'PostgreSQL', icon: siPostgresql },
  vite: { name: 'Vite', icon: siVite },
  nodejs: { name: 'Node.js', icon: siNodedotjs },
  nestjs: { name: 'NestJS', icon: siNestjs },
  java: { name: 'Java', icon: javaLogo },
  springBoot: { name: 'Spring Boot', icon: siSpringboot },
  git: { name: 'Git', icon: siGit },
  github: { name: 'GitHub', icon: siGithub },
  jira: { name: 'Jira', icon: siJira },
  docker: { name: 'Docker', icon: siDocker },
  vscode: { name: 'VS Code', icon: vsCodeLogo },
  wordpress: { name: 'WordPress', icon: siWordpress },
  woocommerce: { name: 'WooCommerce', icon: wooCommerceLogo },
  unity: { name: 'Unity', icon: { path: siUnity.path, hex: '24262E' } },
  arcore: { name: 'Google ARCore', icon: arCoreLogo },
  arFoundation: { name: 'AR Foundation', icon: { path: siUnity.path, hex: '284BFA' } },
  csharp: { name: 'C#', icon: csharpLogo },
} satisfies Record<string, Technology>

export type TechnologyId = keyof typeof technologies

export const profileTechnologies = [
  { id: 'languages', items: ['javascript', 'typescript', 'php', 'java', 'csharp'] },
  { id: 'tools', items: ['git', 'github', 'docker', 'vite', 'vscode', 'jira'] },
  { id: 'frontend', items: ['html', 'css', 'react', 'vue', 'nextjs', 'tailwind'] },
  { id: 'backend', items: ['laravel', 'springBoot', 'nodejs', 'nestjs'] },
  { id: 'databases', items: ['sql', 'mysql', 'postgresql', 'mariadb'] },
  { id: 'analytics', items: ['excel', 'powerBi'] },
  { id: 'commerce', items: ['wordpress', 'woocommerce'] },
  { id: 'development3d', items: ['unity', 'arFoundation', 'arcore'] },
] as const satisfies readonly { id: string; items: readonly TechnologyId[] }[]

export type ProfileTechnologyGroup = (typeof profileTechnologies)[number]['id']
