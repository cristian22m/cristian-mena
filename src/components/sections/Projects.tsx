import { useEffect, useState } from 'react'
import { projects, sectionIds } from '../../data/portfolio'
import type { Messages } from '../../i18n/es'
import { ProjectCard } from '../projects/ProjectCard'
import { ProjectPicker } from '../projects/ProjectPicker'

function indexFromHash() {
  return projects.findIndex((project) => project.id === window.location.hash.slice(1))
}

export function Projects({ copy }: { copy: Messages['projects'] }) {
  const [selected, setSelected] = useState(0)
  const project = projects[selected]

  useEffect(() => {
    function syncHash() {
      const index = indexFromHash()
      if (index < 0) return
      setSelected(index)
      document.getElementById(sectionIds.projects)?.scrollIntoView({ behavior: 'instant' })
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  function select(index: number) {
    const next = (index + projects.length) % projects.length
    setSelected(next)
    window.history.replaceState(null, '', '#' + projects[next].id)
  }

  return (
    <section className="projects-section" id={sectionIds.projects} aria-labelledby="projects-title">
      <div id={project.id} className="site-container project-explorer">
        <ProjectPicker copy={copy} selected={selected} onSelect={select} />
        <span className="sr-only" aria-live="polite">{project.name}</span>
        <ProjectCard key={project.id} project={project} copy={copy} />
      </div>
    </section>
  )
}
