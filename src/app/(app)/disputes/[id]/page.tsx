"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bot, CheckCircle2, FileText, Ship, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfidenceBar } from "@/components/shared/confidence";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { SeverityBadge } from "@/components/shared/status-badge";
import {
  comparableCases,
  getDispute,
  goldenDisputeTimeline,
  goldenDocuments,
  goldenRecommendation,
  usd,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const KIND_ICON = {
  agent: Bot,
  carrier: Ship,
  operator: UserRound,
};

export default function DisputeDetailPage({ params }: { params: { id: string } }) {
  const dispute = getDispute(decodeURIComponent(params.id));
  const [accepted, setAccepted] = React.useState(false);

  return (
    <div className="space-y-6">
      <FadeIn>
        <Link
          href="/disputes"
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={15} /> Back to Disputes
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-mono text-2xl font-semibold tracking-tight">{dispute.id}</h1>
              <SeverityBadge severity={dispute.severity} />
              <Badge variant="secondary">{dispute.status}</Badge>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {dispute.issue} · Container{" "}
              <Link href={`/containers/${dispute.containerId}`} className="font-mono font-medium text-foreground underline-offset-2 hover:underline">
                {dispute.containerId}
              </Link>{" "}
              · {dispute.carrier} · {dispute.port} · ETA deviation {dispute.etaDeviation}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Amount at Stake</p>
            <p className="text-2xl font-semibold tabular">{usd(dispute.amountAtStake)}</p>
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Timeline */}
        <FadeIn delay={0.08} className="xl:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Dispute Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <Stagger className="space-y-5">
                {goldenDisputeTimeline.map((event, i) => {
                  const Icon = KIND_ICON[event.kind];
                  return (
                    <StaggerItem key={event.time + event.actor}>
                      <div className="relative flex gap-4">
                        <div className="relative flex flex-col items-center">
                          <span
                            className={cn(
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
                              event.kind === "agent" ? "bg-ink text-white" : "bg-card"
                            )}
                          >
                            <Icon size={15} />
                          </span>
                          {i < goldenDisputeTimeline.length - 1 ? (
                            <span className="mt-1 h-full w-px bg-border" />
                          ) : null}
                        </div>
                        <div className={cn("flex-1 pb-1", event.highlight && "rounded-xl border border-amber-200 bg-amber-50/70 p-4")}>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-semibold">{event.actor}</p>
                            <p className="text-xs text-muted-foreground tabular">{event.time}</p>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">{event.text}</p>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Right rail */}
        <div className="space-y-6 xl:col-span-2">
          <FadeIn delay={0.12}>
            <Card className="border-l-2 border-l-ink">
              <CardHeader>
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  AI Resolution Recommendation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-lg font-semibold">{goldenRecommendation.action}</p>
                <ConfidenceBar value={goldenRecommendation.confidence} />
                <ul className="space-y-2.5">
                  {goldenRecommendation.rationale.map((reason) => (
                    <li key={reason} className="flex gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                      {reason}
                    </li>
                  ))}
                </ul>

                {accepted ? (
                  <FadeIn>
                    <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                      <span>
                        Resolution accepted. CarrierComms is notifying CMA CGM and the ledger will update within minutes.
                      </span>
                    </div>
                  </FadeIn>
                ) : (
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Button onClick={() => setAccepted(true)}>Accept Recommendation</Button>
                    <Button variant="outline">Escalate to Human Review</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.18}>
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Supporting Documents
                </CardTitle>
                <Link href={`/disputes/${dispute.id}/evidence`} className="flex items-center gap-1 text-sm font-medium hover:underline">
                  Evidence Bundle <ArrowRight size={14} />
                </Link>
              </CardHeader>
              <CardContent className="space-y-2">
                {goldenDocuments.map((doc) => (
                  <div key={doc.name} className="flex items-center gap-3 rounded-lg border px-3 py-2.5">
                    <FileText size={16} className="shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.meta}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.24}>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Comparable Cases
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {comparableCases.map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm">
                    <span className="font-mono font-medium">{c.id}</span>
                    <span className="text-muted-foreground">{c.issue}</span>
                    <Badge variant="success">{c.outcome}</Badge>
                    <span className="font-semibold tabular">{c.match}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
