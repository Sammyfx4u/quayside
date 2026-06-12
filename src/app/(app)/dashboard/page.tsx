"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, Bell, Clock, Container, Scale, Search, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CountUp } from "@/components/shared/count-up";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { containers, dashboardStats, GOLDEN_CONTAINER_ID } from "@/lib/data";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Active Containers",
    icon: Container,
    render: () => <CountUp value={dashboardStats.activeContainers} className="text-3xl font-semibold tabular" />,
    delta: dashboardStats.activeContainersDelta,
    deltaTone: "up" as const,
  },
  {
    label: "Open Disputes",
    icon: Scale,
    render: () => <CountUp value={dashboardStats.openDisputes} className="text-3xl font-semibold tabular" />,
    delta: dashboardStats.openDisputesDelta,
    deltaTone: "down" as const,
  },
  {
    label: "On-Time Delivery",
    icon: Clock,
    render: () => (
      <CountUp value={dashboardStats.onTimeDelivery} decimals={1} suffix="%" className="text-3xl font-semibold tabular" />
    ),
    delta: "Trailing 30 days",
    deltaTone: "neutral" as const,
  },
  {
    label: "Avg. Dwell Time",
    icon: Timer,
    render: () => (
      <CountUp value={dashboardStats.avgDwellDays} decimals={1} suffix=" days" className="text-3xl font-semibold tabular" />
    ),
    delta: "— Stable",
    deltaTone: "neutral" as const,
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const recent = containers.slice(0, 7);

  return (
    <div className="space-y-8">
      <FadeIn>
        <PageHeader
          title="Operations Dashboard"
          subtitle="Live overview · Updated 2 min ago"
          actions={
            <>
              <div className="relative hidden sm:block">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search containers…" className="w-64 pl-9" />
              </div>
              <Button variant="outline" size="icon" aria-label="Notifications">
                <Bell size={16} />
              </Button>
            </>
          }
        />
      </FadeIn>

      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, icon: Icon, render, delta, deltaTone }) => (
          <StaggerItem key={label}>
            <Card className="transition-shadow hover:shadow-lift">
              <CardContent className="p-5">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {label}
                  <Icon size={15} />
                </div>
                <div className="mt-3">{render()}</div>
                <p
                  className={cn(
                    "mt-1.5 flex items-center gap-1 text-xs font-medium",
                    deltaTone === "up" && "text-emerald-600",
                    deltaTone === "down" && "text-muted-foreground",
                    deltaTone === "neutral" && "text-muted-foreground"
                  )}
                >
                  {deltaTone === "up" ? <ArrowUpRight size={13} /> : null}
                  {delta}
                </p>
              </CardContent>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn delay={0.15}>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">Recent Container Activity</h2>
          <Link
            href="/containers"
            className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline"
          >
            View Full Ledger <ArrowRight size={15} />
          </Link>
        </div>

        <Card className="mt-4 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Container ID</TableHead>
                <TableHead>Origin</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Carrier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>ETA</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recent.map((c) => (
                <TableRow
                  key={c.id}
                  data-clickable="true"
                  onClick={() => router.push(`/containers/${c.id}`)}
                  className={cn(c.id === GOLDEN_CONTAINER_ID && "bg-amber-50/60 hover:bg-amber-50")}
                >
                  <TableCell className="font-mono text-[13px] font-medium">{c.id}</TableCell>
                  <TableCell>{c.origin}</TableCell>
                  <TableCell>{c.destination}</TableCell>
                  <TableCell>{c.carrier}</TableCell>
                  <TableCell><StatusBadge status={c.status} /></TableCell>
                  <TableCell className="tabular">{c.eta}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/containers/${c.id}`);
                      }}
                    >
                      Review
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </FadeIn>

      <FadeIn delay={0.25} className="flex justify-end">
        <Button size="lg" onClick={() => router.push("/disputes")}>
          Open Dispute Console <ArrowRight size={16} />
        </Button>
      </FadeIn>
    </div>
  );
}
