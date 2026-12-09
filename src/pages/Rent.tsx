import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Page } from '../components/Page'
import { Reveal, SplitText } from '../components/motion'
import { CarCard } from '../components/CarCard'
import { ChipGroup, RangeField, SelectField } from '../components/Filters'
import { useI18n } from '../i18n'
import { rentalFleet } from '../data/cars'
import { site } from '../data/site'
import { addDays, diffDays, iso, startOfToday } from '../lib/dates'

const TIMES = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']
const MAX_PRICE = 20000

export function Rent() {
  const { dict, money, date, num } = useI18n()
  const [params, setParams] = useSearchParams()

  const pickup = params.get('pickup') ?? iso(addDays(startOfToday(), 1))
  const dropoff = params.get('dropoff') ?? iso(addDays(startOfToday(), 4))
  const location = params.get('location') ?? site.locations[0].id
  const pickupTime = params.get('pickupTime') ?? '10:00'
  const returnTime = params.get('returnTime') ?? '10:00'

  const [form, setForm] = useState({ pickup, dropoff, location, pickupTime, returnTime })
  const [body, setBody] = useState<string | null>(null)
  const [seats, setSeats] = useState<string | null>(null)
  const [trans, setTrans] = useState<string | null>(null)
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE)
  const [sort, setSort] = useState('recommended')

  const days = Math.max(1, diffDays(pickup, dropoff))

  const results = useMemo(() => {
    const list = rentalFleet.filter((c) => {
      if (body && c.body !== body) return false
      if (seats && c.seats < Number(seats)) return false
      if (trans && c.transmission !== trans) return false
      if ((c.rent?.perDay ?? 0) > maxPrice) return false
      return true
    })
    if (sort === 'low') return [...list].sort((a, b) => (a.rent!.perDay ?? 0) - (b.rent!.perDay ?? 0))
    if (sort === 'high') return [...list].sort((a, b) => (b.rent!.perDay ?? 0) - (a.rent!.perDay ?? 0))
    if (sort === 'new') return [...list].sort((a, b) => b.year - a.year)
    return list
  }, [body, seats, trans, maxPrice, sort])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setParams({ pickup: form.pickup, dropoff: form.dropoff, location: form.location, pickupTime: form.pickupTime, returnTime: form.returnTime })
  }

  const activeLocation = site.locations.find((l) => l.id === location)
  const reset = () => {
    setBody(null)
    setSeats(null)
    setTrans(null)
    setMaxPrice(MAX_PRICE)
    setSort('recommended')
  }

  return (
    <Page className="rent-page">
      <header className="page-head">
        <span className="eyebrow">{dict.rent.kicker}</span>
        <h1 className="display page-title">
          <SplitText text={dict.rent.title} />
        </h1>
        <p className="page-lead">{dict.rent.lead}</p>
      </header>

      <form className="search-bar" onSubmit={submit}>
        <label className="search-field">
          <span>{dict.rent.pickup}</span>
          <select value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
            {site.locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name.en}
              </option>
            ))}
          </select>
        </label>
        <label className="search-field">
          <span>{dict.rent.pickupDate}</span>
          <input type="date" min={iso(startOfToday())} value={form.pickup} onChange={(e) => setForm({ ...form, pickup: e.target.value })} />
        </label>
        <label className="search-field search-field-sm">
          <span>{dict.rent.pickupTime}</span>
          <select value={form.pickupTime} onChange={(e) => setForm({ ...form, pickupTime: e.target.value })}>
            {TIMES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="search-field">
          <span>{dict.rent.returnDate}</span>
          <input type="date" min={form.pickup} value={form.dropoff} onChange={(e) => setForm({ ...form, dropoff: e.target.value })} />
        </label>
        <label className="search-field search-field-sm">
          <span>{dict.rent.returnTime}</span>
          <select value={form.returnTime} onChange={(e) => setForm({ ...form, returnTime: e.target.value })}>
            {TIMES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <button className="btn btn-solid search-submit" type="submit">
          {dict.rent.search}
        </button>
      </form>

      <div className="search-summary">
        <span>
          {date(new Date(`${pickup}T12:00:00`))} — {date(new Date(`${dropoff}T12:00:00`))} · {dict.ui.days(days)}
        </span>
        <span>{activeLocation?.name.en}</span>
        <span className="search-summary-time">
          {pickupTime} → {returnTime}
        </span>
      </div>

      <section className="fleet-section">
        <div className="filters">
          <ChipGroup
            label={dict.specs.body}
            options={[
              { value: 'suv', label: dict.values.suv },
              { value: 'sedan', label: dict.values.sedan },
              { value: 'coupe', label: dict.values.coupe },
              { value: 'convertible', label: dict.values.convertible },
            ]}
            value={body}
            onChange={setBody}
          />
          <ChipGroup
            label={dict.specs.seats}
            options={[
              { value: '2', label: '2+' },
              { value: '4', label: '4+' },
              { value: '5', label: '5+' },
              { value: '7', label: '7' },
            ]}
            value={seats}
            onChange={setSeats}
          />
          <ChipGroup
            label={dict.specs.transmission}
            options={[
              { value: 'auto', label: dict.values.auto },
              { value: 'manual', label: dict.values.manual },
            ]}
            value={trans}
            onChange={setTrans}
          />
          <RangeField
            label={dict.rent.priceMax}
            min={5000}
            max={MAX_PRICE}
            step={500}
            value={maxPrice}
            onChange={setMaxPrice}
            display={maxPrice >= MAX_PRICE ? dict.rent.seatsAny : money(maxPrice)}
          />
          <div className="filters-foot">
            <button type="button" className="text-btn" onClick={reset}>
              {dict.ui.reset}
            </button>
            <SelectField label={dict.ui.sort} value={sort} onChange={setSort}>
              <option value="recommended">{dict.rent.sortRecommended}</option>
              <option value="low">{dict.rent.sortLow}</option>
              <option value="high">{dict.rent.sortHigh}</option>
              <option value="new">{dict.rent.sortNew}</option>
            </SelectField>
          </div>
        </div>

        <div className="results-head">
          <h2 className="fleet-title">{dict.rent.fleetTitle}</h2>
          <span className="results-count">{dict.rent.fleetCount(results.length)}</span>
        </div>

        {results.length === 0 ? (
          <p className="empty">{dict.rent.empty}</p>
        ) : (
          <div className="car-grid">
            {results.map((car, i) => (
              <Reveal key={car.slug} delay={i * 0.05}>
                <CarCard car={car} mode="rent" index={i} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section className="included-strip">
        <h3>{dict.rent.includedTitle}</h3>
        <ul>
          {dict.rent.includedList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <span className="included-count">{num(rentalFleet.length)}</span>
      </section>
    </Page>
  )
}
