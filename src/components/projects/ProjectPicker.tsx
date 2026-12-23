import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { projects } from '../../data/portfolio'
import type { Messages } from '../../i18n/es'
import { ArrowDownIcon, CheckIcon, CloseIcon } from '../ui/Icons'
import { ProjectIcon } from './ProjectIcon'

interface PickerProps {
  copy: Messages['projects']
  selected: number
  onSelect: (index: number) => void
}

function ProjectOptions({ copy, selected, onSelect, mobile }: PickerProps & { mobile?: boolean }) {
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = projects.length - 1
    const targets: Record<string, number> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    const next = targets[event.key]
    if (next === undefined) return
    event.preventDefault()
    event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus()
  }

  return (
    <div className="project-options" role="group" aria-label={copy.select}>
      {projects.map((item, index) => (
        <button
          type="button"
          key={item.id}
          aria-pressed={selected === index}
          onClick={() => onSelect(index)}
          onKeyDown={(event) => navigate(event, index)}
        >
          <ProjectIcon project={item} />
          <span>
            <strong>{item.name}</strong>
            <small>{copy.categories[item.kind]}</small>
          </span>
          {mobile ? <CheckIcon /> : <ArrowDownIcon />}
        </button>
      ))}
    </div>
  )
}

function ProjectSheet({ copy, selected, onSelect, onClose }: PickerProps & { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const sheet = dialog.current
    if (!sheet) return
    if (!sheet.open) sheet.showModal()
    sheet.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus()
    const mobile = window.matchMedia('(max-width: 870px)')
    const dismiss = () => sheet.close()
    mobile.addEventListener('change', dismiss)
    window.addEventListener('hashchange', dismiss)
    return () => {
      mobile.removeEventListener('change', dismiss)
      window.removeEventListener('hashchange', dismiss)
    }
  }, [])

  function choose(index: number) {
    dialog.current?.close()
    onSelect(index)
  }

  return (
    <dialog
      className="project-sheet"
      ref={dialog}
      aria-labelledby="project-sheet-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <header>
        <h3 id="project-sheet-title">{copy.select}</h3>
        <button type="button" aria-label={copy.closePicker} onClick={() => dialog.current?.close()}>
          <CloseIcon />
        </button>
      </header>
      <ProjectOptions copy={copy} selected={selected} onSelect={choose} mobile />
    </dialog>
  )
}

export function ProjectPicker(props: PickerProps) {
  const { copy, selected, onSelect } = props
  const [open, setOpen] = useState(false)
  const current = projects[selected]

  return (
    <div className="project-picker" data-reveal="">
      <h2 id="projects-title">{copy.title}</h2>
      <ProjectOptions {...props} />
      <div className="project-select">
        <button type="button" aria-label={copy.previous} onClick={() => onSelect(selected - 1)}>
          <ArrowDownIcon />
        </button>
        <button
          type="button"
          className="project-trigger"
          aria-label={copy.select + ' · ' + current.name}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <ProjectIcon project={current} />
          <span>{current.name}</span>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" aria-label={copy.next} onClick={() => onSelect(selected + 1)}>
          <ArrowDownIcon />
        </button>
      </div>
      {open && <ProjectSheet {...props} onClose={() => setOpen(false)} />}
    </div>
  )
}
