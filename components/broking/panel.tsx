import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Panel — the core content card of the Broking summary grid.
 * A titled surface with an optional right-aligned action (usually a
 * green "More" link) and an optional status node beside the title.
 */
interface PanelProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  /** Right-aligned action, typically <PanelMore />. */
  action?: React.ReactNode;
  /** Node shown immediately after the title (e.g. a "Complete" flag). */
  status?: React.ReactNode;
  /** Removes the inner content padding for full-bleed bodies. */
  flush?: boolean;
}

export function Panel({
  title,
  action,
  status,
  flush,
  className,
  children,
  ...props
}: PanelProps) {
  return (
    <section
      className={cn(
        "rounded-none border border-bro-border bg-bro-surface",
        className
      )}
      {...props}
    >
      <header className="flex items-center justify-between gap-3 px-5 pt-5">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[15px] font-semibold tracking-tight text-bro-fg">
            {title}
          </h2>
          {status}
        </div>
        {action}
      </header>
      <div className={cn(flush ? "pt-4" : "px-5 pb-5 pt-4")}>{children}</div>
    </section>
  );
}

/** The recurring green "More" link in each panel header. */
export function PanelMore({ href = "#" }: { href?: string }) {
  return (
    <a
      href={href}
      className="rounded-none text-[13px] font-medium text-bro-accent transition-colors hover:text-bro-accent-hover"
    >
      More
    </a>
  );
}

/** Faint horizontal divider used inside panels (e.g. between orgs). */
export function PanelDivider({ className }: { className?: string }) {
  return <div className={cn("h-px bg-bro-border", className)} />;
}
