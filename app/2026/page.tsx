import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AutoplayVideo } from "@/components/work/autoplay-video";
import { Frame } from "@/components/work/frame";
import { MotionRoot, Reveal } from "@/components/work/reveal";
import dsOverview from "@/public/work/2026/ds-overview.webp";
import dsComponents from "@/public/work/2026/ds-components.webp";
import dsColour from "@/public/work/2026/ds-colour.webp";
import insightCard from "@/public/work/2026/insight-card.webp";
import dataRoom from "@/public/work/2026/dataroom.webp";

export const metadata: Metadata = {
  title: "2026 — Jonard Tirol",
  description:
    "A year of product design at LawAdvisor AI: a new design system, the founder dashboard, AI insights, the Data Room and Playbooks.",
};

const LINKEDIN_HREF = "https://ph.linkedin.com/in/jonard-tirol";
const EMAIL_HREF = "mailto:jonard_tirol@yahoo.com";

const text = "mx-auto w-full max-w-[692px]";
const wide = "mx-auto w-full max-w-[960px]";
const body = "text-[16px] sm:text-[15px] leading-relaxed text-foreground/60";

const stats = [
  { value: "2", label: "markets, the UK and the US" },
  { value: "60+", label: "components in the design system" },
  { value: "8", label: "playbook step types" },
];

function SectionHeader({ when, title }: { when: string; title: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-[14px] text-foreground/40 sm:text-[13px]">{when}</p>
      <h2 className="text-[17px] font-medium text-foreground sm:text-base">{title}</h2>
    </div>
  );
}

export default function Work2026() {
  return (
    <MotionRoot>
      <main className="flex min-h-screen w-full flex-col bg-background px-6 py-16 sm:py-32">
        {/* Intro */}
        <Reveal className={`${text} flex flex-col gap-10`}>
          <Link
            href="/"
            className="-mx-2 self-start rounded-md px-2 py-1 text-[16px] text-foreground/50 transition-colors hover:bg-accent hover:text-foreground sm:text-[15px]"
          >
            ← Jonard Tirol
          </Link>

          <div className="flex flex-col gap-1">
            <h1 className="text-[17px] font-medium text-foreground sm:text-base">2026</h1>
            <p className="text-[16px] text-foreground/50 sm:text-[15px]">
              A year of designing LawAdvisor AI
            </p>
          </div>

          <div className="flex max-w-lg flex-col gap-4">
            <p className={body}>
              This year at LawAdvisor AI I led design on an AI product that helps early-stage founders
              get their company&apos;s legal house in order.
            </p>
            <p className={body}>
              Early on, our user changed. We had been designing for enterprise legal teams who
              know the jargon. Now we were designing for founders who are legally anxious,
              context-rich and compliance-naive. Most of my year went into rebuilding the product
              around them.
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-6 border-t border-border pt-6">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[17px] font-medium text-foreground tabular-nums sm:text-base">
                  {s.value}
                </dd>
                <dd className="text-[14px] leading-snug text-foreground/50 sm:text-[13px]">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-24 flex flex-col gap-28 sm:mt-32 sm:gap-36">
          {/* Design system */}
          <section className="flex flex-col gap-10">
            <Reveal className={`${text} flex flex-col gap-4`}>
              <SectionHeader when="Mar – May, maintained since" title="A new design system" />
              <p className={`${body} max-w-lg`}>
                I led our move to a new design system built on DaisyUI and tailored to our brand:
                colour and type tokens, layout defaults, and rebuilt components, from buttons and
                navigation to the cards that are specific to legal work.
              </p>
              <p className={`${body} max-w-lg`}>
                Then I turned it into a living, code-first reference. Each component has its
                anatomy, live previews, states and a readiness status, so a designer, an engineer
                or an AI coding agent can land on a page and build it right.
              </p>
            </Reveal>
            <Reveal className={`${wide} flex flex-col gap-6`}>
              <Frame caption="The design system site: foundations, components, patterns and page templates in one place.">
                <Image
                  src={dsOverview}
                  alt="Overview page of the LawAdvisor AI design system documentation site"
                  sizes="(min-width: 1008px) 960px, 100vw"
                  placeholder="blur"
                  className="h-auto w-full"
                />
              </Frame>
              <div className="grid gap-6 sm:grid-cols-2">
                <Frame caption="Components, each with a readiness status.">
                  <Image
                    src={dsComponents}
                    alt="Component library page showing buttons, icon buttons and menus with readiness badges"
                    sizes="(min-width: 1008px) 468px, (min-width: 640px) 50vw, 100vw"
                    placeholder="blur"
                    className="h-auto w-full"
                  />
                </Frame>
                <Frame caption="Colour: a small set of primitives behind semantic tokens.">
                  <Image
                    src={dsColour}
                    alt="Colour foundations page showing the core palette of red, amber, green and blue tokens"
                    sizes="(min-width: 1008px) 468px, (min-width: 640px) 50vw, 100vw"
                    placeholder="blur"
                    className="h-auto w-full"
                  />
                </Frame>
              </div>
            </Reveal>
          </section>

          {/* Onboarding and dashboard */}
          <section className="flex flex-col gap-10">
            <Reveal className={`${text} flex flex-col gap-4`}>
              <SectionHeader when="Mar – Jul" title="Onboarding and the founder dashboard" />
              <p className={`${body} max-w-lg`}>
                Founders shouldn&apos;t need legal vocabulary to get started. Sign-up asks for two
                things, a jurisdiction and a company name, and the product takes it from there.
              </p>
              <p className={`${body} max-w-lg`}>
                The dashboard maps the company into legal areas: Governance, Employment and
                Fundraising. Areas unlock in order, so founders always know the one next thing to
                do instead of facing everything at once.
              </p>
            </Reveal>
            <Reveal className={wide}>
              <Frame caption="Prototype: sign in, set up the company, land on the dashboard.">
                <AutoplayVideo
                  src="/work/2026/founder-flow.mp4"
                  poster="/work/2026/founder-flow-poster.webp"
                  width={1920}
                  height={1200}
                  label="Signing in, entering a jurisdiction and company name, then arriving at the dashboard with three legal areas"
                />
              </Frame>
            </Reveal>
          </section>

          {/* AI */}
          <section className="flex flex-col gap-10">
            <Reveal className={`${text} flex flex-col gap-4`}>
              <SectionHeader when="Throughout the year" title="Designing AI people can trust" />
              <p className={`${body} max-w-lg`}>
                An AI finding is only useful if a founder believes it. Insight cards lead with what
                needs attention and why it matters, show their sources and deadline, and let
                founders flag anything that&apos;s wrong.
              </p>
              <p className={`${body} max-w-lg`}>
                For follow-up questions, an assistant answers in plain language, grounded in the
                company&apos;s own documents.
              </p>
            </Reveal>
            <Reveal className={`${wide} flex flex-col gap-6`}>
              <Frame padded caption="Insight card: what's wrong, why it matters, and where it came from.">
                <Image
                  src={insightCard}
                  alt="Insight card titled 'Your Register of Members needs review', marked high priority with a due date, a reason, and buttons to see details or flag as incorrect"
                  sizes="(min-width: 1008px) 720px, 100vw"
                  placeholder="blur"
                  className="h-auto w-full max-w-[720px] rounded-lg shadow-sm"
                />
              </Frame>
              <Frame padded caption="Assistant: a follow-up question answered in plain language.">
                <AutoplayVideo
                  src="/work/2026/chat.mp4"
                  poster="/work/2026/chat-poster.webp"
                  width={1160}
                  height={1040}
                  label="A founder asks whether advisors need to sign an IP assignment, and the assistant replies"
                  className="w-full max-w-[580px] overflow-hidden rounded-lg"
                />
              </Frame>
            </Reveal>
          </section>

          {/* Data Room */}
          <section className="flex flex-col gap-10">
            <Reveal className={`${text} flex flex-col gap-4`}>
              <SectionHeader when="May – Jul" title="The Data Room" />
              <p className={`${body} max-w-lg`}>
                Fundraising means due diligence. I designed the Data Room for it: a founder&apos;s
                ready-to-share documents grouped by legal area, and the flows around it, from
                adding investors and a per-investor view to due-diligence packs and fundraising
                uploads. I also wrote its empty, helper and upload copy.
              </p>
            </Reveal>
            <Reveal className={wide}>
              <Frame caption="Documents grouped by legal area, with a count of what's ready to share.">
                <Image
                  src={dataRoom}
                  alt="Data Room page listing governance documents such as articles of incorporation and a board resolution, with six documents ready to share"
                  sizes="(min-width: 1008px) 960px, 100vw"
                  placeholder="blur"
                  className="h-auto w-full"
                />
              </Frame>
            </Reveal>
          </section>

          {/* Playbooks */}
          <section className="flex flex-col gap-10">
            <Reveal className={`${text} flex flex-col gap-4`}>
              <SectionHeader when="Oct – Nov" title="Playbooks" />
              <p className={`${body} max-w-lg`}>
                Playbooks turn a legal task, like appointing a director, into steps anyone can
                finish. I designed the Playbook Library, the run view and its sidebar, and eight
                step types: generate a document, e-sign, review and decide, upload, attest, send,
                link to the next step, and trigger an insight.
              </p>
              <p className={`${body} max-w-lg`}>
                For the moments a founder needs a lawyer, Ask an Expert brings one in.
              </p>
            </Reveal>
            <Reveal className={wide}>
              <Frame padded caption="Playbook overview: progress through a run, step by step.">
                <AutoplayVideo
                  src="/work/2026/playbook.mp4"
                  poster="/work/2026/playbook-poster.webp"
                  width={880}
                  height={1100}
                  label="The overview of an 'Appoint a director' playbook, with steps completing one by one"
                  className="w-full max-w-[440px] overflow-hidden rounded-lg border border-border"
                />
              </Frame>
            </Reveal>
          </section>

          {/* Prototypes */}
          <section className={`${text} flex flex-col gap-4`}>
            <Reveal className="flex flex-col gap-4">
              <SectionHeader when="Mar – Jun, Nov – Dec" title="Prototypes for clients and new markets" />
              <p className={`${body} max-w-lg`}>
                Alongside the founder product, I built fast, high-fidelity prototypes for an
                enterprise client&apos;s legal team: a cross-module dashboard and legal workflows,
                starting with contracts. Later in the year I worked on our UK demo and the US version
                of the core product.
              </p>
              <p className="text-[14px] text-foreground/40 sm:text-[13px]">
                Client work, so no visuals here.
              </p>
            </Reveal>
          </section>

          {/* Working with AI */}
          <section className={`${text} flex flex-col gap-4`}>
            <Reveal className="flex flex-col gap-4">
              <SectionHeader when="How I work" title="Designing with AI" />
              <p className={`${body} max-w-lg`}>
                This was the year AI became part of how I design. I prototype flows in code with
                Claude, keep the design system in a repository that AI agents can read, and wrote
                agent skills that audit new UI against it. Decisions are written down with their
                reasons, so the system explains itself.
              </p>
            </Reveal>
          </section>

          {/* Footer */}
          <Reveal className={`${text} flex flex-col gap-4 border-t border-border pt-8`}>
            <p className={body}>
              Want to talk about any of this? I&apos;m always happy to.
            </p>
            <div className="flex items-center gap-1">
              <a
                href={LINKEDIN_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="-mx-2 rounded-md px-2 py-1 text-[16px] text-foreground/50 transition-colors hover:bg-accent hover:text-foreground sm:text-[15px]"
              >
                LinkedIn
              </a>
              <span className="text-[16px] text-foreground/20 sm:text-[15px]">·</span>
              <a
                href={EMAIL_HREF}
                className="-mx-2 rounded-md px-2 py-1 text-[16px] text-foreground/50 transition-colors hover:bg-accent hover:text-foreground sm:text-[15px]"
              >
                Email
              </a>
              <span className="text-[16px] text-foreground/20 sm:text-[15px]">·</span>
              <Link
                href="/"
                className="-mx-2 rounded-md px-2 py-1 text-[16px] text-foreground/50 transition-colors hover:bg-accent hover:text-foreground sm:text-[15px]"
              >
                Home
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
    </MotionRoot>
  );
}
