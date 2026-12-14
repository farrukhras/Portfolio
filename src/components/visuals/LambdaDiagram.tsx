"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Mode = "before" | "after";

const W = 88;
const H = 46;
const MONO = "var(--font-geist-mono)";

function Node({ x, y, label, sub, tone = "idle" }: { x: number; y: number; label: string; sub?: string; tone?: "idle" | "bad" | "good" }) {
  const stroke = tone === "bad" ? "var(--danger)" : tone === "good" ? "var(--accent2)" : "rgba(255,255,255,0.2)";
  return (
    <g>
      <rect x={x} y={y} width={W} height={H} rx={10} fill="#0d0f14" stroke={stroke} strokeWidth={1.3} />
      <text x={x + W / 2} y={y + 20} textAnchor="middle" fill="#ecedf2" fontSize={13} fontWeight={600}>
        {label}
      </text>
      {sub && (
        <text x={x + W / 2} y={y + 36} textAnchor="middle" fill="#9296a8" fontSize={9.5} fontFamily={MONO}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Dot({ path, color, dur, begin = 0 }: { path: string; color: string; dur: number; begin?: number }) {
  return (
    <circle r={4.5} fill={color}>
      <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={path} />
    </circle>
  );
}

const RETRY = "M370,70 C350,2 230,2 210,70";
const HEALTHY = "M94,92 L466,92";
const BAD_DIVERT = "M94,92 L290,92 C290,170 310,188 326,188";

export function LambdaDiagram() {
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
        <div className="font-mono text-xs text-muted">
          errors per bad message:{" "}
          <AnimatePresence mode="wait">
            <motion.span
              key={mode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className={`inline-block text-base font-semibold ${before ? "text-danger" : "text-accent2"}`}
            >
              {before ? "~180" : "5"}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <svg viewBox="0 0 560 230" className="w-full" role="img" aria-label="Diagram of a video-processing message flow through a queue and Lambda, before and after the fix">
        {["M94,92 L166,92", "M254,92 L326,92", "M414,92 L466,92"].map((d) => (
          <path key={d} d={d} stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} strokeDasharray="4 4" style={{ animation: "dash 1.2s linear infinite" }} />
        ))}

        <Node x={6} y={69} label="Device" sub="upload" />
        <Node x={166} y={69} label="SQS queue" sub={before ? "backed up" : "flowing"} tone={before ? "bad" : "good"} />
        <Node x={326} y={69} label="Lambda" sub={before ? "1.36 GB file" : "size-guarded"} tone={before ? "bad" : "good"} />
        <Node x={466} y={69} label="Storage" sub="video" />

        <AnimatePresence mode="wait">
          {before ? (
            <motion.g key="b" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <path d={RETRY} fill="none" stroke="var(--danger)" strokeWidth={1.6} strokeDasharray="5 4" style={{ animation: "dash 0.6s linear infinite" }} />
              <text x={290} y={22} textAnchor="middle" fill="var(--danger)" fontSize={13} fontFamily={MONO}>
                retry ×1000
              </text>
              {[0, 0.4, 0.8].map((b) => (
                <Dot key={b} path={RETRY} color="#ff6b6b" dur={1.2} begin={b} />
              ))}
              <text x={280} y={170} textAnchor="middle" fill="#9296a8" fontSize={13}>
                Healthy messages wait behind the retry storm.
              </text>
              <text x={280} y={192} textAnchor="middle" fill="#9296a8" fontSize={13}>
                The monitors that should alert could never fire.
              </text>
            </motion.g>
          ) : (
            <motion.g key="a" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <text x={290} y={22} textAnchor="middle" fill="var(--accent2)" fontSize={13} fontFamily={MONO}>
                retry cap 5
              </text>
              {/* size guard sits on the rail between queue and Lambda */}
              <rect x={262} y={80} width={56} height={24} rx={6} fill="#0d0f14" stroke="var(--accent3)" strokeWidth={1.3} />
              <text x={290} y={96} textAnchor="middle" fill="var(--accent3)" fontSize={10} fontFamily={MONO}>
                guard
              </text>
              <path d="M290,104 C290,170 310,188 326,188" fill="none" stroke="var(--accent3)" strokeWidth={1.5} strokeDasharray="4 4" style={{ animation: "dash 1s linear infinite" }} />
              <Node x={326} y={165} label="DLQ" sub="alert after 5" tone="good" />
              <text x={424} y={192} fill="var(--accent3)" fontSize={13} fontFamily={MONO}>
                alert
              </text>
              {[0, 0.7, 1.4].map((b) => (
                <Dot key={b} path={HEALTHY} color="#2dd4bf" dur={2.1} begin={b} />
              ))}
              <Dot path={BAD_DIVERT} color="#ff6b6b" dur={2.6} begin={0.3} />
            </motion.g>
          )}
        </AnimatePresence>
      </svg>
    </div>
  );
}
