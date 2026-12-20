"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, X } from "lucide-react";
import { navLinks, personalInfo } from "@/data/personal";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileMenu({ open, onClose, activeSection }: MobileMenuProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-xs lg:hidden"
            aria-hidden="true"
          />

          {/* Slide-down Cream Drawer */}
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { y: -24, opacity: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: -20, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-4 right-4 top-4 z-[55] rounded-[1.75rem] border-2 border-ink bg-cream p-6 shadow-[8px_8px_0px_#172B32] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-ink/15 pb-4">
              <Link
                href="/#home"
                onClick={onClose}
                className="font-display text-xl font-extrabold tracking-tight text-ink"
              >
                {personalInfo.wordmark.slice(0, -1)}
                <span className="text-teal">.</span>
              </Link>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-white text-ink transition-colors hover:bg-yellow"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="mt-5 space-y-1.5">
              {navLinks.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <li key={item.sectionId}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 font-display text-lg font-bold transition-colors",
                        isActive
                          ? "bg-teal text-cream"
                          : "text-ink hover:bg-cream-dark"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-ink/15 pt-5">
              <a
                href={personalInfo.resumeUrl}
                download
                onClick={onClose}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-yellow px-5 py-3 font-display text-sm font-bold text-ink shadow-[4px_4px_0px_#172B32] transition-transform active:translate-y-0.5"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <p className="mt-3 text-center font-hand text-xl text-teal">
                {personalInfo.heroAnnotations.bottom}
              </p>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
