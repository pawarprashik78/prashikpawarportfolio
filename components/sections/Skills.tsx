"use client";

import { proficiencyMeta, skillClusters } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { HandDrawnArrow } from "@/components/ui/HandDrawnArrow";
import { SketchStar } from "@/components/illustrations/DecorativeDoodles";
import { SkillCluster } from "@/components/skills/SkillCluster";
import { cn } from "@/lib/utils";

const columnSpans: Record<string, string> = {
  frontend: "lg:col-span-7",
  backend: "lg:col-span-5",
  "databases-devops": "lg:col-span-6",
  "ai-gis": "lg:col-span-6",
};

export function Skills() {
  return (
    <section
      id="skills"
      className="teal-surface relative overflow-x-clip border-y-2 border-ink bg-teal-grid px-4 py-20 text-cream sm:px-6 sm:py-24 lg:px-8"
    >
      <SketchStar className="pointer-events-none absolute left-8 top-10 hidden h-8 w-8 lg:block" />

      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="relative flex flex-col items-center text-center">
          <HandDrawnArrow
            variant="looped"
            color="#F7F3E9"
            className="pointer-events-none absolute left-8 top-2 hidden h-16 w-20 lg:block"
            delay={0.1}
          />
          <HandDrawnArrow
            variant="curved"
            color="#F4CB62"
            className="pointer-events-none absolute right-8 top-8 hidden h-12 w-20 rotate-[45deg] lg:block"
            delay={0.25}
          />

          <SectionHeading
            tone="teal"
            align="center"
            eyebrow="Skills & Toolkit"
            title="What I do. What I use."
            highlight="What I use."
            subtitle="An editorial map of the stack I build with today — and the distributed, cloud and DevOps tools I'm actively exploring. Hover or focus any technology for context."
          />

          {/* Honest, understated proficiency legend */}
          <div
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 rounded-full border border-cream/30 bg-ink/20 px-5 py-2.5 text-xs font-display font-semibold text-cream/95"
            aria-label="Technology familiarity legend"
          >
            {(["primary", "familiar", "exploring"] as const).map((level) => (
              <span key={level} className="inline-flex items-center gap-2">
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    level === "primary"
                      ? "bg-ink ring-2 ring-cream/65"
                      : level === "familiar"
                        ? "border-2 border-cream bg-transparent"
                        : "border border-ink bg-yellow"
                  )}
                  aria-hidden="true"
                />
                <span>{proficiencyMeta[level].label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Two-Column Spread
            Row 1: 01 Frontend (7 cols) | 02 Backend & API (5 cols)
            Row 2: 03 Databases & DevOps (6 cols) | 04 AI/ML & Geospatial (6 cols) */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {skillClusters.map((cluster) => (
            <div key={cluster.id} className={columnSpans[cluster.id] ?? "lg:col-span-6"}>
              <SkillCluster cluster={cluster} />
            </div>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <p className="font-hand text-2xl sm:text-3xl font-bold text-yellow">
            &ldquo;Tools evolve — clear architecture and strong fundamentals stay.&rdquo;
          </p>
        </Reveal>
      </div>
    </section>
  );
}
