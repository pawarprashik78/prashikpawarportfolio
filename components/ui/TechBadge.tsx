import { cn } from "@/lib/utils";

interface TechBadgeProps {
  label: string;
  tone?: "light" | "teal" | "yellow" | "ink";
  className?: string;
}

const badgeTones = {
  light: "bg-cream text-ink border-ink/20 hover:border-teal hover:bg-white",
  teal: "bg-teal/10 text-teal-deep border-teal/25 hover:bg-teal hover:text-cream",
  yellow: "bg-yellow/35 text-ink border-ink/25 hover:bg-yellow",
  ink: "bg-ink text-cream border-ink hover:bg-teal-deep",
};

export function TechBadge({ label, tone = "light", className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-display text-xs font-semibold tracking-tight transition-colors duration-200",
        badgeTones[tone],
        className
      )}
    >
      {label}
    </span>
  );
}
