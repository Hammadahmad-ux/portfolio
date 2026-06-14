import { projects } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="01"
          eyebrow="Selected Work"
          title="Products, pipelines, and platforms built across the stack."
          description="A focused set of full-stack projects covering AI-powered mobile apps, real-time esports systems, and Django e-commerce development."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {projects.map((project, i) => (
            <div key={project.title} className={i === 0 ? "lg:col-span-2" : ""}>
              <ProjectCard project={project} index={i} featured={i === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
