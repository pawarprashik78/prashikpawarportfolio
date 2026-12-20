import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Target,
  AlertTriangle,
  Sparkles,
  ImageIcon,
} from "lucide-react";
import { GithubIcon } from "@/components/illustrations/BrandIcons";
import { getProjectBySlug, projects } from "@/data/projects";
import { ButtonLink } from "@/components/ui/Button";
import { TechBadge } from "@/components/ui/TechBadge";
import { ProjectPreview } from "@/components/illustrations/ProjectPreview";
import { Reveal } from "@/components/ui/Reveal";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.tagline,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length]!;

  return (
    <article className="bg-cream pb-20 pt-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <ButtonLink href="/projects" variant="secondary" size="sm">
          <ArrowLeft className="h-4 w-4" />
          All Projects
        </ButtonLink>

        {/* Case Study Header */}
        <header className="teal-surface mt-8 rounded-[2rem] border-2 border-ink bg-teal-grid p-6 text-cream shadow-[10px_10px_0px_#172B32] sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-yellow">
              Project {project.number}
            </span>
            <span className="rounded-full border border-cream/35 bg-cream/10 px-3 py-1 font-display text-xs font-bold">
              {project.category}
            </span>
            <span className="rounded-full border border-cream/25 bg-ink/30 px-3 py-1 font-display text-xs font-semibold text-cream/85">
              {project.status} · {project.yearPlaceholder}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl leading-[1.08]">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-cream/90">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-full border border-cream/35 bg-ink/25 px-3 py-1 font-display text-xs font-semibold text-cream"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonLink href={project.githubUrl} external variant="yellow" size="sm">
              <GithubIcon className="h-4 w-4" />
              {project.githubIsPlaceholder ? "GitHub Repository (Placeholder)" : "GitHub Repository"}
            </ButtonLink>
            {project.liveDemoUrl && (
              <ButtonLink href={project.liveDemoUrl} external variant="cream" size="sm">
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </ButtonLink>
            )}
          </div>
        </header>

        {/* Visual Preview & Metrics */}
        <Reveal className="mt-10">
          <div className="rounded-[2rem] border-2 border-ink bg-white p-4 shadow-[8px_8px_0px_#172B32] sm:p-6">
            <ProjectPreview variant={project.previewVariant} />
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border-2 border-ink/15 bg-cream px-4 py-3 text-center"
                >
                  <p className="font-display text-xl font-extrabold text-teal-deep">
                    {metric.value}
                  </p>
                  <p className="text-xs font-semibold text-muted">{metric.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-ink/30 bg-cream/60 px-3.5 py-2.5 text-xs text-muted">
              <ImageIcon className="h-4 w-4 shrink-0 text-teal-deep" />
              <span>{project.screenshotsNote}</span>
            </p>
          </div>
        </Reveal>

        {/* Overview & Problem Statement */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Reveal>
            <section className="h-full rounded-[1.75rem] border-2 border-ink bg-white p-6 shadow-[6px_6px_0px_#0789A5]">
              <h2 className="font-display text-2xl font-bold text-ink">Overview</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                {project.overview}
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.08}>
            <section className="h-full rounded-[1.75rem] border-2 border-ink bg-yellow/30 p-6 shadow-[6px_6px_0px_#172B32]">
              <h2 className="font-display text-2xl font-bold text-ink">Problem Statement</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink/85">
                {project.problemStatement}
              </p>
            </section>
          </Reveal>
        </div>

        {/* Objectives & Features */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <Reveal>
            <section className="h-full rounded-[1.75rem] border-2 border-ink bg-white p-6">
              <div className="flex items-center gap-2.5 text-teal-deep">
                <Target className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-ink">Objectives</h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {project.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.08}>
            <section className="h-full rounded-[1.75rem] border-2 border-ink bg-white p-6">
              <div className="flex items-center gap-2.5 text-teal-deep">
                <Sparkles className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-ink">Key Features</h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        {/* Architecture Flow */}
        <Reveal className="mt-10">
          <section className="rounded-[2rem] border-2 border-ink bg-ink p-6 text-cream shadow-[8px_8px_0px_#0789A5] sm:p-8">
            <div className="flex items-center gap-2.5 text-yellow">
              <Layers className="h-5 w-5" />
              <h2 className="font-display text-2xl font-bold text-cream">System Architecture</h2>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.architecture.map((node, index) => (
                <div
                  key={node.label}
                  className="relative rounded-2xl border border-cream/25 bg-cream/10 p-4"
                >
                  <span className="font-display text-xs font-bold uppercase tracking-widest text-yellow">
                    Layer 0{index + 1}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-cream">
                    {node.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-cream/80">{node.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Development Process, Challenges, Results */}
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <Reveal>
            <section className="h-full rounded-[1.75rem] border-2 border-ink bg-white p-6">
              <h2 className="font-display text-xl font-bold text-ink">Development Process</h2>
              <ol className="mt-4 space-y-3">
                {project.developmentProcess.map((step, idx) => (
                  <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="font-display font-extrabold text-teal">
                      {idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          <Reveal delay={0.08}>
            <section className="h-full rounded-[1.75rem] border-2 border-ink bg-white p-6">
              <div className="flex items-center gap-2 text-teal-deep">
                <AlertTriangle className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-ink">Challenges</h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {project.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.14}>
            <section className="h-full rounded-[1.75rem] border-2 border-ink bg-teal/10 p-6">
              <h2 className="font-display text-xl font-bold text-ink">Results &amp; Outcome</h2>
              <ul className="mt-4 space-y-2.5">
                {project.results.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium leading-relaxed text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <TechBadge key={tech} label={tech} tone="light" />
                ))}
              </div>
            </section>
          </Reveal>
        </div>

        {/* Next Project Navigation */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-[1.75rem] border-2 border-ink bg-white p-6 shadow-[6px_6px_0px_#172B32] sm:flex-row sm:items-center">
          <div>
            <p className="font-hand text-2xl font-bold text-teal">Next case study</p>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="font-display text-xl font-bold text-ink transition-colors hover:text-teal"
            >
              {nextProject.number}. {nextProject.title}
            </Link>
          </div>
          <ButtonLink href={`/projects/${nextProject.slug}`} variant="primary" size="sm">
            Explore Next
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
