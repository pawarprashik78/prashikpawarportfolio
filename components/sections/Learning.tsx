"use client";

import { motion, useReducedMotion } from "framer-motion";
import { learningTopics } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SketchStar } from "@/components/illustrations/DecorativeDoodles";

export function Learning() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="learning"
      className="relative overflow-hidden bg-cream-stripe px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What I'm Learning"
            title="Always curious. Always growing."
            highlight="Always growing."
            annotation="currently on my desk"
            subtitle="The topics I'm actively sharpening as I prepare for Java Full Stack and Software Engineering roles."
          />
          <SketchStar className="hidden h-9 w-9 md:block shrink-0" />
        </div>

        {/* Playful tactile sticky-note learning tags */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {learningTopics.map((topic, index) => {
            const cardColors = [
              "bg-white",
              "bg-yellow/35",
              "bg-teal/10",
            ];
            const surfaceClass = cardColors[index % cardColors.length];

            return (
              <Reveal key={topic.id} delay={index * 0.06}>
                <motion.div
                  style={prefersReducedMotion ? undefined : { rotate: topic.tilt }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: 0, y: -5, scale: 1.02 }
                  }
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative rounded-2xl border-2 border-ink p-6 shadow-[5px_5px_0px_#172B32] ${surfaceClass}`}
                >
                  {/* Pin dot */}
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 h-3 w-3 rounded-full border-2 border-ink bg-teal"
                  />

                  <span className="inline-flex rounded-full border border-ink/20 bg-white/80 px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-teal-deep">
                    {topic.category}
                  </span>

                  <h3 className="mt-3 font-display text-xl font-bold text-ink">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 font-hand text-2xl font-bold leading-snug text-teal-deep">
                    {topic.note}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
