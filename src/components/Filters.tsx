import type { ReactNode } from 'react'

export type Option = { value: string; label: string }

export function ChipGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: Option[]
  value: string | null
  onChange: (v: string | null) => void
}) {
  return (
    <div className="filter-group">
      <span className="filter-label">{label}</span>
      <div className="chip-row">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            className={`chip ${value === o.value ? 'is-active' : ''}`}
            onClick={() => onChange(value === o.value ? null : o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function SelectField({
  label,
  value,
  onChange,
  children,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  children: ReactNode
}) {
  return (
    <label className="select-field">
      <span className="filter-label">{label}</span>
      <div className="select-wrap">
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {children}
        </select>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </label>
  )
}

export function RangeField({
  label,
  min,
  max,
  step,
  value,
  onChange,
  display,
}: {
  label: string
  min: number
  max: number
  step: number
  value: number
  onChange: (v: number) => void
  display: string
}) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="range-field">
      <div className="range-head">
        <span className="filter-label">{label}</span>
        <span className="range-value">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ['--pct' as string]: `${pct}%` }}
        aria-label={label}
      />
    </div>
  )
}
