import { CurvedArrow, LoopedArrow, LongSketchArrow } from "@/components/illustrations/DecorativeDoodles";

interface HandDrawnArrowProps {
  variant?: "looped" | "curved" | "long";
  className?: string;
  color?: string;
  delay?: number;
}

export function HandDrawnArrow({
  variant = "curved",
  className,
  color = "currentColor",
  delay = 0.1,
}: HandDrawnArrowProps) {
  if (variant === "looped") {
    return <LoopedArrow className={className} color={color} delay={delay} />;
  }
  if (variant === "long") {
    return <LongSketchArrow className={className} color={color} />;
  }
  return <CurvedArrow className={className} color={color} delay={delay} />;
}
