import type { ProjectId } from '../../data/portfolio'

interface ProjectCopy {
  summary: string
  highlights: string[]
  contribution: string
  imageAlt: string[]
}

export type ProjectEntries = Record<ProjectId, ProjectCopy>
