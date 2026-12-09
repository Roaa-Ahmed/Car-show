import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import type { Car } from '../data/cars'
import { Num } from './Num'

type Props = { car: Car; mode: 'rent' | 'buy'; index?: number }

export function CarCard({ car, mode, index = 0 }: Props) {
  const { dict, money, num } = useI18n()
  const price = mode === 'rent' ? car.rent?.perDay : car.buy?.price

  return (
    <Link to={`/${mode}/${car.slug}`} className="car-card" data-body={car.body}>
      <div className="car-card-media">
        <img src={car.images.hero} alt={car.name} loading="lazy" decoding="async" />
        <span className="car-card-index">{String(index + 1).padStart(2, '0')}</span>
        {mode === 'buy' && car.buy?.status !== 'available' && (
          <span className="car-card-badge">{car.buy?.status === 'reserved' ? dict.ui.reserved : dict.ui.incoming}</span>
        )}
        <span className="car-card-cta">
          {dict.ui.viewCar}
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M6 18L18 6M9 6h9v9" />
          </svg>
        </span>
      </div>
      <div className="car-card-body">
        <div className="car-card-title">
          <h3>{car.name}</h3>
          <p>{dict.cars[car.slug as keyof typeof dict.cars].tagline}</p>
        </div>
        <div className="car-card-spec">
          <span>
            <Num>{num(car.power)} hp</Num>
          </span>
          <span>{dict.values[car.fuel]}</span>
          <span>{car.seats} {dict.specs.seats.toLowerCase()}</span>
        </div>
        <div className="car-card-price">
          {price !== undefined && (
            <>
              {mode === 'rent' && <em>{dict.ui.from}</em>}
              <strong>{money(price)}</strong>
              {mode === 'rent' && <em>{dict.ui.perDay}</em>}
            </>
          )}
        </div>
      </div>
    </Link>
  )
}
