"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Download, FileText, Lock, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ConfidenceBar } from "@/components/shared/confidence";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { evidenceSteps, getDispute, goldenRecommendation } from "@/lib/data";

function FileChip({ name, meta }: { name: string; meta?: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border bg-muted/50 px-3 py-1.5 text-[13px]">
      <FileText size={14} className="text-muted-foreground" />
      <span className="font-medium">{name}</span>
      {meta ? <span className="text-muted-foreground">· {meta}</span> : null}
    </span>
  );
}

export default function EvidenceBundlePage({ params }: { params: { id: string } }) {
  const dispute = getDispute(decodeURIComponent(params.id));
  const [finalized, setFinalized] = React.useState(false);

  return (
    <div className="space-y-6">
      <FadeIn>
        <Link
          href={`/disputes/${dispute.id}`}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={15} /> Back to {dispute.id}
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Evidence Bundle <span className="font-mono">— {dispute.id}</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Every claim is backed by a verifiable artifact. This chain is what gets filed with the carrier.
            </p>
          </div>
          <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
            <Lock size={12} /> Chain integrity verified
          </Badge>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Stagger className="space-y-5 xl:col-span-3">
          {evidenceSteps.map((step) => (
            <StaggerItem key={step.step}>
              <Card>
                <CardHeader className="flex-row items-start gap-3 space-y-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-sm font-semibold text-white">
                    {step.step}
                  </span>
                  <div>
                    <CardTitle>{step.title}</CardTitle>
                    {step.file ? (
                      <div className="mt-2.5">
                        <FileChip name={step.file} meta={step.fileMeta} />
                      </div>
                    ) : null}
                  </div>
                </CardHeader>
                <CardContent className="pl-[64px]">
                  {step.detail ? <p className="text-sm text-muted-foreground">{step.detail}</p> : null}

                  {step.badge ? (
                    <Badge variant="success" className="gap-1.5">
                      <CheckCircle2 size={12} /> {step.badge}
                    </Badge>
                  ) : null}

                  {step.mono ? (
                    <pre className="whitespace-pre-line rounded-lg bg-ink p-4 font-mono text-[12.5px] leading-relaxed text-slate-300">
                      {step.mono}
                    </pre>
                  ) : null}

                  {step.table ? (
                    <div className="overflow-hidden rounded-lg border">
                      <table className="w-full text-sm">
                        <thead className="bg-muted/70 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                          <tr>
                            <th className="px-4 py-2.5 font-semibold">Clause</th>
                            <th className="px-4 py-2.5 font-semibold">Required</th>
                            <th className="px-4 py-2.5 font-semibold">Actual</th>
                            <th className="px-4 py-2.5 font-semibold">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {step.table.map((row) => (
                            <tr key={row.clause} className="border-t">
                              <td className="px-4 py-3 font-medium">{row.clause}</td>
                              <td className="px-4 py-3 tabular">{row.required}</td>
                              <td className="px-4 py-3 tabular">{row.actual}</td>
                              <td className="px-4 py-3">
                                <Badge variant="success">{row.status}</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeIn delay={0.18} className="xl:col-span-2">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck size={17} /> Bundle Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">Artifacts</p>
                  <p className="mt-1 text-lg font-semibold tabular">4 documents</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">Total Size</p>
                  <p className="mt-1 text-lg font-semibold tabular">550 KB</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">SLA Checks</p>
                  <p className="mt-1 text-lg font-semibold text-emerald-700">2 of 2 passed</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">Verification</p>
                  <p className="mt-1 text-lg font-semibold text-emerald-700">Chain intact</p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Resolution Confidence
                </p>
                <ConfidenceBar value={goldenRecommendation.confidence} />
              </div>

              <Separator />

              {finalized ? (
                <FadeIn>
                  <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                    <span>
                      Bundle finalized and attached to {dispute.id}. A signed copy was filed to the carrier portal.
                    </span>
                  </div>
                </FadeIn>
              ) : (
                <Button className="w-full" onClick={() => setFinalized(true)}>
                  Finalize &amp; Attach to Dispute
                </Button>
              )}

              <Button variant="outline" className="w-full">
                <Download size={15} /> Download Bundle (PDF)
              </Button>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Finalizing freezes the artifact chain. Any later changes create a new bundle version with full provenance.
              </p>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
