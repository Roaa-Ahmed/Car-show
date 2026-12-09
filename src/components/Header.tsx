import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useI18n } from '../i18n'
import { useTheme } from '../lib/theme'
import { navLinks } from '../data/site'
import { lockScroll } from '../lib/scroll'

export function Header() {
  const { dict, lang, setLang } = useI18n()
  const { theme, toggle } = useTheme()
  const { pathname } = useLocation()
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    lockScroll(open)
    return () => lockScroll(false)
  }, [open])

  const mode = pathname.startsWith('/rent') ? 'rent' : pathname.startsWith('/buy') ? 'buy' : null

  return (
    <>
      <header className={`site-header ${stuck ? 'is-stuck' : ''} ${open ? 'is-open' : ''}`}>
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="AURUM MOTORS">
            <span className="brand-main">AURUM</span>
            <span className="brand-sub">MOTORS</span>
          </Link>

          <nav className="header-nav" aria-label="Primary">
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
                {dict.nav[l.key]}
              </NavLink>
            ))}
          </nav>

          <div className="header-tools">
            <div className="mode-switch" data-mode={mode ?? 'none'}>
              <span className="mode-thumb" aria-hidden />
              <Link to="/rent" className={`mode-option ${mode === 'rent' ? 'is-active' : ''}`}>
                {dict.nav.rent}
              </Link>
              <Link to="/buy" className={`mode-option ${mode === 'buy' ? 'is-active' : ''}`}>
                {dict.nav.buy}
              </Link>
            </div>

            <button className="icon-btn" onClick={toggle} aria-label={dict.ui.theme} title={theme === 'dark' ? dict.ui.light : dict.ui.dark}>
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <circle cx="12" cy="12" r="4.2" />
                  <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M20.4 14.6A8.6 8.6 0 019.4 3.6a8.6 8.6 0 1011 11z" />
                </svg>
              )}
            </button>

            <button className="lang-btn" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label={dict.ui.language}>
              <span className={lang === 'en' ? 'is-current' : ''}>EN</span>
              <span className="lang-sep">/</span>
              <span className={lang === 'ar' ? 'is-current' : ''}>ع</span>
            </button>

            <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? dict.ui.menuClose : dict.nav.menu}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="menu-inner">
              <nav className="menu-nav">
                {navLinks.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link to={l.to} className="menu-link" onClick={() => setOpen(false)}>
                      <span className="menu-index">0{i + 1}</span>
                      <span className="menu-label">{dict.nav[l.key]}</span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="menu-foot">
                <div className="menu-foot-row">
                  <button className="text-btn" onClick={toggle}>
                    {theme === 'dark' ? dict.ui.light : dict.ui.dark}
                  </button>
                  <button className="text-btn" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>
                    {lang === 'en' ? 'العربية' : 'English'}
                  </button>
                </div>
                <p className="menu-demo">{dict.ui.demoNote}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
