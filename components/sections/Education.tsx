import { GraduationCap } from "lucide-react";
import { educationEntries } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation."
          highlight="foundation."
          subtitle="From Computer Technology to Computer Engineering — update placeholder dates and institution names in /data/experience.ts."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {educationEntries.map((edu, index) => (
            <Reveal key={edu.id} delay={index * 0.08}>
              <article className="flex h-full flex-col rounded-[1.75rem] border-2 border-ink bg-white p-6 shadow-[6px_6px_0px_#0789A5]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-yellow text-ink">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="font-hand text-xl font-bold text-teal-deep">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-ink">
                  {edu.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-teal-deep">
                  {edu.organization} · {edu.location}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {edu.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
