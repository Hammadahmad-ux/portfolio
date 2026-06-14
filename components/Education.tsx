"use client";

import { motion } from "framer-motion";
import { certifications, education, languages } from "@/lib/data";

export function Education() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-8 overflow-hidden rounded-3xl border border-line bg-card p-8 md:p-10"
    >
      <div
        aria-hidden
        className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(200,241,78,0.10),transparent_65%)]"
      />
      <div className="flex flex-wrap items-center gap-3">
        <span className="eyebrow">Education</span>
        <span className="h-px w-8 bg-line" />
        <span className="font-mono text-xs text-faint">{education.period}</span>
      </div>

      <div className="relative mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
            {education.degree}
          </h3>
          <p className="mt-2 text-muted">
            {education.school}{" "}
            <span className="text-faint">/ {education.campus}</span>
          </p>
          <p className="mt-1 font-mono text-sm text-faint">{education.detail}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {education.coursework.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-2xl border border-line bg-bg/60 p-4">
            <div className="font-display text-3xl font-bold tracking-tightest text-accent md:text-4xl">
              {education.cgpa}
            </div>
            <div className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              CGPA / {education.rank}
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-bg/60 p-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">
              Languages
            </p>
            <p className="mt-2 text-sm font-medium text-ink">{languages.join(", ")}</p>
          </div>
        </div>
      </div>

      <div className="relative mt-8 border-t border-line pt-6">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">
          Certifications
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {certifications.map((cert) => (
            <div
              key={cert}
              className="rounded-2xl border border-line bg-bg/55 px-4 py-3 text-sm font-medium text-ink"
            >
              {cert}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
