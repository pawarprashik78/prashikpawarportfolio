import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const rawBody: unknown = await request.json();
    const parsed = contactSchema.safeParse(rawBody);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Please review the highlighted fields.";
      return NextResponse.json(
        {
          ok: false,
          message: firstError,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
    const toEmail = process.env.CONTACT_TO_EMAIL;

    // Live Resend delivery when server-side env vars are configured.
    if (resendApiKey && toEmail) {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Portfolio Contact <${fromEmail}>`,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
          html: `
            <div style="font-family: Arial, sans-serif; color: #172B32; line-height: 1.6;">
              <h2 style="color: #0789A5; margin-bottom: 12px;">New Portfolio Inquiry</h2>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 16px 0;" />
              <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      });

      if (!emailResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Email service rejected the request. Please verify your Resend API settings or contact me directly via email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          mode: "sent",
          message: "Thanks for reaching out! Your message has been sent successfully.",
        },
        { status: 200 }
      );
    }

    // Safe development / preview fallback when credentials are not configured yet.
    return NextResponse.json(
      {
        ok: true,
        mode: "simulated",
        message: "Thanks for reaching out! Your message passed validation and was received.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload. Please try submitting the form again.",
      },
      { status: 400 }
    );
  }
}
