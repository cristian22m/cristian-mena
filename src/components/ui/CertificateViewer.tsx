import { useEffect, useRef, type CSSProperties } from 'react'
import type { Certificate } from '../../data/certificates'
import type { Messages } from '../../i18n/es'
import { CloseIcon } from './Icons'

interface ViewerProps {
  certificate: Certificate
  copy: Messages['experience']['academic']
  onClose: () => void
}

export function CertificateViewer({ certificate, copy, onClose }: ViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { id, image, issuer, year } = certificate
  const title = id === 'anatom' ? copy.anatom + ' · ' + copy.award : copy[id]
  const alt = id === 'anatom'
    ? [title, copy.event, copy.category].join(' · ')
    : [title, issuer, year].join(' · ')

  useEffect(() => {
    const viewer = dialog.current
    if (viewer && !viewer.open) viewer.showModal()
  }, [])

  return (
    <dialog
      className="certificate-dialog"
      ref={dialog}
      style={{ '--ratio': certificate.ratio } as CSSProperties}
      aria-labelledby="certificate-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <header className="certificate-header">
        <div>
          <h3 id="certificate-title">{title}</h3>
          <p>{issuer} · {year}</p>
        </div>
        <button type="button" aria-label={copy.viewer.close} onClick={() => dialog.current?.close()}>
          <CloseIcon />
        </button>
      </header>
      <div className="certificate-stage">
        <img src={image} alt={alt} />
      </div>
    </dialog>
  )
}
