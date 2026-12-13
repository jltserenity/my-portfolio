import type { Metadata } from "next";
import Link from "next/link";
import {
  BlocksDiagram,
  FocusDiagram,
  InsightDiagram,
  LoopDiagram,
  OwnershipDiagram,
  SystemDiagram,
} from "@/components/work/diagrams";
import { Frame } from "@/components/work/frame";
import { MotionRoot, Reveal } from "@/components/work/reveal";

export const metadata: Metadata = {
  title: "2026 — Jonard Tirol",
  description:
    "Highlights from a year of product design: designing for first-time founders, a design system built for people and AI, trustworthy AI, reusable workflows and faster prototyping.",
};

const LINKEDIN_HREF = "https://ph.linkedin.com/in/jonard-tirol";
const EMAIL_HREF = "mailto:jonard_tirol@yahoo.com";

const text = "mx-auto w-full max-w-[692px]";
const wide = "mx-auto w-full max-w-[960px]";
const body = "max-w-lg text-[16px] leading-relaxed text-foreground/60 sm:text-[15px]";
const quietLink =
  "-mx-2 rounded-md px-2 py-1 text-[16px] text-foreground/50 transition-colors hover:bg-accent hover:text-foreground sm:text-[15px]";

const stats = [
  { value: "2", label: "questions to get started" },
  { value: "60+", label: "components, built in code" },
  { value: "8", label: "reusable workflow steps" },
];

type Highlight = {
  skill: string;
  title: string;
  paragraphs: React.ReactNode[];
  call: string;
  diagram: React.ReactNode;
  caption: string;
};

const highlights: Highlight[] = [
  {
    skill: "Product thinking",
    title: "Designing for a first-time founder",
    paragraphs: [
      "Our users are first-time founders: anxious about legal work, full of context about their own business, and new to compliance. A screen full of legal tasks reads to them as a wall of risk.",
      "So I took the jargon out, cut setup to two questions, and arranged the product so there is always one clear next step, with more unlocking as you go.",
    ],
    call: "Show less, sooner. I traded a complete overview for momentum, because a founder who finishes one thing comes back for the next.",
    diagram: <FocusDiagram />,
    caption: "From everything at once to one next step.",
  },
  {
    skill: "Design systems",
    title: "A design system people and AI can build from",
    paragraphs: [
      "I rebuilt our design system from the foundations up: tokens for colour, type, spacing and motion, then 60+ components, patterns and page templates.",
      "Then I made code its source of truth. Every component documents its anatomy, states, rules and readiness, so designers, engineers and AI coding agents all build from the same place.",
    ],
    call: "Code over static files. The system lives where the product is built, so design and product are much harder to drift apart.",
    diagram: <SystemDiagram />,
    caption: "Four layers, one source, three kinds of reader.",
  },
  {
    skill: "AI and trust",
    title: "Making AI output trustworthy",
    paragraphs: [
      "An AI finding is only useful if people believe it and know what to do next. I set the rules every AI surface in the product follows.",
      "Lead with what needs attention, say why it matters, offer one recommended action, show the sources, and make it easy to say the AI got it wrong.",
    ],
    call: "Make it easy to disagree. A visible “this is wrong” costs a little polish, but it earns trust and shows the team where the AI misses.",
    diagram: <InsightDiagram />,
    caption: "The anatomy every AI insight follows.",
  },
  {
    skill: "Workflow design",
    title: "Turning complex processes into guided workflows",
    paragraphs: [
      "Legal tasks often take weeks and involve several people. I turned them into guided workflows with clear progress, so anyone can see what is done and what comes next.",
      "Instead of designing each workflow from scratch, I designed eight reusable step types. New workflows are assembled from them rather than designed and built one by one.",
    ],
    call: "Build blocks, not screens. More design work up front made every new workflow mostly assembly, and consistent to use.",
    diagram: <BlocksDiagram />,
    caption: "Reusable steps, assembled into any workflow.",
  },
  {
    skill: "Speed",
    title: "Prototyping at the speed of the business",
    paragraphs: [
      "Client conversations and demos needed something real to click through, often within days. I built working prototypes in code with AI, straight from the design system, so they looked and behaved like the product.",
    ],
    call: "Prototype in code, not slides. People react to real behaviour, and changes take hours instead of days.",
    diagram: <LoopDiagram />,
    caption: "Short loops between a working prototype and real feedback.",
  },
  {
    skill: "Design operations",
    title: "Making design easier to build",
    paragraphs: [
      "Good design still stalls when handoff is unclear. I set up a design-readiness checklist, a shared product vocabulary used in the UI, code and conversation, and design specs that make ownership clear.",
    ],
    call: "Write it down once. Agreeing on words and owners up front means fewer questions in the middle of a sprint.",
    diagram: <OwnershipDiagram />,
    caption: "Clear owners, and a shared definition of ready.",
  },
];

function SectionHeader({ skill, title }: { skill: string; title: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-[14px] text-foreground/40 sm:text-[13px]">{skill}</p>
      <h2 className="text-[17px] font-medium text-foreground sm:text-base">{title}</h2>
    </div>
  );
}

function TheCall({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-lg border-l-2 border-foreground/15 pl-4 text-[16px] leading-relaxed text-foreground/60 sm:text-[15px]">
      <span className="font-medium text-foreground">The call. </span>
      {children}
    </p>
  );
}

export default function Work2026() {
  return (
    <MotionRoot>
      <main className="flex min-h-screen w-full flex-col bg-background px-6 py-16 sm:py-32">
        {/* Intro */}
        <Reveal className={`${text} flex flex-col gap-10`}>
          <Link href="/" className={`${quietLink} self-start`}>
            ← Jonard Tirol
          </Link>

          <div className="flex flex-col gap-1">
            <h1 className="text-[17px] font-medium text-foreground sm:text-base">2026</h1>
            <p className="text-[16px] text-foreground/50 sm:text-[15px]">
              The problems I worked on, and the calls I made
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <p className={body}>
              This year I led design on an AI product that helps founders handle the legal side of
              running a company.
            </p>
            <p className={body}>
              Each highlight below is short: the problem, what I did, and the decision behind it.
              The product itself is confidential, so the visuals are diagrams rather than screens.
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
          {highlights.map((h) => (
            <section key={h.title} className="flex flex-col gap-10">
              <Reveal className={`${text} flex flex-col gap-4`}>
                <SectionHeader skill={h.skill} title={h.title} />
                {h.paragraphs.map((p, i) => (
                  <p key={i} className={body}>
                    {p}
                  </p>
                ))}
                <TheCall>{h.call}</TheCall>
              </Reveal>
              <Reveal className={wide}>
                <Frame padded caption={h.caption}>
                  {h.diagram}
                </Frame>
              </Reveal>
            </section>
          ))}

          {/* Working with AI */}
          <section className={text}>
            <Reveal className="flex flex-col gap-4">
              <SectionHeader skill="How I work" title="Designing with AI" />
              <p className={body}>
                This was the year AI became part of how I design. I prototype flows in code with
                Claude, keep the design system in a repository that AI agents can read, and wrote
                agent skills that check new UI against it. Decisions are written down with their
                reasons, so the system explains itself.
              </p>
            </Reveal>
          </section>

          {/* Footer */}
          <Reveal className={`${text} flex flex-col gap-4 border-t border-border pt-8`}>
            <p className={body}>Want to talk about any of this? I&apos;m always happy to.</p>
            <div className="flex items-center gap-1">
              <a href={LINKEDIN_HREF} target="_blank" rel="noopener noreferrer" className={quietLink}>
                LinkedIn
              </a>
              <span className="text-[16px] text-foreground/20 sm:text-[15px]">·</span>
              <a href={EMAIL_HREF} className={quietLink}>
                Email
              </a>
              <span className="text-[16px] text-foreground/20 sm:text-[15px]">·</span>
              <Link href="/" className={quietLink}>
                Home
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
    </MotionRoot>
  );
}
