import type { Metadata } from "next";
import { personalInfo } from "@/data/personal";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Learning } from "@/components/sections/Learning";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${personalInfo.name}, his Computer Engineering background, software engineering focus, education and learning philosophy.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="px-4 pt-10 sm:px-6 lg:px-8">
        <div className="teal-surface mx-auto max-w-6xl rounded-[2rem] border-2 border-ink bg-teal-grid px-6 py-12 text-cream shadow-[8px_8px_0px_#172B32] sm:px-10 sm:py-14">
          <p className="font-hand text-3xl font-bold text-yellow">Get to know me</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            About {personalInfo.name}.
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-cream/85">
            {personalInfo.roleTitle} — focused on practical software engineering, strong fundamentals, and continuous growth.
          </p>
        </div>
      </section>

      <About />
      <Education />
      <Learning />
      <Contact />
    </div>
  );
}
