import { useState } from 'react'
import { Download, RotateCcw, Trash2, User } from 'lucide-react'
import { useFinance } from '../context/FinanceContext'
import { useUI } from '../context/UIContext'
import Card from '../components/ui/Card'
import ConfirmDialog from '../components/ui/ConfirmDialog'

export default function Settings() {
  const { userName, setUserName, transactions, budgets, goals, resetDemo, clearAll } = useFinance()
  const { toast } = useUI()
  const [name, setName] = useState(userName)
  const [confirm, setConfirm] = useState<'reset' | 'clear' | null>(null)

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify({ userName, transactions, budgets, goals }, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `cuzdanim-yedek-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Ayarlar</h2>
        <p className="text-sm text-slate-500">Profil ve veri yönetimi</p>
      </div>

      <Card title="Profil" icon={<User size={18} />}>
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault()
            if (!name.trim()) return
            setUserName(name.trim())
            toast('İsim güncellendi')
          }}
        >
          <input className="input flex-1" value={name} onChange={(e) => setName(e.target.value)} placeholder="Adın" aria-label="Adın" />
          <button className="btn-primary">Kaydet</button>
        </form>
      </Card>

      <Card title="Veriler" icon={<Download size={18} />}>
        <p className="mb-4 text-sm text-slate-600">
          Tüm verilerin tarayıcının <b>LocalStorage</b> alanında saklanır: {transactions.length} işlem, {budgets.length} bütçe, {goals.length} hedef.
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="btn-ghost border border-slate-200" onClick={exportJSON}>
            <Download size={16} /> JSON olarak indir
          </button>
          <button className="btn-ghost border border-slate-200" onClick={() => setConfirm('reset')}>
            <RotateCcw size={16} /> Örnek verileri yükle
          </button>
          <button className="btn border border-rose-200 text-rose-600 hover:bg-rose-50" onClick={() => setConfirm('clear')}>
            <Trash2 size={16} /> Tüm verileri sil
          </button>
        </div>
      </Card>

      <ConfirmDialog
        open={confirm !== null}
        confirmText={confirm === 'reset' ? 'Yükle' : 'Sil'}
        message={
          confirm === 'reset'
            ? 'Mevcut verilerin silinip yerine örnek veriler yüklenecek.'
            : 'Tüm işlemler, bütçeler ve hedefler kalıcı olarak silinecek.'
        }
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          if (confirm === 'reset') resetDemo()
          else clearAll()
          toast(confirm === 'reset' ? 'Örnek veriler yüklendi' : 'Tüm veriler silindi')
          setConfirm(null)
        }}
      />
    </div>
  )
}
