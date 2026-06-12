"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, CheckCircle2, Database, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CountUp } from "@/components/shared/count-up";
import { FadeIn } from "@/components/shared/motion";
import { Logo } from "@/components/shared/logo";
import { cn } from "@/lib/utils";

const SYSTEMS = [
  { name: "SAP S/4HANA", desc: "Enterprise ERP · OAuth 2.0", recommended: true },
  { name: "Oracle TMS", desc: "Transport Management · API Key", recommended: false },
  { name: "CargoWise One", desc: "Freight Forwarding · API Key", recommended: false },
  { name: "Manual API", desc: "REST endpoint · Bearer token", recommended: false },
];

const CHECKLIST = [
  { label: "Authenticate OAuth token", at: 22 },
  { label: "Discover container records", at: 52 },
  { label: "Index BOL documents", at: 82 },
  { label: "Arm monitoring agents", at: 100 },
];

const STEP_LABELS = ["Connect", "Verify", "Activate"];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = React.useState(1);
  const [system, setSystem] = React.useState("SAP S/4HANA");
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (step !== 2) return;
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, p + 1.5);
      });
    }, 55);
    return () => clearInterval(interval);
  }, [step]);

  React.useEffect(() => {
    if (step === 2 && progress >= 100) {
      const t = setTimeout(() => setStep(3), 700);
      return () => clearTimeout(t);
    }
  }, [step, progress]);

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-2">
          {STEP_LABELS.map((label, i) => {
            const n = i + 1;
            const done = step > n;
            const active = step === n;
            return (
              <React.Fragment key={label}>
                {i > 0 ? <span className="h-px w-8 bg-border" /> : null}
                <span className="flex items-center gap-2">
                  <span
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold",
                      done && "bg-emerald-600 text-white",
                      active && "bg-ink text-white",
                      !done && !active && "bg-muted text-muted-foreground"
                    )}
                  >
                    {done ? <Check size={12} /> : n}
                  </span>
                  <span
                    className={cn(
                      "hidden text-sm font-medium sm:block",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {label}
                  </span>
                </span>
              </React.Fragment>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        {step === 1 ? (
          <FadeIn>
            <h1 className="text-2xl font-semibold tracking-tight">Connect your logistics system</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Quayside reads container records and BOL documents directly from your system of record.
              Read-only by default.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SYSTEMS.map((s) => {
                const selected = system === s.name;
                return (
                  <button
                    key={s.name}
                    onClick={() => setSystem(s.name)}
                    className={cn(
                      "flex items-start gap-3 rounded-xl border bg-card p-4 text-left transition-all",
                      selected ? "border-ink ring-1 ring-ink" : "hover:border-slate-300"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                        selected ? "bg-ink text-white" : "bg-muted text-muted-foreground"
                      )}
                    >
                      <Database size={17} />
                    </span>
                    <span>
                      <span className="flex items-center gap-2 text-sm font-semibold">
                        {s.name}
                        {s.recommended ? (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                            Recommended
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{s.desc}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex justify-end">
              <Button size="lg" onClick={() => setStep(2)}>
                Connect {system} <ArrowRight size={16} />
              </Button>
            </div>
          </FadeIn>
        ) : null}

        {step === 2 ? (
          <FadeIn>
            <h1 className="text-2xl font-semibold tracking-tight">Verifying credentials</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Establishing a secure read-only connection to {system}. This usually takes under a minute.
            </p>

            <Card className="mt-7">
              <CardContent className="p-6">
                <div className="flex items-center justify-between text-sm font-medium">
                  <span>Connection progress</span>
                  <span className="tabular">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="mt-3" />

                <ul className="mt-7 space-y-4">
                  {CHECKLIST.map((item) => {
                    const done = progress >= item.at;
                    const active = !done && progress >= item.at - 30;
                    return (
                      <li key={item.label} className="flex items-center gap-3 text-sm">
                        <span
                          className={cn(
                            "flex h-6 w-6 items-center justify-center rounded-full",
                            done ? "bg-emerald-600 text-white" : "bg-muted text-muted-foreground"
                          )}
                        >
                          {done ? (
                            <Check size={13} />
                          ) : active ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : (
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                          )}
                        </span>
                        <span className={cn(done ? "text-foreground" : "text-muted-foreground")}>
                          {item.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          </FadeIn>
        ) : null}

        {step === 3 ? (
          <FadeIn>
            <div className="flex flex-col items-center pt-8 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                <CheckCircle2 size={32} className="text-emerald-600" />
              </span>
              <h1 className="mt-6 text-2xl font-semibold tracking-tight">Quayside is live.</h1>
              <CountUp
                value={847}
                suffix=" Containers Indexed"
                className="mt-2 text-lg font-medium text-muted-foreground tabular"
              />

              <div className="mt-9 grid w-full max-w-lg grid-cols-3 gap-3">
                {[
                  { value: "12", label: "Carriers connected" },
                  { value: "3", label: "Ports monitored" },
                  { value: "6", label: "Agents active" },
                ].map((stat) => (
                  <Card key={stat.label}>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-semibold tabular">{stat.value}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button size="lg" className="mt-9" onClick={() => router.push("/dashboard")}>
                Enter Dashboard <ArrowRight size={16} />
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">
                Agents are already scanning. Your first exceptions surface within minutes.
              </p>
            </div>
          </FadeIn>
        ) : null}
      </main>
    </div>
  );
}
