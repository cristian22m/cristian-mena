import type { Messages } from '../i18n/es'
import type { Language } from '../i18n/useLanguage'
import { contact, identity, projects } from './portfolio'
import { profileTechnologies, technologies } from './technologies'

export function profileJson(language: Language, copy: Messages, url?: string) {
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: copy.metadata.title,
    description: copy.metadata.description,
    inLanguage: language,
    url,
    mentions: projects.map(({ id, name }) => ({
      '@type': 'CreativeWork',
      name,
      description: copy.projects.entries[id].summary,
    })),
    mainEntity: {
      '@type': 'Person',
      name: identity.name,
      alternateName: identity.shortName,
      url: url && new URL('/', url).href,
      knowsAbout: profileTechnologies.flatMap(({ items }) => items.map((id) => technologies[id].name)),
      jobTitle: copy.hero.role,
      sameAs: contact.socials.map(({ url }) => url),
    },
  }

  return JSON.stringify(profile).replaceAll('<', '\\u003c')
}
