# InsightFlow — Live Performance Intelligence Dashboard

A performance-critical, virtualization-driven analytics dashboard that
renders **50,000+ records** smoothly while staying fully interactive.

Instead of a static analytics dashboard, InsightFlow is built like a live
command-center: a **streaming-style live header, an animated isometric 3D
digital twin, auto-generated smart alerts, a natural-language "Ask the
Dashboard" panel, and virtualized tables**, all wrapped in a light,
glass-panel UI.

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-Charts-8884d8?style=for-the-badge&logo=chartdotjs&logoColor=white)

</div>

---

## 🧰 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| 🎨 Frontend framework | **React 18 + Vite** | Fast dev server, component-based UI |
| 🔷 Language | **JavaScript (JSX)** | Frontend logic and components |
| 💨 Styling | **Plain CSS (component-scoped)** | `index.css`, `SideNav.css`, `LiveHeader.css` |
| 📊 Charts | **Recharts** | Category-wise bar chart & distribution pie chart |
| 🧊 3D-style rendering | **Hand-built CSS 3D transforms** | Animated isometric digital twin (no three.js) |
| 📜 Virtualization | **Custom virtualized table** | Windowed rendering for 50,000+ rows |
| 🧠 Insight layer | **Rule-based engine** | Smart Alerts + Ask the Dashboard Q&A |
| 🗄️ Data | **Client-side mock generator** | `data/generateData.js` |

---
<img width="1568" height="719" alt="image" src="https://github.com/user-attachments/assets/73746981-52f9-485c-af42-099970a0db1f" />
<img width="1568" height="719" alt="image" src="https://github.com/user-attachments/assets/600b0279-4aef-4e91-943f-33aa1ff053ba" />


## ✨ Feature Checklist

| Feature | Where |
|---|---|
| Virtualized table for 50,000+ rows | `components/VirtualTable.jsx` |
| Debounced live search (300ms) | `hooks/useDebounce.js` |
| Memoized filtering/sorting | `hooks/useFilteredData.js` |
| Animated isometric 3D Digital Twin (CSS 3D) | `components/DigitalTwin.jsx`, `index.css` |
| Smart Alerts — auto-generated from filtered data | `components/SmartAlerts.jsx` |
| Ask the Dashboard — natural-language Q&A over live data | `components/AskPanel.jsx` |
| Category-wise bar chart + distribution pie chart | `components/ChartPanel.jsx` |
| Floating quick-nav sidebar with active-section highlight | `components/SideNav.jsx` |
| Live gradient header with stream/device/req stats | `components/LiveHeader.jsx` |
| CSV export | "Export CSV" button in header |
| KPI stat cards (Revenue, Orders, AOV, Units Sold) | `components/StatCard.jsx` |
| Category & region filters, sort control | `components/FilterPanel.jsx` |

---

## 🎨 Design Direction

InsightFlow is deliberately **light-themed** — a clean command-center, not a
dark hacker terminal:

- **Palette:** Near-white canvas, white glass panels, deep slate ink for
  text, indigo/violet gradient (`#6366f1` → `#4338ca`) for the live header
  and active states, green/amber/red for status and alert signals.
- **Signature element:** The isometric Digital Twin — a floating grid of
  hand-built CSS 3D cubes that color-codes category load (green = normal,
  amber = elevated, red = top performer), sitting next to Smart Alerts.

---

## 🏗 Architecture

```
                     Browser
                        │
              React Dashboard (Vite)
                        │
        Client-side Data Generator (50k rows)
                        │
        ┌───────────────┼────────────────┐
        │               │                │
   useFilteredData   Insight Engine   Digital Twin
   (memoized filter/  (Smart Alerts,   (CSS 3D isometric
    sort/search)        Ask panel)      category cubes)
        │               │                │
        └───────────────┴────────────────┘
                        │
        VirtualTable (windowed rendering)
             + ChartPanel (Recharts)
```

`generateData.js` plays the role of a backend/API in this build — it
produces the full 50,000-row dataset client-side on load. `useFilteredData`
and `useDebounce` keep filtering/search fast without recalculating on every
keystroke, and `VirtualTable` only mounts the rows currently visible on
screen.

---

## 🚀 Running It Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

### Production Build

```bash
npm run build      # outputs to dist
npm run preview    # serve the build locally
```

Deploy the `dist` folder to any static host (Vercel/Netlify/GitHub
Pages/S3+CDN) — no backend server required.

---

## 📁 Project Structure

```
insightflow/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── data/
│   │   └── generateData.js
│   ├── hooks/
│   │   ├── useDebounce.js
│   │   └── useFilteredData.js
│   ├── utils/
│   │   └── performance.js
│   └── components/
│       ├── Dashboard.jsx
│       ├── LiveHeader.jsx / LiveHeader.css
│       ├── SideNav.jsx / SideNav.css
│       ├── FilterPanel.jsx
│       ├── StatCard.jsx
│       ├── DigitalTwin.jsx
│       ├── SmartAlerts.jsx
│       ├── ChartPanel.jsx
│       ├── AskPanel.jsx
│       ├── VirtualTable.jsx
│       └── LoadingState.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🔌 Extending It Further

- **Real backend:** Replace `generateData.js` with a real API/DB call —
  `useFilteredData` and `VirtualTable` already work on any array of the same
  shape, so only the data source needs to change.
- **Real AI:** `AskPanel.jsx` and `SmartAlerts.jsx` currently run simple
  rule-based logic — both can be swapped to call an LLM API without changing
  how the rest of the dashboard consumes their output.
- **Persistence:** Add a database layer if filters/search/exports need to be
  saved per user.
- **Auth:** Add a login/role layer before deploying beyond a demo.

---

## ⚡ Performance Techniques

- **Virtualized table:** only renders the rows currently visible on screen, not all 50,000 — keeps scrolling smooth.
- **useFilteredData / useMemo:** filtering/sorting logic only recalculates when data or filters actually change.
- **useDebounce:** search input waits 300ms before triggering a filter, avoiding filtering on every keystroke.
- Chart data is capped at the first 5,000 filtered rows to avoid render lag on large result sets.

## 🤖 AI Usage Note

Used Claude AI to help scaffold the component structure, design the isometric Digital Twin and floating sidebar, plan the virtualization approach, write the memoized filtering hook, and debug local environment/setup issues during development.

## ⚠️ Known Limitations

- Data is generated client-side (mock dataset) rather than fetched from a real backend/API.
- No pagination — relies entirely on virtualization for large lists.
- No dark mode yet.
- Charts only reflect the first 5,000 filtered rows for performance reasons.

## 🕒 Time Spent

~8 hours

## 📄 License

This project is available for portfolio and demonstration purposes.

<div align="center">

**Built as a portfolio-grade alternative to a standard CRUD dashboard —**
**closer in spirit to a lightweight BI/ops control tower than a typical table-and-chart report.** 🚀

</div>
