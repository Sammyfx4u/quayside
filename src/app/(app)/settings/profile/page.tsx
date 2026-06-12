"use client";

import * as React from "react";
import { Check, Upload } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FadeIn } from "@/components/shared/motion";
import { currentUser } from "@/lib/data";

export default function ProfileSettingsPage() {
  const [saved, setSaved] = React.useState(false);
  const [form, setForm] = React.useState({
    name: currentUser.name,
    role: currentUser.role,
    email: currentUser.email,
    timezone: currentUser.timezone,
  });

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <FadeIn>
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar initials={currentUser.initials} className="h-16 w-16 text-lg" />
            <div>
              <p className="text-sm font-semibold">{form.name}</p>
              <p className="text-sm text-muted-foreground">{form.role}</p>
              <Button variant="outline" size="sm" className="mt-2">
                <Upload size={13} /> Upload photo
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value={form.name} onChange={set("name")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="role">Title</Label>
              <Input id="role" value={form.role} onChange={set("role")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Work Email</Label>
              <Input id="email" type="email" value={form.email} onChange={set("email")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tz">Timezone</Label>
              <Input id="tz" value={form.timezone} onChange={set("timezone")} />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button onClick={save}>Save Changes</Button>
            {saved ? (
              <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                <Check size={15} /> Saved
              </span>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
