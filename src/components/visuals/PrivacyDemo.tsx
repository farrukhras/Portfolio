"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Lock } from "../Icons";

const events = [
  { id: 1, kind: "Harsh braking", vehicle: "Vehicle A-102", time: "09:14", confidential: false },
  { id: 2, kind: "Safety event under review", vehicle: "Vehicle B-318", time: "10:02", confidential: true },
  { id: 3, kind: "Speeding", vehicle: "Vehicle A-077", time: "10:41", confidential: false },
  { id: 4, kind: "Safety event under review", vehicle: "Vehicle C-204", time: "11:27", confidential: true },
];

export function PrivacyDemo() {
  const [authorized, setAuthorized] = useState(false);

  return (
    <div className="rounded-2xl border border-line bg-[#0b0d12] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-line bg-white/[0.03] p-1 text-xs">
          {[
            ["Fleet viewer", false],
            ["Authorized reviewer", true],
          ].map(([label, v]) => (
            <button
              key={label as string}
              onClick={() => setAuthorized(v as boolean)}
              className={`rounded-full px-4 py-1.5 font-medium transition-colors ${
                authorized === v ? "bg-foreground text-background" : "text-muted hover:text-foreground"
              }`}
            >
              {label as string}
            </button>
          ))}
        </div>
        <p className="font-mono text-[11px] text-muted">same check on lists, maps, timelines, reports</p>
      </div>

      <ul className="space-y-2">
        {events.map((e) => {
          const hidden = e.confidential && !authorized;
          return (
            <motion.li
              layout
              key={e.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-line bg-white/[0.02] px-4 py-3"
            >
              <div className="min-w-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={hidden ? "h" : "v"}
                    initial={{ opacity: 0, filter: "blur(6px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-2 truncate text-sm font-medium"
                  >
                    {hidden ? (
                      <>
                        <Lock className="h-3.5 w-3.5 text-accent3" />
                        <span className="text-muted">Restricted event</span>
                      </>
                    ) : (
                      <>
                        {e.confidential && <Lock className="h-3.5 w-3.5 text-accent2" />}
                        {e.kind}
                      </>
                    )}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-0.5 font-mono text-[11px] text-muted">
                  {hidden ? "••••••••" : e.vehicle} · {e.time}
                </p>
              </div>
              <button
                disabled={hidden}
                className="shrink-0 rounded-full border border-line px-3 py-1 text-xs transition-colors enabled:hover:border-accent/50 disabled:cursor-not-allowed disabled:opacity-35"
              >
                Request video
              </button>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-muted">Illustrative data. Flip the viewer to see the same list with and without access.</p>
    </div>
  );
}
