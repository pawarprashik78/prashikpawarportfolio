import { ArrowLeft, Home } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { LoopedArrow } from "@/components/illustrations/DecorativeDoodles";

export default function NotFound() {
  return (
    <section className="flex min-h-[78vh] items-center justify-center bg-paper-dots px-4 pb-16 pt-28">
      <div className="mx-auto max-w-xl rounded-[2rem] border-2 border-ink bg-white p-8 text-center shadow-[10px_10px_0px_#0789A5] sm:p-12">
        <p className="font-display text-7xl font-extrabold tracking-tight text-teal sm:text-8xl">
          404
        </p>
        <p className="mt-2 font-hand text-3xl font-bold text-teal-deep">
          Oops — this route wandered off!
        </p>
        <p className="mt-3 text-base text-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="mx-auto my-5 w-16">
          <LoopedArrow color="#F4CB62" className="h-14 w-16" />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" variant="primary" size="md">
            <Home className="h-4 w-4" />
            Back Home
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary" size="md">
            <ArrowLeft className="h-4 w-4" />
            View Projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
