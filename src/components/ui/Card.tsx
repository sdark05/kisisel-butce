import type { ReactNode } from 'react'

interface Props {
  title?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
  children: ReactNode
}

export default function Card({ title, icon, action, className = '', children }: Props) {
  return (
    <section className={`rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm ${className}`}>
      {(title || action) && (
        <header className="mb-4 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-semibold text-slate-800">
            {icon && <span className="text-indigo-500">{icon}</span>}
            {title}
          </h2>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}
