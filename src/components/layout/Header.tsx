import { CalendarDays, Menu, Plus } from 'lucide-react'
import { useFinance } from '../../context/FinanceContext'
import { useUI } from '../../context/UIContext'

interface Props {
  onMenu: () => void
}

export default function Header({ onMenu }: Props) {
  const { userName } = useFinance()
  const { openNewTransaction } = useUI()
  const today = new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const hour = new Date().getHours()
  const greet = hour < 12 ? 'Günaydın' : hour < 18 ? 'İyi günler' : 'İyi akşamlar'

  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200/70 bg-slate-100/80 px-4 py-4 backdrop-blur sm:px-8">
      <button onClick={onMenu} className="icon-btn lg:hidden" aria-label="Menüyü aç">
        <Menu size={22} />
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-xl font-bold text-slate-900 sm:text-2xl">
          {greet}, {userName} 👋
        </h1>
        <p className="hidden text-sm text-slate-500 sm:block">Gelir ve giderlerini tek yerden takip et</p>
      </div>

      <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 md:flex">
        <CalendarDays size={16} className="text-indigo-500" />
        <span className="capitalize">{today}</span>
      </div>

      <button onClick={() => openNewTransaction()} className="btn-primary">
        <Plus size={18} />
        <span className="hidden sm:inline">Yeni İşlem</span>
      </button>
    </header>
  )
}
