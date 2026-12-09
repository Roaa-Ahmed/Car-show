import { useMemo, useState } from 'react'
import { Page } from '../components/Page'
import { Reveal, SplitText } from '../components/motion'
import { CarCard } from '../components/CarCard'
import { ChipGroup, RangeField, SelectField } from '../components/Filters'
import { useI18n } from '../i18n'
import { showroom } from '../data/cars'

const MAX_PRICE = 13000000

export function Buy() {
  const { dict, money } = useI18n()
  const [body, setBody] = useState<string | null>(null)
  const [fuel, setFuel] = useState<string | null>(null)
  const [trans, setTrans] = useState<string | null>(null)
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE)
  const [sort, setSort] = useState('new')

  const results = useMemo(() => {
    const list = showroom.filter((c) => {
      if (body && c.body !== body) return false
      if (fuel && c.fuel !== fuel) return false
      if (trans && c.transmission !== trans) return false
      if ((c.buy?.price ?? 0) > maxPrice) return false
      return true
    })
    if (sort === 'low') return [...list].sort((a, b) => (a.buy!.price ?? 0) - (b.buy!.price ?? 0))
    if (sort === 'high') return [...list].sort((a, b) => (b.buy!.price ?? 0) - (a.buy!.price ?? 0))
    return [...list].sort((a, b) => b.year - a.year)
  }, [body, fuel, trans, maxPrice, sort])

  const reset = () => {
    setBody(null)
    setFuel(null)
    setTrans(null)
    setMaxPrice(MAX_PRICE)
    setSort('new')
  }

  return (
    <Page className="buy-page">
      <header className="page-head">
        <span className="eyebrow">{dict.buy.kicker}</span>
        <h1 className="display page-title">
          <SplitText text={dict.buy.title} />
        </h1>
        <p className="page-lead">{dict.buy.lead}</p>
      </header>

      <section className="showroom-hero">
        <img src="/media/studiopair.jpg" alt="" loading="lazy" />
        <div className="showroom-hero-tag">
          <span>{dict.buy.kicker}</span>
          <strong>{dict.buy.count(showroom.length)}</strong>
        </div>
      </section>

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
            label={dict.specs.fuel}
            options={[
              { value: 'petrol', label: dict.values.petrol },
              { value: 'hybrid', label: dict.values.hybrid },
              { value: 'electric', label: dict.values.electric },
            ]}
            value={fuel}
            onChange={setFuel}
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
            label={dict.buy.priceUpTo}
            min={2000000}
            max={MAX_PRICE}
            step={100000}
            value={maxPrice}
            onChange={setMaxPrice}
            display={maxPrice >= MAX_PRICE ? dict.rent.seatsAny : money(maxPrice)}
          />
          <div className="filters-foot">
            <button type="button" className="text-btn" onClick={reset}>
              {dict.ui.reset}
            </button>
            <SelectField label={dict.ui.sort} value={sort} onChange={setSort}>
              <option value="new">{dict.buy.sortNew}</option>
              <option value="low">{dict.buy.sortPriceLow}</option>
              <option value="high">{dict.buy.sortPriceHigh}</option>
            </SelectField>
          </div>
        </div>

        <div className="results-head">
          <h2 className="fleet-title">{dict.buy.stock}</h2>
          <span className="results-count">{dict.buy.count(results.length)}</span>
        </div>

        {results.length === 0 ? (
          <p className="empty">{dict.buy.empty}</p>
        ) : (
          <div className="car-grid car-grid-buy">
            {results.map((car, i) => (
              <Reveal key={car.slug} delay={i * 0.05}>
                <CarCard car={car} mode="buy" index={i} />
              </Reveal>
            ))}
          </div>
        )}

        <p className="finance-note">{dict.buy.financeNote}</p>
      </section>
    </Page>
  )
}
