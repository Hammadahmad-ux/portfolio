"use client";

import { motion } from "framer-motion";
import type { Experience } from "@/lib/data";

export function ExperienceItem({
  item,
  index,
}: {
  item: Experience;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.08,
      }}
      className="relative grid grid-cols-1 gap-6 border-t border-line py-10 md:grid-cols-[260px_1fr] md:gap-12"
    >
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          {item.period}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip">{item.type}</span>
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
          {item.role}
          <span className="text-muted"> / {item.company}</span>
        </h3>
        <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">
          {item.description}
        </p>
        <ul className="mt-5 space-y-3">
          {item.bullets.map((b) => (
            <li key={b} className="flex gap-3 text-pretty leading-relaxed text-muted">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent/70" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
