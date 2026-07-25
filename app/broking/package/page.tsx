import {
  TopBar,
  Tabs,
  Panel,
  PanelMore,
  PanelDivider,
  PageHeader,
  HeroBackdrop,
  MetaLink,
  MetaDot,
  BroButton,
  Badge,
  MainMarker,
  KeyValue,
  StatRow,
  ProgressBar,
  EmptyState,
  BigStat,
  StarIcon,
  InfoIcon,
} from "@/components/broking";
import { packageSummary as d } from "@/lib/broking/package-data";

export default function PackageSummaryPage() {
  return (
    <>
      {/* ── Header hero ─────────────────────────────────────────── */}
      <div className="relative isolate overflow-hidden">
        <HeroBackdrop />
        <div className="mx-auto max-w-[1440px]">
          <TopBar />
          <PageHeader
            eyebrow={d.eyebrow}
            title={d.title}
            closeHref="/broking"
            meta={
              <>
                <span>{d.classOfBusiness}</span>
                <MetaDot />
                <MetaLink>{d.organisation}</MetaLink>
                <button
                  type="button"
                  aria-label="Add to favourites"
                  className="grid size-6 place-items-center rounded-none text-bro-subtle transition-colors hover:text-bro-warning"
                >
                  <StarIcon size={16} />
                </button>
                <MetaDot />
                <span>{d.period}</span>
              </>
            }
            actions={
              <>
                <BroButton variant="primary" dropdown>
                  Actions
                </BroButton>
                <BroButton variant="outline" dropdown>
                  Options
                </BroButton>
              </>
            }
          />
        </div>
      </div>

      {/* ── Body ────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-[1440px] px-4 pb-24 sm:px-8">
        <Tabs tabs={[...d.tabs]} className="mb-6" />

        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* General Details */}
          <Panel title="General Details" action={<PanelMore />}>
            <div className="flex flex-col gap-4">
              <KeyValue
                label="Unique Market Reference"
                value={d.generalDetails.uniqueMarketReference}
              />
              <KeyValue label="Underwriter" value={d.generalDetails.underwriter} />
              <ProgressBar value={d.generalDetails.completeness} className="my-1" />
              <div className="flex items-start justify-between">
                <KeyValue label="YOA" value={d.generalDetails.yoa} />
                <KeyValue label="Expiry" value={d.generalDetails.expiry} align="end" />
              </div>
              <p className="text-[13px] text-bro-muted">
                {d.generalDetails.classes.join("  ·  ")}
              </p>
            </div>
          </Panel>

          {/* Period */}
          <Panel title="Period" action={<PanelMore />}>
            <div className="flex flex-col gap-4">
              <KeyValue label="Period Basis" value={d.periodPanel.basis} />
              <ProgressBar value={d.periodPanel.progress} className="my-1" />
              <div className="flex items-start justify-between">
                <KeyValue label="Inception Date" value={d.periodPanel.inceptionDate} />
                <KeyValue
                  label="Expiry Date"
                  value={d.periodPanel.expiryDate}
                  align="end"
                />
              </div>
            </div>
          </Panel>

          {/* Limits */}
          <Panel title="Limits" action={<PanelMore />}>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-bro-fg">Top limit</span>
                <span className="text-xs text-bro-muted">{d.limits.topLimit}</span>
              </div>
              <div className="flex flex-col gap-3">
                <StatRow label="Limit" value={d.limits.limit} />
                <StatRow label="Excess" value={d.limits.excess} />
                <StatRow label="Deductible" value={d.limits.deductible} />
              </div>
            </div>
          </Panel>

          {/* Organisations */}
          <Panel title="Organisations" action={<PanelMore />}>
            <div className="flex flex-col gap-4">
              <OrgGroup
                heading="Brokers"
                items={d.organisations.brokers}
              />
              <PanelDivider />
              <OrgGroup
                heading="Insureds"
                items={d.organisations.insureds}
              />
              <PanelDivider />
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-bro-fg">Others</span>
                <span className="text-[13px] text-bro-subtle">
                  No Other Orgs Added yet
                </span>
              </div>
            </div>
          </Panel>

          {/* Territories */}
          <Panel title="Territories" action={<PanelMore />}>
            <EmptyState message="No Territories Selected yet" />
          </Panel>

          {/* Wording & Subjectivities */}
          <Panel title="Wording & Subjectivities" action={<PanelMore />}>
            <div className="flex items-stretch">
              <BigStat value={d.wording.wordings} label="Wordings" />
              <div className="w-px self-stretch bg-bro-border" />
              <BigStat value={d.wording.subjectivities} label="Subjectivities" />
            </div>
          </Panel>

          {/* Premiums */}
          <Panel title="Premiums" action={<PanelMore />}>
            <EmptyState message="No Premiums Added yet" />
          </Panel>

          {/* Deductions & Taxes */}
          <Panel title="Deductions & Taxes" action={<PanelMore />}>
            <EmptyState message="No Deductions or Taxes Added yet" />
          </Panel>

          {/* Markets */}
          <Panel
            title="Markets"
            action={
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 text-[13px] text-bro-accent">
                  <InfoIcon size={15} />
                  Complete
                </span>
                <PanelMore />
              </div>
            }
          >
            <div className="flex flex-col gap-3">
              {d.markets.map((m, i) => (
                <div key={m.name}>
                  {i > 0 && <PanelDivider className="mb-3" />}
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-bro-fg">{m.name}</span>
                    <div className="flex items-center gap-2">
                      {m.tags.map((t) => (
                        <Badge key={t} variant="tag" size="sm">
                          {t}
                        </Badge>
                      ))}
                      <span className="text-sm tabular-nums text-bro-fg">{m.share}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          {/* Bureau */}
          <Panel title="Bureau" action={<PanelMore />}>
            <EmptyState message="No Bureau Selected yet" />
          </Panel>

          {/* Product Specific */}
          <Panel title="Product Specific" action={<PanelMore />}>
            <EmptyState message="No Product Specific data yet" />
          </Panel>
        </div>
      </div>
    </>
  );
}

/** A labelled group of organisations inside the Organisations panel. */
function OrgGroup({
  heading,
  items,
}: {
  heading: string;
  items: ReadonlyArray<{ name: string; isMain: boolean; detail: string }>;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-bro-fg">{heading}</span>
      {items.map((org) => (
        <div key={org.name} className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <MetaLink>{org.name}</MetaLink>
            {org.isMain && <MainMarker />}
          </div>
          <span className="text-[13px] text-bro-muted">{org.detail}</span>
        </div>
      ))}
    </div>
  );
}
