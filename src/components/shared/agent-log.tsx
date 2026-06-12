"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { agentLogScript, type AgentLogLine } from "@/lib/data";
import { cn } from "@/lib/utils";

interface RenderedLine extends AgentLogLine {
  id: number;
  time: string;
}

function nowStamp(offsetSeconds: number) {
  const d = new Date(Date.now() - offsetSeconds * 1000);
  return d.toISOString().slice(11, 19);
}

/**
 * Live-streaming terminal. Seeds a few lines instantly, then appends one
 * every ~1.6s, looping through the golden-path script forever.
 */
export function AgentLog({
  paused = false,
  className,
  maxLines = 14,
}: {
  paused?: boolean;
  className?: string;
  maxLines?: number;
}) {
  const [lines, setLines] = React.useState<RenderedLine[]>([]);
  const idRef = React.useRef(0);
  const scriptIndex = React.useRef(0);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Seed initial lines on mount (client-only — avoids hydration mismatch).
  React.useEffect(() => {
    const seed: RenderedLine[] = agentLogScript.slice(0, 6).map((l, i) => ({
      ...l,
      id: idRef.current++,
      time: nowStamp((6 - i) * 2),
    }));
    scriptIndex.current = 6;
    setLines(seed);
  }, []);

  React.useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setLines((prev) => {
        const next = agentLogScript[scriptIndex.current % agentLogScript.length];
        scriptIndex.current += 1;
        const appended = [...prev, { ...next, id: idRef.current++, time: nowStamp(0) }];
        return appended.slice(-maxLines);
      });
    }, 1600);
    return () => clearInterval(interval);
  }, [paused, maxLines]);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  return (
    <div
      ref={scrollRef}
      className={cn(
        "scrollbar-slim-dark h-[420px] overflow-y-auto rounded-xl bg-ink p-5 font-mono text-[13px] leading-relaxed text-slate-300",
        className
      )}
    >
      <AnimatePresence initial={false}>
        {lines.map((line) => (
          <motion.div
            key={line.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "py-0.5",
              line.highlight &&
                "my-1.5 rounded-md border-l-2 border-white bg-white/5 px-3 py-2"
            )}
          >
            <span className="text-slate-500">[{line.time}]</span>{" "}
            <span className="font-semibold text-white">AGENT:{line.agent}</span>
            <span className="text-slate-500"> — </span>
            {line.ok ? <span className="text-emerald-400">✓ </span> : null}
            <span className={line.highlight ? "text-white" : undefined}>{line.text}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
