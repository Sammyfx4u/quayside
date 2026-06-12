"use client";

import * as React from "react";
import { Check, Copy, Database, KeyRound, Plug, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { integrations } from "@/lib/data";

export default function IntegrationsSettingsPage() {
  const [copied, setCopied] = React.useState(false);

  const copyKey = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Stagger className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {integrations.map((integration) => (
          <StaggerItem key={integration.name}>
            <Card className="h-full">
              <CardContent className="flex h-full flex-col p-5">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ink text-white">
                    <Database size={18} />
                  </span>
                  {integration.connected ? (
                    <Badge variant="success" className="gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Connected
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Available</Badge>
                  )}
                </div>
                <h3 className="mt-4 text-base font-semibold">{integration.name}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {integration.kind} · {integration.auth}
                </p>
                {integration.meta ? (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <RefreshCw size={11} /> {integration.meta}
                  </p>
                ) : null}
                <div className="mt-auto pt-4">
                  {integration.connected ? (
                    <Button variant="outline" className="w-full">
                      Manage Connection
                    </Button>
                  ) : (
                    <Button className="w-full">
                      <Plug size={15} /> Connect
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn delay={0.14}>
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <KeyRound size={17} /> API Access
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>Workspace API Key</Label>
              <div className="flex gap-2">
                <Input readOnly value="qsk_live_••••••••••••••••••••3F2A" className="font-mono" />
                <Button variant="outline" onClick={copyKey}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Webhook URL</Label>
              <Input placeholder="https://your-domain.com/webhooks/quayside" />
              <p className="text-xs text-muted-foreground">
                Receive dispute lifecycle events and charge-clock alerts as signed JSON payloads.
              </p>
            </div>
            <Button>Save Webhook</Button>
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
}
