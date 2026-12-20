"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TechnologyConnectionsProps {
  /** Subtle directional flow between related tools, e.g. React -> Next.js -> TypeScript */
  label?: string;
  nodes?: string[];
  tone?: "teal" | "yellow" | "ink";
  /** Renders a compact inline arrow connector for open editorial rows */
  inline?: boolean;
  className?: string;
}

const strokeColors = {
  teal: "#0789A5",
  yellow: "#C99A00",
  ink: "#172B32",
};

/**
 * Animated SVG connector cues showing how technologies relate in a real stack.
 */
export function TechnologyConnections({
  label,
  nodes,
  tone = "teal",
  inline = false,
  className,
}: TechnologyConnectionsProps) {
  const prefersReducedMotion = useReducedMotion();
  const color = strokeColors[tone];

  if (inline) {
    return (
      <svg
        viewBox="0 0 36 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("h-3.5 w-8 shrink-0 overflow-visible", className)}
        aria-hidden="true"
      >
        <motion.path
          d="M2 7 H31"
          stroke={color}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeDasharray={tone === "yellow" ? "3.5 3.5" : undefined}
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M26 2.5 L32 7 L26 11.5"
          stroke={color}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.25, delay: 0.32 }}
        />
      </svg>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 text-[11px] font-display font-semibold tracking-tight text-muted",
        className
      )}
    >
      {label && (
        <span className="uppercase tracking-[0.16em] text-teal-deep/80 mr-1">
          {label}:
        </span>
      )}
      {nodes?.map((node, idx) => (
        <span key={node} className="inline-flex items-center gap-2">
          <span className="text-ink/85">{node}</span>
          {idx < nodes.length - 1 && (
            <svg
              viewBox="0 0 22 10"
              fill="none"
              className="h-2.5 w-5 shrink-0"
              aria-hidden="true"
            >
              <motion.path
                d="M1 5 H18 M14 1.5 L19 5 L14 8.5"
                stroke={color}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.12 }}
              />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
