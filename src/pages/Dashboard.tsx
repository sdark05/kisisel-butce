import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight, BarChart3, ChevronRight, Landmark, PieChart, Receipt, Target, Wallet } from 'lucide-react'
import { useFinance } from '../context/FinanceContext'
import { useUI } from '../context/UIContext'
import Card from '../components/ui/Card'
import StatCard from '../components/ui/StatCard'
import EmptyState from '../components/ui/EmptyState'
import IncomeExpenseChart from '../components/charts/IncomeExpenseChart'
import CategoryDonut from '../components/charts/CategoryDonut'
import TransactionTable from '../components/transactions/TransactionTable'
import BudgetProgress from '../components/budgets/BudgetProgress'
import ProgressRing from '../components/ui/ProgressRing'
import { currentMonthKey, expenseByCategory, expenseOf, incomeOf, inMonth, lastMonthsSummary, previousMonthKey } from '../utils/stats'
import { formatMoney, percentChange } from '../utils/format'

export default function Dashboard() {
  const { transactions, budgets, goals } = useFinance()
  const { openNewTransaction } = useUI()

  // Genel toplamlar
  const totalIncome = incomeOf(transactions)
  const totalExpense = expenseOf(transactions)
  const balance = totalIncome - totalExpense

  // Bu ay / geçen ay karşılaştırması
  const thisMonth = inMonth(transactions, currentMonthKey())
  const lastMonth = inMonth(transactions, previousMonthKey())
  const monthIncome = incomeOf(thisMonth)
  const monthExpense = expenseOf(thisMonth)

  const goal = goals[0]

  return (
    <div className="space-y-6">
      {/* Özet kartları */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Kalan Bakiye" value={balance} icon={<Wallet size={18} />} tone="indigo" hint="Tüm zamanlar" />
        <StatCard label="Toplam Gelir" value={totalIncome} icon={<ArrowUpRight size={18} />} tone="emerald" hint={`Bu ay ${formatMoney(monthIncome)}`} />
        <StatCard label="Toplam Gider" value={totalExpense} icon={<ArrowDownRight size={18} />} tone="rose" hint={`Bu ay ${formatMoney(monthExpense)}`} />
        <StatCard
          label="Bu Ayki Gider"
          value={monthExpense}
          icon={<Receipt size={18} />}
          tone="amber"
          change={percentChange(monthExpense, expenseOf(lastMonth))}
          upIsGood={false}
          hint="geçen aya göre"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Card title="Gelir & Gider (Son 6 Ay)" icon={<BarChart3 size={18} />} className="xl:col-span-3">
          <IncomeExpenseChart data={lastMonthsSummary(transactions)} />
        </Card>

        <Card title="Bu Ay Harcama Dağılımı" icon={<PieChart size={18} />} className="xl:col-span-2">
          {monthExpense > 0 ? (
            <CategoryDonut data={expenseByCategory(thisMonth)} />
          ) : (
            <EmptyState icon={<PieChart />} title="Bu ay gider yok" text="Gider ekledikçe kategorilere göre dağılım burada görünecek." />
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card
          title="Son İşlemler"
          icon={<Landmark size={18} />}
          className="xl:col-span-2"
          action={
            <Link to="/islemler" className="flex items-center gap-0.5 text-sm font-medium text-indigo-600 hover:text-indigo-700">
              Tümü <ChevronRight size={16} />
            </Link>
          }
        >
          {transactions.length ? (
            <TransactionTable items={transactions.slice(0, 6)} compact />
          ) : (
            <EmptyState
              icon={<Wallet />}
              title="Henüz işlem yok"
              text="İlk gelirini veya giderini ekleyerek başla."
              action={<button className="btn-primary" onClick={() => openNewTransaction()}>İşlem Ekle</button>}
            />
          )}
        </Card>

        <div className="space-y-6">
          <Card
            title="Bütçe Durumu"
            icon={<PieChart size={18} />}
            action={<Link to="/butce" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">Yönet</Link>}
          >
            {budgets.length ? (
              <div className="space-y-4">
                {budgets.slice(0, 4).map((b) => (
                  <BudgetProgress key={b.id} category={b.category} limit={b.limit} spent={expenseOf(thisMonth.filter((t) => t.category === b.category))} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">Henüz bütçe limiti eklenmedi.</p>
            )}
          </Card>

          {goal && (
            <Card title="Öne Çıkan Hedef" icon={<Target size={18} />} action={<Link to="/hedefler" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">Tümü</Link>}>
              <div className="flex items-center gap-4">
                <ProgressRing percent={Math.min(100, (goal.saved / goal.target) * 100)} color={goal.color} />
                <div>
                  <p className="font-semibold text-slate-800">{goal.title}</p>
                  <p className="text-xs text-slate-500">Hedef: {formatMoney(goal.target)}</p>
                  <p className="text-xs text-slate-500">Biriken: {formatMoney(goal.saved)}</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
