# 🌱 Growthly — UMKM SaaS Dashboard

> A modern, fully responsive SaaS admin dashboard built for small-to-medium businesses (UMKM). Clean code, modular architecture, ready to customize and ship.

![Growthly Dashboard Preview](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white) ![License](https://img.shields.io/badge/License-Commercial-blue)

---

## ✨ Features

| Category | What's Included |
|---|---|
| 📊 **Dashboard** | Revenue donut chart, AI insight card, top products, category bars |
| 💰 **Sales** | Searchable orders table with status badges |
| 🏦 **Financials** | Income vs Expense bar chart, expense breakdown, transactions table |
| 📣 **Marketing** | Campaign CRUD, ROI tracking, promo code manager |
| 🔌 **Integrations** | Connect/disconnect 3rd-party apps (Shopify, Stripe, Meta Ads, etc.) |
| 📦 **Products & Inventory** | Full CRUD with modal, stock status auto-calculation |
| 👥 **Customers** | Segmentation bars, acquisition channels, searchable customer table |
| 🤖 **AI Recommendations** | Filterable insight cards (opportunity, warning, optimization) |
| ⚙️ **Settings** | Profile, security (2FA, password), store info, email notifications |
| 🌙 **Dark Mode** | Full dark/light theme toggle, persisted across pages |
| 📱 **Responsive** | Mobile hamburger drawer, tablet, and desktop layouts |

---

## 🗂️ Project Structure

```
growthly-saas/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx       # Search, dark mode toggle, notifications
│   │   │   ├── Sidebar.jsx      # Responsive drawer navigation
│   │   │   └── SidebarItem.jsx
│   │   └── ui/
│   │       ├── StatCard.jsx     # Reusable metric card
│   │       └── Toast.jsx        # Auto-dismiss notification
│   ├── data/
│   │   └── mockData.js          # All static mock data
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Sales.jsx
│   │   ├── Financials.jsx
│   │   ├── Marketing.jsx
│   │   ├── Integrations.jsx
│   │   ├── Products.jsx
│   │   ├── Customers.jsx
│   │   ├── AIInsights.jsx
│   │   └── Settings.jsx
│   ├── App.jsx                  # Routing + global state
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm v9 or later

### Installation

```bash
# 1. Clone or extract the project
cd growthly-saas

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder — ready to deploy to Vercel, Netlify, or any static host.

---

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 18 | UI framework |
| [Vite](https://vitejs.dev/) | 6 | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3 | Utility-first styling |
| [Lucide React](https://lucide.dev/) | Latest | Icon library |

---

## 🎨 Customization Guide

### 1. Change Mock Data
All data lives in `src/data/mockData.js`. Replace arrays with your real API calls or connect to a backend.

### 2. Add a New Page
1. Create `src/pages/YourPage.jsx`
2. Import it in `src/App.jsx`
3. Add a case in the `renderPage()` switch
4. Add a `SidebarItem` in `src/components/layout/Sidebar.jsx`

### 3. Change Colors / Branding
Edit `tailwind.config.js` or update the `blue` color references in components. The primary brand color is Tailwind's `blue-800`.

### 4. Connect a Real Backend
Replace mock data in `src/data/mockData.js` with `fetch()` or Axios calls inside `useEffect` hooks in each page component.

---

## 📱 Responsive Breakpoints

| Screen | Behavior |
|---|---|
| `< 768px` (Mobile) | Hamburger ☰ menu, slide-in sidebar drawer, stacked layouts |
| `768px – 1024px` (Tablet) | Sidebar accessible via hamburger, 2-column grids |
| `> 1024px` (Desktop) | Fixed sidebar always visible, full multi-column layouts |

---

## 📄 License

This is a **commercial template**. After purchase, you are licensed to:

- ✅ Use in unlimited personal or client projects
- ✅ Modify the source code freely
- ✅ Deploy to production

You may **not**:

- ❌ Resell or redistribute the source code as-is
- ❌ Upload to free template marketplaces

---

## 🙋 Support

For questions or issues after purchase, contact via the Gumroad product page.

---

<p align="center">Made with ❤️ by <strong>Sandy Aryadika</strong></p>
