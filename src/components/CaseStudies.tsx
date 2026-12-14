import type { ReactNode } from "react";
import { Reveal, SectionHeading } from "./ui";
import { LambdaDiagram } from "./visuals/LambdaDiagram";
import { PrivacyDemo } from "./visuals/PrivacyDemo";
import { ClaimsPipeline } from "./visuals/ClaimsPipeline";
import { ScreenshotCarousel } from "./visuals/ScreenshotCarousel";
import { screens } from "@/lib/screens";

type Study = {
  tag: string;
  title: string;
  problem: string;
  did: string[];
  result: string;
  visual: ReactNode;
};

const studies: Study[] = [
  {
    tag: "Reliability · AWS",
    title: "The Lambda that kept failing",
    problem:
      "A video-processing Lambda failed again and again, and each bad message dragged healthy ones down with it. The alerts meant to catch it could never fire.",
    did: [
      "Traced device, request and storage records to one cause: a 1.36 GB file against a ~158 MB p99.",
      "Capped retries from 1000 to 5, added an input-size guard, and routed failures to a dead-letter queue with alerting.",
      "Replaced the monitors that could never fire.",
    ],
    result: "A bad message now causes 5 errors instead of ~180, and no longer takes healthy messages down.",
    visual: <LambdaDiagram />,
  },
  {
    tag: "Permissions · Angular + Rails",
    title: "Confidential Safety Events",
    problem:
      "Some safety events and their video must be visible only to people with the right permission, everywhere the product shows them.",
    did: [
      "Restricted confidential events and video requests across lists, maps, timelines and reports.",
      "Fixed a bug where the confidential flag was lost on sub-events after a refresh.",
      "Replaced legacy privacy-mode logic with user-based permission checks, rolled out behind independent feature flags.",
    ],
    result: "One consistent rule for who sees what, shipped without changing default behaviour for everyone else.",
    visual: <PrivacyDemo />,
  },
  {
    tag: "Platform · Laravel + React",
    title: "A claims and finance platform, end to end",
    problem:
      "A health-insurance client needed one system for the full life of a claim, from intake to payment and reporting, and a finance module to match.",
    did: [
      "Led the technical delivery with the client's Head of IT and business analysts, turning requirements into specs, tickets and releases.",
      "Built the claims workflow and a finance module covering payment requests, bank-statement matching and payables ageing.",
      "Kept the platform fast and safe to change over 500K+ claims.",
    ],
    result: "One platform from claim entry to reporting. Client details stay private; happy to walk through it in a call.",
    visual: (
      <div className="space-y-4">
        {screens.length > 0 && <ScreenshotCarousel />}
        <ClaimsPipeline />
      </div>
    ),
  },
];

export function CaseStudies() {
  return (
    <section id="work" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Problems I&apos;ve <span className="text-grad">actually</span> solved
            </>
          }
          text="Three pieces of work, with the part that was hard. Poke at the diagrams."
        />

        <div className="mt-16 space-y-24">
          {studies.map((s, i) => (
            <div key={s.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent2">{s.tag}</p>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{s.problem}</p>
                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-muted">
                  {s.did.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-accent/60" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-l-2 border-accent2 pl-4 text-[15px] font-medium leading-relaxed">{s.result}</p>
              </Reveal>
              <Reveal delay={0.1} className={i % 2 === 1 ? "lg:order-1" : ""}>
                {s.visual}
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
