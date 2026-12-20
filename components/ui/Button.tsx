import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "cream" | "yellow" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-teal text-cream border-2 border-ink shadow-[4px_4px_0px_#172B32] hover:bg-teal-deep hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#172B32] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_#172B32]",
  secondary:
    "bg-cream text-ink border-2 border-ink shadow-[4px_4px_0px_#172B32] hover:bg-yellow hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#172B32] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_#172B32]",
  cream:
    "bg-cream text-ink border-2 border-ink shadow-[4px_4px_0px_#064857] hover:bg-white hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#064857] active:translate-x-0 active:translate-y-0",
  yellow:
    "bg-yellow text-ink border-2 border-ink shadow-[4px_4px_0px_#172B32] hover:bg-[#f7d67e] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#172B32] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_#172B32]",
  ghost:
    "bg-transparent text-ink border-2 border-transparent hover:border-ink/20 hover:bg-ink/5",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm gap-2",
  md: "px-5 py-2.5 text-sm sm:text-base gap-2.5",
  lg: "px-7 py-3.5 text-base gap-2.5",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-full font-display font-bold tracking-tight transition-all duration-200 cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:pointer-events-none";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(baseClasses, variantStyles[variant], sizeStyles[size], className)} {...props}>
      {children}
    </button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  external?: boolean;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  external = false,
  ...props
}: ButtonLinkProps) {
  const classes = cn(baseClasses, variantStyles[variant], sizeStyles[size], className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
