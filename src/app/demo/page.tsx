"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CountUp } from "@/components/shared/count-up";
import { FadeIn } from "@/components/shared/motion";
import { Logo } from "@/components/shared/logo";

interface ProofStat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

const PROOF: ProofStat[] = [
  { value: 12, prefix: "$", suffix: "M+", label: "Recovered for importers" },
  { value: 280, suffix: "+", label: "Importers on platform" },
  { value: 96, suffix: "%", label: "Dispute win rate" },
];

export default function DemoPage() {
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <div className="min-h-screen bg-ink text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/">
          <Logo dark />
        </Link>
        <Link href="/" className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white">
          <ArrowLeft size={15} /> Back to site
        </Link>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 py-14 lg:grid-cols-2">
        <FadeIn>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight">
            See your blind spots
            <br />
            <span className="text-slate-400">before the carrier bills them.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-400">
            In a 30-minute walkthrough we connect a sample of your container book, replay the golden path,
            and show you the fees you would have recovered last quarter.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6">
            {PROOF.map((stat) => (
              <div key={stat.label}>
                <CountUp
                  value={stat.value}
                  prefix={stat.prefix ?? ""}
                  suffix={stat.suffix ?? ""}
                  className="text-2xl font-semibold tabular"
                />
                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm leading-relaxed text-slate-300">
            <p>
              &ldquo;Quayside flagged a weight-mismatch dispute worth $18,400 on day one. The evidence
              bundle was already built when my team logged in.&rdquo;
            </p>
            <p className="mt-3 font-semibold text-white">Head of Logistics · EU Importer, 4,200 TEU/yr</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.12}>
          <Card className="text-foreground">
            <CardContent className="p-7">
              {submitted ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
                    <CheckCircle2 size={28} className="text-emerald-600" />
                  </span>
                  <h2 className="mt-5 text-xl font-semibold">Request received</h2>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    Our team replies within one business day to schedule your walkthrough.
                  </p>
                  <Link href="/" className="mt-6">
                    <Button variant="outline">Back to Home</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight">Request a Demo</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      No commitment. No sales deck. Just your data, replayed.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="Jordan Lee" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email">Work Email</Label>
                      <Input id="email" type="email" placeholder="jordan@company.com" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="company">Company</Label>
                      <Input id="company" placeholder="Acme Imports" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="volume">Monthly Container Volume</Label>
                      <select
                        id="volume"
                        className="flex h-10 w-full rounded-lg border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option>Under 100 TEU</option>
                        <option>100 – 500 TEU</option>
                        <option>500 – 2,000 TEU</option>
                        <option>2,000+ TEU</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message">What are you fighting right now?</Label>
                    <Textarea id="message" placeholder="Demurrage at Rotterdam, detention disputes with two carriers…" />
                  </div>
                  <Button className="w-full" size="lg" onClick={() => setSubmitted(true)}>
                    Request Demo
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    By submitting you agree to be contacted about Quayside. No spam, ever.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </FadeIn>
      </main>
    </div>
  );
}
