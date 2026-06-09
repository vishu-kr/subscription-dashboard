# SubSpace — Subscription Management Dashboard

A fully-featured subscription management dashboard built with React + Vite, Redux Toolkit, and CSS Modules.

## Setup

```bash
npm install
npm run dev
# → http://localhost:5173
```

---

## Tech Stack

| Layer       | Choice              |
| ----------- | ------------------- |
| Framework   | React 18 + Vite     |
| Language    | JavaScript (ES2022) |
| State       | Redux Toolkit       |
| Routing     | React Router v6     |
| Styling     | CSS Modules         |
| Persistence | localStorage        |

---

## Folder Structure

```
src/
├── components/
│   ├── dashboard/    PauseModal, CancelModal
│   ├── layout/       AppLayout, Sidebar
│   ├── plans/        PlanCard, UpgradeModal
│   └── ui/           Alert, Badge, Button, UsageBar
├── data/             mockData.js (plans, billing history)
├── pages/            Dashboard, Plans, Billing
├── store/            Redux store + subscriptionSlice
└── utils/            helpers, localStorage
```

---

## State Management

Single Redux slice (`subscriptionSlice`) manages all state:

- Plan changes, pause, cancel, resume, reactivate
- Store subscribes to itself and persists to `localStorage`

---

## Features

- Dashboard overview (plan, status, billing cycle, payment method)
- Usage tracking with animated bars and ≥80% upgrade prompts
- 3-plan comparison with monthly/yearly billing toggle
- Upgrade/Downgrade with price diff confirmation
- Pause subscription (duration + reason + notes, 3-step)
- Cancel subscription (reason + feedback + loss warning, 3-step)
- Resume and Reactivate flows
- Payment failed / Trial / Cancelled scenario banners
- Billing invoice table — search, filter by status, sort, mock download
- Audit log of all subscription changes
- localStorage persistence
