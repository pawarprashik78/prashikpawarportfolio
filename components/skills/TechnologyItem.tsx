"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SkillItem } from "@/types";
import { TechLogo } from "@/components/skills/TechLogo";
import { proficiencyMeta } from "@/data/skills";
import { cn } from "@/lib/utils";

interface TechnologyItemProps {
  skill: SkillItem;
  size?: "hero" | "lg" | "md" | "sm";
  tooltipAlign?: "left" | "center" | "right";
  showDot?: boolean;
  index?: number;
}

const sizeStyles = {
  hero: {
    logo: "h-7 w-7 sm:h-7 sm:w-7",
    text: "text-xl sm:text-[1.45rem] lg:text-[1.5rem] xl:text-[1.68rem] font-extrabold tracking-tight leading-none whitespace-nowrap",
    gap: "gap-2",
  },
  lg: {
    logo: "h-6 w-6 sm:h-7 sm:w-7",
    text: "text-lg sm:text-[1.35rem] font-bold tracking-tight leading-tight",
    gap: "gap-2",
  },
  md: {
    logo: "h-5 w-5 sm:h-6 sm:w-6",
    text: "text-base sm:text-[1.08rem] font-semibold tracking-tight leading-tight",
    gap: "gap-2",
  },
  sm: {
    logo: "h-[18px] w-[18px] sm:h-5 sm:w-5",
    text: "text-sm sm:text-[0.95rem] font-semibold tracking-tight leading-tight",
    gap: "gap-1.5",
  },
};

const tooltipAlignment = {
  left: "left-0 translate-x-0",
  center: "left-1/2 -translate-x-1/2",
  right: "right-0 translate-x-0",
};

/**
 * Unboxed editorial technology item.
 * Logo and typography live directly on the cream surface with no enclosing card or pill.
 * Hover or keyboard focus reveals a crisp underline and contextual description.
 */
export function TechnologyItem({
  skill,
  size = "md",
  tooltipAlign = "center",
  showDot = true,
  index = 0,
}: TechnologyItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const scale = sizeStyles[size];
  const prof = proficiencyMeta[skill.proficiency];
  const tooltipId = `skill-tip-${skill.id}`;

  return (
    <motion.div
      className="group/tech relative inline-flex"
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.045, 0.35), ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        aria-describedby={tooltipId}
        className={cn(
          "relative inline-flex items-center text-left focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal cursor-default",
          scale.gap
        )}
      >
        <span className="inline-flex transition-transform duration-200 ease-out group-hover/tech:-translate-y-0.5 group-hover/tech:scale-110 group-focus-visible/tech:-translate-y-0.5 group-focus-visible/tech:scale-110 motion-reduce:transform-none motion-reduce:transition-none">
          <TechLogo id={skill.logo} color={skill.brandColor} className={scale.logo} />
        </span>

        <span className="relative inline-flex items-center gap-1.5 pb-1">
          <span
            className={cn(
              "font-display transition-colors duration-200 group-hover/tech:text-teal-deep group-focus-visible/tech:text-teal-deep",
              skill.proficiency === "exploring" ? "text-ink/82" : "text-ink",
              scale.text
            )}
          >
            {skill.name}
          </span>

          {showDot && (
            <span
              className={cn("h-2 w-2 shrink-0 rounded-full", prof.dotClass)}
              aria-hidden="true"
            />
          )}

          {/* Animated editorial underline */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute bottom-0 left-0 right-0 h-[2.5px] origin-left scale-x-0 rounded-full transition-transform duration-200 ease-out group-hover/tech:scale-x-100 group-focus-visible/tech:scale-x-100 motion-reduce:transition-none",
              skill.proficiency === "exploring" ? "bg-yellow" : "bg-teal"
            )}
          />
        </span>
      </button>

      {/* Accessible Hover / Focus Description */}
      <div
        id={tooltipId}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute bottom-full z-40 mb-2.5 w-max max-w-[230px] rounded-xl border-2 border-ink bg-ink px-3.5 py-2.5 text-left text-cream opacity-0 shadow-[4px_4px_0px_#0789A5] transition-all duration-150 group-hover/tech:-translate-y-1 group-hover/tech:opacity-100 group-focus-within/tech:-translate-y-1 group-focus-within/tech:opacity-100 motion-reduce:transition-none motion-reduce:transform-none",
          tooltipAlignment[tooltipAlign]
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-yellow">
            {prof.label}
          </span>
          <span className="font-display text-[10px] text-cream/65">
            {skill.category}
          </span>
        </div>
        <p className="mt-1 text-xs leading-snug text-cream/95">
          {skill.description}
        </p>
      </div>
    </motion.div>
  );
}
