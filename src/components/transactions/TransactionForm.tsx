import { useState, type FormEvent } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import type { Transaction, TransactionInput, TransactionType } from '../../interfaces'
import { PAYMENT_METHODS, categoriesByType } from '../../utils/categories'
import { parseAmount, todayISO } from '../../utils/format'

interface Props {
  initial?: Transaction
  defaultType?: TransactionType
  onSubmit: (data: TransactionInput) => void
  onCancel: () => void
}

/** Gelir / gider ekleme ve güncelleme formu */
export default function TransactionForm({ initial, defaultType = 'expense', onSubmit, onCancel }: Props) {
  const [type, setType] = useState<TransactionType>(initial?.type ?? defaultType)
  const [title, setTitle] = useState(initial?.title ?? '')
  const [amount, setAmount] = useState(initial ? String(initial.amount) : '')
  const [category, setCategory] = useState(initial?.category ?? categoriesByType(initial?.type ?? defaultType)[0].name)
  const [date, setDate] = useState(initial?.date ?? todayISO())
  const [method, setMethod] = useState(initial?.method ?? PAYMENT_METHODS[0])
  const [note, setNote] = useState(initial?.note ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const changeType = (t: TransactionType) => {
    setType(t)
    // Tür değişince kategori listesi de değişir
    if (!categoriesByType(t).some((c) => c.name === category)) setCategory(categoriesByType(t)[0].name)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const value = parseAmount(amount)
    const errs: Record<string, string> = {}
    if (!title.trim()) errs.title = 'Açıklama gerekli'
    if (!amount || isNaN(value) || value <= 0) errs.amount = 'Geçerli bir tutar girin'
    if (!date) errs.date = 'Tarih seçin'
    setErrors(errs)
    if (Object.keys(errs).length) return

    onSubmit({ type, title: title.trim(), amount: Math.round(value * 100) / 100, category, date, method, note: note.trim() || undefined })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Gelir / Gider seçimi */}
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
        {(['expense', 'income'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => changeType(t)}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold transition ${
              type === t ? (t === 'income' ? 'bg-emerald-500 text-white shadow' : 'bg-rose-500 text-white shadow') : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {t === 'income' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            {t === 'income' ? 'Gelir' : 'Gider'}
          </button>
        ))}
      </div>

      <div>
        <label className="label" htmlFor="tx-title">Açıklama</label>
        <input id="tx-title" className="input" placeholder="Örn. Haftalık market" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
        {errors.title && <p className="error">{errors.title}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="tx-amount">Tutar (₺)</label>
          <input id="tx-amount" className="input" inputMode="decimal" placeholder="0,00" value={amount} onChange={(e) => setAmount(e.target.value)} />
          {errors.amount && <p className="error">{errors.amount}</p>}
        </div>
        <div>
          <label className="label" htmlFor="tx-date">Tarih</label>
          <input id="tx-date" type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
          {errors.date && <p className="error">{errors.date}</p>}
        </div>
        <div>
          <label className="label" htmlFor="tx-cat">Kategori</label>
          <select id="tx-cat" className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categoriesByType(type).map((c) => (
              <option key={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="tx-method">Ödeme Yöntemi</label>
          <select id="tx-method" className="input" value={method} onChange={(e) => setMethod(e.target.value as typeof method)}>
            {PAYMENT_METHODS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="tx-note">Not (isteğe bağlı)</label>
        <textarea id="tx-note" rows={2} className="input resize-none" value={note} onChange={(e) => setNote(e.target.value)} />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost">Vazgeç</button>
        <button type="submit" className="btn-primary">{initial ? 'Güncelle' : type === 'income' ? 'Gelir Ekle' : 'Gider Ekle'}</button>
      </div>
    </form>
  )
}
