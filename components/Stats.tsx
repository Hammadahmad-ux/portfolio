"use client";

import { stats } from "@/lib/data";
import { AnimatedCounter } from "./AnimatedCounter";
import { Stagger, StaggerItem } from "./Reveal";

export function Stats() {
  return (
    <section className="relative border-y border-line bg-surface/40">
      <div className="shell">
        <Stagger className="grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat, i) => (
            <StaggerItem key={i}>
              <div className="flex flex-col gap-1 px-2 py-8 sm:px-8 sm:py-12">
                <div className="font-display text-[2.1rem] font-bold leading-none tracking-tightest text-ink sm:text-[2.6rem]">
                  {stat.kind === "count" ? (
                    <AnimatedCounter to={stat.to} suffix={stat.suffix} />
                  ) : (
                    <span>{stat.big}</span>
                  )}
                </div>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  {stat.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
