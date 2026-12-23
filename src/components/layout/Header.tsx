import { useEffect, useRef, useState } from 'react'
import { identity, navigation, sectionIds } from '../../data/portfolio'
import type { Messages } from '../../i18n/es'
import type { Language } from '../../i18n/useLanguage'
import { CloseIcon, MenuIcon } from '../ui/Icons'
import { LanguageSwitch } from '../ui/LanguageSwitch'

interface HeaderProps {
  copy: Messages['header']
  language: Language
  onLanguageChange: (language: Language) => void
}

export function Header({ copy, language, onLanguageChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const navigationRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const sections = navigation.map((item) => document.getElementById(sectionIds[item]))
    const about = document.getElementById(sectionIds.about)
    function updateHeader() {
      setScrolled(window.scrollY > 52)
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const marker = Math.max(125, window.innerHeight * 0.32)
      const visible = sections.findLast((element) => element && element.getBoundingClientRect().top <= marker)
      const atAbout = atEnd && window.location.hash === '#' + sectionIds.about && (about?.getBoundingClientRect().top ?? -1) >= 0
      const last = atAbout ? sectionIds.about : sectionIds.contact
      setActive(atEnd ? last : visible?.id)
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    window.addEventListener('resize', updateHeader)
    window.addEventListener('hashchange', updateHeader)
    return () => {
      window.removeEventListener('scroll', updateHeader)
      window.removeEventListener('resize', updateHeader)
      window.removeEventListener('hashchange', updateHeader)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const mobile = window.matchMedia('(max-width: 870px)')
    const closeOnDesktop = () => {
      if (!mobile.matches) setMenuOpen(false)
    }
    mobile.addEventListener('change', closeOnDesktop)

    document.body.classList.add('menu-open')
    const pageRegions = document.querySelectorAll<HTMLElement>('[data-menu-background]')
    pageRegions.forEach((region) => { region.inert = true })
    const firstLink = navigationRef.current?.querySelector<HTMLAnchorElement>('a[href]')
    firstLink?.focus({ preventScroll: true })

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (event.key !== 'Tab') return
      const lastElement = menuButtonRef.current

      if (event.shiftKey && document.activeElement === firstLink) {
        event.preventDefault()
        lastElement?.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstLink?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.classList.remove('menu-open')
      pageRegions.forEach((region) => { region.inert = false })
      mobile.removeEventListener('change', closeOnDesktop)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="site-container header-inner">
        <a
          className="brand"
          href={`#${sectionIds.home}`}
          data-menu-background
        >
          <span className="brand-mark" aria-hidden="true">
            {identity.initials}<span>.</span>
          </span>
          <span className="sr-only">{identity.shortName}</span>
          <span className="sr-only">{' · ' + copy.home}</span>
        </a>

        <nav
          ref={navigationRef}
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? ' primary-navigation--open' : ''}`}
          aria-label={copy.navigationLabel}
        >
          <ul role="list">
            {navigation.map((item) => (
              <li key={item}>
                <a
                  href={'#' + sectionIds[item]}
                  aria-current={active === sectionIds[item] ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {copy.navigation[item]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-controls flex items-center gap-2">
          <LanguageSwitch language={language} label={copy.languageLabel} onChange={onLanguageChange} />
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? copy.closeNavigation : copy.openNavigation}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
