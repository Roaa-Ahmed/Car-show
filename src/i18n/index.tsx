import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { en, type Dict } from './en'
import { ar } from './ar'

export type Lang = 'en' | 'ar'

type I18nValue = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  dict: Dict
  setLang: (l: Lang) => void
  money: (n: number) => string
  moneyShort: (n: number) => string
  num: (n: number) => string
  date: (d: Date) => string
  weekday: (d: Date) => string
}

const I18nContext = createContext<I18nValue | null>(null)
const STORAGE_KEY = 'aurum.lang'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'ar' || saved === 'en') return saved
    } catch {
      /* ignore */
    }
    return 'en'
  })

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang, dir])

  const value = useMemo<I18nValue>(() => {
    const locale = lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-EG'
    const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EGP', maximumFractionDigits: 0 })
    const short = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 })
    const num = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 })
    const dateFmt = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' })
    const dayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short' })
    return {
      lang,
      dir,
      dict: lang === 'ar' ? ar : en,
      setLang,
      money: (n: number) => money.format(n),
      moneyShort: (n: number) => (n >= 1000000 ? `${short.format(n)}` : money.format(n)),
      num: (n: number) => num.format(n),
      date: (d: Date) => dateFmt.format(d),
      weekday: (d: Date) => dayFmt.format(d),
    }
  }, [lang, dir])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}

export type { Dict }
