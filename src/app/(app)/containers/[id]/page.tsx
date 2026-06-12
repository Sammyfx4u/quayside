"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, MapPin, Ship, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChargeClock } from "@/components/shared/charge-clock";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  containerEvents,
  GOLDEN_CONTAINER_ID,
  GOLDEN_DISPUTE_ID,
  getContainer,
  getDispute,
  goldenDocuments,
  preventiveActions,
  usd,
} from "@/lib/data";

const ACTION_TONE: Record<string, "success" | "secondary" | "softWarning"> = {
  Booked: "success",
  Ready: "success",
  Pending: "softWarning",
  Armed: "secondary",
};

export default function ContainerDetailPage({ params }: { params: { id: string } }) {
  const container = getContainer(decodeURIComponent(params.id));
  const isGolden = container.id === GOLDEN_CONTAINER_ID;
  const dispute = getDispute(GOLDEN_DISPUTE_ID);

  return (
    <div className="space-y-6">
      <FadeIn>
        <Link
          href="/containers"
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={15} /> Back to Container Ledger
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-mono text-2xl font-semibold tracking-tight">{container.id}</h1>
              <StatusBadge status={container.status} />
            </div>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Ship size={14} /> {container.vessel} · {container.carrier}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={14} /> {container.origin} → {container.destination}
              </span>
              <span>ETA {container.eta} · Dwell {container.dwell}</span>
            </p>
          </div>
          {isGolden ? (
            <Link href={`/disputes/${GOLDEN_DISPUTE_ID}`}>
              <Button>
                Open Dispute {GOLDEN_DISPUTE_ID} <ArrowRight size={15} />
              </Button>
            </Link>
          ) : null}
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Left: charge clock + agent coverage */}
        <div className="space-y-6 xl:col-span-3">
          <FadeIn delay={0.08}>
            <ChargeClock />
          </FadeIn>

          <FadeIn delay={0.14}>
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <CardTitle className="flex items-center gap-2">
                  <Zap size={16} /> Agents Have It Covered
                </CardTitle>
                <Badge variant="secondary">4 actions queued</Badge>
              </CardHeader>
              <CardContent>
                <Stagger className="space-y-3">
                  {preventiveActions.map((action) => (
                    <StaggerItem key={action.agent}>
                      <div className="flex items-start justify-between gap-4 rounded-lg border px-4 py-3">
                        <div>
                          <p className="font-mono text-[13px] font-semibold">{action.agent}</p>
                          <p className="mt-0.5 text-sm text-muted-foreground">{action.text}</p>
                        </div>
                        <Badge variant={ACTION_TONE[action.status] ?? "secondary"}>{action.status}</Badge>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Right: linked dispute + timeline + docs */}
        <div className="space-y-6 xl:col-span-2">
          {isGolden ? (
            <FadeIn delay={0.1}>
              <Card className="border-l-2 border-l-ink">
                <CardHeader>
                  <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Linked Dispute
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold">{dispute.id}</span>
                    <Badge variant="danger">{dispute.severity}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {dispute.issue} · {usd(dispute.amountAtStake)} at stake · ETA deviation {dispute.etaDeviation}
                  </p>
                  <Link href={`/disputes/${dispute.id}`} className="block">
                    <Button variant="outline" className="w-full">
                      Review AI Recommendation <ArrowRight size={15} />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </FadeIn>
          ) : null}

          <FadeIn delay={0.16}>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Container Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  {containerEvents.map((event, i) => (
                    <li key={event.time} className="relative flex gap-3 pl-1">
                      <span className="relative mt-1 flex h-3 w-3 shrink-0">
                        <span className="h-3 w-3 rounded-full border-2 border-ink bg-card" />
                        {i < containerEvents.length - 1 ? (
                          <span className="absolute left-1/2 top-3 h-[calc(100%+8px)] w-px -translate-x-1/2 bg-border" />
                        ) : null}
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground">{event.time}</p>
                        <p className="text-sm">{event.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.22}>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Documents
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {goldenDocuments.map((doc, i) => (
                  <div key={doc.name}>
                    {i > 0 ? <Separator className="my-1" /> : null}
                    <div className="flex items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-muted/60">
                      <FileText size={16} className="shrink-0 text-muted-foreground" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">{doc.meta}</p>
                      </div>
                      <CheckCircle2 size={15} className="ml-auto shrink-0 text-emerald-600" />
                    </div>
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
