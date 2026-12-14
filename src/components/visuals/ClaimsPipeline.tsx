"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const stages = [
  { name: "Claims entry", text: "Claims are captured against members, providers and policy benefits." },
  { name: "OCR intake", text: "Documents are read automatically so staff review rather than retype." },
  { name: "Vetting", text: "Claims are checked against rules before they reach a clinician." },
  { name: "Medical review", text: "Medical staff assess what is payable and record their decision." },
  { name: "Manager approval", text: "Approvals follow permissions, with a trail of who decided what." },
  { name: "Payments", text: "Approved claims flow into payment requests, matching and ageing." },
  { name: "Reporting", text: "Management and finance reports over 500K+ claims." },
];

export function ClaimsPipeline() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % stages.length), 2200);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className="rounded-2xl border border-line bg-[#0b0d12] p-4 sm:p-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex flex-wrap gap-2">
        {stages.map((s, i) => (
          <button
            key={s.name}
            onClick={() => setActive(i)}
            className={`relative rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              i === active ? "border-transparent text-background" : "border-line text-muted hover:text-foreground"
            }`}
          >
            {i === active && (
              <motion.span
                layoutId="pipeline-pill"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-accent2"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">
              <span className="mr-1.5 font-mono opacity-60">{i + 1}</span>
              {s.name}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
          animate={{ width: `${((active + 1) / stages.length) * 100}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>

      <div className="mt-5 min-h-[3.5rem]">
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="text-sm leading-relaxed text-muted"
          >
            <span className="font-medium text-foreground">{stages[active].name}. </span>
            {stages[active].text}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
