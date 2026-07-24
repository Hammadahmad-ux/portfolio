import { skillCategories } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { Stagger, StaggerItem } from "./Reveal";
import { ToolCard } from "./ToolCard";

export function Tools() {
  const allSkills = skillCategories.flatMap((category) => category.skills);
  const marquee = [...allSkills, ...allSkills];

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title="A practical stack for full-stack product work."
          description="Technologies from Hammad's CV, organized by where they fit in real software delivery: interfaces, APIs, realtime systems, databases, and team practices."
        />
      </div>

      <div className="relative mt-12 overflow-hidden border-y border-line bg-surface/40 py-5 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-3 pr-3">
          {marquee.map((tool, i) => (
            <span
              key={`${tool}-${i}`}
              className="whitespace-nowrap rounded-full border border-line bg-card px-5 py-2 font-mono text-sm text-muted"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      <div className="shell">
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Stagger
              key={category.title}
              className={`rounded-3xl border border-line bg-card p-5 md:p-6 ${
                index === 4 ? "md:col-span-2" : ""
              }`}
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                  {category.title}
                </h3>
                <span className="font-mono text-xs text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {category.skills.map((skill) => (
                  <StaggerItem key={skill}>
                    <ToolCard name={skill} />
                  </StaggerItem>
                ))}
              </div>
            </Stagger>
          ))}
        </div>
      </div>
    </section>
  );
}
