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
          title="Full-stack delivery for real clients, end to end."
          description="Building web apps, mobile apps, and AI-powered automation systems for small and mid-sized businesses, from requirements through deployment and support."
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
