import { internship, sectionIds } from '../../data/portfolio'
import type { Messages } from '../../i18n/es'
import { CalendarIcon } from '../ui/Icons'
import { AcademicHighlights } from './AcademicHighlights'

export function Experience({ copy }: { copy: Messages['experience'] }) {
  return (
    <section className="experience-section section" id={sectionIds.experience} aria-labelledby="experience-title">
      <div className="site-container">
        <h2 id="experience-title" data-reveal="">{copy.title}</h2>
        <article className="experience-entry" aria-labelledby="internship-title" data-reveal="">
          <header>
            <img src={internship.logo} alt="" width="70" height="70" loading="lazy" />
            <div>
              <p className="experience-company">{internship.company}</p>
              <h3 id="internship-title">{copy.role}</h3>
            </div>
            <p className="experience-period">
              <CalendarIcon />
              <span><time dateTime="2025-12">{copy.start}</time> – <time dateTime="2026-12">{copy.end}</time></span>
            </p>
          </header>
          <p className="experience-description">{copy.description}</p>
        </article>
        <AcademicHighlights copy={copy.academic} />
      </div>
    </section>
  )
}
