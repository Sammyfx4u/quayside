"use client";

import * as React from "react";
import { Clock } from "lucide-react";
import { chargeClock, usd } from "@/lib/data";
import { cn } from "@/lib/utils";

function segments(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return { d, h, m, s };
}

function Cell({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-lg bg-white/10 px-3 py-2.5 min-w-[64px]">
      <span className="font-mono text-2xl font-semibold tabular text-white">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </span>
    </div>
  );
}

/** Live free-time countdown. Target is anchored on mount so it always ticks. */
export function ChargeClock({ className }: { className?: string }) {
  const [target, setTarget] = React.useState<number | null>(null);
  const [now, setNow] = React.useState(0);

  React.useEffect(() => {
    const t = Date.now() + chargeClock.freeTimeRemainingMs;
    setTarget(t);
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const { d, h, m, s } = segments(target ? target - now : chargeClock.freeTimeRemainingMs);

  return (
    <div className={cn("rounded-xl bg-ink p-5 text-white", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
          <Clock size={13} /> Free Time Remaining
        </div>
        <span className="rounded-full bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-400">
          Per-diem begins Day 5
        </span>
      </div>

      <div className="mt-4 flex items-end gap-2" suppressHydrationWarning>
        <Cell value={d} label="Days" />
        <span className="pb-4 font-mono text-xl text-slate-500">:</span>
        <Cell value={h} label="Hours" />
        <span className="pb-4 font-mono text-xl text-slate-500">:</span>
        <Cell value={m} label="Min" />
        <span className="pb-4 font-mono text-xl text-slate-500">:</span>
        <Cell value={s} label="Sec" />
      </div>

      <p className="mt-3 text-sm text-slate-400">{chargeClock.freeTimeEndsLabel}</p>

      <div className="mt-5 grid grid-cols-4 gap-2">
        {chargeClock.tiers.map((tier) => (
          <div
            key={tier.range}
            className={cn(
              "rounded-lg border px-2.5 py-2 text-center",
              tier.state === "current"
                ? "border-emerald-400/40 bg-emerald-400/10"
                : tier.state === "next"
                  ? "border-amber-400/40 bg-amber-400/10"
                  : "border-white/10 bg-white/5"
            )}
          >
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {tier.range}
            </div>
            <div
              className={cn(
                "mt-0.5 text-[13px] font-semibold",
                tier.state === "current"
                  ? "text-emerald-300"
                  : tier.state === "next"
                    ? "text-amber-300"
                    : "text-slate-300"
              )}
            >
              {tier.rate}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm">
        <span className="font-semibold text-amber-300">If no action:</span>{" "}
        <span className="text-slate-200">
          {usd(chargeClock.idleProjection.amount)} accrues by {chargeClock.idleProjection.by} (
          {chargeClock.idleProjection.days} idle days).
        </span>
      </div>
    </div>
  );
}
