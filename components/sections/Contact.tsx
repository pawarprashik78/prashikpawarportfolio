import { Download, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/illustrations/BrandIcons";
import { personalInfo } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { CornerStamp, LoopedArrow } from "@/components/illustrations/DecorativeDoodles";

const socialIconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
};

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-cream px-3 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="teal-surface relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border-2 border-ink bg-teal-grid px-5 py-12 text-cream shadow-[10px_10px_0px_#172B32] sm:rounded-[2.5rem] sm:px-10 sm:py-16 lg:px-14">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Info Column */}
          <Reveal className="lg:col-span-5">
            <SectionHeading
              tone="teal"
              eyebrow="Contact Me"
              title="Have an idea? Let's build something."
              highlight="build something."
              subtitle="I'm always interested in meaningful projects, interesting challenges and opportunities to collaborate."
            />

            {/* Direct contact cards */}
            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="group flex items-center gap-3.5 rounded-2xl border-2 border-cream/30 bg-ink/25 p-3.5 transition-all hover:border-yellow hover:bg-ink/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink bg-yellow text-ink">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-cream/70">
                    Email {personalInfo.emailIsPlaceholder ? "(Placeholder)" : ""}
                  </p>
                  <p className="truncate font-display text-sm sm:text-base font-bold text-cream group-hover:text-yellow">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border-2 border-cream/25 bg-ink/20 p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink bg-cream text-teal-deep">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-cream/70">
                    Availability
                  </p>
                  <p className="font-display text-sm font-bold text-cream">
                    {personalInfo.availability}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links & Resume Download */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {personalInfo.socials
                .filter((s) => s.id !== "email")
                .map((social) => {
                  const Icon = socialIconMap[social.id];
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-cream/40 bg-ink/20 px-4 py-2 font-display text-sm font-bold text-cream transition-all hover:border-yellow hover:bg-yellow hover:text-ink"
                    >
                      <Icon className="h-4 w-4" />
                      {social.label}
                    </a>
                  );
                })}

              <a
                href={personalInfo.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-4 py-2 font-display text-sm font-bold text-ink shadow-[3px_3px_0px_#064857] transition-all hover:bg-yellow"
              >
                <Download className="h-4 w-4" />
                Resume PDF
              </a>
            </div>

            {/* Editorial corner stamp echoing reference slide 8 */}
            <div className="mt-10 hidden items-center gap-4 lg:flex">
              <CornerStamp line1="SAY HI" line2="Let's Talk!" />
              <LoopedArrow color="#F7F3E9" className="h-14 w-20 -rotate-90" />
            </div>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <ContactForm surface="teal" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
