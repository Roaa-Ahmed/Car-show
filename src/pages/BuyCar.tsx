import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Page } from '../components/Page'
import { Reveal } from '../components/motion'
import { Num } from '../components/Num'
import { CarViewer3D } from '../components/CarViewer3D'
import { ViewingFlow } from '../components/ViewingFlow'
import { useI18n } from '../i18n'
import { findShowroomCar, showroom } from '../data/cars'
import { NotFound } from './NotFound'

export function BuyCar() {
  const { slug = '' } = useParams()
  const car = findShowroomCar(slug)
  const { dict, money, num } = useI18n()
  const [paint, setPaint] = useState(car?.colours[0].hex ?? '#8c1220')
  const [viewing, setViewing] = useState(false)
  const [active, setActive] = useState(0)

  if (!car || !car.buy) return <NotFound />

  const copy = dict.cars[car.slug as keyof typeof dict.cars]
  const specs = [
    { label: dict.specs.engine, value: car.engine },
    { label: dict.specs.power, value: `${num(car.power)} hp`, ltr: true },
    { label: dict.specs.torque, value: `${num(car.torque)} Nm`, ltr: true },
    { label: dict.specs.zeroTo100, value: `${car.zeroTo100.toFixed(1)} s`, ltr: true },
    { label: dict.specs.topSpeed, value: `${num(car.topSpeed)} km/h`, ltr: true },
    { label: dict.specs.transmission, value: dict.values[car.transmission] },
    { label: dict.specs.drivetrain, value: dict.values[car.drivetrain.toLowerCase() as 'awd' | 'rwd' | 'fwd'] },
    { label: dict.specs.consumption, value: car.consumption, ltr: true },
    { label: dict.specs.seats, value: num(car.seats) },
    { label: dict.specs.boot, value: `${num(car.boot)} L`, ltr: true },
    { label: dict.specs.weight, value: `${num(car.weight)} kg`, ltr: true },
    { label: dict.specs.year, value: String(car.year), ltr: true },
    { label: dict.specs.mileage, value: `${num(car.buy.mileage)} km`, ltr: true },
    { label: dict.specs.owners, value: num(car.buy.owners) },
    { label: dict.specs.warranty, value: car.buy.warranty },
    {
      label: dict.specs.status,
      value: car.buy.status === 'available' ? dict.ui.available : car.buy.status === 'reserved' ? dict.ui.reserved : dict.ui.incoming,
    },
  ]

  const others = showroom.filter((c) => c.slug !== car.slug).slice(0, 3)

  return (
    <Page className="detail-page buy-detail">
      <div className="detail-top">
        <Link to="/buy" className="back-link">
          ← {dict.nav.buy}
        </Link>
        <span className="eyebrow">
          {car.series} · {car.year}
        </span>
      </div>

      <section className="viewer-section">
        <div className="viewer-head">
          <div>
            <span className="eyebrow">{dict.buy.viewerKicker}</span>
            <h1 className="display viewer-title">{car.name}</h1>
            <p className="viewer-lead">{dict.buy.viewerLead}</p>
          </div>
          <div className="viewer-paint">
            <span className="filter-label">{dict.buy.colourTitle}</span>
            <div className="swatches">
              {car.colours.map((c) => (
                <button
                  key={c.id}
                  className={`swatch ${paint === c.hex ? 'is-active' : ''}`}
                  style={{ background: c.hex }}
                  onClick={() => setPaint(c.hex)}
                  aria-label={c.name.en}
                  title={c.name.en}
                />
              ))}
            </div>
            <span className="paint-name">{car.colours.find((c) => c.hex === paint)?.name.en}</span>
          </div>
        </div>

        <CarViewer3D paint={paint} poster={car.images.hero} className="viewer-main" />
        <p className="viewer-note">{dict.buy.viewerNote}</p>
      </section>

      <div className="detail-layout">
        <div className="detail-main">
          <div className="detail-intro">
            <p className="detail-tagline">{copy.tagline}</p>
            <p className="detail-blurb">{copy.blurb}</p>
          </div>

          <section className="detail-section">
            <h2>{dict.ui.gallery}</h2>
            <div className="gallery gallery-inline">
              <div className="gallery-main">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={active}
                    src={car.images.gallery[active]}
                    alt={car.name}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </AnimatePresence>
              </div>
              <div className="gallery-thumbs">
                {car.images.gallery.map((img, i) => (
                  <button key={img + i} className={`thumb ${i === active ? 'is-active' : ''}`} onClick={() => setActive(i)} aria-label={`${car.name} ${i + 1}`}>
                    <img src={img} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="detail-section">
            <h2>{dict.ui.specs}</h2>
            <dl className="spec-grid">
              {specs.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.ltr ? <Num>{s.value}</Num> : s.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="detail-section">
            <h2>{dict.ui.features}</h2>
            <ul className="feature-chips">
              {car.features.map((f) => (
                <li key={f}>{dict.features[f]}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="detail-aside">
          <div className="booking-card">
            <span className="eyebrow">{dict.specs.status}</span>
            <div className="booking-price">
              <strong>{money(car.buy.price)}</strong>
            </div>
            <p className="booking-min">
              {dict.buy.monthly} {money(car.buy.monthly)}
            </p>
            <p className="finance-inline">{dict.buy.financeNote}</p>
            <button className="btn btn-solid btn-block" onClick={() => setViewing(true)}>
              {dict.buy.viewing}
            </button>
            <button className="btn btn-ghost btn-block" disabled={car.buy.status !== 'available'}>
              {car.buy.status === 'available' ? dict.buy.reserveCar : dict.buy.statusNote}
            </button>
            <p className="demo-note">{dict.ui.demoNote}</p>
          </div>

          <div className="aside-note">
            <span className="eyebrow">{dict.buy.reserveNote}</span>
            <span>{dict.about.hours}</span>
            <strong>09:00 — 22:00</strong>
          </div>
        </aside>
      </div>

      <section className="more-cars">
        <div className="section-head-sm">
          <h2>{dict.buy.title}</h2>
          <Link to="/buy" className="text-btn">
            {dict.ui.viewAll} ↗
          </Link>
        </div>
        <div className="more-grid">
          {others.map((c) => (
            <Reveal key={c.slug}>
              <Link to={`/buy/${c.slug}`} className="more-card">
                <img src={c.images.hero} alt={c.name} loading="lazy" />
                <div>
                  <strong>{c.name}</strong>
                  <span>{money(c.buy!.price)}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <AnimatePresence>{viewing && <ViewingFlow car={car} onClose={() => setViewing(false)} />}</AnimatePresence>
    </Page>
  )
}
