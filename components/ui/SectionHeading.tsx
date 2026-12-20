import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SketchUnderline } from "@/components/illustrations/DecorativeDoodles";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "cream" | "teal";
  annotation?: string;
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "left",
  tone = "cream",
  annotation,
  className,
  children,
}: SectionHeadingProps) {
  const isTeal = tone === "teal";

  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) {
      return title;
    }

    const parts = title.split(highlight);
    return (
      <>
        {parts[0]}
        <span className={cn("relative inline-block", isTeal ? "text-yellow" : "text-teal")}>
          {highlight}
          <SketchUnderline
            color={isTeal ? "#F4CB62" : "#0789A5"}
            className="absolute -bottom-1 left-0 right-0"
          />
        </span>
        {parts.slice(1).join(highlight)}
      </>
    );
  };

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "mb-3 flex flex-wrap items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        {eyebrow && (
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.18em]",
              isTeal
                ? "border-cream/40 bg-cream/10 text-cream"
                : "border-teal/30 bg-teal/10 text-teal-deep"
            )}
          >
            {eyebrow}
          </span>
        )}
        {annotation && (
          <span
            className={cn(
              "font-hand text-2xl font-bold leading-none",
              isTeal ? "text-yellow" : "text-teal"
            )}
          >
            {annotation}
          </span>
        )}
      </div>

      <h2
        className={cn(
          "font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-[1.08]",
          isTeal ? "text-cream" : "text-ink"
        )}
      >
        {renderTitle()}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed",
            isTeal ? "text-cream/85" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}
