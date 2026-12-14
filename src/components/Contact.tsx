"use client";
import { useState } from "react";
import { Github, Linkedin, Mail } from "./Icons";
import { Reveal } from "./ui";
import { site } from "@/lib/content";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the address is shown on the page, so nothing else to do
    }
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Hello from your portfolio")}`;

  return (
    <section id="contact" className="px-6 pb-24 pt-28">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">Contact</p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
            Hiring, or have a project?
            <br />
            <span className="text-grad">Let&apos;s talk.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
            Email is the best way to reach me. Tell me about the role or the problem and I&apos;ll reply within a day
            or two.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={mailto}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-background shadow-[0_8px_30px_-8px_rgba(124,140,255,0.7)] transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" /> Email me
            </a>
            <button
              onClick={copy}
              className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-medium transition-colors hover:border-accent/50"
            >
              {copied ? "Copied" : "Copy address"}
            </button>
          </div>
          <p className="mt-4 font-mono text-sm text-muted" aria-live="polite">
            {site.email}
          </p>

          <div className="mx-auto mt-10 grid max-w-md gap-3 sm:grid-cols-2">
            {[
              [Linkedin, "LinkedIn", site.linkedin],
              [Github, "GitHub", site.github],
            ].map(([Icon, label, href]) => {
              const I = Icon as typeof Mail;
              return (
                <a
                  key={label as string}
                  href={href as string}
                  target="_blank"
                  rel="noreferrer"
                  className="spotlight flex items-center justify-center gap-3 rounded-xl px-4 py-3.5 text-sm transition-colors"
                >
                  <I className="h-[18px] w-[18px] text-accent" />
                  {label as string}
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
