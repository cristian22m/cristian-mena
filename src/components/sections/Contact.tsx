import { useEffect, useRef, useState } from 'react'
import { contact, sectionIds } from '../../data/portfolio'
import type { Messages } from '../../i18n/es'
import { CheckIcon, CopyIcon, MailIcon } from '../ui/Icons'
import { SocialLinks } from '../ui/SocialLinks'
import { ContactForm } from './ContactForm'

export function Contact({ copy }: { copy: Messages['contact'] }) {
  const [notice, setNotice] = useState<'emailCopied' | 'copyManually' | null>(null)
  const emailText = useRef<HTMLSpanElement>(null)
  const resetTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(resetTimer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setNotice('emailCopied')
    } catch {
      if (emailText.current) window.getSelection()?.selectAllChildren(emailText.current)
      setNotice('copyManually')
    }
    window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setNotice(null), 2600)
  }

  return (
    <section className="contact-section" id={sectionIds.contact} aria-labelledby="contact-title">
      <div className="site-container contact-panel">
        <div className="contact-intro" data-reveal="">
          <h2 id="contact-title">
            {copy.title}
            <svg viewBox="0 0 138 72" aria-hidden="true">
              <path d="M3 52c19 1 45-6 45-20 0-11-20-5-14 10 7 19 37 14 58-9" strokeDasharray="4 7" />
              <path d="m88 23 45-18-15 46-10-19-20-9Zm20 9 25-27" />
            </svg>
          </h2>
          <p className="contact-description">{copy.description}</p>
          <div className="contact-email">
            <a href={'mailto:' + contact.email}><MailIcon /><span ref={emailText}>{contact.email}</span></a>
            <button type="button" onClick={copyEmail} title={copy.copyEmail} aria-label={copy.copyEmail}>
              {notice === 'emailCopied' ? <CheckIcon /> : <CopyIcon />}
            </button>
            <span className="copy-notice" role="status">{notice && copy[notice]}</span>
          </div>
          <SocialLinks label={copy.profilesLabel} />
        </div>
        <ContactForm copy={copy.form} />
      </div>
    </section>
  )
}
