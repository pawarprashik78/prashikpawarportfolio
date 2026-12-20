"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, Menu } from "lucide-react";
import { navLinks, personalInfo } from "@/data/personal";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollSection, setScrollSection] = useState("home");

  const activeSection =
    pathname === "/"
      ? scrollSection
      : pathname.startsWith("/projects")
        ? "projects"
        : pathname.startsWith("/about")
          ? "about"
          : pathname.startsWith("/contact")
            ? "contact"
            : "";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navLinks
      .map((item) => document.getElementById(item.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setScrollSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between rounded-full border-2 px-4 py-2.5 sm:px-6 transition-all duration-300",
            scrolled
              ? "border-ink bg-cream/95 shadow-[0_12px_30px_-14px_rgba(23,43,50,0.28)] backdrop-blur-md"
              : "border-ink/85 bg-cream/90 backdrop-blur-sm"
          )}
        >
          {/* Left Wordmark */}
          <Link
            href="/#home"
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-ink transition-transform hover:scale-[1.02]"
          >
            {personalInfo.wordmark.slice(0, -1)}
            <span className="text-teal">.</span>
          </Link>

          {/* Center Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 font-display text-sm font-semibold transition-colors",
                    isActive
                      ? "text-cream"
                      : "text-ink/80 hover:text-teal"
                  )}
                >
                  {isActive && (
                    <span
                      className="absolute inset-0 -z-10 rounded-full bg-teal"
                      aria-hidden="true"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Resume CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumeUrl}
              download
              className="hidden sm:inline-flex items-center gap-2 rounded-full border-2 border-ink bg-yellow px-4 py-2 font-display text-xs sm:text-sm font-bold text-ink shadow-[3px_3px_0px_#172B32] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#172B32]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-white text-ink transition-colors hover:bg-yellow lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
