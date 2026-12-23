export type Screenshot = string | { src: string; width: number; height: number }

export function screenshotInfo(source: Screenshot) {
  return typeof source === 'string' ? { src: source, width: 1920, height: 1080 } : source
}

export function previewsFor(source: string) {
  return [768, 1280].map((width) => ({
    width,
    url: source.replace(/\.webp$/, `-${width}.webp`),
  }))
}
