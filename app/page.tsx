"use client";

import Link from "next/link";
import { motion } from "motion/react";

const LINKEDIN_HREF = "https://ph.linkedin.com/in/jonard-tirol";
const EMAIL_HREF = "mailto:jonard_tirol@yahoo.com";


const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 6 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export default function Home() {
  return (
    <main className="flex min-h-screen w-full items-start justify-center bg-background px-6 py-16 sm:py-32">
      <motion.div
        className="flex w-full max-w-[692px] flex-col gap-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Name + role */}
        <motion.div variants={item} className="flex flex-col gap-1">
          <h1 className="text-[17px] sm:text-base font-medium text-foreground">Jonard Tirol</h1>
          <p className="text-[16px] sm:text-[15px] text-foreground/50">Senior Product Designer & Builder</p>
        </motion.div>

        {/* Story */}
        <motion.div variants={item} className="flex flex-col gap-4 max-w-lg">
          <p className="text-[16px] sm:text-[15px] leading-relaxed text-foreground/60">
            I&apos;ve spent the last decade or so on the design side of digital products, thinking
            about how things feel, how people move through them, and what makes something
            worth using in the first place.
          </p>
          <p className="text-[16px] sm:text-[15px] leading-relaxed text-foreground/60">
            These days I&apos;m at <a href="https://lawadvisor.ventures/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 decoration-foreground/20 hover:decoration-foreground/50 transition-colors">LawAdvisor Ventures</a>, designing tools that make the law feel human.
          </p>
          <p className="text-[16px] sm:text-[15px] leading-relaxed text-foreground/60">
            Here&apos;s <Link href="/2026" className="underline underline-offset-2 decoration-foreground/20 hover:decoration-foreground/50 transition-colors">what I worked on in 2026</Link>.
          </p>
        </motion.div>

        {/* Links */}
        <motion.div variants={item} className="flex items-center gap-1">
          <a
            href={LINKEDIN_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="-mx-2 rounded-md px-2 py-1 text-[16px] sm:text-[15px] text-foreground/50 transition-colors hover:bg-accent hover:text-foreground"
          >
            LinkedIn
          </a>
          <span className="text-[16px] sm:text-[15px] text-foreground/20">·</span>
          <a
            href={EMAIL_HREF}
            className="-mx-2 rounded-md px-2 py-1 text-[16px] sm:text-[15px] text-foreground/50 transition-colors hover:bg-accent hover:text-foreground"
          >
            Email
          </a>
        </motion.div>
      </motion.div>
    </main>
  );
}
