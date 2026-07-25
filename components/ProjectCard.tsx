"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { MouseEvent } from "react";
import type { Project } from "@/lib/data";
import { ArrowUpRight } from "./icons";

type Props = {
  project: Project;
  index: number;
  featured?: boolean;
};

export function ProjectCard({ project, index, featured = false }: Props) {
  // Move the hover spotlight to follow the cursor.
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const content = (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx,50%) var(--my,0%), rgba(200,241,78,0.08), transparent 60%)",
        }}
      />

      {project.image && (
        <div className="relative -mx-6 -mt-6 mb-2 overflow-hidden rounded-t-3xl border-b border-line md:-mx-7 md:-mt-7 lg:-mx-9 lg:-mt-9">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            width={1600}
            height={900}
            className="aspect-video w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="rounded-full border border-accent/25 bg-accent-dim px-2.5 py-1 font-mono text-[11px] text-accent">
            {project.year}
          </span>
        </div>
        <span className="grid h-11 w-11 flex-none place-items-center rounded-full border border-line text-muted transition-all duration-500 group-hover:border-accent/50 group-hover:bg-accent group-hover:text-black">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <h3
        className={`relative mt-6 font-display font-bold tracking-tight text-ink ${
          featured ? "text-2xl sm:text-3xl md:text-4xl" : "text-xl sm:text-2xl"
        }`}
      >
        {project.title}
      </h3>

      <p
        className={`relative mt-3 max-w-xl text-pretty leading-relaxed text-muted ${
          featured ? "text-base md:text-lg" : "text-[15px]"
        }`}
      >
        {project.description}
      </p>

      <ul className={`relative mt-6 grid gap-2 ${featured ? "sm:grid-cols-2" : ""}`}>
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent/75" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      {project.storeLinks && (
        <div className="relative mt-6 flex flex-wrap gap-3">
          {project.storeLinks.map((store) => (
            <a
              key={store.label}
              href={store.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group/store inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-accent/50 hover:bg-accent-dim hover:text-accent"
            >
              {store.label}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/store:translate-x-0.5 group-hover/store:-translate-y-0.5" />
            </a>
          ))}
        </div>
      )}

      <div className="relative mt-auto flex flex-wrap gap-2 pt-6">
        {project.stack.map((tech) => (
          <span key={tech} className="chip group-hover:border-white/15">
            {tech}
          </span>
        ))}
      </div>
    </>
  );

  const className = `group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-6 text-left transition-colors duration-500 hover:border-white/20 focus:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/35 md:p-7 ${
    featured ? "lg:p-9" : ""
  }`;

  if (project.href) {
    return (
      <motion.a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} on GitHub`}
        onMouseMove={onMove}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.article
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {content}
    </motion.article>
  );
}
