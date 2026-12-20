"use client";

import Link from "next/link";
import { ArrowDownRight, Download, Mail, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "@/components/illustrations/BrandIcons";
import { personalInfo } from "@/data/personal";
import { DeveloperAvatar } from "@/components/illustrations/DeveloperAvatar";
import { FloatingIcons } from "@/components/illustrations/FloatingIcons";
import {
  CurvedArrow,
  LoopedArrow,
  SketchStar,
  SketchUnderline,
} from "@/components/illustrations/DecorativeDoodles";
import { AnimatedText } from "@/components/ui/AnimatedText";

const socialIconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
};

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-x-clip px-3 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8"
    >
      <div className="teal-surface relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border-2 border-ink bg-teal-grid px-5 py-10 text-cream shadow-[10px_10px_0px_#172B32] sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        {/* Corner decorative stars */}
        <SketchStar className="pointer-events-none absolute right-5 top-5 h-7 w-7 opacity-90 sm:right-9 sm:top-7 sm:h-9 sm:w-9" />
        <SketchStar
          color="#F7F3E9"
          className="pointer-events-none absolute bottom-6 left-6 hidden h-6 w-6 opacity-65 sm:block"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Editorial Headline, Role, Description, CTAs & Socials */}
          <div className="lg:col-span-6 xl:col-span-7">
            <AnimatedText delay={0.05} className="inline-flex flex-wrap items-center gap-2.5">
              <span className="font-hand text-3xl font-bold leading-none text-yellow sm:text-4xl">
                {personalInfo.headlineLead}
              </span>
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cream/35 bg-cream/10 text-yellow"
                aria-hidden="true"
              >
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="hidden -rotate-2 font-hand text-xl text-cream/85 sm:ml-1 sm:inline-block">
                ← welcome to my world
              </span>
            </AnimatedText>

            <AnimatedText delay={0.14} className="mt-5">
              <h1 className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-cream sm:text-5xl lg:text-[3.85rem]">
                Hey, I&apos;m{" "}
                <span className="relative inline-block text-yellow">
                  {personalInfo.name}.
                  <SketchUnderline
                    color="#F4CB62"
                    className="absolute -bottom-1.5 left-0 right-0"
                  />
                </span>
              </h1>

              <p className="mt-5 font-display text-2xl font-bold leading-[1.22] tracking-tight text-cream/95 sm:text-3xl lg:text-[2.15rem]">
                I turn ideas into{" "}
                <span className="mt-1 inline-block -rotate-[0.6deg] rounded-[0.9rem] border-2 border-ink bg-cream px-3 py-1 pb-1.5 leading-none text-teal-deep shadow-[4px_4px_0px_#172B32] sm:mt-0">
                  digital experiences.
                </span>
              </p>
            </AnimatedText>

            <AnimatedText delay={0.22} className="mt-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-cream/35 bg-ink/25 px-4 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-cream sm:text-xs">
                <span className="h-2 w-2 shrink-0 rounded-full bg-yellow" aria-hidden="true" />
                <span>JAVA DEVELOPER · FULL STACK ENGINEER</span>
              </div>
            </AnimatedText>

            <AnimatedText delay={0.3} className="mt-6 max-w-xl">
              <p className="text-base leading-[1.7] text-cream/92 sm:text-lg">
                {personalInfo.heroDescription}
              </p>
            </AnimatedText>

            {/* Primary CTA Buttons with refined hover & arrow animations */}
            <AnimatedText delay={0.38} className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/#projects"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-ink bg-yellow px-7 py-3.5 font-display text-base font-bold tracking-tight text-ink shadow-[4px_4px_0px_#172B32] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#f7d67e] hover:shadow-[6px_6px_0px_#172B32] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_#172B32] motion-reduce:transition-none motion-reduce:transform-none"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1 motion-reduce:transition-none motion-reduce:transform-none" />
              </Link>

              <a
                href={personalInfo.resumeUrl}
                download
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-ink bg-cream px-7 py-3.5 font-display text-base font-bold tracking-tight text-ink shadow-[4px_4px_0px_#064857] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-white hover:shadow-[6px_6px_0px_#064857] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_#064857] motion-reduce:transition-none motion-reduce:transform-none"
              >
                <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
                <span>Download Resume</span>
              </a>
            </AnimatedText>

            {/* Social Links with accessible tooltips & relaxed spacing */}
            <AnimatedText
              delay={0.46}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-cream/20 pt-6"
            >
              <div className="flex items-center gap-3.5">
                {personalInfo.socials.map((social, idx) => {
                  const Icon = socialIconMap[social.id];
                  const isExternal = social.id !== "email";
                  const tooltipId = `hero-social-tooltip-${social.id}`;
                  const tooltipAlignClass =
                    idx === 0 ? "left-0 translate-x-0" : "left-1/2 -translate-x-1/2";

                  return (
                    <div key={social.id} className="group/social relative">
                      <a
                        href={social.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        aria-label={social.label}
                        aria-describedby={tooltipId}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream/45 bg-ink/20 text-cream shadow-[2px_2px_0px_rgba(23,43,50,0.35)] transition-all duration-200 hover:-translate-y-1 hover:border-ink hover:bg-yellow hover:text-ink hover:shadow-[3px_3px_0px_#172B32] focus-visible:border-ink focus-visible:bg-yellow focus-visible:text-ink motion-reduce:transition-none motion-reduce:transform-none"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </a>

                      <span
                        id={tooltipId}
                        role="tooltip"
                        className={`pointer-events-none absolute bottom-full z-40 mb-2.5 whitespace-nowrap rounded-lg border border-ink bg-ink px-2.5 py-1 font-display text-[11px] font-semibold text-cream opacity-0 shadow-md transition-all duration-150 group-hover/social:-translate-y-0.5 group-hover/social:opacity-100 group-focus-within/social:-translate-y-0.5 group-focus-within/social:opacity-100 ${tooltipAlignClass}`}
                      >
                        {social.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <span className="hidden h-6 w-px bg-cream/25 sm:block" aria-hidden="true" />

              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 font-hand text-2xl font-bold text-cream/95 transition-colors hover:text-yellow"
              >
                Wait until the end — let&apos;s connect!
              </Link>
            </AnimatedText>
          </div>

          {/* RIGHT COLUMN: Illustrated Developer Portrait + Balanced Annotations & Badges */}
          <div className="relative lg:col-span-6 xl:col-span-5">
            <div className="relative mx-auto w-full max-w-[430px] pb-4 pt-16 sm:pb-6 sm:pt-20">
              {/* Top-left annotation — clearly separated above the Java pill */}
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, rotate: -6, y: 10 }}
                animate={prefersReducedMotion ? undefined : { opacity: 1, rotate: -5, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="pointer-events-none absolute left-1 top-0 z-20 max-w-[165px] sm:left-0"
              >
                <p className="font-hand text-lg font-bold leading-[1.08] text-yellow sm:text-xl">
                  {personalInfo.heroAnnotations.topLeft}
                </p>
                <CurvedArrow
                  color="#F7F3E9"
                  className="ml-8 mt-0.5 h-8 w-11 rotate-[68deg]"
                  delay={0.45}
                />
              </motion.div>

              {/* Top-right annotation — clearly separated above Spring Boot */}
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, rotate: 5, y: 10 }}
                animate={prefersReducedMotion ? undefined : { opacity: 1, rotate: 4, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="pointer-events-none absolute right-1 top-1 z-20 max-w-[155px] text-right sm:right-0"
              >
                <p className="font-hand text-lg font-bold leading-[1.08] text-cream sm:text-xl">
                  {personalInfo.heroAnnotations.topRight}
                </p>
                <LoopedArrow
                  color="#F4CB62"
                  className="ml-auto mr-2 h-10 w-11 -scale-x-100"
                  delay={0.55}
                />
              </motion.div>

              {/* Floating balanced technology badges */}
              <FloatingIcons />

              {/* Custom SVG Developer Portrait */}
              <DeveloperAvatar className="relative z-10 mx-auto w-[78%] sm:w-[82%]" />

              {/* Bottom handwritten badge */}
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.62 }}
                className="relative z-20 -mt-2 flex justify-center"
              >
                <div className="inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-ink bg-cream px-4 py-1.5 shadow-[4px_4px_0px_#172B32]">
                  <span className="h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
                  <span className="font-hand text-xl font-bold leading-none text-ink sm:text-2xl">
                    {personalInfo.heroAnnotations.bottom}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Hint */}
      <div className="mx-auto mt-6 flex max-w-6xl flex-wrap items-center justify-between gap-2 px-2 text-xs font-display font-semibold uppercase tracking-[0.18em] text-muted">
        <span>Scroll to explore</span>
        <span className="font-hand text-xl normal-case tracking-normal text-teal">
          Java · Spring Boot · React · Next.js · MySQL
        </span>
      </div>
    </section>
  );
}
