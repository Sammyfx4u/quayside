"use client";

import { CalendarDays, Download, FileText, Plus } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { PageHeader } from "@/components/shared/page-header";
import {
  carrierPerformance,
  dwellHeatmap,
  exceptionTypes,
  outcomeSeries,
  savedReports,
  volumeSeries,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const HEAT_CLASSES = ["bg-muted", "bg-slate-300", "bg-slate-500", "bg-ink"];

export default function AnalyticsPage() {
  const maxException = Math.max(...exceptionTypes.map((e) => e.count));

  return (
    <div className="space-y-6">
      <FadeIn>
        <PageHeader
          title="Analytics"
          subtitle="Network performance across containers, carriers, and dispute outcomes"
          actions={
            <>
              <Button variant="outline">
                <CalendarDays size={15} /> Last 30 Days
              </Button>
              <Button variant="outline">
                <Download size={15} /> Export
              </Button>
            </>
          }
        />
      </FadeIn>

      <Stagger className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <StaggerItem className="xl:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Container Volume</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={volumeSeries} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="vol" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0B1220" stopOpacity={0.18} />
                        <stop offset="100%" stopColor="#0B1220" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={11} interval="preserveStartEnd" />
                    <YAxis tickLine={false} axisLine={false} fontSize={11} />
                    <Tooltip cursor={{ stroke: "#94A3B8", strokeDasharray: "4 4" }} />
                    <Area type="monotone" dataKey="volume" stroke="#0B1220" strokeWidth={2} fill="url(#vol)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Dispute Outcomes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={outcomeSeries} layout="vertical" margin={{ top: 4, right: 36, left: 0, bottom: 0 }}>
                    <XAxis type="number" hide domain={[0, 100]} />
                    <YAxis type="category" dataKey="name" width={108} tickLine={false} axisLine={false} fontSize={12} />
                    <Bar dataKey="value" fill="#0B1220" radius={[0, 6, 6, 0]} barSize={22}>
                      <LabelList dataKey="value" position="right" fontSize={12} formatter={(v: any) => `${v}%`} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Top Exception Types</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {exceptionTypes.map((e) => (
                <div key={e.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{e.name}</span>
                    <span className="tabular text-muted-foreground">{e.count}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-ink" style={{ width: `${(e.count / maxException) * 100}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Carrier On-Time Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {carrierPerformance.map((c) => (
                <div key={c.carrier}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{c.carrier}</span>
                    <span className="font-semibold tabular">{c.onTime}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn("h-full rounded-full", c.onTime >= 90 ? "bg-emerald-600" : c.onTime >= 85 ? "bg-ink" : "bg-amber-500")}
                      style={{ width: `${c.onTime}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Port Dwell Heatmap</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-[44px_repeat(7,1fr)] gap-1.5 text-center text-[11px] font-semibold text-muted-foreground">
                  <span />
                  {dwellHeatmap.days.map((d, i) => (
                    <span key={d + i}>{d}</span>
                  ))}
                </div>
                {dwellHeatmap.ports.map((port, rowIdx) => (
                  <div key={port} className="grid grid-cols-[44px_repeat(7,1fr)] items-center gap-1.5">
                    <span className="font-mono text-[12px] font-semibold text-muted-foreground">{port}</span>
                    {dwellHeatmap.values[rowIdx].map((v, colIdx) => (
                      <span key={colIdx} className={cn("h-8 rounded-md", HEAT_CLASSES[v])} title={`Dwell intensity ${v}`} />
                    ))}
                  </div>
                ))}
                <div className="flex items-center justify-end gap-2 pt-2 text-[11px] text-muted-foreground">
                  Low
                  {HEAT_CLASSES.map((c) => (
                    <span key={c} className={cn("h-3 w-3 rounded", c)} />
                  ))}
                  High
                </div>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>
      </Stagger>

      <FadeIn delay={0.2}>
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b p-5">
            <CardTitle>Saved Reports</CardTitle>
            <Button size="sm">
              <Plus size={14} /> New Report
            </Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Report Name</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {savedReports.map((r) => (
                <TableRow key={r.name}>
                  <TableCell className="flex items-center gap-2.5 font-medium">
                    <FileText size={15} className="text-muted-foreground" /> {r.name}
                  </TableCell>
                  <TableCell className="tabular">{r.created}</TableCell>
                  <TableCell>{r.by}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      <Download size={13} /> Download
                    </Button>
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
