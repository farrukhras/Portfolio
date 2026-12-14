"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Mode = "before" | "after";

const signals = [
  { kind: "Yawning", time: "02:09" },
  { kind: "Microsleep", time: "02:14" },
  { kind: "Yawning", time: "02:21" },
  { kind: "Microsleep", time: "02:26" },
  { kind: "Yawning", time: "02:31" },
  { kind: "Microsleep", time: "02:40" },
];

// illustrative driving history, 12 hourly blocks (0 to 1 of the hour driven)
const history = [1, 1, 0.9, 1, 0.3, 1, 1, 0.8, 1, 1, 1, 0.7];

export function FatigueGrouping() {
  const [mode, setMode] = useState<Mode>("before");
  const before = mode === "before";

  return (
    <div className="rounded-2xl border border-line bg-[#0b0d12] p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-line bg-white/[0.03] p-1 text-xs">
          {(["before", "after"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-full px-4 py-1.5 font-medium capitalize transition-colors ${
                mode === m ? "bg-foreground text-background" : "text-muted hover:text-foreground"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <p className="font-mono text-xs text-muted">
          events on screen:{" "}
          <span className={`text-base font-semibold ${before ? "text-danger" : "text-accent2"}`}>{before ? "several" : "one"}</span>
        </p>
      </div>

      <div className="min-h-[19rem]">
        <AnimatePresence mode="wait" initial={false}>
          {before ? (
            <motion.ul
              key="before"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-2"
            >
              {signals.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between rounded-xl border border-line bg-white/[0.02] px-4 py-2.5 text-sm"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent3" />
                    {s.kind}
                  </span>
                  <span className="font-mono text-xs text-muted">{s.time}</span>
                </motion.li>
              ))}
              <p className="pt-1 text-xs text-muted">Separate events, no single picture of a tired driver.</p>
            </motion.ul>
          ) : (
            <motion.div
              key="after"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-accent/30 bg-white/[0.02] p-4"
            >
              <div className="flex items-center justify-between">
                <p className="font-medium">Driver fatigue</p>
                <span className="rounded-full border border-accent3/40 bg-accent3/10 px-2.5 py-0.5 text-[11px] font-medium text-accent3">
                  High severity
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[11px] text-muted">02:09 to 02:40 · signals grouped</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {signals.map((s, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 + i * 0.05 }}
                    className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {s.kind} {s.time}
                  </motion.span>
                ))}
              </div>

              <p className="mt-4 text-xs text-muted">Recent driving history</p>
              <div className="mt-2 flex h-10 items-end gap-1">
                {history.map((h, i) => (
                  <motion.span
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h * 100}%` }}
                    transition={{ delay: 0.3 + i * 0.04, type: "spring", stiffness: 160, damping: 20 }}
                    className="flex-1 rounded-sm bg-gradient-to-t from-accent to-accent2"
                  />
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
                <span>In-cab alerts set at</span>
                {["Company", "Group", "Vehicle"].map((l, i) => (
                  <span key={l} className="flex items-center gap-1.5">
                    {i > 0 && <span aria-hidden>›</span>}
                    <span className="rounded-full border border-line px-2 py-0.5 text-foreground/90">{l}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="mt-3 text-xs text-muted">Illustrative data.</p>
    </div>
  );
}
