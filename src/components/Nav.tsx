"use client";
import { motion, useScroll, useSpring } from "motion/react";

const links = [
  ["Experience", "#experience"],
  ["Work", "#work"],
  ["Stack", "#stack"],
  ["Projects", "#projects"],
  ["Freelance", "#freelance"],
];

export function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full border border-line bg-background/70 px-5 py-2.5 backdrop-blur-xl">
        <a href="#top" className="text-sm font-medium tracking-tight">
          Farrukh Rasool
        </a>
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="transition-colors hover:text-foreground">
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-background transition-transform hover:scale-[1.04]"
        >
          Hire me
        </a>
      </div>
      <motion.div
        style={{ scaleX }}
        className="mx-auto mt-2 h-px max-w-6xl origin-left bg-gradient-to-r from-accent to-accent2"
      />
    </header>
  );
}
