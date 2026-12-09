import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// Bu uygulama service worker kullanmaz. Aynı adreste (ör. localhost:5173) daha önce
// çalışmış başka bir projenin service worker'ı kalmışsa eski sayfa başlığını/ikonunu
// göstermesin diye kaldırılır ve önbellekleri temizlenir.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(async (regs) => {
    if (!regs.length) return
    await Promise.all(regs.map((r) => r.unregister()))
    if ('caches' in window) {
      const keys = await caches.keys()
      await Promise.all(keys.map((k) => caches.delete(k)))
    }
    window.location.reload()
  })
}

document.title = 'Cüzdanım · Kişisel Bütçe Yönetimi'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
