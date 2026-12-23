import { identity, navigation, sectionIds } from '../../data/portfolio'
import type { Messages } from '../../i18n/es'
import { Contact } from '../sections/Contact'

export function Footer({ copy }: { copy: Messages }) {
  return (
    <footer className="site-footer" data-menu-background>
      <Contact copy={copy.contact} />
      <div className="site-container footer-inner" data-reveal="">
        <div className="footer-identity">
          <span className="brand-mark" aria-hidden="true">{identity.initials}<span>.</span></span>
          <p>© {new Date().getFullYear()} {identity.name}</p>
        </div>
        <nav aria-label={copy.footer.label}>
          {navigation.filter((item) => item !== 'contact').map((item) => (
            <a key={item} href={'#' + sectionIds[item]}>{copy.header.navigation[item]}</a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
