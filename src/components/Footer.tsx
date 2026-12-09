import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { site } from '../data/site'
import { Reveal } from './motion'

export function Footer() {
  const { dict, money } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Reveal>
          <p className="footer-tagline">{dict.footer.tagline}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="footer-wordmark" aria-hidden>
            <span>AURUM</span>
            <span className="footer-wordmark-sub">MOTORS</span>
          </div>
        </Reveal>
      </div>

      <div className="footer-grid">
        <div className="footer-col">
          <h4>{dict.footer.explore}</h4>
          <Link to="/rent">{dict.nav.rent}</Link>
          <Link to="/buy">{dict.nav.buy}</Link>
          <Link to="/about">{dict.nav.about}</Link>
          <Link to="/contact">{dict.nav.contact}</Link>
        </div>
        <div className="footer-col">
          <h4>{dict.footer.house}</h4>
          {site.locations.slice(0, 3).map((l) => (
            <span key={l.id}>{l.name.en}</span>
          ))}
          <span>{site.phone}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div className="footer-col footer-col-wide">
          <h4>{dict.footer.credits}</h4>
          <p className="credit-line">
            <span>{site.credits.photography.label}</span>
            <a href={site.credits.photography.url} target="_blank" rel="noreferrer">
              Pexels License
            </a>
          </p>
          <p className="credit-line">
            <span>{site.credits.model.label}</span>
            <a href={site.credits.model.url} target="_blank" rel="noreferrer">
              Khronos Group · CC BY 4.0
            </a>
          </p>
          <p className="credit-line">
            <span>{site.credits.type.label}</span>
            <a href={site.credits.type.url} target="_blank" rel="noreferrer">
              SIL Open Font License
            </a>
          </p>
          <p className="credit-ids">{site.credits.photography.body}</p>
        </div>
        <div className="footer-col">
          <h4>{dict.footer.legal}</h4>
          <p className="footer-legal">{dict.footer.legalBody}</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>{dict.footer.rights.replace('2026', String(year))}</span>
        <span className="footer-prices">
          {money(6800)} — {money(12400000)}
        </span>
        <a href="#top" className="footer-top-link">
          {dict.ui.top} ↑
        </a>
      </div>
    </footer>
  )
}
