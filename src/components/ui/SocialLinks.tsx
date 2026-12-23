import { contact } from '../../data/portfolio'
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon } from './Icons'

interface SocialLinksProps {
  label: string
  compact?: boolean
}

export function SocialLinks({ label, compact = false }: SocialLinksProps) {
  return (
    <ul className={compact ? 'hero-socials' : 'contact-socials'} aria-label={label} role="list">
      {contact.socials.map(({ name, url, kind }) => (
        <li key={kind}>
          <a href={url} target="_blank" rel="noopener noreferrer" title={name}>
            {kind === 'github' ? <GithubIcon /> : <LinkedinIcon />}
            <span className={compact ? 'sr-only' : undefined}>{name}</span>
            {!compact && <ArrowUpRightIcon />}
          </a>
        </li>
      ))}
    </ul>
  )
}
