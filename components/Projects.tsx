import { automationProjects, clientProjects, projects } from "@/lib/data";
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
          description="Client work delivered end-to-end for real businesses, alongside academic and personal projects covering AI-powered apps, real-time systems, and e-commerce development."
        />

        <div className="mt-14">
          <p className="eyebrow !text-faint">Client / Freelance Work</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {clientProjects.map((project, i) => (
              <div key={project.title} className={i === 0 ? "sm:col-span-2" : ""}>
                <ProjectCard project={project} index={i} featured={i === 0} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <p className="eyebrow !text-faint">AI Automation & Workflows</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {automationProjects.map((project, i) => (
              <div key={project.title}>
                <ProjectCard project={project} index={i} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <p className="eyebrow !text-faint">Academic / Personal Projects</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {projects.map((project, i) => (
              <div key={project.title}>
                <ProjectCard project={project} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
