"use client";

import { motion, type Variants } from "framer-motion";
import { profile, socials } from "@/lib/data";
import { ArrowDown, ArrowUpRight, SocialIcon } from "./icons";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const skillGroups = [
  { label: "Core", heading: "Core Stack", skills: ["Next.js", "React.js", "Node.js"] },
  { label: "Mobile", heading: "Mobile", skills: ["Flutter", "React Native"] },
  { label: "AI", heading: "AI & Automation", skills: ["n8n", "Claude API", "Gemini API"] },
  { label: "Backend", heading: "Backend", skills: ["Firebase", "Supabase"] },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-dvh overflow-hidden pt-36 md:pt-44"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-texture absolute inset-0 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_28%,transparent_78%)]" />
        <motion.div
          animate={{ x: [0, 36, 0], y: [0, 18, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-[-12%] h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,241,78,0.12),transparent_64%)] blur-[18px]"
        />
        <motion.div
          animate={{ x: [0, -28, 0], y: [0, 26, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[-10%] top-[20%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(70,144,255,0.09),transparent_66%)] blur-[10px]"
        />
      </div>

      <div className="shell">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.42fr_0.92fr]"
        >
          <div>
            <motion.div
              variants={rise}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-white/[0.025] px-3 py-1.5 sm:gap-2.5 sm:px-3.5"
            >
              <span className="relative flex h-2 w-2 flex-none">
                <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-accent" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] leading-tight tracking-wide text-muted sm:text-xs">
                Open for freelance & client projects
              </span>
            </motion.div>

            <motion.p
              variants={rise}
              className="mt-7 font-mono text-xs uppercase tracking-[0.24em] text-accent"
            >
              {profile.title}
            </motion.p>

            <motion.h1
              variants={rise}
              className="mt-4 max-w-5xl font-display text-4xl font-bold leading-[1] tracking-tightest text-ink sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              variants={rise}
              className="mt-7 max-w-4xl text-balance font-display text-lg font-medium leading-snug tracking-normal text-muted sm:text-xl md:text-2xl"
            >
              Building web apps, mobile apps, and AI-powered automation systems that turn ideas into working products.
            </motion.p>

            <motion.div
              variants={rise}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.03] sm:w-auto"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.03] sm:w-auto"
              >
                Contact Me
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-accent/35 bg-accent-dim px-5 py-3 text-sm font-semibold text-accent transition-colors duration-300 hover:border-accent/70 hover:bg-accent/20 sm:w-auto"
              >
                Download CV
              </a>
            </motion.div>

            <motion.div variants={rise} className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              {socials.map((s) => (
                <a
                  key={s.kind}
                  href={s.href}
                  target={s.kind === "github" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={`${s.label}: ${s.value}`}
                  className="group grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                >
                  <SocialIcon kind={s.kind} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            variants={rise}
            className="relative mx-auto w-full max-w-[380px] lg:mx-0 lg:ml-auto"
          >
            <div className="relative overflow-hidden rounded-4xl border border-line bg-card/80 p-5 shadow-[0_40px_120px_-70px_rgba(200,241,78,0.65)] backdrop-blur-sm">
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
                className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-dashed border-white/10"
              />
              <div className="relative rounded-3xl border border-line bg-bg/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
                      Developer profile
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-bold tracking-tightest text-ink">
                      Hammad Ahmad
                    </h2>
                  </div>
                  <div className="grid h-14 w-14 place-items-center rounded-2xl border border-accent/35 bg-accent-dim font-display text-xl font-bold text-accent">
                    HA
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {skillGroups.map((group, groupIndex) => (
                    <div key={group.label}>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                          {group.heading}
                        </span>
                        <span className="h-px flex-1 bg-line" />
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {group.skills.map((skill, index) => (
                          <motion.div
                            key={skill}
                            initial={{ opacity: 0, x: 18 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: 0.45 + (groupIndex * 3 + index) * 0.06,
                              duration: 0.5,
                              ease: EASE,
                            }}
                            className="relative rounded-xl border border-line bg-white/[0.025] px-3 py-2"
                          >
                            <span className="absolute right-2 top-1.5 font-mono text-[9px] uppercase tracking-wide text-faint">
                              {group.label}
                            </span>
                            <span className="block pr-6 text-[13px] font-medium leading-tight text-ink">
                              {skill}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-line bg-surface/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                    Focus
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Full-stack web & mobile products, AI voice agents, and workflow
                    automation — built for real client delivery, not demos.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="relative mt-16 overflow-hidden md:mt-24">
          <motion.h2
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
            className="select-none whitespace-nowrap text-center font-display text-[clamp(3rem,13vw,11.5rem)] font-extrabold leading-none tracking-tightest"
          >
            <span className="ink-gradient">FULL STACK</span>
          </motion.h2>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex items-center justify-center gap-2 pb-10 pt-2 text-faint"
        >
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
          <span className="font-mono text-xs tracking-wide">Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
}
