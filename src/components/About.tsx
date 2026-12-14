"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { Reveal, SectionHeading } from "./ui";

const strengths = [
  ["Permissions & privacy", "Who can see what, enforced the same way on every screen and report."],
  ["Incident root cause", "Tracing a failure through devices, requests and storage until the real cause shows."],
  ["Test-suite speed", "Making slow suites fast and fixing tests that pass for the wrong reasons."],
  ["Cross-team delivery", "Specs, tickets and releases across time zones, from PRD to production."],
];

export function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="mx-auto w-full max-w-sm">
          <motion.div
            whileHover={{ rotate: -2, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative aspect-square overflow-hidden rounded-[2rem] border border-line"
          >
            <Image src="/farrukh.jpg" alt="Portrait of Farrukh Rasool" fill sizes="(max-width: 1024px) 80vw, 380px" className="object-cover" priority={false} />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </motion.div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="About"
            title={
              <>
                Engineer first, <span className="text-grad">owner</span> always.
              </>
            }
            text="I take a feature from the PRD to a feature-flagged release, then stay on the hook for it through on-call. I like the parts of software where mistakes are expensive: access control, data integrity, money, and things that must not fail quietly."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {strengths.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08} y={18}>
                <div className="rounded-xl border border-line bg-card p-5">
                  <h3 className="font-medium">{t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
