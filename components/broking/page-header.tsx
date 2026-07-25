import * as React from "react";
import { cn } from "@/lib/utils";
import { CloseIcon } from "./icons";

/**
 * HeroBackdrop — the dark, faded "cockpit photo" band the header sits on.
 * The original used a desaturated photograph; here it's rebuilt as a
 * layered gradient so the page stays self-contained (no asset fetch) while
 * keeping the same moody, near-black feel. Place as the first child of a
 * `relative isolate overflow-hidden` container so it backs the top bar too.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(120%_140%_at_15%_-20%,#243240_0%,#141c25_38%,var(--color-bro-bg)_78%)]" />
      {/* faint instrument-panel texture: quiet diagonal streaks */}
      <div className="absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(115deg,#ffffff_0_1px,transparent_1px_9px)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bro-bg" />
    </div>
  );
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  /** The meta line under the title (org, dates, favourite star, …). */
  meta?: React.ReactNode;
  /** Right-aligned action buttons. */
  actions?: React.ReactNode;
  /** Where the close (×) control navigates; omit to hide it. */
  closeHref?: string;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  meta,
  actions,
  closeHref,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("relative px-4 pb-2 pt-6 sm:px-8", className)}>
      {closeHref && (
        <a
          href={closeHref}
          aria-label="Close"
          className="absolute right-4 top-0 grid size-9 place-items-center rounded-none text-bro-muted transition-colors hover:bg-bro-surface-2 hover:text-bro-fg sm:right-8"
        >
          <CloseIcon size={20} />
        </a>
      )}

      <p className="text-xs font-medium uppercase tracking-[0.14em] text-bro-muted">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-[34px] font-semibold leading-tight tracking-tight text-bro-fg">
        {title}
      </h1>
      {meta && (
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-bro-muted">
          {meta}
        </div>
      )}
      {actions && <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

/** Small helpers for composing the header meta line. */
export function MetaLink({ href = "#", children }: { href?: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-bro-accent transition-colors hover:text-bro-accent-hover">
      {children}
    </a>
  );
}

export function MetaDot() {
  return <span className="text-bro-subtle">·</span>;
}
