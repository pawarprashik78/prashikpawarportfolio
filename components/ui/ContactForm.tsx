"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ContactResponse {
  ok: boolean;
  message: string;
  mode?: "sent" | "simulated";
}

export function ContactForm({ surface = "teal" }: { surface?: "teal" | "cream" }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState<string>("");
  const [deliveryMode, setDeliveryMode] = useState<"sent" | "simulated" | undefined>();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactInput) => {
    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const payload = (await response.json()) as ContactResponse;

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setServerMessage(
          payload.message || "Something went wrong while sending your message. Please try again."
        );
        return;
      }

      setStatus("success");
      setDeliveryMode(payload.mode);
      setServerMessage(payload.message);
      reset();
    } catch {
      setStatus("error");
      setServerMessage(
        "Unable to reach the server right now. Please check your connection or email me directly."
      );
    }
  };

  const inputBase =
    "w-full rounded-xl border-2 border-ink bg-white px-4 py-3 text-sm sm:text-base text-ink placeholder:text-muted/75 transition-all focus:border-teal focus:outline-none focus:ring-3 focus:ring-yellow/60";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn(
        "rounded-[2rem] border-2 border-ink p-6 sm:p-8",
        surface === "teal"
          ? "bg-cream text-ink shadow-[8px_8px_0px_#064857]"
          : "bg-white text-ink shadow-[8px_8px_0px_#172B32]"
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
            Send a message
          </h3>
          <p className="mt-1 text-sm text-muted">
            Validated with Zod and processed via a server-side API route.
          </p>
        </div>
        <span className="hidden sm:inline-block font-hand text-2xl font-bold text-teal -rotate-3">
          Say hi!
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block font-display text-sm font-bold text-ink">
            Name <span className="text-teal">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={cn(inputBase, errors.name && "border-red-600 focus:border-red-600")}
            {...register("name")}
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block font-display text-sm font-bold text-ink">
            Email <span className="text-teal">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={cn(inputBase, errors.email && "border-red-600 focus:border-red-600")}
            {...register("email")}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-subject" className="mb-1.5 block font-display text-sm font-bold text-ink">
          Subject <span className="text-teal">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Hiring opportunity, project collaboration, or question"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className={cn(inputBase, errors.subject && "border-red-600 focus:border-red-600")}
          {...register("subject")}
        />
        {errors.subject && (
          <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="mb-1.5 block font-display text-sm font-bold text-ink">
          Message <span className="text-teal">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell me about the role, idea, or project you'd like to discuss (minimum 20 characters)..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={cn(inputBase, "resize-y min-h-[128px]", errors.message && "border-red-600 focus:border-red-600")}
          {...register("message")}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.message.message}
          </p>
        )}
      </div>

      {status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border-2 border-teal bg-teal/10 p-4 text-sm text-ink"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" />
          <div>
            <p className="font-semibold text-teal-deep">{serverMessage}</p>
            {deliveryMode === "simulated" && (
              <p className="mt-1 text-xs text-muted">
                Note: Running in preview mode without <code>RESEND_API_KEY</code>. Configure your
                environment variables to enable live email delivery.
              </p>
            )}
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border-2 border-red-600 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="font-medium">{serverMessage}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="h-4 w-4" />
            </>
          )}
        </Button>

        <p className="text-xs text-muted">
          Usually replies within 24–48 hours.
        </p>
      </div>
    </form>
  );
}
