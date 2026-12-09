import { useState, type FormEvent } from 'react'
import type { Budget, BudgetInput } from '../../interfaces'
import { categoriesByType } from '../../utils/categories'
import { parseAmount } from '../../utils/format'

interface Props {
  initial?: Budget
  usedCategories: string[] // zaten limiti olan kategoriler
  onSubmit: (data: BudgetInput) => void
  onCancel: () => void
}

export default function BudgetForm({ initial, usedCategories, onSubmit, onCancel }: Props) {
  const options = categoriesByType('expense').filter((c) => c.name === initial?.category || !usedCategories.includes(c.name))
  const [category, setCategory] = useState(initial?.category ?? options[0]?.name ?? '')
  const [limit, setLimit] = useState(initial ? String(initial.limit) : '')
  const [error, setError] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const value = parseAmount(limit)
    if (!value || value <= 0) return setError('Geçerli bir limit girin')
    onSubmit({ category, limit: value })
  }

  if (!options.length) return <p className="text-sm text-slate-600">Tüm gider kategorileri için zaten limit tanımlı.</p>

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div>
        <label className="label" htmlFor="b-cat">Kategori</label>
        <select id="b-cat" className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
          {options.map((c) => (
            <option key={c.name}>{c.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="b-limit">Aylık Limit (₺)</label>
        <input id="b-limit" className="input" inputMode="decimal" placeholder="Örn. 5000" value={limit} onChange={(e) => setLimit(e.target.value)} autoFocus />
        {error && <p className="error">{error}</p>}
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost">Vazgeç</button>
        <button type="submit" className="btn-primary">{initial ? 'Güncelle' : 'Ekle'}</button>
      </div>
    </form>
  )
}
