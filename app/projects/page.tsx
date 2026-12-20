import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { LongSketchArrow } from "@/components/illustrations/DecorativeDoodles";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore software engineering case studies by Prashik across AI/ML & GIS, Java Full Stack FinTech, and web development.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="bg-cream pb-20 pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ButtonLink href="/" variant="secondary" size="sm">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </ButtonLink>

        <header className="teal-surface mt-8 rounded-[2rem] border-2 border-ink bg-teal-grid px-6 py-10 text-cream shadow-[10px_10px_0px_#172B32] sm:px-10 sm:py-12">
          <span className="inline-flex items-center rounded-full border border-cream/35 bg-cream/10 px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.18em] text-yellow">
            Case Studies
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Projects &amp; Experiments.
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-cream/85">
            Practical applications exploring computer vision with GIS, full-stack Java/Spring Boot architectures, and web application development.
          </p>
          <div className="mt-6 max-w-md">
            <LongSketchArrow color="#F7F3E9" />
          </div>
        </header>

        <div className="mt-14 space-y-12">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <ProjectCard project={project} reverse={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
