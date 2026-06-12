import * as React from "react";
import { cn } from "@/lib/utils";

export function Avatar({
  initials,
  className,
}: {
  initials: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-9 w-9 select-none items-center justify-center rounded-full bg-slate-700 text-xs font-semibold text-white",
        className
      )}
    >
      {initials}
    </span>
  );
}
