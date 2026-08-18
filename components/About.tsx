"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { Reveal } from "./Reveal";
import { ArrowUpRight } from "./icons";

const focusAreas = [
  "Full-stack web & mobile product development",
  "AI voice agents & workflow automation (n8n, Claude/Gemini APIs)",
  "Cross-platform apps with React Native & Flutter",
  "REST APIs, cloud deployment & scalable backend architecture",
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[360px] bg-[radial-gradient(ellipse_55%_70%_at_18%_0%,rgba(200,241,78,0.08),transparent_68%)]"
      />
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <Reveal>
              <div className="relative mx-auto mb-8 h-[380px] w-full max-w-[500px] sm:h-[460px] lg:mb-10 lg:h-[500px] xl:h-[540px]">
                <div
                  aria-hidden
                  className="absolute inset-x-[8%] bottom-[5%] top-[12%] rounded-full bg-[radial-gradient(circle_at_50%_55%,rgba(200,241,78,0.13),rgba(200,241,78,0.025)_52%,transparent_72%)] blur-2xl"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-[13%] bottom-3 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
                />
                <Image
                  src="/portfolio-images/profile.png"
                  alt="Portrait of Hammad Ahmad"
                  fill
                  sizes="(min-width: 1280px) 500px, (min-width: 1024px) 44vw, (min-width: 640px) 500px, 92vw"
                  className="relative z-10 object-contain object-bottom drop-shadow-[0_28px_45px_rgba(0,0,0,0.45)]"
                />
              </div>
            </Reveal>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="eyebrow">About</span>
                <span className="h-px w-8 bg-line" />
                <span className="eyebrow !text-faint">CV aligned</span>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-ink sm:text-5xl md:text-[3.4rem]">
                A full-stack builder focused on shipping working products.
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="rounded-4xl border border-line bg-card/75 p-6 shadow-[0_24px_90px_-60px_rgba(200,241,78,0.55)] backdrop-blur-sm md:p-8">
              <div className="space-y-4 text-pretty text-base leading-relaxed text-muted md:text-lg">
                {profile.about.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {focusAreas.map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{
                      duration: 0.5,
                      delay: 0.08 + index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-bg/55 px-4 py-3 transition-colors duration-300 hover:border-accent/40 hover:bg-white/[0.035]"
                  >
                    <span className="text-sm font-medium text-ink">{area}</span>
                    <ArrowUpRight className="h-4 w-4 flex-none text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
