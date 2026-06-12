"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AgentLog } from "@/components/shared/agent-log";
import { LiveDot } from "@/components/shared/live-dot";
import { FadeIn } from "@/components/shared/motion";
import { PageHeader } from "@/components/shared/page-header";
import { OutcomeBadge } from "@/components/shared/status-badge";
import { recentAgentActions } from "@/lib/data";

export default function AgentActivityPage() {
  const [paused, setPaused] = React.useState(false);

  return (
    <div className="space-y-6">
      <FadeIn>
        <PageHeader
          title="Agent Activity Feed"
          subtitle="Live autonomous actions across your container network — updated seconds ago"
          actions={
            <>
              <div className="relative hidden sm:block">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Container ID search" className="w-56 pl-9" />
              </div>
              <Button onClick={() => setPaused((p) => !p)}>
                {paused ? (
                  <>
                    <Play size={15} /> Resume Feed
                  </>
                ) : (
                  <>
                    <Pause size={15} /> Pause Feed
                  </>
                )}
              </Button>
            </>
          }
        />
      </FadeIn>

      <FadeIn delay={0.08}>
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Live Agent Log
            </span>
            <LiveDot label={paused ? "PAUSED" : "LIVE"} className={paused ? "text-amber-600" : "text-emerald-600"} />
          </div>
          <AgentLog paused={paused} />
        </Card>
      </FadeIn>

      <FadeIn delay={0.16}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Recent Agent Actions</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Resolved and in-progress autonomous actions across the network
            </p>
          </div>
          <Link href="/agents/ledger">
            <Button variant="default">
              View Full Audit Trail <ArrowRight size={15} />
            </Button>
          </Link>
        </div>

        <Card className="mt-4 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Timestamp</TableHead>
                <TableHead>Agent</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Container ID</TableHead>
                <TableHead className="text-right">Outcome</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentAgentActions.map((row) => (
                <TableRow key={row.time + row.agent}>
                  <TableCell className="font-mono text-[13px] text-muted-foreground">{row.time}</TableCell>
                  <TableCell className="font-mono text-[13px] font-medium">{row.agent}</TableCell>
                  <TableCell>{row.action}</TableCell>
                  <TableCell className="font-mono text-[13px]">{row.containerId}</TableCell>
                  <TableCell className="text-right">
                    <OutcomeBadge outcome={row.outcome} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </FadeIn>
    </div>
  );
}
