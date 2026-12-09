import type { ReactNode } from 'react'

/** Keeps a number and its Latin unit as one left-to-right run inside RTL text. */
export function Num({ children }: { children: ReactNode }) {
  return (
    <span className="num" dir="ltr">
      {children}
    </span>
  )
}
