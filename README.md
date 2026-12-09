# 💰 Cüzdanım – Kişisel Bütçe Yönetimi
🔗 **Canlı Demo:** https://kisisel-butce.netlify.app

**Personal Finance** uygulaması: gelir ve giderlerini ekle, listele, güncelle, sil; kategorilere göre harcamalarını, bütçe limitlerini ve birikim hedeflerini takip et. Tüm veriler tarayıcının **LocalStorage** alanında saklanır.

![Panel](docs/panel.png)

![Gelir & Giderler](docs/islemler.png)

## ✨ Özellikler

| Özellik | Açıklama |
| --- | --- |
| ➕ **Gelir / gider ekleme** | Açıklama, tutar, tarih, kategori, ödeme yöntemi ve not ile kayıt |
| 📋 **Listeleme** | Arama, tür (gelir/gider), kategori ve ay filtresi, sayfalama |
| ✏️ **Güncelleme** | Her kaydı düzenleme penceresiyle güncelleme |
| 🗑️ **Silme** | Onay penceresiyle güvenli silme |
| 🏷️ **Kategoriler** | Market, Faturalar, Ulaşım, Kira, Yeme-İçme, Maaş… (ikon ve renkli) |
| 📊 **Özet** | Toplam gelir, toplam gider ve kalan bakiye; son 6 ay grafiği, kategori dağılımı |
| 🎯 **Bütçe limitleri** | Kategori bazlı aylık limit (ekle / listele / güncelle / sil) |
| 🏦 **Birikim hedefleri** | Hedef tutar, biriken miktar, aylık gereken birikim (CRUD) |
| 💾 **LocalStorage** | Sayfa yenilense de veriler kaybolmaz; JSON yedek indirme |
| 📱 **Responsive** | Mobil, tablet ve masaüstü uyumlu |

## 🛠️ Kullanılan Teknolojiler

- **React 19** + **TypeScript**
- **Vite** (geliştirme sunucusu ve derleme)
- **Tailwind CSS v4**
- **React Router** (sayfa yönlendirme)
- **Recharts** (grafikler), **Lucide** (ikonlar)
- **LocalStorage** (veri saklama)

## 📁 Klasör Yapısı

```
src/
├── components/          # Tekrar kullanılabilir bileşenler
│   ├── budgets/         # BudgetForm, BudgetProgress
│   ├── charts/          # IncomeExpenseChart, CategoryDonut
│   ├── goals/           # GoalForm
│   ├── layout/          # Layout, Sidebar, Header
│   ├── transactions/    # TransactionForm, TransactionTable
│   └── ui/              # Card, Modal, ConfirmDialog, StatCard...
├── pages/               # Dashboard, Transactions, Budgets, Goals, Settings
├── interfaces/          # TypeScript tipleri (Transaction, Budget, Goal...)
├── context/             # FinanceContext (CRUD + LocalStorage), UIContext
├── hooks/               # useLocalStorage
└── utils/               # Kategoriler, biçimlendirme, istatistik, örnek veri
```

## 🚀 Kurulum ve Çalıştırma

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ klasörüne üretim derlemesi
```

## 🌐 Netlify ile Yayına Alma

Projede `netlify.toml` hazır. Netlify'da **Add new site → Import from GitHub** ile repoyu seçmen yeterli:

- Build command: `npm run build`
- Publish directory: `dist`

(Sayfa yenilemelerinde 404 almamak için yönlendirme kuralı `netlify.toml` ve `public/_redirects` içinde tanımlıdır.)

## 🔄 CRUD Nerede?

Tüm veri işlemleri [`src/context/FinanceContext.tsx`](src/context/FinanceContext.tsx) içinde:

- `addTransaction` – **Ekle**
- `transactions` – **Listele**
- `updateTransaction` – **Güncelle**
- `deleteTransaction` – **Sil**

Aynı yapı bütçe limitleri (`addBudget`, `updateBudget`, `deleteBudget`) ve hedefler (`addGoal`, `updateGoal`, `deleteGoal`) için de vardır. Değişiklikler `useLocalStorage` hook'u ile otomatik olarak LocalStorage'a yazılır.
