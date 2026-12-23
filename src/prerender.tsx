import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { Metadata } from './Metadata'
import { languagePaths, messages, type Language } from './i18n/useLanguage'
import { projects } from './data/portfolio'
import { screenshotInfo } from './data/screenshots'
export { previewsFor } from './data/screenshots'

export const paths = languagePaths
export const screenshots = projects.flatMap(({ screenshots }) => screenshots.map(screenshotInfo))

export function render(language: Language, origin: string) {
  for (const project of projects) {
    const { imageAlt } = messages[language].projects.entries[project.id]
    if (imageAlt.length !== project.screenshots.length || imageAlt.some((title) => !title.trim())) {
      throw new Error(`Check screenshot captions for ${project.id} (${language})`)
    }
  }
  return {
    head: renderToStaticMarkup(<Metadata language={language} origin={origin} />),
    content: renderToString(<App initialLanguage={language} />),
  }
}
