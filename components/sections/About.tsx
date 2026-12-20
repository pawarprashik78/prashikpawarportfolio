import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, Compass, GraduationCap, Lightbulb } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";
import { totalTechnologiesCount } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { HandDrawnArrow } from "@/components/ui/HandDrawnArrow";
import { SketchStar } from "@/components/illustrations/DecorativeDoodles";

const verifiedStats = [
  {
    value: String(projects.length).padStart(2, "0"),
    label: "Featured Projects Built",
    note: "Full Stack, Web & AI/GIS",
  },
  {
    value: `${totalTechnologiesCount}+`,
    label: "Technologies Explored",
    note: "Counted from skills matrix",
  },
  {
    value: "90.94%",
    label: "EfficientNet-B0 Accuracy",
    note: "Final year GIS-tree project",
  },
  {
    value: "[Add #]",
    label: "GitHub Repositories",
    note: "Replace in About.tsx",
  },
];

const highlightIcons = [GraduationCap, Compass, Code2, Lightbulb];

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-paper-dots px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="About Me"
            title={personalInfo.aboutHeading}
            highlight="about me."
            annotation="the person behind the code"
          />
          <HandDrawnArrow
            variant="looped"
            color="#0789A5"
            className="hidden h-16 w-20 sm:block"
          />
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Polaroid-style framed portrait inspired by reference */}
          <Reveal className="lg:col-span-5" x={-16} y={16}>
            <div className="relative mx-auto max-w-[340px]">
              {/* Paper tape strip */}
              <div
                aria-hidden="true"
                className="absolute -top-4 left-1/2 z-20 h-7 w-28 -translate-x-1/2 rotate-2 border border-ink/20 bg-yellow/80 shadow-xs"
              />
              <SketchStar className="absolute -right-5 -top-3 z-20 h-8 w-8" />

              <figure className="relative rounded-[1.5rem] border-2 border-ink bg-white p-4 pb-6 shadow-[10px_10px_0px_#0789A5] -rotate-2 transition-transform duration-300 hover:rotate-0">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border-2 border-ink bg-cream">
                  <Image
                    src="/images/profile.png"
                    alt={`${personalInfo.name} — Java Full Stack Developer & Software Engineer`}
                    fill
                    sizes="(max-width: 768px) 320px, 340px"
                    className="object-cover object-top"
                  />
                </div>

                <figcaption className="mt-4 flex items-center justify-between gap-2 px-1">
                  <div>
                    <p className="font-display text-base font-bold text-ink">
                      {personalInfo.name}
                    </p>
                    <p className="text-xs font-medium text-muted">
                      Computer Engineering · {personalInfo.location}
                    </p>
                  </div>
                  <span className="font-hand text-2xl font-bold text-teal">
                    2026
                  </span>
                </figcaption>
              </figure>
            </div>
          </Reveal>

          {/* Right: Editorial Narrative */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-ink/90">
              {personalInfo.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Learning philosophy callout */}
            <blockquote className="mt-6 rounded-2xl border-2 border-ink bg-yellow/35 p-5 shadow-[5px_5px_0px_#172B32]">
              <p className="font-hand text-2xl font-bold text-teal-deep leading-snug">
                &ldquo;{personalInfo.learningPhilosophy}&rdquo;
              </p>
              <cite className="mt-1 block not-italic font-display text-xs font-bold uppercase tracking-widest text-ink/70">
                — Personal Learning Philosophy
              </cite>
            </blockquote>

            {/* 2x2 Key Focus Grid */}
            <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
              {personalInfo.aboutHighlights.map((item, idx) => {
                const Icon = highlightIcons[idx % highlightIcons.length]!;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border-2 border-ink/15 bg-white p-4 transition-colors hover:border-teal"
                  >
                    <div className="flex items-center gap-2.5 text-teal-deep">
                      <Icon className="h-4 w-4 shrink-0" />
                      <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em]">
                        {item.label}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-ink">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-display text-sm font-bold text-teal-deep underline decoration-yellow decoration-4 underline-offset-4 transition-colors hover:text-ink"
              >
                Read full background &amp; engineering mindset
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Verified Statistics Strip */}
        <Reveal delay={0.18} className="mt-14">
          <div className="grid gap-4 rounded-[2rem] border-2 border-ink bg-ink p-6 text-cream shadow-[8px_8px_0px_#0789A5] sm:grid-cols-2 lg:grid-cols-4 sm:p-8">
            {verifiedStats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col border-cream/15 pb-4 sm:border-r sm:pb-0 sm:pr-4 last:border-0 last:pb-0 lg:last:pr-0 [&:nth-child(2)]:sm:border-r-0 lg:[&:nth-child(2)]:border-r"
              >
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-yellow tracking-tight">
                  {stat.value}
                </span>
                <span className="mt-1 font-display text-sm font-bold text-cream">
                  {stat.label}
                </span>
                <span className="mt-0.5 text-xs text-cream/65">{stat.note}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
