import * as React from "react";
import { cn } from "@/lib/utils";
import { CubeIcon } from "./icons";

/**
 * KeyValue — a stacked label / value pair, the atomic unit of every
 * detail panel. `align="end"` right-justifies for figures (limits, money).
 */
export function KeyValue({
  label,
  value,
  align = "start",
  className,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  align?: "start" | "end";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", align === "end" && "items-end", className)}>
      <span className="text-xs text-bro-muted">{label}</span>
      <span className="text-sm text-bro-fg">{value}</span>
    </div>
  );
}

/**
 * StatRow — label on the left, value on the right, sharing a baseline.
 * Used for the Limits panel (Limit / Excess / Deductible).
 */
export function StatRow({
  label,
  value,
  className,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <span className="text-sm text-bro-muted">{label}</span>
      <span className="text-sm tabular-nums text-bro-fg">{value}</span>
    </div>
  );
}

/**
 * ProgressBar — the thin timeline/completeness bar. `value` is 0–100.
 */
export function ProgressBar({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div
      className={cn("h-1 w-full overflow-hidden rounded-none bg-bro-elevated", className)}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="h-full rounded-none bg-bro-accent" style={{ width: `${pct}%` }} />
    </div>
  );
}

/**
 * EmptyState — the centered cube glyph + muted caption shown for panels
 * with no data yet ("No Territories Selected yet").
 */
export function EmptyState({
  message,
  className,
}: {
  message: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 py-8 text-center",
        className
      )}
    >
      <CubeIcon size={30} className="text-bro-subtle" strokeWidth={1.3} />
      <p className="text-[13px] text-bro-subtle">{message}</p>
    </div>
  );
}

/** BigStat — the large count used on the Wording & Subjectivities panel. */
export function BigStat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-2 py-2">
      <span className="text-4xl font-light tabular-nums text-bro-fg">{value}</span>
      <span className="text-xs text-bro-muted">{label}</span>
    </div>
  );
}
