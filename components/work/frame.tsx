import { cn } from "@/lib/utils";

/**
 * A quiet surface for screenshots and clips, with an optional caption.
 * `padded` floats the media on the surface instead of filling it edge to edge.
 */
export function Frame({
  children,
  caption,
  padded = false,
  className,
}: {
  children: React.ReactNode;
  caption?: React.ReactNode;
  padded?: boolean;
  className?: string;
}) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div
        className={cn(
          "overflow-hidden rounded-xl border border-border bg-secondary",
          padded && "flex items-center justify-center px-4 py-8 sm:px-10 sm:py-12",
        )}
      >
        {children}
      </div>
      {caption ? (
        <figcaption className="text-[14px] leading-relaxed text-foreground/50 sm:text-[13px]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
