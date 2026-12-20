"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { SkillCluster as SkillClusterType, SkillItem } from "@/types";
import { TechnologyItem } from "@/components/skills/TechnologyItem";
import { TechnologyConnections } from "@/components/skills/TechnologyConnections";
import { SkillAnnotation } from "@/components/skills/SkillAnnotation";
import { cn } from "@/lib/utils";

interface SkillClusterProps {
  cluster: SkillClusterType;
  className?: string;
}

function bySubgroup(skills: SkillItem[], subgroup: string): SkillItem[] {
  return skills.filter((s) => s.subgroup === subgroup);
}

/**
 * Renders one editorial cluster with its own distinct open typographic composition.
 * Zero individual technology boxes or rounded badge cards.
 */
export function SkillCluster({ cluster, className }: SkillClusterProps) {
  const prefersReducedMotion = useReducedMotion();

  const renderComposition = () => {
    switch (cluster.layoutVariant) {
      case "frontend-editorial": {
        const primary = bySubgroup(cluster.skills, "primary");
        const foundations = bySubgroup(cluster.skills, "foundations");
        return (
          <div className="mt-8 flex flex-1 flex-col gap-7">
            {/* Hero Typographic Ecosystem Row: React -> Next.js -> TypeScript on one clean line */}
            <div>
              <p className="mb-4 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-teal-deep/80">
                Primary UI Stack
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-4">
                {primary.map((skill, idx) => (
                  <div key={skill.id} className="inline-flex items-center gap-2.5 sm:gap-3">
                    <TechnologyItem
                      skill={skill}
                      size="hero"
                      index={idx}
                      tooltipAlign={idx === 0 ? "left" : idx === primary.length - 1 ? "right" : "center"}
                    />
                    {idx < primary.length - 1 && (
                      <TechnologyConnections inline tone="teal" className="hidden sm:block w-5" />
                    )}
                  </div>
                ))}
              </div>
              <TechnologyConnections
                label="UI stack flow"
                nodes={["React", "Next.js", "TypeScript"]}
                tone="teal"
                className="mt-5"
              />
            </div>

            {/* Editorial Horizontal Hairline */}
            <div className="border-t-2 border-dashed border-ink/15 pt-6">
              <p className="mb-4 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                Core Web Foundations &amp; Styling
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
                {foundations.map((skill, idx) => (
                  <TechnologyItem
                    key={skill.id}
                    skill={skill}
                    size={skill.isPrimary ? "lg" : "md"}
                    index={primary.length + idx}
                    tooltipAlign={idx === 0 ? "left" : idx === foundations.length - 1 ? "right" : "center"}
                  />
                ))}
              </div>
            </div>

            {/* Quiet bottom editorial principle strip to balance height with Backend cluster */}
            <div className="mt-auto border-t border-ink/10 pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <span className="font-display font-semibold uppercase tracking-[0.14em] text-teal-deep/80">
                Engineering Focus
              </span>
              <span className="font-hand text-xl font-bold text-ink/80">
                Accessible · Responsive · Fast by default
              </span>
            </div>
          </div>
        );
      }

      case "backend-flow": {
        const core = bySubgroup(cluster.skills, "core");
        const persistence = bySubgroup(cluster.skills, "persistence");
        const distributed = bySubgroup(cluster.skills, "distributed");
        return (
          <div className="mt-8 flex flex-1 flex-col justify-between gap-7">
            {/* Connected Service Flow: Java -> Spring Boot -> REST APIs */}
            <div>
              <p className="mb-4 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-teal-deep/80">
                Application Service Flow
              </p>
              <div className="flex flex-col items-start gap-4 sm:gap-3">
                {core.map((skill, idx) => (
                  <div key={skill.id} className="flex items-center gap-3">
                    <span className="font-hand text-xl font-bold text-teal/75 w-5 text-right select-none">
                      {idx + 1}.
                    </span>
                    <TechnologyItem
                      skill={skill}
                      size={skill.isPrimary ? "lg" : "md"}
                      index={idx}
                      tooltipAlign="left"
                    />
                  </div>
                ))}
              </div>
              <TechnologyConnections
                nodes={["Java", "Spring Boot", "REST APIs"]}
                tone="teal"
                className="mt-4 pl-8"
              />
            </div>

            {/* Persistence & Exploring Infrastructure Tracks */}
            <div className="space-y-5 border-t-2 border-dashed border-ink/15 pt-5">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                  Data Access
                </span>
                {persistence.map((skill, idx) => (
                  <TechnologyItem
                    key={skill.id}
                    skill={skill}
                    size="sm"
                    index={core.length + idx}
                    tooltipAlign={idx === persistence.length - 1 ? "right" : "center"}
                  />
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-1">
                <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-ink/70">
                  Distributed (Exploring)
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
                  {distributed.map((skill, idx) => (
                    <div key={skill.id} className="inline-flex items-center gap-3">
                      <TechnologyItem
                        skill={skill}
                        size="sm"
                        index={core.length + persistence.length + idx}
                        tooltipAlign={idx === distributed.length - 1 ? "right" : "left"}
                      />
                      {idx < distributed.length - 1 && (
                        <TechnologyConnections inline tone="yellow" className="w-6" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case "infra-ecosystem": {
        const dataLayer = bySubgroup(cluster.skills, "data");
        const workflow = bySubgroup(cluster.skills, "workflow");
        return (
          <div className="mt-8 flex flex-1 flex-col justify-between gap-7">
            {/* Data Persistence Track */}
            <div>
              <p className="mb-4 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-teal-deep/80">
                Data Persistence
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-4">
                {dataLayer.map((skill, idx) => (
                  <div key={skill.id} className="inline-flex items-center gap-3">
                    <TechnologyItem
                      skill={skill}
                      size={skill.isPrimary ? "lg" : "md"}
                      index={idx}
                      tooltipAlign={idx === 0 ? "left" : idx === dataLayer.length - 1 ? "right" : "center"}
                    />
                    {idx < dataLayer.length - 1 && (
                      <TechnologyConnections inline tone="teal" className="hidden sm:block w-6" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Delivery & Tooling Grid (Open on Cream, Hairline Row Separation) */}
            <div className="border-t-2 border-dashed border-ink/15 pt-5">
              <p className="mb-4 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                Containerization, Version Control &amp; Delivery
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                {workflow.map((skill, idx) => (
                  <TechnologyItem
                    key={skill.id}
                    skill={skill}
                    size="sm"
                    index={dataLayer.length + idx}
                    tooltipAlign={idx % 3 === 0 ? "left" : idx % 3 === 2 ? "right" : "center"}
                  />
                ))}
              </div>

              <TechnologyConnections
                label="Infra track"
                nodes={["Docker", "Kafka", "Redis"]}
                tone="yellow"
                className="mt-6 border-t border-ink/10 pt-4"
              />
            </div>
          </div>
        );
      }

      case "ai-spatial": {
        const pipeline = bySubgroup(cluster.skills, "pipeline");
        const supporting = bySubgroup(cluster.skills, "supporting");
        return (
          <div className="relative mt-8 flex flex-1 flex-col justify-between gap-7">
            {/* Intelligence Pipeline */}
            <div>
              <p className="mb-4 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-teal-deep/80">
                Vision → Geospatial Pipeline
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-5">
                {pipeline.map((skill, idx) => (
                  <div key={skill.id} className="flex items-center gap-2.5">
                    <span className="font-display text-[11px] font-bold text-teal/70 tabular-nums">
                      0{idx + 1}
                    </span>
                    <TechnologyItem
                      skill={skill}
                      size="lg"
                      index={idx}
                      tooltipAlign={idx % 2 === 0 ? "left" : "right"}
                    />
                  </div>
                ))}
              </div>

              <TechnologyConnections
                nodes={["Python", "PyTorch", "EfficientNet", "QGIS"]}
                tone="teal"
                className="mt-5"
              />
            </div>

            {/* Supporting & Direct Case Study Reference */}
            <div className="space-y-5 border-t-2 border-dashed border-ink/15 pt-5">
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                {supporting.map((skill, idx) => (
                  <TechnologyItem
                    key={skill.id}
                    skill={skill}
                    size="md"
                    index={pipeline.length + idx}
                    tooltipAlign={idx === 0 ? "left" : "right"}
                  />
                ))}
              </div>

              {cluster.projectLink && (
                <Link
                  href={cluster.projectLink.href}
                  className="group inline-flex items-center gap-1.5 font-hand text-xl sm:text-2xl font-bold text-teal-deep underline decoration-yellow decoration-3 underline-offset-4 transition-colors hover:text-ink"
                >
                  <span>{cluster.projectLink.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}
            </div>
          </div>
        );
      }
    }
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative flex h-full flex-col rounded-[1.75rem] border-2 border-ink bg-cream p-6 text-ink shadow-[8px_8px_0px_#064857] sm:p-8",
        className
      )}
    >
      {/* Subtle topographic contour watermark exclusively on the AI/ML & Geospatial art-board */}
      {cluster.layoutVariant === "ai-spatial" && (
        <svg
          viewBox="0 0 360 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute right-2 bottom-2 h-48 w-64 opacity-[0.07]"
          aria-hidden="true"
        >
          <ellipse cx="220" cy="140" rx="120" ry="74" stroke="#066A80" strokeWidth="1.5" strokeDasharray="6 6" />
          <ellipse cx="220" cy="140" rx="84" ry="50" stroke="#066A80" strokeWidth="1.5" />
          <ellipse cx="220" cy="140" rx="46" ry="26" stroke="#066A80" strokeWidth="1.5" />
          <circle cx="220" cy="140" r="4" fill="#066A80" />
          <path d="M90 190 C150 120, 210 155, 310 65" stroke="#066A80" strokeWidth="1.4" />
        </svg>
      )}

      {/* Editorial Cluster Header */}
      <header className="relative z-10 flex flex-col justify-between gap-4 border-b border-ink/15 pb-5 sm:flex-row sm:items-start">
        <div className="max-w-md">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-xs font-extrabold uppercase tracking-[0.22em] text-teal-deep">
              Cluster {cluster.number}
            </span>
            <span className="h-[2px] w-6 bg-yellow" aria-hidden="true" />
          </div>
          <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-[1.7rem] leading-[1.12]">
            {cluster.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {cluster.description}
          </p>
        </div>

        <SkillAnnotation
          text={cluster.annotation}
          align="right"
          arrowDirection="down-left"
          className="hidden shrink-0 sm:flex"
        />
      </header>

      {/* Distinct internal technology composition */}
      <div className="relative z-10 flex flex-1 flex-col">{renderComposition()}</div>

      {/* Mobile handwritten note */}
      <p className="relative z-10 mt-6 font-hand text-2xl font-bold text-teal sm:hidden">
        “{cluster.annotation}”
      </p>
    </motion.article>
  );
}
