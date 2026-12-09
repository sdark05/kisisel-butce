import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { FinanceProvider } from './context/FinanceContext'
import { UIProvider } from './context/UIContext'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Budgets from './pages/Budgets'
import Goals from './pages/Goals'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <FinanceProvider>
      <UIProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="islemler" element={<Transactions />} />
              <Route path="butce" element={<Budgets />} />
              <Route path="hedefler" element={<Goals />} />
              <Route path="ayarlar" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </UIProvider>
    </FinanceProvider>
  )
}
