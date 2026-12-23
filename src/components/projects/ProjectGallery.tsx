import { useRef, useState } from 'react'
import type { Project } from '../../data/portfolio'
import { previewsFor, screenshotInfo } from '../../data/screenshots'
import type { Messages } from '../../i18n/es'
import { ArrowDownIcon, CloseIcon } from '../ui/Icons'

interface GalleryProps {
  project: Project
  copy: Messages['projects']
}

export function ProjectGallery({ project, copy }: GalleryProps) {
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)
  const count = project.screenshots.length
  if (!count) return null

  const alt = copy.entries[project.id].imageAlt[index] ?? project.name
  const adjacent = (delta: number) => (index + delta + count) % count
  const change = (delta: number) => setIndex(adjacent(delta))
  const { src, width, height } = screenshotInfo(project.screenshots[index])
  const portrait = height > width
  const hasPortraits = project.screenshots.some((item) => typeof item !== 'string' && item.height > item.width)
  const previews = previewsFor(src).filter((preview) => preview.width < width)
  const srcSet = import.meta.env.PROD && !expanded && previews.length
    ? [...previews.map(({ url, width }) => `${url} ${width}w`), src + ' ' + width + 'w'].join(', ')
    : undefined

  const sidePreview = (delta: number) => {
    if (!portrait || count < 3) return null
    const preview = screenshotInfo(project.screenshots[adjacent(delta)])
    return (
      <button
        type="button"
        className="gallery-side"
        onClick={() => change(delta)}
        aria-label={delta < 0 ? copy.previousImage : copy.nextImage}
      >
        <img src={preview.src} alt="" decoding="async" />
      </button>
    )
  }
  const controls = count > 1 && (
    <div className="gallery-controls">
      <button type="button" onClick={() => change(-1)} aria-label={copy.previousImage}><ArrowDownIcon /></button>
      <span aria-live="polite" aria-atomic="true">
        {alt}
        <small>{index + 1} / {count}</small>
      </span>
      <button type="button" onClick={() => change(1)} aria-label={copy.nextImage}><ArrowDownIcon /></button>
    </div>
  )

  return (
    <div className="project-gallery" data-portrait={portrait}>
      <div className={hasPortraits ? 'gallery-stage gallery-stage--mobile' : 'gallery-stage'}>
        {sidePreview(-1)}
        <button
          className="gallery-open"
          type="button"
          onClick={() => {
            setExpanded(true)
            modal.current?.showModal()
          }}
          aria-haspopup="dialog"
          aria-label={copy.enlarge + ' · ' + alt}
        >
          <img
            src={src}
            srcSet={srcSet}
            sizes={srcSet ? '(max-width: 870px) calc(88vw - 36px), min(50vw, 700px)' : undefined}
            width={width}
            height={height}
            decoding="async"
            alt={alt}
          />
        </button>
        {sidePreview(1)}
      </div>
      {controls}
      <dialog
        ref={modal}
        aria-label={project.name}
        onClose={() => setExpanded(false)}
        onClick={(event) => { if (event.target === event.currentTarget) modal.current?.close() }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') change(1)
          if (event.key === 'ArrowLeft') change(-1)
        }}
      >
        <div className="gallery-heading">
          {project.name}
          <button type="button" onClick={() => modal.current?.close()} aria-label={copy.close}>
            <CloseIcon />
          </button>
        </div>
        {expanded && <img src={src} alt={alt} width={width} height={height} decoding="async" />}
        {controls}
      </dialog>
    </div>
  )
}
