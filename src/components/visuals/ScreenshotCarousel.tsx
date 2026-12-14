"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { screens } from "@/lib/screens";

export function ScreenshotCarousel() {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const n = screens.length;

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowRight") setI((x) => (x + 1) % n);
      if (e.key === "ArrowLeft") setI((x) => (x - 1 + n) % n);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [zoom, n]);

  if (n === 0) return null;

  const go = (d: number) => setI((x) => (x + d + n) % n);
  const s = screens[i];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Screens from the claims and finance platform"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="rounded-2xl border border-line bg-[#0b0d12] p-3 outline-none focus-visible:border-accent/60 sm:p-4"
    >
      <div className="flex items-center gap-2 px-1 pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 rounded-md bg-white/5 px-3 py-0.5 font-mono text-[11px] text-muted">claims-platform</span>
      </div>

      <div className="group relative aspect-[1458/794] overflow-hidden rounded-lg border border-line bg-black">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.src}
            className="absolute inset-0 cursor-zoom-in"
            onTap={() => setZoom(true)}
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              draggable={false}
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>

        {(["prev", "next"] as const).map((dir) => (
          <button
            key={dir}
            onClick={() => go(dir === "next" ? 1 : -1)}
            aria-label={dir === "next" ? "Next screen" : "Previous screen"}
            className={`absolute top-1/2 -translate-y-1/2 rounded-full border border-line bg-background/80 p-2 text-foreground opacity-0 backdrop-blur transition-opacity hover:border-accent/60 focus-visible:opacity-100 group-hover:opacity-100 ${
              dir === "next" ? "right-3" : "left-3"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={dir === "next" ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"} />
            </svg>
          </button>
        ))}
      </div>

      <p className="mt-3 px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70">
        Anonymised screens · names and figures changed
      </p>

      <div className="mt-3 flex items-center justify-between gap-4 px-1">
        <p className="min-h-5 text-sm text-muted" aria-live="polite">
          <span className="font-medium text-foreground">{s.caption}</span>
        </p>
        <div className="flex shrink-0 items-center gap-1.5">
          {screens.map((x, idx) => (
            <button
              key={x.src}
              onClick={() => setI(idx)}
              aria-label={`Show screen ${idx + 1}`}
              aria-current={idx === i}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-6 bg-accent" : "w-1.5 bg-white/20 hover:bg-white/40"}`}
            />
          ))}
        </div>
      </div>
    
      <AnimatePresence>
        {zoom && (
          <motion.div
            key="zoom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={s.alt}
            onClick={() => setZoom(false)}
            className="fixed inset-0 z-[70] flex cursor-zoom-out flex-col items-center justify-center bg-background/90 p-4 backdrop-blur-md sm:p-10"
          >
            <button
              onClick={() => setZoom(false)}
              aria-label="Close"
              className="absolute right-5 top-5 rounded-full border border-line bg-background/80 px-4 py-2 text-sm text-foreground hover:border-accent/60"
            >
              Close
            </button>
            <Image
              src={s.src}
              alt={s.alt}
              width={1458}
              height={794}
              unoptimized
              className="max-h-[82vh] w-auto max-w-full rounded-xl border border-line object-contain shadow-2xl"
            />
            <p className="mt-4 text-sm text-muted">{s.caption}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
