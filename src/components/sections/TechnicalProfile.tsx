import { SectionEdge } from '../ui/SectionEdge'
import { sectionIds } from '../../data/portfolio'
import { profileTechnologies } from '../../data/technologies'
import type { Messages } from '../../i18n/es'
import { TechnologyList } from '../ui/TechnologyList'

export function TechnicalProfile({ copy }: { copy: Messages['profile'] }) {
  return (
    <section className="technical-section section" id={sectionIds.profile} aria-labelledby="technical-title">
      <SectionEdge />
      <div className="site-container">
        <h2 className="section-heading" id="technical-title" data-reveal="">{copy.title}</h2>
        <div className="technology-groups">
          {profileTechnologies.map(({ id, items }) => (
            <article className="technology-group" data-group={id} key={id} data-reveal="">
              <h3>{copy.groups[id]}</h3>
              <TechnologyList items={items} />
            </article>
          ))}
        </div>
      </div>
      <SectionEdge />
    </section>
  )
}
