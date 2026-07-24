"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, profile } from "@/lib/data";
import { useActiveSection } from "@/lib/useActiveSection";
import { ArrowUpRight, CloseIcon, MenuIcon } from "./icons";

const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex h-[68px] max-w-shell items-center justify-between px-4 transition-all duration-500 md:px-6 ${
          scrolled ? "pt-3" : "pt-5"
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card font-display text-sm font-bold text-ink transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
            HA
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight text-ink sm:block">
            {profile.name}
          </span>
        </a>

        {/* Desktop nav pill */}
        <nav
          className={`pointer-events-auto hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-all duration-500 md:flex ${
            scrolled
              ? "border-line bg-surface/80 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
              : "border-transparent bg-transparent"
          }`}
        >
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-1.5 text-sm transition-colors duration-300 ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Resume + mobile trigger */}
        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.03] sm:flex"
          >
            Download CV
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-white/20 md:hidden"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-0 z-40 bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <nav className="flex h-full flex-col justify-center gap-2 px-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                  className="font-display text-3xl font-bold tracking-tightest text-ink sm:text-4xl"
                >
                  <span className="mr-3 font-mono text-sm text-faint">
                    0{i + 1}
                  </span>
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + navLinks.length * 0.06 }}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-black"
              >
                Download CV
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
