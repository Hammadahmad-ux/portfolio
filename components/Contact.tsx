"use client";

import { motion } from "framer-motion";
import { profile, socials } from "@/lib/data";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { SocialIcon } from "./icons";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_50%_70%_at_50%_0%,rgba(200,241,78,0.07),transparent_70%)]"
      />
      <div className="shell">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <span className="eyebrow">Contact</span>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-5 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-ink sm:text-6xl md:text-7xl">
                Let&apos;s build
                <br />
                <span className="ink-stroke">something useful.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted md:text-lg">
                Available for software engineering internships, full-stack
                collaborations, and product-focused development work.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-col gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3 text-lg text-ink transition-colors hover:text-accent"
                >
                  <SocialIcon kind="email" className="h-5 w-5 text-muted transition-colors group-hover:text-accent" />
                  {profile.email}
                </a>
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="group flex items-center gap-3 text-lg text-ink transition-colors hover:text-accent"
                >
                  <SocialIcon kind="phone" className="h-5 w-5 text-muted transition-colors group-hover:text-accent" />
                  {profile.phoneDisplay}
                </a>
                <div className="flex items-center gap-3 text-lg text-ink">
                  <SocialIcon kind="location" className="h-5 w-5 text-muted" />
                  {profile.location}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.kind}
                    href={s.href}
                    target={s.kind === "github" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                  >
                    <SocialIcon kind={s.kind} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-4xl border border-line bg-card/70 p-6 backdrop-blur-sm sm:p-8 md:p-10"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
