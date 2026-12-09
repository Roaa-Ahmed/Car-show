import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Car } from '../data/cars'
import { site } from '../data/site'
import { useI18n } from '../i18n'
import { lockScroll } from '../lib/scroll'
import { iso, nextDays, refCode } from '../lib/dates'

const SLOTS = ['10:00', '11:30', '13:00', '15:00', '16:30', '18:00']

export function ViewingFlow({ car, onClose }: { car: Car; onClose: () => void }) {
  const { dict, date, weekday } = useI18n()
  const days = nextDays(10)
  const [day, setDay] = useState(iso(days[1]))
  const [slot, setSlot] = useState(SLOTS[2])
  const [place, setPlace] = useState(site.locations[0].id)
  const [form, setForm] = useState({ name: '', phone: '' })
  const [done, setDone] = useState(false)
  const [reference, setReference] = useState('')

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

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setReference(refCode('VW'))
    setDone(true)
  }

  const chosenLocation = site.locations.find((l) => l.id === place)

  return (
    <motion.div className="overlay overlay-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <button className="overlay-scrim" onClick={onClose} aria-label={dict.ui.close} />
      <motion.div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={dict.buy.viewingTitle}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 16, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <header className="drawer-head">
          <div>
            <span className="drawer-kicker">{car.name}</span>
            <h2>{done ? dict.buy.viewingSuccessTitle : dict.buy.viewingTitle}</h2>
          </div>
          <button className="drawer-close" onClick={onClose} aria-label={dict.ui.close}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <AnimatePresence mode="wait" initial={false}>
          {!done ? (
            <motion.form key="form" className="modal-body" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="modal-lead">{dict.buy.viewingLead}</p>

              <span className="filter-label">{dict.buy.viewingDay}</span>
              <div className="day-row">
                {days.map((d) => {
                  const value = iso(d)
                  return (
                    <button
                      type="button"
                      key={value}
                      className={`day-chip ${day === value ? 'is-active' : ''}`}
                      onClick={() => setDay(value)}
                    >
                      <span>{weekday(d)}</span>
                      <strong>{d.getDate()}</strong>
                    </button>
                  )
                })}
              </div>

              <span className="filter-label">{dict.buy.viewingTime}</span>
              <div className="slot-row">
                {SLOTS.map((s) => (
                  <button type="button" key={s} className={`slot-chip ${slot === s ? 'is-active' : ''}`} onClick={() => setSlot(s)}>
                    {s}
                  </button>
                ))}
              </div>

              <label className="field">
                <span>{dict.buy.viewingPlace}</span>
                <select value={place} onChange={(e) => setPlace(e.target.value)}>
                  {site.locations.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name.en}
                    </option>
                  ))}
                </select>
              </label>

              <div className="field-grid">
                <label className="field">
                  <span>{dict.contact.name}</span>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="—" />
                </label>
                <label className="field">
                  <span>{dict.contact.phone}</span>
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} inputMode="tel" placeholder="—" />
                </label>
              </div>

              <p className="demo-note">{dict.ui.demoNote}</p>

              <button className="btn btn-solid btn-block" type="submit" disabled={!form.name || !form.phone}>
                {dict.buy.viewing}
              </button>
            </motion.form>
          ) : (
            <motion.div key="done" className="modal-body success" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <div className="success-mark" aria-hidden>
                ✓
              </div>
              <p>{dict.buy.viewingSuccessBody}</p>
              <div className="success-ref">
                <span>{dict.ui.reference}</span>
                <strong>{reference}</strong>
              </div>
              <p className="success-meta">
                {date(new Date(`${day}T12:00:00`))} · {slot} · {chosenLocation?.name.en}
              </p>
              <button className="btn btn-ghost" onClick={onClose}>
                {dict.ui.close}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
