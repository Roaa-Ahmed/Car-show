const pad = (n: number) => String(n).padStart(2, '0')

export const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const startOfToday = () => {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  return d
}

export const addDays = (d: Date, n: number) => {
  const next = new Date(d)
  next.setDate(next.getDate() + n)
  return next
}

export const diffDays = (a: string, b: string) => {
  const from = new Date(`${a}T12:00:00`).getTime()
  const to = new Date(`${b}T12:00:00`).getTime()
  if (Number.isNaN(from) || Number.isNaN(to)) return 0
  return Math.max(0, Math.round((to - from) / 86400000))
}

export const nextDays = (count: number) => {
  const base = startOfToday()
  return Array.from({ length: count }, (_, i) => addDays(base, i))
}

export const refCode = (prefix: string) =>
  `${prefix}-${Math.random().toString(36).slice(2, 6).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`
