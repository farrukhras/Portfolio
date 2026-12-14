"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Mode = "before" | "after";

export function SettingsDiagram() {
  const [mode, setMode] = useState<Mode>("before");
  const [on, setOn] = useState(true);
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
          frontend work per new behavior:{" "}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className={`inline-block text-base font-semibold ${before ? "text-danger" : "text-accent2"}`}
            >
              {before ? "hand-built" : "none"}
            </motion.span>
          </AnimatePresence>
        </p>
      </div>

      <div className="min-h-[16rem]">
        <AnimatePresence mode="wait" initial={false}>
          {before ? (
            <motion.div
              key="before"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid grid-cols-6 gap-2">
                {Array.from({ length: 24 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className="flex h-10 items-center justify-center rounded-md border border-danger/30 bg-danger/5 font-mono text-[10px] text-danger/80"
                  >
                    .{["ts", "html", "scss", "spec"][i % 4]}
                  </motion.span>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted">
                Every new AI behavior meant hand-building a settings screen, with repeated code spread
                across many files.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="after"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <pre className="overflow-x-auto rounded-xl border border-line bg-white/[0.02] p-4 font-mono text-[12px] leading-relaxed text-muted">
{`{
  "type": "toggle",
  "template": "switch_with_hint",
  "labels": { "en": "…", "es": "…" },
  "flags": ["behavior_flag"]
}`}
              </pre>
              <div className="flex justify-center text-accent2" aria-hidden>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14m0 0-5-5m5 5 5-5" />
                </svg>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-accent/30 bg-white/[0.02] px-4 py-3">
                <div>
                  <p className="text-sm font-medium">Example setting</p>
                  <p className="text-xs text-muted">Rendered from the response above</p>
                </div>
                <button
                  role="switch"
                  aria-checked={on}
                  onClick={() => setOn((v) => !v)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${on ? "bg-accent" : "bg-white/15"}`}
                >
                  <motion.span
                    layout
                    transition={{ type: "spring", stiffness: 500, damping: 32 }}
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-background ${on ? "right-0.5" : "left-0.5"}`}
                  />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="mt-3 text-xs text-muted">Illustrative example.</p>
    </div>
  );
}
