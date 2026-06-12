"use client";

import { ArrowUpRight, CreditCard, Download } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CountUp } from "@/components/shared/count-up";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { billing, usd } from "@/lib/data";

const totalRecovered = billing.rows.reduce((sum, r) => sum + r.recovered, 0);
const totalFees = billing.rows.reduce((sum, r) => sum + r.fee, 0);

export default function BillingSettingsPage() {
  return (
    <div className="space-y-6">
      <FadeIn className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold tracking-tight">Billing &amp; ROI</h2>
          <Badge variant="secondary">Period · {billing.period}</Badge>
        </div>
        <Button variant="outline">
          <Download size={15} /> Download Invoice
        </Button>
      </FadeIn>

      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StaggerItem>
          <Card>
            <CardContent className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Total Fees Avoided
              </p>
              <CountUp value={billing.totalFeesAvoided} prefix="$" className="mt-2 block text-3xl font-semibold tabular" />
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-emerald-600">
                <ArrowUpRight size={13} /> +{usd(billing.delta)} vs last period
              </p>
            </CardContent>
          </Card>
        </StaggerItem>
        <StaggerItem>
          <Card>
            <CardContent className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Platform Fee (12%)
              </p>
              <CountUp value={billing.platformFee} prefix="$" className="mt-2 block text-3xl font-semibold tabular" />
              <p className="mt-1.5 text-xs text-muted-foreground">Charged only on verified recoveries</p>
            </CardContent>
          </Card>
        </StaggerItem>
        <StaggerItem>
          <Card>
            <CardContent className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Net Savings
              </p>
              <CountUp value={billing.netSavings} prefix="$" className="mt-2 block text-3xl font-semibold tabular" />
              <p className="mt-1.5 text-xs text-muted-foreground">Fees avoided minus platform fee</p>
            </CardContent>
          </Card>
        </StaggerItem>
        <StaggerItem>
          <Card className="bg-ink text-white">
            <CardContent className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Return on Spend</p>
              <CountUp value={billing.roi} decimals={1} suffix="×" className="mt-2 block text-3xl font-semibold tabular" />
              <p className="mt-1.5 text-xs text-slate-400">Every $1 paid returned $8.30 in avoided fees</p>
            </CardContent>
          </Card>
        </StaggerItem>
      </Stagger>

      <FadeIn delay={0.16}>
        <Card>
          <CardHeader>
            <CardTitle>Fees Avoided vs Platform Fee · 6 Months</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={billing.trend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barGap={4}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    fontSize={11}
                    tickFormatter={(v: any) => `$${Math.round(Number(v) / 1000)}k`}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(148, 163, 184, 0.12)" }}
                    formatter={(v: any) => usd(Number(v))}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="avoided" name="Fees Avoided" fill="#0B1220" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="fee" name="Platform Fee" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </FadeIn>

      <FadeIn delay={0.22}>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Recovery Breakdown · {billing.period}</CardTitle>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Dispute</TableHead>
                <TableHead>Container</TableHead>
                <TableHead>Issue</TableHead>
                <TableHead className="text-right">Recovered</TableHead>
                <TableHead className="text-right">Platform Fee</TableHead>
                <TableHead className="text-right">Resolved</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {billing.rows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-[13px] font-medium">{row.id}</TableCell>
                  <TableCell className="font-mono text-[13px]">{row.container}</TableCell>
                  <TableCell>{row.issue}</TableCell>
                  <TableCell className="text-right tabular">{usd(row.recovered)}</TableCell>
                  <TableCell className="text-right tabular text-muted-foreground">{usd(row.fee)}</TableCell>
                  <TableCell className="text-right tabular text-muted-foreground">{row.date}</TableCell>
                </TableRow>
              ))}
              <TableRow className="bg-muted/50 font-semibold hover:bg-muted/50">
                <TableCell colSpan={3}>Period Total</TableCell>
                <TableCell className="text-right tabular">{usd(totalRecovered)}</TableCell>
                <TableCell className="text-right tabular">{usd(totalFees)}</TableCell>
                <TableCell />
              </TableRow>
            </TableBody>
          </Table>
        </Card>
      </FadeIn>

      <FadeIn delay={0.28}>
        <Card className="max-w-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard size={17} /> Payment Method
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">Visa ending in 4242</p>
              <p className="text-sm text-muted-foreground">Next invoice · Jul 01, 2026</p>
            </div>
            <Button variant="outline">Update Payment Method</Button>
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
}
