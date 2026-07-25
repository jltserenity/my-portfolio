import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badge = cva(
  "inline-flex items-center gap-1.5 rounded-none font-medium leading-none whitespace-nowrap",
  {
    variants: {
      variant: {
        /** Neutral tag chip — e.g. "Slip", "Lloyds". */
        tag: "bg-bro-elevated text-bro-fg",
        /** Filled accent — e.g. percentage / status. */
        accent: "bg-bro-accent-soft text-bro-accent",
        /** Secondary UI colors, reserved for status per the guide. */
        danger: "bg-bro-danger/20 text-bro-danger",
        info: "bg-bro-info/20 text-bro-info",
        warning: "bg-bro-warning/20 text-bro-warning",
        outline: "border border-bro-border-strong text-bro-muted",
      },
      size: {
        sm: "px-1.5 py-1 text-[11px]",
        md: "px-2 py-1 text-xs",
      },
    },
    defaultVariants: { variant: "tag", size: "md" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badge> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badge({ variant, size, className }))} {...props} />;
}

/**
 * "Main" marker — the small dotted radio used next to a primary
 * broker / insured on the Organisations panel.
 */
export function MainMarker({ label = "Main" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-bro-fg">
      <span className="grid size-3.5 place-items-center rounded-full border border-bro-accent">
        <span className="size-1.5 rounded-full bg-bro-accent" />
      </span>
      {label}
    </span>
  );
}
