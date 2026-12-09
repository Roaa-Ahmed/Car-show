import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Page } from '../components/Page'
import { Reveal, SplitText } from '../components/motion'
import { Num } from '../components/Num'
import { CarCard } from '../components/CarCard'
import { useI18n } from '../i18n'
import { cars, rentalFleet } from '../data/cars'
import { site } from '../data/site'

export function Home() {
  const { dict, money, num, dir } = useI18n()
  const reduce = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroImgY = useTransform(heroProgress, [0, 1], ['0%', '16%'])
  const heroImgScale = useTransform(heroProgress, [0, 1], [1.02, 1.16])
  const heroTextY = useTransform(heroProgress, [0, 1], ['0%', '-38%'])
  const heroFade = useTransform(heroProgress, [0, 0.75], [1, 0])

  const { scrollYProgress: railProgress } = useScroll({ target: railRef, offset: ['start start', 'end end'] })
  const railX = useTransform(railProgress, [0, 1], [0, dir === 'rtl' ? distance : -distance])

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 48))
    }
    measure()
    window.addEventListener('resize', measure)
    const t = setTimeout(measure, 600)
    return () => {
      window.removeEventListener('resize', measure)
      clearTimeout(t)
    }
  }, [])

  const feature = cars[0]

  return (
    <Page className="home">
      <section className="hero" ref={heroRef} id="top">
        <motion.div className="hero-media" style={reduce ? undefined : { y: heroImgY, scale: heroImgScale }}>
          <img src="/media/onestudio.jpg" alt="" fetchPriority="high" />
        </motion.div>
        <div className="hero-vignette" aria-hidden />
        <div className="hero-grain" aria-hidden />

        <motion.div className="hero-content" style={reduce ? undefined : { y: heroTextY, opacity: heroFade }}>
          <div className="hero-top">
            <span className="eyebrow">{dict.hero.kicker}</span>
            <span className="eyebrow hero-top-right">{dict.hero.since}</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-word">AURUM</span>
            <span className="hero-word-sub">MOTORS</span>
          </h1>

          <div className="hero-bottom">
            <ul className="hero-specs">
              <li>
                <span>{dict.specs.engine}</span>
                <strong>{feature.engine}</strong>
              </li>
              <li>
                <span>{dict.specs.power}</span>
                <strong>
                  <Num>
                    {num(feature.power)} <em>hp</em>
                  </Num>
                </strong>
              </li>
              <li>
                <span>{dict.specs.zeroTo100}</span>
                <strong>
                  <Num>
                    {feature.zeroTo100.toFixed(1)} <em>s</em>
                  </Num>
                </strong>
              </li>
              <li>
                <span>{dict.specs.topSpeed}</span>
                <strong>
                  <Num>
                    {num(feature.topSpeed)} <em>km/h</em>
                  </Num>
                </strong>
              </li>
            </ul>

            <p className="hero-lead">{dict.hero.lead}</p>

            <div className="hero-actions">
              <Link to="/rent" className="btn btn-solid">
                {dict.hero.primary}
              </Link>
              <Link to="/buy" className="btn btn-ghost">
                {dict.hero.secondary}
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="hero-scroll">
          <span>{dict.ui.scroll}</span>
          <i aria-hidden />
        </div>
      </section>

      <section className="modes">
        <div className="section-head">
          <span className="eyebrow">{dict.home.modesKicker}</span>
          <h2 className="display">
            <SplitText text={dict.home.modesTitle} />
          </h2>
          <p className="section-lead">{dict.home.modesLead}</p>
        </div>

        <div className="modes-grid">
          <Reveal className="mode-panel" delay={0.05}>
            <Link to="/rent" className="mode-card">
              <div className="mode-media">
                <img src="/media/gx63.jpg" alt="" loading="lazy" />
              </div>
              <div className="mode-body">
                <span className="mode-index">01</span>
                <h3>{dict.home.rentTitle}</h3>
                <p>{dict.home.rentBody}</p>
                <div className="mode-foot">
                  <span>{dict.home.rentMeta}</span>
                  <span className="arrow">{dict.ui.viewFleet} ↗</span>
                </div>
              </div>
            </Link>
          </Reveal>

          <Reveal className="mode-panel" delay={0.15}>
            <Link to="/buy" className="mode-card">
              <div className="mode-media">
                <img src="/media/studiopair.jpg" alt="" loading="lazy" />
              </div>
              <div className="mode-body">
                <span className="mode-index">02</span>
                <h3>{dict.home.buyTitle}</h3>
                <p>{dict.home.buyBody}</p>
                <div className="mode-foot">
                  <span>{dict.home.buyMeta}</span>
                  <span className="arrow">{dict.ui.explore} ↗</span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className={`rail ${reduce ? 'rail--static' : ''}`} ref={railRef}>
        <div className="rail-sticky">
          <div className="rail-head">
            <div>
              <span className="eyebrow">{dict.home.fleetKicker}</span>
              <h2 className="display">{dict.home.fleetTitle}</h2>
            </div>
            <p className="rail-lead">{dict.home.fleetLead}</p>
          </div>

          <motion.div className="rail-track" ref={trackRef} style={reduce ? undefined : { x: railX }}>
            {rentalFleet.map((car, i) => (
              <div className="rail-item" key={car.slug}>
                <CarCard car={car} mode="rent" index={i} />
              </div>
            ))}
            <Link to="/rent" className="rail-more">
              <span className="rail-more-num">{String(rentalFleet.length).padStart(2, '0')}</span>
              <span className="rail-more-label">{dict.ui.viewFleet}</span>
              <span className="rail-more-arrow">↗</span>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="series">
        <div className="section-head">
          <span className="eyebrow">{dict.home.seriesKicker}</span>
          <h2 className="display">
            <SplitText text={dict.home.seriesTitle} />
          </h2>
          <p className="section-lead">{dict.home.seriesLead}</p>
        </div>

        <div className="series-rail">
          {site.series.map((s) => (
            <Link to="/buy" className="series-panel" key={s.id}>
              <img src={s.image} alt="" loading="lazy" />
              <div className="series-overlay" />
              <span className="series-code">{s.code}</span>
              <span className="series-name">{s.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="numbers">
        <div className="numbers-intro">
          <span className="eyebrow">{dict.home.numbersKicker}</span>
          <h2 className="display">
            <SplitText text={dict.home.numbersTitle} />
          </h2>
          <p className="section-lead">{dict.home.numbersLead}</p>
        </div>
        <div className="numbers-grid">
          {dict.home.numbers.map((n, i) => (
            <Reveal key={n.label} delay={i * 0.08} className="number-item">
              <strong>
                <Num>{n.value}</Num>
              </strong>
              <span>{n.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="quote">
        <Reveal>
          <blockquote className="quote-text">“{dict.home.quote}”</blockquote>
          <cite>{dict.home.quoteBy}</cite>
        </Reveal>
      </section>

      <section className="cta">
        <img className="cta-bg" src="/media/lighttrails.jpg" alt="" loading="lazy" />
        <div className="cta-inner">
          <span className="eyebrow">{dict.home.ctaKicker}</span>
          <h2 className="display">
            <SplitText text={dict.home.ctaTitle} />
          </h2>
          <p>{dict.home.ctaBody}</p>
          <div className="hero-actions">
            <Link to="/rent" className="btn btn-solid">
              {dict.home.ctaPrimary}
            </Link>
            <Link to="/buy" className="btn btn-ghost">
              {dict.home.ctaSecondary}
            </Link>
          </div>
          <p className="cta-price">
            {money(6800)} — {money(12400000)}
          </p>
        </div>
      </section>
    </Page>
  )
}
