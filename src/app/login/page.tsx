"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FadeIn } from "@/components/shared/motion";
import { Logo } from "@/components/shared/logo";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const signIn = () => {
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 600);
  };

  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/">
          <Logo dark />
        </Link>
        <Link href="/" className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white">
          <ArrowLeft size={15} /> Back to site
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 pb-20">
        <FadeIn className="w-full max-w-md">
          <Card>
            <CardContent className="p-8">
              <h1 className="text-xl font-semibold tracking-tight">Sign in to Quayside</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Welcome back. Your agents never stopped working.
              </p>

              <div className="mt-7 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="email">Work Email</Label>
                  <Input id="email" type="email" placeholder="e.musk@quayside.io" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <button className="text-xs font-medium text-muted-foreground hover:text-foreground">
                      Forgot password?
                    </button>
                  </div>
                  <Input id="password" type="password" placeholder="••••••••••" />
                </div>
                <Button className="w-full" size="lg" onClick={signIn} disabled={loading}>
                  {loading ? "Signing in…" : "Sign In"}
                </Button>
              </div>

              <p className="mt-6 text-center text-xs text-muted-foreground">
                Demo build — any credentials open the workspace.
              </p>
            </CardContent>
          </Card>
        </FadeIn>
      </main>
    </div>
  );
}
