"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Tabs — the underlined section switcher below the page header
 * (Summary / Transaction / Details / …). Purely presentational for the
 * portfolio recreation: it tracks the active tab locally.
 */
export function Tabs({
  tabs,
  defaultTab,
  className,
}: {
  tabs: string[];
  defaultTab?: string;
  className?: string;
}) {
  const [active, setActive] = React.useState(defaultTab ?? tabs[0]);

  return (
    <div className={cn("relative", className)}>
      <div className="flex items-center gap-6 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = tab === active;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActive(tab)}
              className={cn(
                "relative -mb-px whitespace-nowrap border-b-2 pb-3 pt-1 text-sm transition-colors",
                isActive
                  ? "border-bro-accent font-medium text-bro-fg"
                  : "border-transparent text-bro-muted hover:text-bro-fg"
              )}
            >
              {tab}
            </button>
          );
        })}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-bro-border" />
    </div>
  );
}
