import { Anchor } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  dark = false,
  className,
}: {
  /** dark = render for dark backgrounds */
  dark?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg",
          dark ? "bg-white/10 text-white" : "bg-ink text-white"
        )}
      >
        <Anchor size={18} strokeWidth={2.2} />
      </span>
      <span className={cn("text-lg font-semibold tracking-tight", dark ? "text-white" : "text-ink")}>
        Quayside
      </span>
    </span>
  );
}
