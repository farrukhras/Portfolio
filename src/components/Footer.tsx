import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <p>© 2026 {site.name}. Built with Next.js, Tailwind and Motion.</p>
        <p className="font-mono text-xs">{site.location}</p>
      </div>
    </footer>
  );
}
