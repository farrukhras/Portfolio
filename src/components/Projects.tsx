"use client";
import { ArrowUpRight, Github } from "./Icons";
import { Chip, Reveal, SectionHeading, SpotlightCard } from "./ui";
import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Side projects"
          title={
            <>
              Things I built <span className="text-grad">for fun</span> and for prizes
            </>
          }
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 0.08} y={20}>
              <SpotlightCard className="flex h-full flex-col p-6">
                {p.badge && (
                  <span className="mb-4 inline-block self-start rounded-full border border-accent3/40 bg-accent3/10 px-3 py-1 text-[11px] font-medium text-accent3">
                    {p.badge}
                  </span>
                )}
                <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.blurb}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-5 text-sm">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
                      Live demo <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground">
                    <Github className="h-4 w-4" /> Code
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
