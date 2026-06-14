import { experience } from "@/lib/data";
import { Education } from "./Education";
import { ExperienceItem } from "./ExperienceItem";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Academic engineering work with real product constraints."
          description="Full-stack web and mobile development across sprint-based academic projects, with backend ownership, code reviews, and pair debugging."
        />

        <div className="mt-14">
          {experience.map((item, i) => (
            <ExperienceItem key={item.company} item={item} index={i} />
          ))}
          <div className="border-t border-line" />

          <Education />
        </div>
      </div>
    </section>
  );
}
