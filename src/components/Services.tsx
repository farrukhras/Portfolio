"use client";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="freelance" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Freelance"
          title={
            <>
              Work with me on your <span className="text-grad">next build</span>
            </>
          }
          text="I take on a small number of freelance projects alongside my day job. Scoped clearly, communicated plainly, delivered properly."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07} y={20}>
              <SpotlightCard className="h-full p-7">
                <span className="font-mono text-xs text-accent2">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
