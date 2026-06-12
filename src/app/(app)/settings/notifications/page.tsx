"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { FadeIn } from "@/components/shared/motion";

const GROUPS = [
  {
    title: "Dispute Events",
    items: [
      { key: "newDispute", label: "New dispute created", desc: "An agent auto-initiates a dispute on your behalf.", on: true },
      { key: "aiReady", label: "AI recommendation ready", desc: "Confidence has crossed the review threshold.", on: true },
      { key: "carrierAck", label: "Carrier acknowledgment", desc: "The carrier responds to a filed claim or amendment.", on: true },
    ],
  },
  {
    title: "Operations",
    items: [
      { key: "chargeClock", label: "Charge-clock alerts", desc: "T-24h and T-6h warnings before free time expires.", on: true },
      { key: "agentFail", label: "Agent exceptions", desc: "An agent action fails or confidence drops below 70%.", on: true },
      { key: "weeklyRoi", label: "Weekly ROI digest", desc: "A summary of fees avoided, sent every Monday.", on: false },
    ],
  },
];

const CHANNELS = [
  { key: "email", label: "Email", desc: "e.musk@quayside.io", on: true },
  { key: "slack", label: "Slack", desc: "#logistics-alerts via workspace app", on: false },
];

export default function NotificationsSettingsPage() {
  const [state, setState] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    GROUPS.forEach((g) => g.items.forEach((i) => (initial[i.key] = i.on)));
    CHANNELS.forEach((c) => (initial[c.key] = c.on));
    return initial;
  });

  const toggle = (key: string) => (v: boolean) => setState((s) => ({ ...s, [key]: v }));

  return (
    <div className="grid max-w-4xl grid-cols-1 gap-6 lg:grid-cols-3">
      <FadeIn className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {GROUPS.map((group, gi) => (
              <div key={group.title}>
                {gi > 0 ? <Separator className="mb-5" /> : null}
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {group.title}
                </p>
                <div className="space-y-4">
                  {group.items.map((item) => (
                    <div key={item.key} className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch checked={state[item.key]} onCheckedChange={toggle(item.key)} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </FadeIn>

      <FadeIn delay={0.1}>
        <Card>
          <CardHeader>
            <CardTitle>Channels</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {CHANNELS.map((channel) => (
              <div key={channel.key} className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">{channel.label}</p>
                  <p className="text-sm text-muted-foreground">{channel.desc}</p>
                </div>
                <Switch checked={state[channel.key]} onCheckedChange={toggle(channel.key)} />
              </div>
            ))}
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
}
