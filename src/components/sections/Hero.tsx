import { SectionEdge } from '../ui/SectionEdge'
import { DownloadIcon, LocationIcon } from '../ui/Icons'
import portraitSmall from '../../assets/cristian-480.webp'
import portraitMedium from '../../assets/cristian-720.webp'
import portrait from '../../assets/cristian-1024.webp'
import { useHeroParallax } from '../../hooks/useHeroParallax'
import { contact, identity, sectionIds } from '../../data/portfolio'
import type { Messages } from '../../i18n/es'
import { SocialLinks } from '../ui/SocialLinks'

export function Hero({ copy, profilesLabel }: { copy: Messages['hero']; profilesLabel: string }) {
  const hero = useHeroParallax()

  return (
    <section ref={hero} className="hero-section" id={sectionIds.home} aria-labelledby="hero-title">
      <div className="site-container hero-layout">
        <div className="hero-copy">
          <div className="hero-byline">
            <p className="hero-role">
              <svg viewBox="0 0 28 24" aria-hidden="true">
                <path d="M14 8v5M5 17v-4h18v4" />
                <rect x="10.5" y="2" width="7" height="6" rx="1.6" />
                <rect x="1.5" y="17" width="7" height="5.5" rx="1.5" />
                <rect x="19.5" y="17" width="7" height="5.5" rx="1.5" />
              </svg>
              {copy.role}
            </p>
            <p className="hero-location"><LocationIcon />{copy.location}</p>
          </div>
          <h1 id="hero-title">
            {identity.shortName}<span aria-hidden="true">.</span>
            <svg viewBox="0 0 250 26" aria-hidden="true">
              <path d="M4 21Q111 -3 244 8Q168 6 109 22" />
            </svg>
          </h1>
          <p className="hero-introduction">{copy.introduction}</p>
          <div className="hero-actions">
            <a className="button button--primary" href={'#' + sectionIds.projects}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="2" y="2" width="8.5" height="8.5" rx="2" />
                <rect x="14" y="2" width="8.5" height="8.5" rx="2" transform="rotate(12 18 6)" />
                <rect x="2" y="13.5" width="8.5" height="8.5" rx="2" />
                <rect x="13.5" y="13.5" width="8.5" height="8.5" rx="2" />
              </svg>
              {copy.explore}
            </a>
            <a
              className="button hero-cv"
              href={contact.cvUrl}
              download
              type="application/pdf"
              hrefLang="es"
              title={copy.cvFormat}
            >
              <DownloadIcon />
              {copy.downloadCv}
              <span className="sr-only"> ({copy.cvFormat})</span>
            </a>
            <SocialLinks label={profilesLabel} compact />
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-ink" />
          <img
            src={portrait}
            srcSet={[portraitSmall + ' 480w', portraitMedium + ' 720w', portrait + ' 1024w'].join(', ')}
            sizes="(max-width: 760px) min(106vw, 475px), min(47.3vw, 645px)"
            width="1024"
            height="1536"
            alt=""
            fetchPriority="high"
          />
          <svg className="hero-rays" viewBox="0 0 70 70"><path d="M8 30L15 7M25 40L53 12M36 57L64 50" /></svg>
        </div>
      </div>
      <SectionEdge />
    </section>
  )
}
