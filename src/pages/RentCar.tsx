import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Page } from '../components/Page'
import { Reveal } from '../components/motion'
import { Num } from '../components/Num'
import { BookingFlow } from '../components/BookingFlow'
import { useI18n } from '../i18n'
import { findRental, rentalFleet } from '../data/cars'
import { site } from '../data/site'
import { addDays, diffDays, iso, startOfToday } from '../lib/dates'
import { NotFound } from './NotFound'

export function RentCar() {
  const { slug = '' } = useParams()
  const car = findRental(slug)
  const { dict, money, num, weekday } = useI18n()
  const [active, setActive] = useState(0)
  const [booking, setBooking] = useState(false)
  const [pickup, setPickup] = useState(iso(addDays(startOfToday(), 1)))
  const [dropoff, setDropoff] = useState(iso(addDays(startOfToday(), 4)))
  const [location, setLocation] = useState(site.locations[0].id)

  if (!car || !car.rent) return <NotFound />

  const days = Math.max(car.rent.minDays, diffDays(pickup, dropoff) || car.rent.minDays)
  const total = car.rent.perDay * days

  const availability = useMemo(() => {
    const base = startOfToday()
    return Array.from({ length: 14 }, (_, i) => {
      const d = addDays(base, i)
      const key = iso(d)
      return { date: d, key, booked: car.rent!.unavailable.includes(key) }
    })
  }, [car])

  const specs = [
    { label: dict.specs.engine, value: car.engine },
    { label: dict.specs.power, value: `${num(car.power)} hp`, ltr: true },
    { label: dict.specs.torque, value: `${num(car.torque)} Nm`, ltr: true },
    { label: dict.specs.zeroTo100, value: `${car.zeroTo100.toFixed(1)} s`, ltr: true },
    { label: dict.specs.topSpeed, value: `${num(car.topSpeed)} km/h`, ltr: true },
    { label: dict.specs.transmission, value: dict.values[car.transmission] },
    { label: dict.specs.drivetrain, value: dict.values[car.drivetrain.toLowerCase() as 'awd' | 'rwd' | 'fwd'] },
    { label: dict.specs.seats, value: num(car.seats) },
    { label: dict.specs.doors, value: num(car.doors) },
    { label: dict.specs.consumption, value: car.consumption, ltr: true },
    { label: dict.specs.boot, value: `${num(car.boot)} L`, ltr: true },
    { label: dict.specs.year, value: String(car.year), ltr: true },
  ]

  const others = rentalFleet.filter((c) => c.slug !== car.slug).slice(0, 3)
  const copy = dict.cars[car.slug as keyof typeof dict.cars]

  return (
    <Page className="detail-page">
      <div className="detail-top">
        <Link to="/rent" className="back-link">
          ← {dict.nav.rent}
        </Link>
        <span className="eyebrow">
          {car.series} · {car.year}
        </span>
      </div>

      <div className="detail-layout">
        <div className="detail-main">
          <div className="gallery">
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

          <div className="detail-intro">
            <h1 className="display detail-title">{car.name}</h1>
            <p className="detail-tagline">{copy.tagline}</p>
            <p className="detail-blurb">{copy.blurb}</p>
          </div>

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

          <section className="detail-section">
            <h2>{dict.rent.includedTitle}</h2>
            <ul className="included-list">
              {dict.rent.includedList.map((item) => (
                <li key={item}>
                  <span className="tick" aria-hidden>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="detail-section">
            <h2>{dict.rent.availability}</h2>
            <p className="section-lead-sm">{dict.rent.availabilityLead}</p>
            <div className="availability-strip">
              {availability.map((d) => (
                <div key={d.key} className={`avail-day ${d.booked ? 'is-booked' : ''}`}>
                  <span>{weekday(d.date)}</span>
                  <strong>{d.date.getDate()}</strong>
                  <em>{d.booked ? dict.ui.unavailable : dict.ui.available}</em>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="detail-aside">
          <div className="booking-card">
            <div className="booking-price">
              <strong>{money(car.rent.perDay)}</strong>
              <span>{dict.ui.perDay}</span>
            </div>
            <p className="booking-min">{dict.rent.minDays(car.rent.minDays)}</p>

            <label className="field">
              <span>{dict.rent.pickupDate}</span>
              <input type="date" min={iso(startOfToday())} value={pickup} onChange={(e) => setPickup(e.target.value)} />
            </label>
            <label className="field">
              <span>{dict.rent.returnDate}</span>
              <input type="date" min={pickup} value={dropoff} onChange={(e) => setDropoff(e.target.value)} />
            </label>
            <label className="field">
              <span>{dict.rent.pickup}</span>
              <select value={location} onChange={(e) => setLocation(e.target.value)}>
                {site.locations.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name.en}
                  </option>
                ))}
              </select>
            </label>

            <div className="booking-calc">
              <div>
                <span>
                  {money(car.rent.perDay)} × {dict.ui.days(days)}
                </span>
                <strong>{money(total)}</strong>
              </div>
              <div className="booking-calc-note">
                <span>{dict.rent.summaryDeposit}</span>
                <strong>{money(Math.round(total * 0.2))}</strong>
              </div>
            </div>

            <button className="btn btn-solid btn-block" onClick={() => setBooking(true)}>
              {dict.rent.reserve}
            </button>
            <p className="demo-note">{dict.ui.demoNote}</p>
          </div>

          <div className="aside-note">
            <span className="eyebrow">{dict.rent.locationNote}</span>
            <strong>{site.locations.find((l) => l.id === location)?.name.en}</strong>
            <span>{site.locations.find((l) => l.id === location)?.address.en}</span>
            <span>{site.locations.find((l) => l.id === location)?.hours.en}</span>
          </div>
        </aside>
      </div>

      <section className="more-cars">
        <div className="section-head-sm">
          <h2>{dict.rent.fleetTitle}</h2>
          <Link to="/rent" className="text-btn">
            {dict.ui.viewAll} ↗
          </Link>
        </div>
        <div className="more-grid">
          {others.map((c) => (
            <Reveal key={c.slug}>
              <Link to={`/rent/${c.slug}`} className="more-card">
                <img src={c.images.hero} alt={c.name} loading="lazy" />
                <div>
                  <strong>{c.name}</strong>
                  <span>
                    {money(c.rent!.perDay)} · {dict.ui.perDay}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <AnimatePresence>{booking && <BookingFlow car={car} initial={{ pickup, dropoff, location }} onClose={() => setBooking(false)} />}</AnimatePresence>
    </Page>
  )
}
