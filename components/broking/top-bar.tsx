"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { MenuIcon, SearchIcon, BellIcon, HelpIcon } from "./icons";

/**
 * TopBar — the global product chrome: menu trigger on the left, and a
 * search field + notification / help actions on the right. Transparent
 * by default so it can sit over the header hero.
 */
export function TopBar({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "flex h-14 items-center justify-between gap-4 px-4 sm:px-6",
        className
      )}
    >
      <button
        type="button"
        aria-label="Open menu"
        className="grid size-9 place-items-center rounded-none text-bro-muted transition-colors hover:bg-bro-surface-2 hover:text-bro-fg"
      >
        <MenuIcon size={20} />
      </button>

      <div className="flex items-center gap-1.5 sm:gap-3">
        <label className="relative hidden sm:block">
          <SearchIcon
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-bro-subtle"
          />
          <input
            type="search"
            placeholder="Search"
            className="h-9 w-44 rounded-none border border-bro-border bg-bro-surface/70 pl-9 pr-3 text-sm text-bro-fg placeholder:text-bro-subtle focus:border-bro-accent/50 focus:outline-none focus:ring-1 focus:ring-bro-accent/40 md:w-64"
          />
        </label>
        <button
          type="button"
          aria-label="Notifications"
          className="grid size-9 place-items-center rounded-none text-bro-muted transition-colors hover:bg-bro-surface-2 hover:text-bro-fg"
        >
          <BellIcon size={19} />
        </button>
        <button
          type="button"
          aria-label="Help"
          className="grid size-9 place-items-center rounded-none text-bro-muted transition-colors hover:bg-bro-surface-2 hover:text-bro-fg"
        >
          <HelpIcon size={19} />
        </button>
      </div>
    </header>
  );
}
