"use client";

import { Atom, Braces, Database, GitBranch, Terminal } from "lucide-react";

const badgeBase =
  "absolute z-30 inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-xl border-2 border-ink px-2.5 sm:px-3 shadow-[3px_3px_0px_#172B32] whitespace-nowrap";

const labelClass = "font-display text-[11px] sm:text-xs font-bold tracking-tight text-ink";

/**
 * Balanced floating technology badges around the hero developer illustration.
 * Consistent height, borders, shadows, and gentle reduced-motion-safe floating animations.
 */
export function FloatingIcons() {
  return (
    <div className="pointer-events-none select-none" aria-hidden="true">
      {/* Upper-left: Java */}
      <div className={`${badgeBase} animate-float-slow top-[25%] left-0 sm:-left-3 bg-cream`}>
        <Braces className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-teal-deep" strokeWidth={2.5} />
        <span className={labelClass}>Java</span>
      </div>

      {/* Upper-right: Spring Boot */}
      <div className={`${badgeBase} animate-float-reverse top-[24%] right-0 sm:-right-3 bg-yellow`}>
        <Terminal className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-ink" strokeWidth={2.5} />
        <span className={labelClass}>Spring Boot</span>
      </div>

      {/* Mid-left: React */}
      <div className={`${badgeBase} animate-float-delayed top-[50%] left-0 sm:-left-5 bg-white`}>
        <Atom className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-teal" strokeWidth={2.4} />
        <span className={labelClass}>React</span>
      </div>

      {/* Mid-right: MySQL */}
      <div className={`${badgeBase} animate-float-slow top-[51%] right-0 sm:-right-4 bg-white`}>
        <Database className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-teal-deep" strokeWidth={2.4} />
        <span className={labelClass}>MySQL</span>
      </div>

      {/* Lower-right: Next.js */}
      <div className={`${badgeBase} animate-float-reverse bottom-[15%] right-0 sm:-right-2 bg-cream`}>
        <GitBranch className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-ink" strokeWidth={2.4} />
        <span className={labelClass}>Next.js</span>
      </div>
    </div>
  );
}
