# Quayside

**Autonomous Logistics. Zero Blind Spots.**

Production frontend for Quayside — an AI-agent platform that monitors every container, disputes wrongful carrier fees, and stops demurrage charges before the clock runs out.

Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn-style components, Framer Motion, and Recharts.

---

## Requirements

- **Node.js ≥ 18.17** (Node 20 LTS recommended) — check with `node -v`
- **npm ≥ 9** — ships with Node

## Quick Start

```bash
# 1. Unzip and enter the project
cd quayside

# 2. Install dependencies (one-time, ~1–2 min)
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:3000** — you land on the marketing page. Click **Sign In** (any credentials work — auth is mocked) to enter the workspace.

## Production Build

```bash
npm run build
npm start
```

> The first build downloads the Inter and JetBrains Mono fonts from Google Fonts, so it needs an internet connection.

---

## Route Map

| Route | Screen |
|---|---|
| `/` | Marketing landing page |
| `/demo` | Request a Demo (form + success state) |
| `/login` | Sign in (mock — any credentials → dashboard) |
| `/onboarding` | 3-step setup: connect → verify → activate |
| `/dashboard` | Operations Dashboard (KPIs, recent activity) |
| `/containers` | Container Ledger (search + status filters) |
| `/containers/CMAU-9920147` | Container Detail — **live charge clock** + preventive agent actions |
| `/disputes` | Disputes queue (split-pane triage) |
| `/disputes/DIS-00848` | Dispute Detail — timeline + 87% AI recommendation |
| `/disputes/DIS-00848/evidence` | Evidence Bundle (4-step verification chain) |
| `/agents` | Agent Activity Feed (live streaming terminal) |
| `/agents/ledger` | Agent Audit Ledger (expandable failed-action forensics) |
| `/analytics` | Analytics (volume, outcomes, carriers, dwell heatmap) |
| `/knowledge` | Knowledge Base |
| `/settings/profile` | Profile (Elon Musk · Operations Lead) |
| `/settings/team` | Team Members + role permission matrix |
| `/settings/integrations` | Integrations + API access |
| `/settings/notifications` | Notification preferences |
| `/settings/billing` | Billing & ROI (8.3× ROI, recovery breakdown) |
| `/settings/security` | Password, 2FA, active sessions |

## The Golden Path

One consistent dataset runs through every screen:

- **Container** `CMAU-9920147` · CMA CGM Jacques · Busan → Rotterdam (RWG)
- **Dispute** `DIS-00848` · Weight Mismatch · $18,400 at stake · 87% confidence
- **Operator** Elon Musk · Operations Lead · e.musk@quayside.io

Follow it end-to-end: Dashboard → highlighted ledger row → Container Detail (charge clock) → Dispute DIS-00848 → Evidence Bundle → Agent Ledger.

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing
│   ├── demo/ · login/ · onboarding/
│   └── (app)/                # Authenticated shell (sidebar layout)
│       ├── dashboard/ · containers/ · disputes/
│       ├── agents/ · analytics/ · knowledge/
│       └── settings/         # Tabbed settings section
├── components/
│   ├── ui/                   # shadcn-style primitives
│   ├── shared/               # CountUp, AgentLog, ChargeClock, badges…
│   └── layout/sidebar.tsx
└── lib/
    ├── data.ts               # ★ Single source of truth — all mock data
    └── utils.ts
```

## Wiring a Real Backend

Every screen reads from `src/lib/data.ts`. Replace its exports with API calls (or wrap them in React Query / server actions) and the UI follows — no component changes needed for the data shapes provided.

## Notes

- Auth, form submissions, and invites are mocked client-side — this is a frontend build.
- Animations respect `prefers-reduced-motion`.
- Numbers reconcile across screens (billing totals, fee rate, ROI) — they are safe to demo to a finance person.
