"use client";
import { motion } from "motion/react";
import { Arrow, Download, Github, Linkedin, Mail } from "./Icons";
import { Snapshot } from "./Snapshot";
import { site } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;
const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export function Hero() {
  return (
    <section id="top" className="relative isolate px-6 pb-24 pt-40 sm:pt-48">
      <div className="absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(ellipse_50%_45%_at_25%_0%,rgba(124,140,255,0.22),transparent),radial-gradient(ellipse_40%_40%_at_85%_20%,rgba(45,212,191,0.12),transparent)]" />

      <div className="mx-auto grid max-w-6xl items-end gap-16 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <motion.p {...fade(0)} className="flex items-center gap-2.5 text-sm text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent2 shadow-[0_0_10px_2px_rgba(45,212,191,0.7)]" />
            Open to full-time roles and freelance projects
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            className="mt-8 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-[4.1rem]"
          >
            Full-stack engineer building{" "}
            <span className="text-grad">safety-critical</span> software for 2M+ users.
          </motion.h1>

          <motion.p {...fade(0.25)} className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            At Motive I build AI-powered safety features for commercial fleets, owning the work from the
            API contract and data backfill to the admin screens fleet managers use. Before that I led the
            technical side of a medical claims and finance platform at Vistoria. Based in {site.location},
            working with teams across the US, Canada and India.
          </motion.p>

          <motion.div {...fade(0.4)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background shadow-[0_8px_30px_-8px_rgba(124,140,255,0.7)] transition-transform hover:-translate-y-0.5"
            >
              Get in touch
              <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-accent/50"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
            <div className="ml-1 flex items-center gap-1 text-muted">
              {[
                [Github, site.github, "GitHub"],
                [Linkedin, site.linkedin, "LinkedIn"],
                [Mail, `mailto:${site.email}`, "Email"],
              ].map(([Icon, href, label]) => {
                const I = Icon as typeof Github;
                return (
                  <a
                    key={label as string}
                    href={href as string}
                    aria-label={label as string}
                    target={(href as string).startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="rounded-full p-2.5 transition-colors hover:text-foreground"
                  >
                    <I />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <Snapshot />
        </div>
      </div>
    </section>
  );
}
