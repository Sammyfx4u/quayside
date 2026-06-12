"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, FileSearch, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ConfidenceBar } from "@/components/shared/confidence";
import { FadeIn } from "@/components/shared/motion";
import { PageHeader } from "@/components/shared/page-header";
import { SeverityBadge } from "@/components/shared/status-badge";
import {
  disputeCounts,
  disputes,
  GOLDEN_DISPUTE_ID,
  goldenRecommendation,
  usd,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const CHIPS = [
  { label: "All", count: disputeCounts.all },
  { label: "New", count: disputeCounts.new },
  { label: "In Review", count: disputeCounts.inReview },
  { label: "Filed", count: disputeCounts.filed },
  { label: "Resolved", count: disputeCounts.resolved },
];

export default function DisputesPage() {
  const [selectedId, setSelectedId] = React.useState(GOLDEN_DISPUTE_ID);
  const [chip, setChip] = React.useState("All");

  const CHIP_STATUS: Record<string, string> = {
    New: "New",
    "In Review": "Under Review",
    Filed: "Filed",
    Resolved: "Resolved",
  };
  const visible =
    chip === "All" ? disputes : disputes.filter((d) => d.status === CHIP_STATUS[chip]);

  const selected = disputes.find((d) => d.id === selectedId) ?? disputes[0];
  const isGolden = selected.id === GOLDEN_DISPUTE_ID;

  return (
    <div className="space-y-6">
      <FadeIn>
        <PageHeader
          title="Disputes"
          subtitle="Exceptions detected by agents, triaged by severity and dollar exposure"
          actions={
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search disputes…" className="w-64 pl-9" />
            </div>
          }
        />
      </FadeIn>

      <FadeIn delay={0.06} className="flex flex-wrap gap-2">
        {CHIPS.map(({ label, count }) => (
          <button
            key={label}
            onClick={() => setChip(label)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors",
              chip === label ? "border-ink bg-ink text-white" : "bg-card hover:bg-muted"
            )}
          >
            {label} <span className={cn("ml-1 tabular", chip === label ? "text-slate-300" : "text-muted-foreground")}>{count}</span>
          </button>
        ))}
      </FadeIn>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Queue */}
        <FadeIn delay={0.1} className="xl:col-span-2">
          <Card className="overflow-hidden">
            <div className="border-b px-5 py-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Active Queue
              </h2>
            </div>
            <ul className="max-h-[620px] overflow-y-auto scrollbar-slim">
              {visible.map((d) => {
                const active = d.id === selectedId;
                return (
                  <li key={d.id} className="border-b last:border-0">
                    <button
                      onClick={() => setSelectedId(d.id)}
                      className={cn(
                        "flex w-full items-start justify-between gap-3 px-5 py-4 text-left transition-colors",
                        active ? "border-l-2 border-l-ink bg-muted/60" : "border-l-2 border-l-transparent hover:bg-muted/40"
                      )}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[13px] font-semibold">{d.id}</span>
                          <SeverityBadge severity={d.severity} />
                        </div>
                        <p className="mt-1 truncate text-sm text-muted-foreground">
                          {d.containerId} · {d.carrier} · {d.issue}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">{d.age}</p>
                      </div>
                      <span className="shrink-0 text-sm font-semibold tabular">{usd(d.amountAtStake)}</span>
                    </button>
                  </li>
                );
              })}
              {visible.length === 0 ? (
                <li className="px-5 py-10 text-center text-sm text-muted-foreground">
                  No disputes in this state right now.
                </li>
              ) : null}
            </ul>
          </Card>
        </FadeIn>

        {/* Detail preview */}
        <FadeIn delay={0.14} className="xl:col-span-3">
          <Card className="sticky top-6 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h2 className="font-mono text-xl font-semibold">{selected.id}</h2>
                <SeverityBadge severity={selected.severity} />
                <Badge variant="secondary">{selected.status}</Badge>
              </div>
              <span className="text-xl font-semibold tabular">{usd(selected.amountAtStake)}</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Container</p>
                <Link href={`/containers/${selected.containerId}`} className="mt-1 block font-mono font-medium underline-offset-2 hover:underline">
                  {selected.containerId}
                </Link>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Carrier</p>
                <p className="mt-1 font-medium">{selected.carrier}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Issue</p>
                <p className="mt-1 font-medium">{selected.issue}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Port</p>
                <p className="mt-1 font-medium">{selected.port}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">ETA Deviation</p>
                <p className="mt-1 font-medium tabular">{selected.etaDeviation}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Detected</p>
                <p className="mt-1 font-medium">{selected.age}</p>
              </div>
            </div>

            <Separator className="my-6" />

            {isGolden ? (
              <div className="rounded-xl border bg-muted/40 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  AI Recommendation Preview
                </p>
                <p className="mt-2 text-base font-semibold">{goldenRecommendation.action}</p>
                <ConfidenceBar value={goldenRecommendation.confidence} className="mt-3" />
              </div>
            ) : (
              <div className="flex items-center gap-3 rounded-xl border bg-muted/40 p-5 text-sm text-muted-foreground">
                <FileSearch size={18} className="shrink-0" />
                Agents are assembling evidence for this dispute. A resolution recommendation will appear here once confidence exceeds 80%.
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/disputes/${selected.id}`}>
                <Button>
                  Open Full Dispute <ArrowRight size={15} />
                </Button>
              </Link>
              {isGolden ? (
                <Link href={`/disputes/${selected.id}/evidence`}>
                  <Button variant="outline">View Evidence Bundle</Button>
                </Link>
              ) : null}
            </div>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
