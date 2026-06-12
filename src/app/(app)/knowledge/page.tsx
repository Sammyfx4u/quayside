"use client";

import * as React from "react";
import { ArrowRight, BookOpen, ChevronRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { PageHeader } from "@/components/shared/page-header";
import { kbArticles, kbCategories } from "@/lib/data";
import { cn } from "@/lib/utils";

const TABS = ["All", "Demurrage", "Compliance", "Troubleshooting"];

export default function KnowledgeBasePage() {
  const [tab, setTab] = React.useState("All");
  const [query, setQuery] = React.useState("");

  const filtered = kbArticles.filter((a) => {
    const matchesTab = tab === "All" || a.category === tab;
    const matchesQuery = !query.trim() || a.title.toLowerCase().includes(query.trim().toLowerCase());
    return matchesTab && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <FadeIn>
        <PageHeader
          title="Knowledge Base"
          subtitle="Playbooks, regulatory guides, and agent troubleshooting — written by operators, for operators"
          actions={
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles…"
                className="w-72 pl-9"
              />
            </div>
          }
        />
      </FadeIn>

      <Stagger className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {kbCategories.map((cat) => (
          <StaggerItem key={cat.title}>
            <Card className="group h-full cursor-pointer transition-shadow hover:shadow-lift">
              <CardContent className="flex h-full flex-col p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-white">
                    <BookOpen size={17} />
                  </span>
                  <Badge variant="secondary">{cat.count} articles</Badge>
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight">{cat.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{cat.blurb}</p>
                <span className="mt-4 flex items-center gap-1.5 text-sm font-medium group-hover:underline">
                  Browse category <ArrowRight size={14} />
                </span>
              </CardContent>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn delay={0.16}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight">Featured Articles</h2>
          <div className="flex gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                  tab === t ? "border-ink bg-ink text-white" : "bg-card hover:bg-muted"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <Card className="mt-4 overflow-hidden">
          <ul>
            {filtered.map((article, i) => (
              <li key={article.title} className={cn(i > 0 && "border-t")}>
                <button className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/40">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{article.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{article.minutes} min read</p>
                  </div>
                  <Badge variant="secondary">{article.category}</Badge>
                  <ChevronRight size={16} className="shrink-0 text-muted-foreground" />
                </button>
              </li>
            ))}
            {filtered.length === 0 ? (
              <li className="px-5 py-10 text-center text-sm text-muted-foreground">
                No articles match this search.
              </li>
            ) : null}
          </ul>
        </Card>
      </FadeIn>
    </div>
  );
}
