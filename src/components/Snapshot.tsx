"use client";
import { motion } from "motion/react";

const rows: [string, string][] = [
  ["Now", "Software Engineer (L4), Motive"],
  ["Before", "Technical Lead, Vistoria Systems"],
  ["Focus", "Permissions, reliability, full-stack delivery"],
  ["Based", "Lahore, Pakistan"],
  ["Open to", "Full-time roles, select freelance projects"],
];

export function Snapshot() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-sm rounded-2xl border border-line bg-card p-6"
      aria-label="At a glance"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">At a glance</p>
      <dl className="mt-5 divide-y divide-line">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-6 py-3 text-sm">
            <dt className="shrink-0 text-muted">{k}</dt>
            <dd className="text-right">{v}</dd>
          </div>
        ))}
      </dl>
    </motion.aside>
  );
}
