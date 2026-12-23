import type { Project } from '../../data/portfolio'

export function ProjectIcon({ project }: { project: Project }) {
  return (
    <span className="project-icon" data-project={project.id} aria-hidden="true">
      <img src={project.logoUrl} alt="" loading="lazy" decoding="async" />
    </span>
  )
}
