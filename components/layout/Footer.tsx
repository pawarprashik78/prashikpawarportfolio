import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/illustrations/BrandIcons";
import { navLinks, personalInfo } from "@/data/personal";
import { SketchStar } from "@/components/illustrations/DecorativeDoodles";

const socialIconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-ink bg-cream text-ink">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link
              href="/#home"
              className="inline-flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight text-ink"
            >
              {personalInfo.wordmark.slice(0, -1)}
              <span className="text-teal">.</span>
              <SketchStar className="h-5 w-5" />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {personalInfo.roleTitle}
            </p>
            <p className="mt-4 font-hand text-2xl font-bold text-teal">
              &ldquo;{personalInfo.closingNote}&rdquo;
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-muted">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4">
              {navLinks.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 font-display text-sm font-semibold text-ink transition-colors hover:text-teal"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1 font-display text-sm font-semibold text-ink transition-colors hover:text-teal"
                >
                  All Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 font-display text-sm font-semibold text-ink transition-colors hover:text-teal"
                >
                  About Page
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-muted">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5">
              {personalInfo.socials.map((social) => {
                const Icon = socialIconMap[social.id];
                const isExternal = social.id !== "email";
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-2.5 font-display text-sm font-semibold text-ink transition-colors hover:text-teal"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 bg-white transition-colors group-hover:border-teal group-hover:bg-teal group-hover:text-cream">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ink/15 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-medium">
            Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
