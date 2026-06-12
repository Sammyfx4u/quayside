"use client";

import * as React from "react";
import { Check, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FadeIn } from "@/components/shared/motion";
import { sessions } from "@/lib/data";

export default function SecuritySettingsPage() {
  const [updated, setUpdated] = React.useState(false);
  const [twoFactor, setTwoFactor] = React.useState(true);

  const update = () => {
    setUpdated(true);
    setTimeout(() => setUpdated(false), 2500);
  };

  return (
    <div className="grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-2">
      <FadeIn>
        <Card>
          <CardHeader>
            <CardTitle>Change Password</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="current">Current Password</Label>
              <Input id="current" type="password" placeholder="••••••••••" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="new">New Password</Label>
              <Input id="new" type="password" placeholder="At least 12 characters" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirm">Confirm New Password</Label>
              <Input id="confirm" type="password" />
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={update}>Update Password</Button>
              {updated ? (
                <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                  <Check size={15} /> Password updated
                </span>
              ) : null}
            </div>
          </CardContent>
        </Card>
      </FadeIn>

      <FadeIn delay={0.08}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck size={17} /> Two-Factor Authentication
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Authenticator App</p>
                <p className="text-sm text-muted-foreground">
                  Require a one-time code at sign-in. Strongly recommended for Admin accounts.
                </p>
              </div>
              <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
            </div>
            <Badge variant={twoFactor ? "success" : "softWarning"}>
              {twoFactor ? "2FA Enabled" : "2FA Disabled"}
            </Badge>
          </CardContent>
        </Card>
      </FadeIn>

      <FadeIn delay={0.14} className="lg:col-span-2">
        <Card className="overflow-hidden">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Active Sessions</CardTitle>
            <Button variant="outline" size="sm">
              Sign Out Other Sessions
            </Button>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Device</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Last Active</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session) => (
                <TableRow key={session.device}>
                  <TableCell className="font-medium">
                    {session.device}{" "}
                    {session.current ? (
                      <Badge variant="success" className="ml-2">
                        Current
                      </Badge>
                    ) : null}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{session.location}</TableCell>
                  <TableCell className="text-right tabular text-muted-foreground">{session.lastActive}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </FadeIn>
    </div>
  );
}
