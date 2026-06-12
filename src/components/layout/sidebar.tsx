"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  BookOpen,
  Container,
  CreditCard,
  LayoutDashboard,
  Menu,
  Scale,
  Settings,
  X,
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Avatar } from "@/components/ui/avatar";
import { currentUser } from "@/lib/data";
import { cn } from "@/lib/utils";

const OPERATIONS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/containers", label: "Container Ledger", icon: Container },
  { href: "/disputes", label: "Disputes", icon: Scale },
  { href: "/agents", label: "Agent Activity", icon: Activity },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/knowledge", label: "Knowledge Base", icon: BookOpen },
];

const ACCOUNT = [
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/settings/billing", label: "Billing", icon: CreditCard },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/settings") {
      return pathname.startsWith("/settings") && !pathname.startsWith("/settings/billing");
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  const renderGroup = (label: string, items: typeof OPERATIONS) => (
    <div>
      <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
        {label}
      </p>
      <ul className="space-y-1">
        {items.map(({ href, label: itemLabel, icon: Icon }) => {
          const active = isActive(href);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                )}
              >
                <span
                  className={cn(
                    "h-5 w-0.5 -ml-3 mr-0.5 rounded-r-full transition-colors",
                    active ? "bg-white" : "bg-transparent"
                  )}
                />
                <Icon size={17} strokeWidth={2} />
                {itemLabel}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <nav className="flex flex-1 flex-col gap-7 overflow-y-auto px-3 py-6 scrollbar-slim-dark">
      {renderGroup("Operations", OPERATIONS)}
      {renderGroup("Account", ACCOUNT)}
    </nav>
  );
}

function UserCard() {
  return (
    <div className="m-3 flex items-center gap-3 rounded-xl bg-white/5 px-3 py-3">
      <Avatar initials={currentUser.initials} />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-white">{currentUser.name}</p>
        <p className="truncate text-xs text-slate-400">{currentUser.role}</p>
      </div>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      {/* Desktop */}
      <aside className="hidden h-screen w-[260px] shrink-0 flex-col bg-ink lg:flex">
        <div className="px-5 pt-6">
          <Link href="/dashboard">
            <Logo dark />
          </Link>
        </div>
        <NavList />
        <UserCard />
      </aside>

      {/* Mobile top bar */}
      <div className="flex items-center justify-between bg-ink px-4 py-3 lg:hidden">
        <Link href="/dashboard">
          <Logo dark />
        </Link>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile drawer */}
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 flex h-full w-[280px] flex-col bg-ink">
            <div className="flex items-center justify-between px-5 pt-6">
              <Logo dark />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
                className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>
            <NavList onNavigate={() => setOpen(false)} />
            <UserCard />
          </aside>
        </div>
      ) : null}
    </>
  );
}
