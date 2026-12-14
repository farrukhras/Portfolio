"use client";
import { Chip, Reveal, SectionHeading, SpotlightCard } from "./ui";
import { stack } from "@/lib/content";

export function Stack() {
  return (
    <section id="stack" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Stack"
          title={
            <>
              Tools I reach for, <span className="text-grad">daily</span>
            </>
          }
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {stack.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.07} y={20}>
              <SpotlightCard className="h-full p-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{g.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <Chip key={t}>
                      <span className="text-foreground/90">{t}</span>
                    </Chip>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
