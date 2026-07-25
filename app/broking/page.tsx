import Link from "next/link";
import {
  TopBar,
  Panel,
  Badge,
  BroButton,
  MainMarker,
  ProgressBar,
  ChevronRightIcon,
} from "@/components/broking";

const screens = [
  {
    href: "/broking/package",
    name: "Package Summary",
    description:
      "The record overview — general details, period, limits, organisations and markets at a glance.",
    ready: true,
  },
  {
    href: "/broking/package",
    name: "Placement KanBan",
    description:
      "A pipeline board of policy sections grouped by service level and workflow stage.",
    ready: false,
  },
  {
    href: "/broking/package",
    name: "Broker Dashboard",
    description:
      "Renewal growth, risk map, diary actions and exposure — the morning landing screen.",
    ready: false,
  },
  {
    href: "/broking/package",
    name: "Transaction Breakdown",
    description:
      "Advice notes and territory-split calculations across markets and bureaux.",
    ready: false,
  },
];

const swatches = [
  { name: "Canvas", var: "--color-bro-bg" },
  { name: "Surface", var: "--color-bro-surface" },
  { name: "Elevated", var: "--color-bro-elevated" },
  { name: "Border", var: "--color-bro-border-strong" },
  { name: "Accent", var: "--color-bro-accent" },
  { name: "Foreground", var: "--color-bro-fg" },
  { name: "Muted", var: "--color-bro-muted" },
  { name: "Magenta", var: "--color-bro-magenta" },
];

export default function BrokingIndexPage() {
  return (
    <>
      <div className="mx-auto max-w-[1200px]">
        <TopBar />
      </div>

      <main className="mx-auto max-w-[1200px] px-4 pb-24 pt-6 sm:px-8">
        {/* Intro */}
        <Link
          href="/"
          className="text-[13px] text-bro-muted transition-colors hover:text-bro-fg"
        >
          ← Back to portfolio
        </Link>

        <div className="mt-8 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-lg bg-bro-accent text-bro-accent-fg">
              <BrokingMark />
            </span>
            <span className="text-sm font-medium uppercase tracking-[0.16em] text-bro-muted">
              Design System
            </span>
          </div>
          <h1 className="max-w-2xl text-[40px] font-semibold leading-[1.1] tracking-tight text-bro-fg">
            Broking
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-bro-muted">
            A dark, information-dense UI system for the insurance brokers and
            underwriters who place complex risk. This is a refined recreation
            from an older project — same product DNA, updated spacing, contrast
            and type. Built with the same components the screens use.
          </p>
        </div>

        {/* Screens */}
        <section className="mt-14">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-bro-muted">
            Screens
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {screens.map((s) => (
              <ScreenCard key={s.name} {...s} />
            ))}
          </div>
        </section>

        {/* Foundations preview */}
        <section className="mt-14">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-bro-muted">
            Foundations
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Panel title="Palette" action={<span className="text-[13px] text-bro-subtle">8 tokens</span>}>
              <div className="grid grid-cols-4 gap-3">
                {swatches.map((c) => (
                  <div key={c.name} className="flex flex-col gap-1.5">
                    <span
                      className="h-10 w-full rounded-md border border-bro-border"
                      style={{ backgroundColor: `var(${c.var})` }}
                    />
                    <span className="text-[11px] text-bro-muted">{c.name}</span>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel title="Controls" action={<span className="text-[13px] text-bro-subtle">Buttons</span>}>
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <BroButton variant="primary" dropdown>
                    Actions
                  </BroButton>
                  <BroButton variant="outline" dropdown>
                    Options
                  </BroButton>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <BroButton variant="subtle" size="sm">
                    Save
                  </BroButton>
                  <BroButton variant="ghost" size="sm">
                    Cancel
                  </BroButton>
                </div>
              </div>
            </Panel>

            <Panel title="Chips & status" action={<span className="text-[13px] text-bro-subtle">Badges</span>}>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="tag">Slip</Badge>
                  <Badge variant="tag">Lloyds</Badge>
                  <Badge variant="accent">50 %</Badge>
                  <Badge variant="magenta">Referred</Badge>
                  <Badge variant="purple">Draft</Badge>
                </div>
                <MainMarker />
                <ProgressBar value={42} />
              </div>
            </Panel>
          </div>
        </section>
      </main>
    </>
  );
}

function ScreenCard({
  href,
  name,
  description,
  ready,
}: {
  href: string;
  name: string;
  description: string;
  ready: boolean;
}) {
  const content = (
    <div className="group flex h-full flex-col gap-3 rounded-lg border border-bro-border bg-bro-surface p-5 transition-colors hover:border-bro-border-strong">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[15px] font-semibold text-bro-fg">{name}</span>
        {ready ? (
          <ChevronRightIcon
            size={18}
            className="text-bro-muted transition-transform group-hover:translate-x-0.5 group-hover:text-bro-accent"
          />
        ) : (
          <Badge variant="outline" size="sm">
            Coming soon
          </Badge>
        )}
      </div>
      <p className="text-[13px] leading-relaxed text-bro-muted">{description}</p>
    </div>
  );

  if (!ready) return <div className="opacity-70">{content}</div>;
  return (
    <Link href={href} className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-bro-accent/60">
      {content}
    </Link>
  );
}

/** Small monogram mark for the system. */
function BrokingMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 4h7a4 4 0 0 1 0 8H5zM5 12h8a4 4 0 0 1 0 8H5z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
