"use client";
import { useState } from "react";
import { Arrow, Github, Linkedin, Mail } from "./Icons";
import { Reveal } from "./ui";
import { site } from "@/lib/content";

type State = "idle" | "sending" | "sent" | "fallback" | "error";

const field =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent/60";

export function Contact() {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setState("sent");
        form.reset();
      } else if (res.status === 503) {
        const subject = encodeURIComponent(`Portfolio enquiry from ${data.name}`);
        const body = encodeURIComponent(`${data.message}\n\n${data.name} (${data.email})`);
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        setState("fallback");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  return (
    <section id="contact" className="px-6 pb-24 pt-28">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">Contact</p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
            Hiring, or have a project?
            <br />
            <span className="text-grad">Let&apos;s talk.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
            I reply to every message. Tell me about the role or the problem and I&apos;ll get back within a day or two.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-line bg-card p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <input name="name" required maxLength={100} placeholder="Your name" className={field} aria-label="Your name" />
              <input name="email" type="email" required maxLength={200} placeholder="Email" className={field} aria-label="Email" />
            </div>
            <textarea name="message" required minLength={10} maxLength={4000} rows={5} placeholder="What are you hiring for, or what do you want to build?" className={field} aria-label="Message" />
            {/* honeypot */}
            <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <button
              disabled={state === "sending"}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-background shadow-[0_8px_30px_-8px_rgba(124,140,255,0.7)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              {state === "sending" ? "Sending…" : "Send message"}
              <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <p role="status" className="min-h-5 text-sm">
              {state === "sent" && <span className="text-accent2">Thanks, your message is on its way.</span>}
              {state === "fallback" && <span className="text-muted">Opening your email app so you can send it directly.</span>}
              {state === "error" && (
                <span className="text-danger">
                  Something went wrong. Please email me at {site.email}.
                </span>
              )}
            </p>
          </form>

          <div className="flex flex-col justify-center gap-3">
            {[
              [Mail, site.email, `mailto:${site.email}`],
              [Linkedin, "LinkedIn", site.linkedin],
              [Github, "GitHub", site.github],
            ].map(([Icon, label, href]) => {
              const I = Icon as typeof Mail;
              return (
                <a
                  key={label as string}
                  href={href as string}
                  target={(href as string).startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="spotlight flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm transition-colors"
                >
                  <I className="h-[18px] w-[18px] text-accent" />
                  <span className="truncate">{label as string}</span>
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
