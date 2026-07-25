import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "./icons";

const broButton = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bro-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bro-bg disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-bro-accent text-bro-accent-fg hover:bg-bro-accent-hover",
        outline:
          "border border-bro-accent/60 text-bro-accent hover:bg-bro-accent-soft",
        subtle:
          "border border-bro-border-strong text-bro-fg hover:bg-bro-surface-2",
        ghost: "text-bro-muted hover:bg-bro-surface-2 hover:text-bro-fg",
      },
      size: {
        sm: "h-8 px-3 text-[13px]",
        md: "h-9 px-4 text-sm",
        lg: "h-10 px-5 text-sm",
        icon: "h-9 w-9",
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
