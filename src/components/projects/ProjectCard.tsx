import { useState } from 'react'
import type { Project } from '../../data/portfolio'
import type { Messages } from '../../i18n/es'
import { ArrowUpRightIcon, CheckIcon, GithubIcon, LockIcon } from '../ui/Icons'
import { TechnologyList } from '../ui/TechnologyList'
import { ProjectGallery } from './ProjectGallery'
import { ProjectIcon } from './ProjectIcon'

type ProjectsCopy = Messages['projects']

interface ProjectProps {
  project: Project
  copy: ProjectsCopy
}

export function ProjectCard({ project, copy }: ProjectProps) {
  const [view, setView] = useState<'summary' | 'interface'>('summary')
  const entry = copy.entries[project.id]
  const hasGallery = project.screenshots.length > 0
  const showGallery = hasGallery && view === 'interface'

  return (
    <article className="project-card" aria-labelledby="active-project" data-reveal="">
      {(hasGallery || project.website || project.repository) && (
        <div className="project-toolbar">
          {hasGallery && (
            <div className="view-switch" role="group" aria-label={project.name}>
              {(['summary', 'interface'] as const).map((mode) => (
                <button type="button" key={mode} aria-pressed={view === mode} onClick={() => setView(mode)}>
                  {copy[mode]}
                </button>
              ))}
            </div>
          )}
          {project.website && (
            <a className="visit-project" href={project.website} target="_blank" rel="noopener noreferrer">
              {copy.visit}<ArrowUpRightIcon />
            </a>
          )}
          {project.repository && (
            <a className="visit-project" href={project.repository} target="_blank" rel="noopener noreferrer">
              <GithubIcon />GitHub
            </a>
          )}
        </div>
      )}
      <div className="project-body">
        <header className="project-title">
          <ProjectIcon project={project} />
          <div>
            <p>
              {copy.categories[project.kind]}
              {project.privateAccess && <span className="private-access"><LockIcon />{copy.privateAccess}</span>}
            </p>
            <h3 id="active-project">{project.name}</h3>
          </div>
        </header>
        {!showGallery && <p className="project-description">{entry.summary}</p>}
        <TechnologyList items={project.technologies} label={copy.technologies} />
        {showGallery ? (
          <ProjectGallery project={project} copy={copy} />
        ) : (
          <div className="project-summary">
            <h4>{copy.contribution}</h4>
            <p>{entry.contribution}</p>
            <h4>{copy.highlights}</h4>
            <FeatureList items={entry.highlights} copy={copy} />
          </div>
        )}
      </div>
    </article>
  )
}

function FeatureList({ items, copy }: { items: string[]; copy: ProjectsCopy }) {
  const [expanded, setExpanded] = useState(false)
  const remaining = items.length - 2

  return (
    <>
      <ul id="project-features" data-expanded={expanded}>
        {items.map((text) => (
          <li key={text}><CheckIcon />{text}</li>
        ))}
      </ul>
      {remaining > 0 && (
        <button
          type="button"
          className="feature-toggle"
          aria-expanded={expanded}
          aria-controls="project-features"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? copy.lessFeatures : copy.moreFeatures + ' (' + remaining + ')'}
        </button>
      )}
    </>
  )
}
