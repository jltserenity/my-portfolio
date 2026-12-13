import { cn } from "@/lib/utils";

/*
 * Simple, brand-free diagrams for the work page. Each one is announced to
 * screen readers as a single image with a text description.
 */

function Diagram({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div role="img" aria-label={label} className={cn("w-full max-w-[760px]", className)}>
      {children}
    </div>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("size-5 shrink-0 text-foreground/30", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn("size-3.5 shrink-0", className)} fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.12" />
      <path d="M5 8.2 7 10l4-4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Lock({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn("size-3", className)} fill="none" aria-hidden="true">
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function Caption({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="text-[13px] font-medium text-foreground">{title}</p>
      <p className="text-[12px] text-foreground/50">{note}</p>
    </div>
  );
}

const tile = "rounded-md border border-border bg-background";

/* 1. Everything at once → one next step */
export function FocusDiagram() {
  const cells = Array.from({ length: 9 }, (_, i) => i);
  return (
    <Diagram
      label="Two layouts compared. On the left, nine tasks shown at once with no order. On the right, one highlighted next step, with the other tasks locked until it is done."
      className="grid items-center gap-6 sm:grid-cols-[1fr_auto_1fr] sm:gap-8"
    >
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {cells.map((i) => (
            <div key={i} className={`${tile} flex h-11 flex-col justify-center gap-1.5 px-2.5`}>
              <span className="h-1.5 w-4/5 rounded-full bg-foreground/15" />
              <span className="h-1.5 w-1/2 rounded-full bg-foreground/10" />
            </div>
          ))}
        </div>
        <Caption title="Everything at once" note="Every task visible, no clear order" />
      </div>

      <Arrow className="mx-auto rotate-90 sm:rotate-0" />

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-3 flex h-11 items-center justify-between rounded-md bg-foreground px-3 text-[12px] font-medium text-background">
            Start here
            <Arrow className="size-4 text-background/60" />
          </div>
          {cells.slice(3).map((i) => (
            <div
              key={i}
              className="flex h-11 items-center justify-center rounded-md border border-dashed border-foreground/15 text-foreground/25"
            >
              <Lock />
            </div>
          ))}
        </div>
        <Caption title="One next step" note="The rest unlocks as you go" />
      </div>
    </Diagram>
  );
}

/* 2. Layers of the design system, read by people and agents */
export function SystemDiagram() {
  const layers = [
    { name: "Pages", note: "Templates for whole screens", width: "sm:w-[72%]" },
    { name: "Patterns", note: "Answers to recurring problems", width: "sm:w-[82%]" },
    { name: "Components", note: "60+, each with rules and a readiness status", width: "sm:w-[91%]" },
    { name: "Tokens", note: "Colour, type, spacing, motion", width: "sm:w-full" },
  ];
  const readers = ["Designers", "Engineers", "AI agents"];
  return (
    <Diagram
      label="The design system as four layers, from tokens at the base to components, patterns and pages. Designers, engineers and AI agents all read from it as one source."
      className="grid items-center gap-6 sm:grid-cols-[1fr_auto] sm:gap-8"
    >
      <div className="flex flex-col items-center gap-1.5">
        {layers.map((l) => (
          <div
            key={l.name}
            className={`${tile} flex w-full flex-col gap-0.5 px-3 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 ${l.width}`}
          >
            <span className="text-[13px] font-medium text-foreground">{l.name}</span>
            <span className="text-[12px] text-foreground/50">{l.note}</span>
          </div>
        ))}
        <p className="mt-2 text-[12px] text-foreground/50">One source of truth, in code</p>
      </div>

      <div className="flex flex-row flex-wrap justify-center gap-2 sm:flex-col sm:gap-2.5">
        {readers.map((r) => (
          <div key={r} className="flex items-center gap-2">
            <Arrow className="hidden rotate-180 sm:block" />
            <span className="rounded-full border border-border bg-background px-3 py-1.5 text-[12px] text-foreground/70">
              {r}
            </span>
          </div>
        ))}
      </div>
    </Diagram>
  );
}

/* 3. Anatomy of a trustworthy AI insight */
function Marker({ n }: { n: number }) {
  return (
    <span className="grid size-4 shrink-0 place-items-center rounded-full bg-foreground text-[10px] font-medium text-background tabular-nums">
      {n}
    </span>
  );
}

export function InsightDiagram() {
  const rules = [
    "Lead with what needs attention",
    "Say why it matters",
    "Offer one recommended action",
    "Make it easy to disagree",
    "Show the sources",
  ];
  return (
    <Diagram
      label="Wireframe of an AI insight card with five numbered parts: a headline saying what needs attention, a reason why it matters, one recommended action, a 'this is wrong' option, and a link to its sources."
      className="grid items-center gap-8 sm:grid-cols-[1fr_210px]"
    >
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-background p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="h-5 w-16 rounded-full bg-foreground/[0.06]" />
          <span className="h-5 w-20 rounded-full bg-foreground/[0.06]" />
        </div>
        <div className="flex items-start gap-2">
          <p className="text-[13px] font-medium text-foreground">Something needs your attention</p>
          <Marker n={1} />
        </div>
        <div className="flex items-start gap-2">
          <p className="text-[12px] leading-relaxed text-foreground/60">
            <span className="text-foreground/80">Why it matters:</span> a short, plain-language
            reason, tied to this company.
          </p>
          <Marker n={2} />
        </div>
        <div className="h-px bg-border" />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="flex items-center gap-2">
            <span className="rounded-md bg-foreground px-2.5 py-1 text-[12px] font-medium text-background">
              Do this next
            </span>
            <Marker n={3} />
          </span>
          <span className="flex items-center gap-2 text-[12px] text-foreground/60">
            This is wrong
            <Marker n={4} />
          </span>
          <span className="ml-auto flex items-center gap-2 text-[12px] text-foreground/50">
            Sources · 2
            <Marker n={5} />
          </span>
        </div>
      </div>

      <ol className="flex flex-col gap-2.5">
        {rules.map((r, i) => (
          <li key={r} className="flex items-center gap-2.5 text-[12px] text-foreground/70">
            <Marker n={i + 1} />
            {r}
          </li>
        ))}
      </ol>
    </Diagram>
  );
}

/* 4. Reusable steps assembled into a workflow */
export function BlocksDiagram() {
  const blocks = ["Review", "Generate", "Sign", "Send", "Upload", "Confirm", "Link", "Notify"];
  const run = [
    { name: "Review", state: "done" },
    { name: "Generate", state: "done" },
    { name: "Sign", state: "current" },
    { name: "Send", state: "next" },
  ] as const;
  return (
    <Diagram
      label="Eight reusable step types, such as review, generate, sign and send, on the left. On the right, an example workflow assembled from four of them, two done, one current and one next."
      className="grid items-center gap-6 sm:grid-cols-[1fr_auto_1fr] sm:gap-8"
    >
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2">
          {blocks.map((b, i) => (
            <div
              key={b}
              className={cn(
                tile,
                "flex items-center gap-2 px-2.5 py-2 text-[12px]",
                i < 4 ? "text-foreground/80" : "text-foreground/45",
              )}
            >
              <span className={cn("size-2 rounded-sm", i < 4 ? "bg-foreground/60" : "bg-foreground/20")} />
              {b}
            </div>
          ))}
        </div>
        <Caption title="Reusable steps" note="Each designed once" />
      </div>

      <Arrow className="mx-auto rotate-90 sm:rotate-0" />

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-background p-3.5 shadow-sm">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-medium text-foreground">Any workflow</span>
            <span className="text-foreground/50 tabular-nums">2 of 4 done</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-foreground/10">
            <div className="h-full w-1/2 rounded-full bg-foreground/60" />
          </div>
          <ol className="flex flex-col gap-2">
            {run.map((s, i) => (
              <li key={s.name} className="flex items-center gap-2.5 text-[12px]">
                {s.state === "done" ? (
                  <Check className="size-4 text-foreground/60" />
                ) : (
                  <span
                    className={cn(
                      "grid size-4 place-items-center rounded-full text-[10px] font-medium tabular-nums",
                      s.state === "current"
                        ? "bg-foreground text-background"
                        : "border border-foreground/20 text-foreground/50",
                    )}
                  >
                    {i + 1}
                  </span>
                )}
                <span
                  className={cn(
                    s.state === "done" && "text-foreground/50",
                    s.state === "current" && "font-medium text-foreground",
                    s.state === "next" && "text-foreground/60",
                  )}
                >
                  {s.name}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <Caption title="Assembled, not redesigned" note="New workflows reuse the same steps" />
      </div>
    </Diagram>
  );
}

/* 5. Prototype loop */
export function LoopDiagram() {
  const node = `${tile} flex flex-col items-center gap-0.5 px-4 py-3 text-center`;
  return (
    <Diagram
      label="A flow from brief, to a working prototype built in code, to feedback from people clicking through it, looping back to the prototype several times before it moves to build."
      className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4"
    >
      <div className={node}>
        <span className="text-[13px] font-medium text-foreground">Brief</span>
        <span className="text-[12px] text-foreground/50">What we need to learn</span>
      </div>
      <Arrow className="rotate-90 sm:rotate-0" />
      <div className="relative flex flex-col items-center gap-2 rounded-lg border border-dashed border-foreground/20 px-3 pb-3 pt-5 sm:flex-row sm:gap-1.5 sm:px-3 sm:pb-3 sm:pt-5">
        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-secondary px-2 text-[12px] text-foreground/50">
          Repeat until it works
        </span>
        <div className="flex flex-col items-center gap-0.5 rounded-md bg-foreground px-4 py-3 text-center">
          <span className="text-[13px] font-medium text-background">Prototype in code</span>
          <span className="text-[12px] text-background/60">With AI, on the design system</span>
        </div>
        <div className="flex flex-row items-center sm:flex-col">
          <Arrow className="size-4 rotate-90 sm:rotate-0" />
          <Arrow className="size-4 -rotate-90 sm:rotate-180" />
        </div>
        <div className={node}>
          <span className="text-[13px] font-medium text-foreground">Feedback</span>
          <span className="text-[12px] text-foreground/50">From real clicks, not slides</span>
        </div>
      </div>
      <Arrow className="rotate-90 sm:rotate-0" />
      <div className={node}>
        <span className="text-[13px] font-medium text-foreground">Build</span>
        <span className="text-[12px] text-foreground/50">With fewer surprises</span>
      </div>
    </Diagram>
  );
}

/* 6. Who owns what, and when design is ready */
export function OwnershipDiagram() {
  const owners = [
    { team: "Product", owns: "What it does" },
    { team: "Design", owns: "How it looks and behaves", highlight: true },
    { team: "Engineering", owns: "How it's built" },
  ];
  const ready = [
    "Every flow and state designed",
    "Copy uses the shared vocabulary",
    "Open questions answered",
  ];
  return (
    <Diagram
      label="Three owners for each feature: product owns what it does, design owns how it looks and behaves, engineering owns how it is built. Below, a 'ready for build' checklist: every flow and state designed, copy uses the shared vocabulary, open questions answered."
      className="flex flex-col gap-3"
    >
      <div className="grid gap-2 sm:grid-cols-3">
        {owners.map((o) => (
          <div
            key={o.team}
            className={cn(
              "flex flex-col gap-1 rounded-md px-3.5 py-3",
              o.highlight ? "bg-foreground" : `${tile}`,
            )}
          >
            <span className={cn("text-[12px]", o.highlight ? "text-background/60" : "text-foreground/50")}>
              {o.team}
            </span>
            <span className={cn("text-[13px] font-medium", o.highlight ? "text-background" : "text-foreground")}>
              {o.owns}
            </span>
          </div>
        ))}
      </div>
      <div className={`${tile} flex flex-col gap-2.5 px-3.5 py-3 sm:flex-row sm:items-center sm:gap-6`}>
        <span className="text-[12px] font-medium text-foreground">Ready for build</span>
        {ready.map((r) => (
          <span key={r} className="flex items-center gap-2 text-[12px] text-foreground/60">
            <Check className="text-foreground/60" />
            {r}
          </span>
        ))}
      </div>
    </Diagram>
  );
}
