"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CalendarDays, ChevronDown, Code2, Download, Filter, Lock, Monitor, Search, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LiveDot } from "@/components/shared/live-dot";
import { FadeIn } from "@/components/shared/motion";
import { PageHeader } from "@/components/shared/page-header";
import { OutcomeBadge } from "@/components/shared/status-badge";
import { auditLedger, failedEntryDetail, type LedgerEntry } from "@/lib/data";
import { cn } from "@/lib/utils";

function ConfidenceChip({ value, warn }: { value: number; warn?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-xs font-semibold tabular",
        warn ? "border-amber-300 bg-amber-50 text-amber-700" : "bg-card"
      )}
    >
      {value}%
      {warn ? <AlertTriangle size={11} /> : null}
    </span>
  );
}

function ExpandedDetail() {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="overflow-hidden"
    >
      <div className="grid grid-cols-1 gap-5 border-t bg-muted/40 p-5 lg:grid-cols-2">
        <div>
          <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <Code2 size={13} /> Raw API Request Payload
          </p>
          <pre className="scrollbar-slim-dark overflow-x-auto rounded-lg bg-ink p-4 font-mono text-[12.5px] leading-relaxed text-slate-300">
            <code>
              {failedEntryDetail.payload.split("\n").map((row, i) => (
                <div key={i}>
                  {row.includes("422") ? (
                    <>
                      {row.split("422")[0]}
                      <span className="font-semibold text-rose-400">422</span>
                    </>
                  ) : (
                    row
                  )}
                </div>
              ))}
            </code>
          </pre>
        </div>

        <div>
          <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <Monitor size={13} /> Portal Screenshot Context
          </p>
          <div className="overflow-hidden rounded-lg border bg-card">
            <div className="flex items-center gap-2 border-b bg-muted/60 px-3 py-2">
              <span className="flex gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              </span>
              <span className="rounded bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                {failedEntryDetail.portalUrl}
              </span>
            </div>
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-3 py-2 font-semibold">Container</th>
                  <th className="px-3 py-2 font-semibold">Gate In</th>
                  <th className="px-3 py-2 font-semibold">Gate Out</th>
                  <th className="px-3 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {failedEntryDetail.portalRows.map((row) => (
                  <tr
                    key={row.container}
                    className={cn("border-b last:border-0", row.status === "NOT FOUND" && "bg-amber-50")}
                  >
                    <td className="px-3 py-2 font-mono">{row.container}</td>
                    <td className="px-3 py-2 tabular">{row.gateIn}</td>
                    <td className="px-3 py-2 tabular">{row.gateOut}</td>
                    <td
                      className={cn(
                        "px-3 py-2 font-mono text-xs font-semibold",
                        row.status === "NOT FOUND" ? "text-amber-700" : "text-emerald-700"
                      )}
                    >
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="mt-2 text-[13px] font-medium underline underline-offset-2 hover:text-foreground">
            View full screenshot →
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function AuditLedgerPage() {
  const [expanded, setExpanded] = React.useState<string | null>("GPSVerifier-05");

  const toggle = (entry: LedgerEntry) => {
    if (entry.outcome !== "Failed") return;
    setExpanded((prev) => (prev === entry.agentId ? null : entry.agentId));
  };

  return (
    <div className="space-y-6">
      <FadeIn>
        <PageHeader
          title="Agent Activity Ledger"
          subtitle="Tamper-evident audit trail for autonomous actions, approvals, and exceptions"
          actions={
            <>
              <Button variant="outline">
                <Download size={15} /> Download Audit Report
              </Button>
              <Button>
                <ShieldCheck size={15} /> Compliance Ready
              </Button>
            </>
          }
        />
      </FadeIn>

      <FadeIn delay={0.08}>
        <Card className="flex flex-wrap items-center gap-3 p-4">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Filter by Agent" className="w-52 pl-9" />
          </div>
          <Button variant="outline">
            <Filter size={14} /> Status: Success / Pending / Failed
          </Button>
          <Button variant="outline">
            <CalendarDays size={14} /> Date Range
          </Button>
          <Badge variant="secondary" className="ml-auto gap-1.5 px-3 py-1.5 text-[12px]">
            <Lock size={12} /> Immutable log chain verified
          </Badge>
        </Card>
      </FadeIn>

      <FadeIn delay={0.14}>
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b p-5">
            <div>
              <h2 className="text-base font-semibold tracking-tight">Live Event Stream</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Click any failed row to inspect raw evidence, parsed context, and action provenance.
              </p>
            </div>
            <LiveDot label="STREAMING" className="text-emerald-600" />
          </div>

          <div className="hidden grid-cols-[1.4fr_1fr_1.2fr_1fr_0.7fr_0.8fr_32px] gap-3 border-b bg-muted/70 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground md:grid">
            <span>Timestamp</span>
            <span>Agent ID</span>
            <span>Action Type</span>
            <span>Container ID</span>
            <span>Confidence</span>
            <span>Outcome</span>
            <span />
          </div>

          {auditLedger.map((entry) => {
            const failed = entry.outcome === "Failed";
            const isOpen = failed && expanded === entry.agentId;
            return (
              <div key={entry.timestamp} className="border-b last:border-0">
                <button
                  onClick={() => toggle(entry)}
                  className={cn(
                    "grid w-full grid-cols-2 items-center gap-3 px-5 py-3.5 text-left text-sm transition-colors md:grid-cols-[1.4fr_1fr_1.2fr_1fr_0.7fr_0.8fr_32px]",
                    failed ? "cursor-pointer hover:bg-muted/50" : "cursor-default",
                    isOpen && "bg-muted/40"
                  )}
                >
                  <span className="font-mono text-[12.5px] text-muted-foreground">{entry.timestamp}</span>
                  <span className="font-mono text-[13px] font-medium">{entry.agentId}</span>
                  <span className="hidden md:block">{entry.actionType}</span>
                  <span className="hidden font-mono text-[13px] md:block">{entry.containerId}</span>
                  <span className="hidden md:block">
                    <ConfidenceChip value={entry.confidence} warn={failed} />
                  </span>
                  <span className="hidden md:block">
                    <OutcomeBadge outcome={entry.outcome} />
                  </span>
                  <span className="hidden justify-self-end md:block">
                    {failed ? (
                      <ChevronDown
                        size={16}
                        className={cn("text-muted-foreground transition-transform", isOpen && "rotate-180")}
                      />
                    ) : null}
                  </span>
                </button>
                <AnimatePresence initial={false}>{isOpen ? <ExpandedDetail /> : null}</AnimatePresence>
              </div>
            );
          })}
        </Card>
      </FadeIn>
    </div>
  );
}
