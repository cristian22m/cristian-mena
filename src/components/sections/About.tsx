import { identity, sectionIds } from '../../data/portfolio'
import type { Messages } from '../../i18n/es'

export function About({ copy }: { copy: Messages['about'] }) {
  return (
    <section className="about-section section" id={sectionIds.about} aria-labelledby="about-title">
      <div className="site-container about-layout">
        <div data-reveal="">
          <h2 id="about-title">{copy.title}</h2>
          <p className="about-education">{copy.education}</p>
          {identity.portraitUrl && (
            <img className="about-portrait" src={identity.portraitUrl} alt={copy.portraitAlt} loading="lazy" decoding="async" />
          )}
        </div>
        <div className="about-copy" data-reveal="">
          {copy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  )
}
