"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Container, Plug, Scale, ShieldCheck, Timer, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AgentLog } from "@/components/shared/agent-log";
import { CountUp } from "@/components/shared/count-up";
import { LiveDot } from "@/components/shared/live-dot";
import { Logo } from "@/components/shared/logo";
import { StatusBadge } from "@/components/shared/status-badge";

const HERO_ROWS = [
  { id: "CMAU-9920147", route: "Busan → Rotterdam", status: "Delayed" },
  { id: "MSCU-7741203", route: "Shanghai → Rotterdam", status: "In Transit" },
  { id: "MAEU-5567290", route: "Qingdao → Felixstowe", status: "Cleared" },
];

interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}

const STATS: Stat[] = [
  { value: 12, prefix: "$", suffix: "M+", label: "Carrier fees recovered" },
  { value: 94.7, suffix: "%", decimals: 1, label: "On-time resolution rate" },
  { value: 8.3, suffix: "×", decimals: 1, label: "Average customer ROI" },
  { value: 45, suffix: "s", label: "Mean exception detection" },
];

const CAPABILITIES = [
  {
    icon: Container,
    title: "Container Intelligence",
    body: "Every container indexed against carrier ETAs, terminal gate logs, and BOL documents — discrepancies surface in seconds, not days.",
  },
  {
    icon: Scale,
    title: "Autonomous Dispute Defense",
    body: "Agents draft claims, assemble evidence bundles, and file against carrier SLAs. You review a recommendation; they do the paperwork.",
  },
  {
    icon: Timer,
    title: "Charge-Clock Prevention",
    body: "Live free-time countdowns with per-diem escalation tiers. Quayside books returns and files amendments before charges ever accrue.",
  },
];

const STEPS = [
  {
    icon: Plug,
    step: "01",
    title: "Connect your ERP",
    body: "OAuth into SAP, Oracle TMS, or CargoWise. Quayside indexes your full container book in minutes.",
  },
  {
    icon: Zap,
    step: "02",
    title: "Agents go to work",
    body: "Six specialist agents monitor ports, parse documents, verify gate receipts, and watch every free-time clock.",
  },
  {
    icon: ShieldCheck,
    step: "03",
    title: "Recover and prevent",
    body: "Disputes get filed with verifiable evidence. Charges that would have accrued never do. You pay only on results.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ink text-white">
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo dark />
        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          <a href="#capabilities" className="hover:text-white">Platform</a>
          <a href="#how" className="hover:text-white">How It Works</a>
          <a href="#agents" className="hover:text-white">Live Agents</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost" className="text-slate-300 hover:bg-white/10 hover:text-white">
              Sign In
            </Button>
          </Link>
          <Link href="/demo">
            <Button variant="inverse">Request a Demo</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 pb-20 pt-14 lg:grid-cols-2 lg:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <Badge variant="secondary" className="bg-white/10 text-slate-300">
            Built for the OSRA era
          </Badge>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[56px]">
            Autonomous Logistics.
            <br />
            <span className="text-slate-400">Zero Blind Spots.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-400">
            Quayside&rsquo;s AI agents watch every container, dispute every wrongful carrier fee, and stop
            demurrage charges before the clock runs out. You only pay when money comes back.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/demo">
              <Button variant="inverse" size="lg">
                Request a Demo <ArrowRight size={16} />
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="lg"
                variant="ghost"
                className="border border-white/20 text-white hover:bg-white/10"
              >
                View Live Dashboard
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Animated mini-ledger */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-2xl bg-white p-5 text-foreground shadow-lift"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Container Ledger</p>
              <LiveDot className="text-emerald-600" />
            </div>
            <div className="mt-4 space-y-2.5">
              {HERO_ROWS.map((row) => (
                <div key={row.id} className="flex items-center justify-between rounded-lg border px-3.5 py-2.5">
                  <div>
                    <p className="font-mono text-[13px] font-semibold">{row.id}</p>
                    <p className="text-xs text-muted-foreground">{row.route}</p>
                  </div>
                  <StatusBadge status={row.status} />
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-ink px-3.5 py-3 font-mono text-[12px] text-slate-300">
              <span className="font-semibold text-white">AGENT:ResolutionEngine</span> — Confidence 87% ·
              Accept Carrier Amendment
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute -right-3 -top-4 rotate-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-emerald-800 shadow-lift"
          >
            <p className="text-xs font-semibold uppercase tracking-wider">Exposure averted</p>
            <p className="text-lg font-semibold tabular">−$18,400</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <CountUp
                value={stat.value}
                prefix={stat.prefix ?? ""}
                suffix={stat.suffix ?? ""}
                decimals={stat.decimals ?? 0}
                className="text-3xl font-semibold tabular"
              />
              <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-semibold tracking-tight">One platform. Three layers of defense.</h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          Most tools tell you a fee happened. Quayside argues the fee, proves the counterfactual, and
          prevents the next one.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CAPABILITIES.map(({ icon: Icon, title, body }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10">
                <Icon size={19} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-semibold tracking-tight">From connection to recovery in a day.</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, step, title, body }) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl border border-white/10 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                    <Icon size={17} />
                  </span>
                  <span className="font-mono text-sm text-slate-500">{step}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live agent terminal */}
      <section id="agents" className="border-t border-white/10">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Watch the agents work.</h2>
              <p className="mt-2 text-slate-400">
                This is a live replay of the golden path — detection to recommendation in under five minutes.
              </p>
            </div>
            <LiveDot className="hidden text-emerald-400 sm:flex" />
          </div>
          <div className="mt-8 rounded-2xl border border-white/10 p-2">
            <AgentLog className="h-[360px] bg-ink-800" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-white/10 bg-white/[0.04] px-8 py-14 text-center">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Stop paying for everyone else&rsquo;s delays.
          </h2>
          <p className="max-w-xl text-slate-400">
            Importers on Quayside recover an average of {`$`}284k per quarter in wrongful carrier fees —
            with zero added headcount.
          </p>
          <Link href="/demo">
            <Button variant="inverse" size="lg">
              Request a Demo <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-14 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Logo dark />
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Autonomous demurrage &amp; detention defense for global importers.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold">Product</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
              <li><Link href="/containers" className="hover:text-white">Container Ledger</Link></li>
              <li><Link href="/disputes" className="hover:text-white">Disputes</Link></li>
              <li><Link href="/analytics" className="hover:text-white">Analytics</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Resources</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/knowledge" className="hover:text-white">Knowledge Base</Link></li>
              <li><a href="#agents" className="hover:text-white">Live Agents</a></li>
              <li><a href="#how" className="hover:text-white">How It Works</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/demo" className="hover:text-white">Contact Sales</Link></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Security</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-6 text-center text-sm text-slate-500">
          © 2026 Quayside, Inc. All rights reserved. · quayside.io
        </div>
      </footer>
    </div>
  );
}
