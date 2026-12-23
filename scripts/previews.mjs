import { join } from 'node:path'
import sharp from 'sharp'
import { previewsFor, screenshots } from '../node_modules/.tmp/portfolio-ssr/prerender.js'

async function createPreviews({ src, width, height }) {
  const file = join('dist', src)
  const metadata = await sharp(file).metadata()
  if (metadata.format !== 'webp' || metadata.width !== width || metadata.height !== height || !src.endsWith('.webp')) {
    throw new Error(`Expected a ${width} × ${height} WebP screenshot at ${src}`)
  }
  for (const preview of previewsFor(src)) {
    if (preview.width >= width) continue
    await sharp(file)
      .resize(preview.width)
      .webp({ quality: 84, effort: 3 })
      .toFile(join('dist', preview.url))
  }
}

export async function buildPreviews() {
  for (let i = 0; i < screenshots.length; i += 4) {
    await Promise.all(screenshots.slice(i, i + 4).map(createPreviews))
  }
}
