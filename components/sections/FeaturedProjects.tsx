import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { LongSketchArrow, SketchUnderline } from "@/components/illustrations/DecorativeDoodles";

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-cream px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Bold Editorial Transition Banner echoing reference slide 4 */}
        <Reveal className="teal-surface relative mb-14 overflow-hidden rounded-[2rem] border-2 border-ink bg-teal-grid px-6 py-10 text-cream shadow-[10px_10px_0px_#172B32] sm:px-10 sm:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-cream/40 bg-cream/10 px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.18em] text-yellow">
                Featured Projects
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-cream sm:text-5xl leading-[1.06]">
                Let&apos;s explore what I&apos;ve{" "}
                <span className="relative inline-block text-yellow">
                  built.
                  <SketchUnderline color="#F4CB62" className="absolute -bottom-1 left-0 right-0" />
                </span>
              </h2>
              <p className="mt-3 text-base sm:text-lg text-cream/85">
                A collection of ideas, experiments and real-world applications.
              </p>
            </div>

            <div className="shrink-0">
              <ButtonLink href="/projects" variant="cream" size="md">
                All Projects
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <div className="mt-8 max-w-xl">
            <LongSketchArrow color="#F7F3E9" />
          </div>
        </Reveal>

        {/* Alternating Showcase Cards */}
        <div className="space-y-12 sm:space-y-14">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <ProjectCard project={project} reverse={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
