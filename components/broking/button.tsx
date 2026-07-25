import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "./icons";

/**
 * Per the Origin style guide: sharp corners, flat style, wide padding.
 * Button text is Roboto Medium 12pt / 1px letter-spacing, uppercase.
 * Primary hover *lightens* the green and pressed *darkens* it.
 */
const broButton = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none font-medium uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bro-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bro-bg disabled:pointer-events-none disabled:opacity-40 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-bro-accent text-bro-accent-fg hover:bg-bro-accent-hover hover:text-bro-dark-100 active:bg-bro-accent-active active:text-bro-fg",
        outline:
          "border border-bro-fg text-bro-fg hover:bg-bro-fg hover:text-bro-dark-50 active:bg-bro-dark-0 active:text-bro-fg",
        subtle:
          "border border-bro-border-strong text-bro-fg hover:bg-bro-surface-2",
        ghost: "text-bro-muted hover:bg-bro-surface-2 hover:text-bro-fg",
      },
      size: {
        sm: "h-8 px-4 text-[11px]",
        md: "h-10 px-6 text-xs",
        lg: "h-11 px-8 text-xs",
        icon: "h-10 w-10 px-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface BroButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof broButton> {
  asChild?: boolean;
  /** Renders a trailing chevron — used for the "Actions ▾" style menu buttons. */
  dropdown?: boolean;
}

export const BroButton = React.forwardRef<HTMLButtonElement, BroButtonProps>(
  ({ className, variant, size, asChild, dropdown, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp ref={ref} className={cn(broButton({ variant, size, className }))} {...props}>
        {children}
        {dropdown && <ChevronDownIcon size={16} className="-mr-1 opacity-80" />}
      </Comp>
    );
  }
);
BroButton.displayName = "BroButton";
