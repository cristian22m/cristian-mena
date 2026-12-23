import { useState } from 'react'
import anatomLogo from '../../assets/projects/anatom-ar.webp'
import ucvLogo from '../../assets/ucv.png'
import { award, courses, type Certificate } from '../../data/certificates'
import type { Messages } from '../../i18n/es'
import { CertificateViewer } from '../ui/CertificateViewer'
import { EyeIcon, TrophyIcon } from '../ui/Icons'

type AcademicCopy = Messages['experience']['academic']

export function AcademicHighlights({ copy }: { copy: AcademicCopy }) {
  const [active, setActive] = useState<Certificate | null>(null)
  const [expanded, setExpanded] = useState(false)

  function viewButton(certificate: Certificate) {
    return (
      <button
        type="button"
        className="view-certificate"
        aria-label={copy.viewer.view + ' · ' + copy[certificate.id]}
        aria-haspopup="dialog"
        onClick={() => setActive(certificate)}
      >
        <EyeIcon />
        {certificate.id === 'anatom' ? copy.viewer.view : copy.viewer.short}
      </button>
    )
  }

  return (
    <div className="academic-highlights">
      <article className="award-card" aria-labelledby="anatom-title" data-reveal="">
        <p className="academic-label">
          {copy.title} · <time dateTime="2025-07">{copy.date}</time>
        </p>
        <header className="award-heading">
          <h3 id="anatom-title">{copy.anatom}</h3>
          <p className="academic-school">{award.issuer}</p>
          <div className="award-logos">
            <img src={anatomLogo} alt="" width="56" height="56" loading="lazy" />
            <img src={ucvLogo} alt="" width="56" height="56" loading="lazy" />
          </div>
        </header>
        <p className="academic-description">{copy.description}</p>
        <div className="award-result">
          <TrophyIcon />
          <p>
            <strong>{copy.award}</strong>
            {copy.event}
            <span>{copy.category}</span>
          </p>
        </div>
        {viewButton(award)}
      </article>
      <section className="course-list" aria-labelledby="courses-title" data-reveal="">
        <h3 id="courses-title">{copy.courses}</h3>
        <ul id="course-items" data-expanded={expanded}>
          {courses.map((course) => (
            <li key={course.id}>
              <div>
                <strong>{copy[course.id]}</strong>
                <span>{course.issuer} · <time dateTime={course.year}>{course.year}</time></span>
              </div>
              {viewButton(course)}
            </li>
          ))}
        </ul>
        <button
          className="course-toggle"
          type="button"
          aria-expanded={expanded}
          aria-controls="course-items"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? copy.fewerCourses : copy.allCourses}
        </button>
      </section>
      {active && (
        <CertificateViewer certificate={active} copy={copy} onClose={() => setActive(null)} />
      )}
    </div>
  )
}
