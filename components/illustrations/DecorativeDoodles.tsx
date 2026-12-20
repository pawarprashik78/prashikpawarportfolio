"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ArrowProps {
  className?: string;
  color?: string;
  strokeWidth?: number;
  delay?: number;
}

/**
 * Signature looped hand-drawn arrow inspired by illustrated editorial portfolios.
 */
export function LoopedArrow({
  className,
  color = "currentColor",
  strokeWidth = 3,
  delay = 0.15,
}: ArrowProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 110 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("overflow-visible", className)}
      aria-hidden="true"
    >
      <motion.path
        d="M12 12 C 34 8, 68 18, 62 42 C 56 62, 34 52, 42 36 C 50 20, 82 32, 86 72"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M73 61 L86 75 L96 58"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.35, delay: delay + 0.65, ease: "easeOut" }}
      />
    </svg>
  );
}

/**
 * Clean hand-drawn curved pointer arrow for annotations.
 */
export function CurvedArrow({
  className,
  color = "currentColor",
  strokeWidth = 2.6,
  delay = 0.1,
}: ArrowProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 96 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("overflow-visible", className)}
      aria-hidden="true"
    >
      <motion.path
        d="M8 50 C 28 16, 60 12, 84 32"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M72 34 L86 34 L81 20"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.3, delay: delay + 0.5 }}
      />
    </svg>
  );
}

/**
 * Bold sketched hatch arrow for major editorial banner transitions.
 */
export function LongSketchArrow({
  className,
  color = "#F7F3E9",
}: {
  className?: string;
  color?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 560 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full h-auto overflow-visible", className)}
      aria-hidden="true"
    >
      {/* Shaft outline */}
      <motion.path
        d="M6 25 L485 24 L480 8 L552 36 L480 64 L485 48 L6 47 Z"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Hand-drawn diagonal hatching inside arrow */}
      <motion.path
        d="M16 46 L28 26 M32 46 L44 26 M48 46 L60 26 M64 46 L76 26 M80 46 L92 26 M96 46 L108 26 M112 46 L124 26 M128 46 L140 26 M144 46 L156 26 M160 46 L172 26 M176 46 L188 26 M192 46 L204 26 M208 46 L220 26 M224 46 L236 26 M240 46 L252 26 M256 46 L268 26 M272 46 L284 26 M288 46 L300 26 M304 46 L316 26 M320 46 L332 26 M336 46 L348 26 M352 46 L364 26 M368 46 L380 26 M384 46 L396 26 M400 46 L412 26 M416 46 L428 26 M432 46 L444 26 M448 46 L460 26 M464 46 L476 26 M486 52 L506 20 M502 52 L522 25 M520 46 L534 30"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.72 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
      />
    </svg>
  );
}

/**
 * Playful hand-drawn 4-point sketch star.
 */
export function SketchStar({
  className,
  color = "#F4CB62",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3 C19.5 11.5, 24.5 16.5, 33 18 C24.5 19.5, 19.5 24.5, 18 33 C16.5 24.5, 11.5 19.5, 3 18 C11.5 16.5, 16.5 11.5, 18 3 Z"
        fill={color}
        stroke="#172B32"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hand-drawn wavy underline accent for highlighted display words.
 */
export function SketchUnderline({
  className,
  color = "#F4CB62",
}: {
  className?: string;
  color?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 240 16"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full h-3 overflow-visible", className)}
      aria-hidden="true"
    >
      <motion.path
        d="M2 11 C 48 3, 96 14, 144 7 C 186 2, 214 11, 238 6"
        stroke={color}
        strokeWidth="4.2"
        strokeLinecap="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Stamp/badge doodle inspired by the hand-lettered corner callouts in the reference layout.
 */
export function CornerStamp({
  line1,
  line2,
  className,
}: {
  line1: string;
  line2: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex flex-col items-center justify-center rounded-full border-2 border-dashed border-cream/80 px-5 py-3 text-center rotate-[-8deg] select-none",
        className
      )}
    >
      <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-yellow leading-tight">
        {line1}
      </span>
      <span className="font-hand text-xl font-bold text-cream leading-tight">
        {line2}
      </span>
    </div>
  );
}
