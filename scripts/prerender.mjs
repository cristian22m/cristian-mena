import { appendFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { paths, render } from '../node_modules/.tmp/portfolio-ssr/prerender.js'
import { buildPreviews } from './previews.mjs'

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const site = process.env.SITE_URL || (host && 'https://' + host)
const origin = site ? new URL(site).origin : ''
if (process.env.VERCEL_ENV === 'production' && !origin) {
  console.warn('Set SITE_URL or enable VERCEL_PROJECT_PRODUCTION_URL to generate canonical links and the sitemap.')
}
const template = await readFile('dist/index.html', 'utf8')
const assets = await readdir('dist/assets')
const preloads = assets
  .filter((file) => file.endsWith('.woff2'))
  .map((file) => '<link rel="preload" href="/assets/' + file + '" as="font" type="font/woff2" crossorigin />')
  .join('\n    ')

for (const [language, path] of Object.entries(paths)) {
  const { head, content } = render(language, origin)
  const html = template
    .replace('lang="es"', 'lang="' + language + '"')
    .replace(/<title>.*?<\/title>/, () => preloads + '\n    ' + head)
    .replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>')
  if (!html.includes('<h1') || !html.includes('application/ld+json')) {
    throw new Error('Missing content or metadata for ' + language)
  }
  const directory = join('dist', path)
  await mkdir(directory, { recursive: true })
  await writeFile(join(directory, 'index.html'), html)
}

if (origin) {
  const pages = Object.values(paths).map((path) => '  <url><loc>' + origin + path + '</loc></url>')
  await writeFile('dist/sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages,
    '</urlset>',
    '',
  ].join('\n'))
  await appendFile('dist/robots.txt', '\nSitemap: ' + origin + '/sitemap.xml\n')
}

await buildPreviews()
