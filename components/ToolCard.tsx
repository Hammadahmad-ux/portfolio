"use client";

import { motion } from "framer-motion";

/** Derive a short monogram for the tool's badge. */
function monogram(name: string) {
  const cleaned = name.replace(/[^A-Za-z0-9 ]/g, "");
  const parts = cleaned.split(" ").filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return cleaned.slice(0, 2).toUpperCase();
}

export function ToolCard({ name }: { name: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18, scale: 0.98 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }}
      className="group flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.03]"
    >
      <span className="grid h-10 w-10 flex-none place-items-center rounded-xl border border-line bg-bg font-mono text-xs font-semibold text-muted transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent">
        {monogram(name)}
      </span>
      <span className="text-sm font-medium text-ink">{name}</span>
    </motion.div>
  );
}
