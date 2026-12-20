import type { Metadata } from "next";
import { personalInfo } from "@/data/personal";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${personalInfo.name} for Java Developer, Software Engineer, or Full Stack opportunities and project collaborations.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <section className="px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="font-hand text-3xl font-bold text-teal">Let&apos;s connect</p>
          <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Contact {personalInfo.name}.
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-muted">
            Open to software developer, backend, and full-stack opportunities ({personalInfo.targetCompensation}). Send a note using the form below or reach out via LinkedIn, GitHub, or email.
          </p>
        </div>
      </section>
      <Contact />
    </div>
  );
}
