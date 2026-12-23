import { identity } from './data/portfolio'
import { profileJson } from './data/profile'
import { languagePaths as paths, locales, messages, socialCovers, type Language } from './i18n/useLanguage'

export function Metadata({ language, origin }: { language: Language; origin: string }) {
  const { title, description } = messages[language].metadata
  const url = origin + paths[language]
  const cover = origin + socialCovers[language]
  const profile = profileJson(language, messages[language], origin ? url : undefined)

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={identity.name} />
      {origin && (
        <>
          <link rel="canonical" href={url} />
          <link rel="alternate" hrefLang="es" href={origin + paths.es} />
          <link rel="alternate" hrefLang="en" href={origin + paths.en} />
          <link rel="alternate" hrefLang="x-default" href={origin + paths.es} />
          <meta property="og:url" content={url} />
        </>
      )}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={locales[language]} />
      <meta property="og:locale:alternate" content={locales[language === 'es' ? 'en' : 'es']} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={cover} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:alt" content={title} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={cover} />
      <meta name="twitter:image:alt" content={title} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: profile }} />
    </>
  )
}
