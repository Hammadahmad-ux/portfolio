"use client";

import { navLinks, profile, socials } from "@/lib/data";
import { ArrowUpRight, SocialIcon } from "./icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="shell pt-16">
        <div className="flex flex-col items-start justify-between gap-12 md:flex-row">
          <div className="max-w-sm">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card font-display text-sm font-bold text-ink">
                HA
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-ink">
                {profile.name}
              </span>
            </a>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted">
              {profile.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.kind}
                  href={s.href}
                  target={s.kind === "github" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                >
                  <SocialIcon kind={s.kind} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
                Navigate
              </h4>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
                Reach me
              </h4>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profile.phoneHref}`}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {profile.phoneDisplay}
                  </a>
                </li>
                <li className="text-sm text-muted">{profile.location}</li>
                <li>
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm text-accent"
                  >
                    Download CV
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pointer-events-none mt-14 select-none overflow-hidden">
          <div className="font-display text-[clamp(3.5rem,17vw,15rem)] font-extrabold leading-none tracking-tightest text-white/[0.04]">
            HAMMAD AHMAD
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-7 sm:flex-row">
          <p className="font-mono text-xs text-faint">
            (c) {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-faint">
            Built with Next.js / Tailwind / Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
