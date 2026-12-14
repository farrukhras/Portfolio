"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Chip, Reveal, SectionHeading } from "./ui";
import { experience } from "@/lib/content";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 60%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <span className="text-grad">shipped</span>
            </>
          }
        />

        <div ref={ref} className="relative mt-14 pl-8 md:pl-14">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[15px]" />
          <motion.div
            style={{ height }}
            className="absolute left-[7px] top-0 w-px bg-gradient-to-b from-accent to-accent2 md:left-[15px]"
          />

          <div className="space-y-14">
            {experience.map((job) => (
              <Reveal key={job.company} className="relative">
                <span className="absolute -left-[33px] top-2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background md:-left-[57px]" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{job.company}</h3>
                  <span className="font-mono text-xs text-muted">{job.period}</span>
                </div>
                <p className="mt-1 text-accent">
                  {job.role} <span className="text-muted">· {job.place}</span>
                </p>
                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-muted">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-accent/60" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
