"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Download, Filter, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FadeIn } from "@/components/shared/motion";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { containers, GOLDEN_CONTAINER_ID, type ContainerStatus } from "@/lib/data";
import { cn } from "@/lib/utils";

const STATUS_FILTERS: ContainerStatus[] = ["In Transit", "At Port", "Cleared", "Delayed", "Exception"];

export default function ContainerLedgerPage() {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<ContainerStatus | null>(null);

  const filtered = containers.filter((c) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.id.toLowerCase().includes(q) ||
      c.carrier.toLowerCase().includes(q) ||
      c.origin.toLowerCase().includes(q) ||
      c.destination.toLowerCase().includes(q) ||
      c.vessel.toLowerCase().includes(q);
    const matchesStatus = !statusFilter || c.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <FadeIn>
        <PageHeader
          title="Container Ledger"
          subtitle={`${containers.length * 70 + 7} active containers across all routes`}
          actions={
            <>
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by ID, carrier, port…"
                  className="w-72 pl-9"
                />
              </div>
              <Button variant="outline">
                <Download size={15} /> Export CSV
              </Button>
            </>
          }
        />
      </FadeIn>

      <FadeIn delay={0.08} className="flex flex-wrap items-center gap-2">
        <span className="mr-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Filter size={14} /> Status:
        </span>
        {STATUS_FILTERS.map((status) => {
          const active = statusFilter === status;
          return (
            <button
              key={status}
              onClick={() => setStatusFilter(active ? null : status)}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors",
                active ? "border-ink bg-ink text-white" : "bg-card hover:bg-muted"
              )}
            >
              {status}
              {active ? <X size={12} /> : null}
            </button>
          );
        })}
        {statusFilter || query ? (
          <button
            onClick={() => {
              setStatusFilter(null);
              setQuery("");
            }}
            className="text-[13px] font-medium text-muted-foreground underline underline-offset-2 hover:text-foreground"
          >
            Clear all
          </button>
        ) : null}
      </FadeIn>

      <FadeIn delay={0.14}>
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Container ID</TableHead>
                <TableHead>Vessel</TableHead>
                <TableHead>Origin</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Carrier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>ETA</TableHead>
                <TableHead>Dwell</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow
                  key={c.id}
                  data-clickable="true"
                  onClick={() => router.push(`/containers/${c.id}`)}
                  className={cn(
                    c.id === GOLDEN_CONTAINER_ID && "border-l-2 border-l-ink bg-amber-50/60 hover:bg-amber-50"
                  )}
                >
                  <TableCell className="font-mono text-[13px] font-medium underline-offset-2 hover:underline">
                    {c.id}
                  </TableCell>
                  <TableCell>{c.vessel}</TableCell>
                  <TableCell>{c.origin}</TableCell>
                  <TableCell>{c.destination}</TableCell>
                  <TableCell>{c.carrier}</TableCell>
                  <TableCell><StatusBadge status={c.status} /></TableCell>
                  <TableCell className="tabular">{c.eta}</TableCell>
                  <TableCell className="tabular text-muted-foreground">{c.dwell}</TableCell>
                  <TableCell className="text-right">
                    <span className="text-sm font-medium">View</span>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 ? (
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={9} className="py-12 text-center text-sm text-muted-foreground">
                    No containers match this filter. Clear the search to see all routes.
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
            <p className="text-sm text-muted-foreground">
              Showing 1–{filtered.length} of 847 containers
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft size={14} /> Previous
              </Button>
              <Button variant="outline" size="sm">
                Next <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        </Card>
      </FadeIn>
    </div>
  );
}
