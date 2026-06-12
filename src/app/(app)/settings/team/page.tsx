"use client";

import * as React from "react";
import { Check, Plus, X } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FadeIn } from "@/components/shared/motion";
import { rolePermissions, team } from "@/lib/data";

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function TeamSettingsPage() {
  const [email, setEmail] = React.useState("");
  const [sent, setSent] = React.useState(false);

  const invite = () => {
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <div className="space-y-6">
      <FadeIn>
        <Card>
          <CardHeader>
            <CardTitle>Invite a Team Member</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="colleague@company.com"
              className="w-72"
              type="email"
            />
            <select className="h-10 rounded-lg border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <option>Operator</option>
              <option>Viewer</option>
              <option>Admin</option>
            </select>
            <Button onClick={invite}>
              <Plus size={15} /> Send Invite
            </Button>
            {sent ? (
              <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                <Check size={15} /> Invitation sent
              </span>
            ) : null}
          </CardContent>
        </Card>
      </FadeIn>

      <FadeIn delay={0.08}>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Team Members · {team.length}</CardTitle>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Member</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Added</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {team.map((member) => (
                <TableRow key={member.email}>
                  <TableCell className="flex items-center gap-3 font-medium">
                    <Avatar initials={initialsOf(member.name)} className="h-8 w-8" />
                    {member.name}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{member.email}</TableCell>
                  <TableCell>
                    <Badge variant={member.role === "Admin" ? "default" : "secondary"}>{member.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={member.status === "Active" ? "success" : "softWarning"}>{member.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right tabular text-muted-foreground">{member.added}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </FadeIn>

      <FadeIn delay={0.14}>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Role Permissions</CardTitle>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Permission</TableHead>
                <TableHead className="text-center">Admin</TableHead>
                <TableHead className="text-center">Operator</TableHead>
                <TableHead className="text-center">Viewer</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rolePermissions.map((row) => (
                <TableRow key={row.permission}>
                  <TableCell className="font-medium">{row.permission}</TableCell>
                  {[row.admin, row.operator, row.viewer].map((allowed, i) => (
                    <TableCell key={i} className="text-center">
                      {allowed ? (
                        <Check size={16} className="mx-auto text-emerald-600" />
                      ) : (
                        <X size={16} className="mx-auto text-slate-300" />
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </FadeIn>
    </div>
  );
}
