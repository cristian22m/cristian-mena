import { useState, type FormEvent } from 'react'
import { contact } from '../../data/portfolio'
import type { Messages } from '../../i18n/es'
import { SendIcon } from '../ui/Icons'

type FormCopy = Messages['contact']['form']
type Status = 'idle' | 'sending' | 'slow' | 'required' | 'sent' | 'failed'
const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? contact.web3FormsKey

export function ContactForm({ copy }: { copy: FormCopy }) {
  const [status, setStatus] = useState<Status>('idle')
  const [draft, setDraft] = useState('')
  const sending = status === 'sending' || status === 'slow'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    const form = event.currentTarget
    const fields = new FormData(form)
    const name = String(fields.get('name')).trim()
    const email = String(fields.get('email')).trim()
    const message = String(fields.get('message')).trim()
    if (fields.get('botcheck')) return

    if (!name || !message) {
      setStatus('required')
      form.querySelector<HTMLElement>(name ? 'textarea' : 'input[name="name"]')?.focus()
      return
    }

    const subject = 'Contacto desde el portafolio de Cristian Mena'
    const body = `${message}\r\n\r\n${name}\r\n${email}`
    setDraft(`mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
    if (!accessKey) {
      setStatus('failed')
      return
    }
    setStatus('sending')
    const slowTimer = window.setTimeout(() => setStatus('slow'), 12000)

    try {
      fields.set('access_key', accessKey)
      fields.set('subject', subject)
      fields.set('name', name)
      fields.set('email', email)
      fields.set('message', message)
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
        signal: AbortSignal.timeout(30000),
      })
      const result = await response.json()
      if (response.ok && (result.success === true || result.success === 'true')) {
        form.reset()
        setDraft('')
        setStatus('sent')
      } else {
        setStatus('failed')
      }
    } catch {
      setStatus('failed')
    } finally {
      window.clearTimeout(slowTimer)
    }
  }

  return (
    <form
      className="contact-form"
      data-reveal=""
      action="https://api.web3forms.com/submit"
      method="post"
      onSubmit={submit}
      onInput={() => {
        setStatus('idle')
        setDraft('')
      }}
      aria-busy={sending}
    >
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" hidden />
      <label>
        {copy.name}
        <input name="name" autoComplete="name" placeholder={copy.nameHint} required maxLength={100} readOnly={sending} />
      </label>
      <label>
        {copy.email}
        <input type="email" name="email" autoComplete="email" placeholder={copy.emailHint} required maxLength={254} readOnly={sending} />
      </label>
      <label className="message-field">
        {copy.message}
        <textarea name="message" placeholder={copy.messageHint} required maxLength={3000} rows={4} readOnly={sending} />
      </label>
      <div className="contact-submit">
        <p className="form-feedback" role="status" data-state={status}>
          {status !== 'idle' && status !== 'sending' && copy[status]}
          {(status === 'slow' || status === 'failed') && <a href={draft}>{copy.openEmail}</a>}
        </p>
        <button type="submit" className="button button--primary" disabled={sending}>
          {sending ? copy.sending : copy.send}
          <SendIcon />
        </button>
      </div>
    </form>
  )
}
