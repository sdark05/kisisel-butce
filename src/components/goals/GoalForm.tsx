import { useState, type FormEvent } from 'react'
import type { Goal, GoalInput } from '../../interfaces'
import { GOAL_COLORS } from '../../utils/categories'
import { parseAmount, toISO } from '../../utils/format'

interface Props {
  initial?: Goal
  onSubmit: (data: GoalInput) => void
  onCancel: () => void
}

export default function GoalForm({ initial, onSubmit, onCancel }: Props) {
  const defaultDeadline = toISO(new Date(new Date().getFullYear() + 1, new Date().getMonth(), 1))
  const [title, setTitle] = useState(initial?.title ?? '')
  const [target, setTarget] = useState(initial ? String(initial.target) : '')
  const [saved, setSaved] = useState(initial ? String(initial.saved) : '0')
  const [deadline, setDeadline] = useState(initial?.deadline ?? defaultDeadline)
  const [color, setColor] = useState(initial?.color ?? GOAL_COLORS[0])
  const [errors, setErrors] = useState<Record<string, string>>({})

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const t = parseAmount(target)
    const s = saved.trim() ? parseAmount(saved) : 0
    const errs: Record<string, string> = {}
    if (!title.trim()) errs.title = 'Hedef adı gerekli'
    if (!t || t <= 0) errs.target = 'Geçerli bir hedef tutar girin'
    if (isNaN(s) || s < 0) errs.saved = 'Geçerli bir tutar girin'
    setErrors(errs)
    if (Object.keys(errs).length) return
    onSubmit({ title: title.trim(), target: t, saved: s, deadline, color })
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div>
        <label className="label" htmlFor="g-title">Hedef Adı</label>
        <input id="g-title" className="input" placeholder="Örn. Yeni telefon" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
        {errors.title && <p className="error">{errors.title}</p>}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="g-target">Hedef Tutar (₺)</label>
          <input id="g-target" className="input" inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} />
          {errors.target && <p className="error">{errors.target}</p>}
        </div>
        <div>
          <label className="label" htmlFor="g-saved">Biriken (₺)</label>
          <input id="g-saved" className="input" inputMode="decimal" value={saved} onChange={(e) => setSaved(e.target.value)} />
          {errors.saved && <p className="error">{errors.saved}</p>}
        </div>
      </div>
      <div>
        <label className="label" htmlFor="g-deadline">Hedef Tarih</label>
        <input id="g-deadline" type="date" className="input" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
      </div>
      <div>
        <span className="label">Renk</span>
        <div className="flex gap-2">
          {GOAL_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`h-8 w-8 rounded-full ring-offset-2 transition ${color === c ? 'ring-2 ring-slate-400' : ''}`}
              style={{ backgroundColor: c }}
              aria-label={`Renk ${c}`}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost">Vazgeç</button>
        <button type="submit" className="btn-primary">{initial ? 'Güncelle' : 'Hedef Ekle'}</button>
      </div>
    </form>
  )
}
