import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Car } from '../data/cars'
import { site } from '../data/site'
import { useI18n } from '../i18n'
import { lockScroll } from '../lib/scroll'
import { diffDays, iso, refCode, startOfToday } from '../lib/dates'

type Props = {
  car: Car
  initial: { pickup: string; dropoff: string; location: string }
  onClose: () => void
}

export function BookingFlow({ car, initial, onClose }: Props) {
  const { dict, money, date } = useI18n()
  const [step, setStep] = useState(0)
  const [pickup, setPickup] = useState(initial.pickup)
  const [dropoff, setDropoff] = useState(initial.dropoff)
  const [location, setLocation] = useState(initial.location)
  const [extras, setExtras] = useState<string[]>([])
  const [driver, setDriver] = useState({ name: '', phone: '', email: '', licence: '', age: false })
  const [reference, setReference] = useState('')

  const rent = car.rent!
  const days = Math.max(rent.minDays, diffDays(pickup, dropoff) || rent.minDays)
  const rate = rent.perDay * days

  const extrasTotal = useMemo(
    () =>
      dict.rent.extras.reduce((sum, e) => {
        if (!extras.includes(e.id)) return sum
        return sum + (e.id === 'seat' ? e.price : e.price * days)
      }, 0),
    [extras, days, dict],
  )

  const total = rate + extrasTotal
  const deposit = Math.round(total * 0.2)

  useEffect(() => {
    lockScroll(true)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const toggleExtra = (id: string) =>
    setExtras((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const canContinue =
    step === 0
      ? days >= rent.minDays
      : step === 1
        ? driver.name.trim().length > 1 && driver.phone.trim().length > 6 && driver.licence.trim().length > 2 && driver.age
        : true

  const confirm = () => {
    setReference(refCode('AU'))
    setStep(3)
  }

  const minDate = iso(startOfToday())

  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <button className="overlay-scrim" onClick={onClose} aria-label={dict.ui.close} />
      <motion.aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label={dict.rent.bookingTitle}
        initial={{ x: '6%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '8%', opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <header className="drawer-head">
          <div>
            <span className="drawer-kicker">{car.name}</span>
            <h2>{step === 3 ? dict.rent.successTitle : dict.rent.bookingTitle}</h2>
          </div>
          <button className="drawer-close" onClick={onClose} aria-label={dict.ui.close}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        {step < 3 && (
          <div className="steps">
            {[dict.rent.stepDates, dict.rent.stepDriver, dict.rent.stepConfirm].map((label, i) => (
              <div key={label} className={`step ${i === step ? 'is-active' : ''} ${i < step ? 'is-done' : ''}`}>
                <span className="step-dot">{i < step ? '✓' : i + 1}</span>
                <span className="step-label">{label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="drawer-body">
          <AnimatePresence mode="wait" initial={false}>
            {step === 0 && (
              <motion.div key="dates" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                <div className="field-grid">
                  <label className="field">
                    <span>{dict.rent.pickupDate}</span>
                    <input type="date" min={minDate} value={pickup} onChange={(e) => setPickup(e.target.value)} />
                  </label>
                  <label className="field">
                    <span>{dict.rent.returnDate}</span>
                    <input type="date" min={pickup} value={dropoff} onChange={(e) => setDropoff(e.target.value)} />
                  </label>
                </div>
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

                <div className="drawer-section-head">
                  <h3>{dict.rent.extrasTitle}</h3>
                </div>
                <ul className="extra-list">
                  {dict.rent.extras.map((e) => (
                    <li key={e.id}>
                      <label className={`extra ${extras.includes(e.id) ? 'is-on' : ''}`}>
                        <input type="checkbox" checked={extras.includes(e.id)} onChange={() => toggleExtra(e.id)} />
                        <span className="extra-box" aria-hidden />
                        <span className="extra-text">
                          <strong>{e.label}</strong>
                          <em>{e.note}</em>
                        </span>
                        <span className="extra-price">{e.price === 0 ? '—' : money(e.price)}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="driver" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                <h3 className="drawer-section-title">{dict.rent.driverTitle}</h3>
                <label className="field">
                  <span>{dict.rent.driverName}</span>
                  <input value={driver.name} onChange={(e) => setDriver({ ...driver, name: e.target.value })} placeholder="—" />
                </label>
                <div className="field-grid">
                  <label className="field">
                    <span>{dict.rent.driverPhone}</span>
                    <input value={driver.phone} onChange={(e) => setDriver({ ...driver, phone: e.target.value })} inputMode="tel" placeholder="—" />
                  </label>
                  <label className="field">
                    <span>{dict.rent.driverEmail}</span>
                    <input value={driver.email} onChange={(e) => setDriver({ ...driver, email: e.target.value })} inputMode="email" placeholder="—" />
                  </label>
                </div>
                <label className="field">
                  <span>{dict.rent.driverLicence}</span>
                  <input value={driver.licence} onChange={(e) => setDriver({ ...driver, licence: e.target.value })} placeholder="—" />
                </label>
                <label className="check-line">
                  <input type="checkbox" checked={driver.age} onChange={(e) => setDriver({ ...driver, age: e.target.checked })} />
                  <span>{dict.rent.driverAge}</span>
                </label>
                <p className="demo-note">{dict.rent.confirmNote}</p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="summary" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                <h3 className="drawer-section-title">{dict.rent.summaryTitle}</h3>
                <dl className="summary">
                  <div>
                    <dt>{dict.rent.summaryRate}</dt>
                    <dd>{money(rent.perDay)}</dd>
                  </div>
                  <div>
                    <dt>{dict.rent.summaryDays}</dt>
                    <dd>{dict.ui.days(days)}</dd>
                  </div>
                  <div>
                    <dt>{dict.rent.pickupDate}</dt>
                    <dd>{date(new Date(`${pickup}T12:00:00`))}</dd>
                  </div>
                  <div>
                    <dt>{dict.rent.returnDate}</dt>
                    <dd>{date(new Date(`${dropoff}T12:00:00`))}</dd>
                  </div>
                  {extras.length > 0 && (
                    <div>
                      <dt>{dict.rent.summaryExtras}</dt>
                      <dd>{money(extrasTotal)}</dd>
                    </div>
                  )}
                  <div>
                    <dt>{dict.rent.summaryDelivery}</dt>
                    <dd>{dict.ui.included}</dd>
                  </div>
                  <div className="summary-total">
                    <dt>{dict.rent.summaryTotal}</dt>
                    <dd>{money(total)}</dd>
                  </div>
                  <div className="summary-demo">
                    <dt>{dict.rent.summaryDeposit}</dt>
                    <dd>{money(deposit)}</dd>
                  </div>
                </dl>
                <p className="demo-note">{dict.rent.summaryDepositNote}</p>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="done" className="success" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="success-mark" aria-hidden>
                  ✓
                </div>
                <h3>{dict.rent.successTitle}</h3>
                <p>{dict.rent.successBody}</p>
                <div className="success-ref">
                  <span>{dict.rent.successRef}</span>
                  <strong>{reference}</strong>
                </div>
                <button className="btn btn-ghost" onClick={onClose}>
                  {dict.ui.close}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {step < 3 && (
          <footer className="drawer-foot">
            <div className="drawer-total">
              <span>{dict.rent.summaryTotal}</span>
              <strong>{money(total)}</strong>
            </div>
            <div className="drawer-actions">
              {step > 0 && (
                <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>
                  {dict.ui.back}
                </button>
              )}
              {step < 2 ? (
                <button className="btn btn-solid" disabled={!canContinue} onClick={() => setStep(step + 1)}>
                  {dict.ui.next}
                </button>
              ) : (
                <button className="btn btn-solid" onClick={confirm}>
                  {dict.ui.submit}
                </button>
              )}
            </div>
          </footer>
        )}
      </motion.aside>
    </motion.div>
  )
}
