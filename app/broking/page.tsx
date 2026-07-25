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

/** The two brand ramps from the Origin style guide, keyed by weight step. */
const darkRamp = [
  { step: "0", hex: "#636B70" },
  { step: "15", hex: "#4C555B" },
  { step: "30", hex: "#364047" },
  { step: "50", hex: "#202B33" },
  { step: "70", hex: "#1B242B" },
  { step: "85", hex: "#161E23" },
  { step: "100", hex: "#0F1519" },
];

const greenRamp = [
  { step: "0", hex: "#BDFF7B" },
  { step: "15", hex: "#BAF1A9" },
  { step: "30", hex: "#7CD088" },
  { step: "50", hex: "#57BC74" },
  { step: "70", hex: "#4A9F62" },
  { step: "85", hex: "#347045" },
  { step: "100", hex: "#224B2E" },
];

/** Reserved for status notification and certain buttons. */
const statusRamp = [
  { name: "Error", hex: "#EC4848" },
  { name: "Info", hex: "#229AE3" },
  { name: "Warning", hex: "#FFC000" },
  { name: "White", hex: "#FFFFFF" },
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
            <span className="grid size-9 place-items-center rounded-none bg-bro-accent text-bro-accent-fg">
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
            <Panel
              title="Dark Green"
              action={<span className="text-[13px] text-bro-subtle">#202B33 · 60%</span>}
            >
              <Ramp swatches={darkRamp} />
            </Panel>

            <Panel
              title="Green"
              action={<span className="text-[13px] text-bro-subtle">#57BC74 · 30%</span>}
            >
              <Ramp swatches={greenRamp} />
            </Panel>

            <Panel
              title="Secondary"
              action={<span className="text-[13px] text-bro-subtle">Status only</span>}
            >
              <div className="flex flex-col">
                {statusRamp.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between px-3 py-2.5 text-[12px]"
                    style={{
                      backgroundColor: c.hex,
                      color: c.hex === "#FFC000" || c.hex === "#FFFFFF" ? "#202B33" : "#FFFFFF",
                    }}
                  >
                    <span>{c.name}</span>
                    <span className="font-medium tabular-nums">{c.hex}</span>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel title="Buttons" action={<span className="text-[13px] text-bro-subtle">Primary</span>}>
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
                  <BroButton variant="primary" size="sm">
                    Button
                  </BroButton>
                  <BroButton variant="outline" size="sm">
                    Button
                  </BroButton>
                  <BroButton variant="primary" size="sm" disabled>
                    Button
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
                  <Badge variant="danger">Error</Badge>
                  <Badge variant="info">Referred</Badge>
                  <Badge variant="warning">Pending</Badge>
                </div>
                <MainMarker />
                <ProgressBar value={42} />
              </div>
            </Panel>

            <Panel title="Typeface" action={<span className="text-[13px] text-bro-subtle">Roboto</span>}>
              <div className="flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-2xl font-light tracking-[0.3px]">Heading 1</span>
                  <span className="text-[11px] text-bro-subtle">Light 24</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[17px] font-light tracking-[0.8px]">Heading 2</span>
                  <span className="text-[11px] text-bro-subtle">Light 17</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm tracking-[0.2px]">Body &amp; UI text</span>
                  <span className="text-[11px] text-bro-subtle">Regular 14</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs font-medium uppercase tracking-[1px]">
                    Button text
                  </span>
                  <span className="text-[11px] text-bro-subtle">Medium 12</span>
                </div>
              </div>
            </Panel>
          </div>
        </section>
      </main>
    </>
  );
}

/** A stacked brand ramp, labelled with its weight step and hex. */
function Ramp({ swatches }: { swatches: { step: string; hex: string }[] }) {
  return (
    <div className="flex flex-col">
      {swatches.map((c) => {
        // Light steps need dark text to stay legible.
        const light = ["0", "15", "30"].includes(c.step);
        return (
          <div
            key={c.step}
            className="flex items-center justify-between px-3 py-2 text-[12px]"
            style={{ backgroundColor: c.hex, color: light ? "#202B33" : "#FFFFFF" }}
          >
            <span className="tabular-nums opacity-80">{c.step}</span>
            <span className="font-medium tabular-nums">{c.hex}</span>
          </div>
        );
      })}
    </div>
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
    <div className="group flex h-full flex-col gap-3 rounded-none border border-bro-border bg-bro-surface p-5 transition-colors hover:border-bro-border-strong">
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
    <Link href={href} className="rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-bro-accent/60">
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
