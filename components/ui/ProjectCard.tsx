"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/illustrations/BrandIcons";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { TechBadge } from "@/components/ui/TechBadge";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectPreview } from "@/components/illustrations/ProjectPreview";

interface ProjectCardProps {
  project: Project;
  reverse?: boolean;
}

export function ProjectCard({ project, reverse = false }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const accentBarClass =
    project.accentTheme === "yellow"
      ? "bg-yellow"
      : project.accentTheme === "ink"
        ? "bg-ink"
        : "bg-teal";

  return (
    <article
      className={cn(
        "group relative grid items-center gap-8 rounded-[2rem] border-2 border-ink bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10",
        "shadow-[8px_8px_0px_#172B32] transition-transform duration-300 hover:-translate-y-1"
      )}
    >
      {/* Top corner accent bar */}
      <div
        className={cn(
          "absolute -top-3 left-8 h-6 w-20 rounded-full border-2 border-ink",
          accentBarClass
        )}
        aria-hidden="true"
      />

      {/* Preview Column */}
      <div className={cn("lg:col-span-6", reverse && "lg:order-2")}>
        <Link
          href={`/projects/${project.slug}`}
          className="block overflow-hidden rounded-2xl focus-visible:outline-teal"
          aria-label={`View case study for ${project.title}`}
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectPreview variant={project.previewVariant} />
          </motion.div>
        </Link>

        {/* Key metrics strip */}
        <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-ink/15 bg-cream px-3 py-2 text-center"
            >
              <p className="font-display text-xs sm:text-sm font-bold text-ink truncate">
                {metric.value}
              </p>
              <p className="text-[10px] sm:text-[11px] font-medium text-muted truncate">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Content Column */}
      <div className={cn("lg:col-span-6 flex flex-col justify-center", reverse && "lg:order-1")}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-4xl font-extrabold text-teal/25 leading-none select-none">
            {project.number}
          </span>
          <span className="inline-flex items-center rounded-full border border-teal/30 bg-teal/10 px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-teal-deep">
            {project.category}
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl leading-[1.15]">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-teal"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-3 text-base leading-relaxed text-muted">
          {project.shortDescription}
        </p>

        {/* Highlight callout for GIS accuracy */}
        {project.slug === "gis-tree-age-estimation" && (
          <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl border-2 border-ink bg-yellow/55 px-3.5 py-2 text-sm font-semibold text-ink">
            <span className="font-hand text-xl font-bold leading-none text-teal-deep">Key result:</span>
            <span>EfficientNet-B0 achieving 90.94% accuracy</span>
          </div>
        )}

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechBadge key={tech} label={tech} tone="light" />
          ))}
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <ButtonLink href={`/projects/${project.slug}`} variant="primary" size="sm">
            View Case Study
            <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>

          <ButtonLink
            href={project.githubUrl}
            external
            variant="secondary"
            size="sm"
            aria-label={`${project.title} GitHub repository${project.githubIsPlaceholder ? " (placeholder link)" : ""}`}
          >
            <GithubIcon className="h-4 w-4" />
            {project.githubIsPlaceholder ? "GitHub (Placeholder)" : "GitHub"}
          </ButtonLink>

          {project.liveDemoUrl && (
            <ButtonLink href={project.liveDemoUrl} external variant="yellow" size="sm">
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </ButtonLink>
          )}
        </div>
      </div>
    </article>
  );
}
