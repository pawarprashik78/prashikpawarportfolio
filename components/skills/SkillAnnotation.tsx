"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SkillAnnotationProps {
  text: string;
  align?: "left" | "right";
  arrowDirection?: "down-left" | "down-right";
  className?: string;
}

/**
 * Editorial handwritten annotation paired with an SVG stroke-reveal arrow.
 */
export function SkillAnnotation({
  text,
  align = "right",
  arrowDirection = "down-left",
  className,
}: SkillAnnotationProps) {
  const prefersReducedMotion = useReducedMotion();

  const pathData =
    arrowDirection === "down-left"
      ? "M44 4 C34 18, 22 24, 8 30"
      : "M6 4 C16 18, 28 24, 42 30";

  const headData =
    arrowDirection === "down-left"
      ? "M14 21 L6 31 L18 33"
      : "M36 21 L44 31 L32 33";

  return (
    <div
      className={cn(
        "flex flex-col select-none",
        align === "right" ? "items-end text-right" : "items-start text-left",
        className
      )}
    >
      <p className="font-hand text-2xl font-bold leading-[1.02] text-teal -rotate-2 max-w-[175px]">
        {text}
      </p>
      <svg
        viewBox="0 0 52 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "mt-1 h-7 w-11 overflow-visible",
          align === "right" ? "mr-3" : "ml-3"
        )}
        aria-hidden="true"
      >
        <motion.path
          d={pathData}
          stroke="#0789A5"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d={headData}
          stroke="#0789A5"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3, delay: 0.62, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}
