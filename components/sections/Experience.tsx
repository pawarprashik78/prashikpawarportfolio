"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { journeyTimeline } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const typeConfig = {
  education: {
    label: "Education",
    icon: GraduationCap,
    badgeClass: "bg-teal text-cream border-ink",
  },
  experience: {
    label: "Experience Slot",
    icon: Briefcase,
    badgeClass: "bg-yellow text-ink border-ink",
  },
  milestone: {
    label: "Milestone",
    icon: Sparkles,
    badgeClass: "bg-ink text-yellow border-ink",
  },
};

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 65%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t-2 border-ink/10 bg-cream-dark/55 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Timeline"
          title="My journey so far."
          highlight="so far."
          annotation="honest & editable"
          subtitle="Education foundations, final-year project milestones, and a ready slot for verified internships — no invented employment history."
        />

        <div ref={containerRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Background vertical line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[15px] top-2 w-[3px] rounded-full bg-ink/15 sm:left-[21px]"
          />

          {/* Animated scroll progress line */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-2 left-[15px] top-2 w-[3px] origin-top rounded-full bg-teal sm:left-[21px]"
            style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY }}
          />

          <div className="space-y-8">
            {journeyTimeline.map((entry, idx) => {
              const config = typeConfig[entry.type];
              const Icon = config.icon;

              return (
                <Reveal key={entry.id} delay={idx * 0.08} className="relative">
                  {/* Timeline Node Icon */}
                  <div
                    className={cn(
                      "absolute -left-8 top-6 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-[2px_2px_0px_#172B32] sm:-left-12 sm:h-11 sm:w-11",
                      config.badgeClass
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  {/* Timeline Card */}
                  <article
                    className={cn(
                      "rounded-[1.75rem] border-2 bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-7",
                      entry.isPlaceholder
                        ? "border-dashed border-ink/45 shadow-[5px_5px_0px_rgba(23,43,50,0.14)]"
                        : "border-ink shadow-[6px_6px_0px_#172B32]"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full border border-ink/20 bg-cream px-3 py-0.5 font-display text-xs font-bold text-ink">
                          {config.label}
                        </span>
                        {entry.isPlaceholder && (
                          <span className="inline-flex items-center rounded-full bg-yellow/55 px-2.5 py-0.5 font-display text-[11px] font-bold text-ink">
                            Placeholder — edit /data/experience.ts
                          </span>
                        )}
                      </div>
                      <span className="font-hand text-xl font-bold text-teal-deep">
                        {entry.period}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-ink">
                      {entry.title}
                    </h3>
                    <p className="mt-1 font-display text-sm font-semibold text-teal-deep">
                      {entry.organization} · <span className="text-muted">{entry.location}</span>
                    </p>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                      {entry.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-ink/10 pt-4">
                      {entry.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink/85">
                          <span
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
