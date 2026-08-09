import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";

/**
 * Development contact-form handler.
 *
 * Currently just validates the payload and logs it to the server console.
 * To wire this up to a real inbox, swap the `console.log` block below for
 * a call to your email provider, e.g.:
 *
 *   import { Resend } from "resend";
 *   const resend = new Resend(process.env.RESEND_API_KEY);
 *   await resend.emails.send({
 *     from: "Hey Mr Smile <hello@heymrsmile.com>",
 *     to: "hello@heymrsmile.com",
 *     replyTo: data.email,
 *     subject: `New project inquiry from ${data.name}`,
 *     text: JSON.stringify(data, null, 2),
 *   });
 *
 * See README.md → "Contact form integration" for the full walkthrough.
 */
export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = contactFormSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  // Honeypot tripped — silently pretend success so bots move on.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const { website: _website, ...submission } = parsed.data;
  void _website;

  console.log("[Hey Mr Smile] New contact submission:", submission);

  await new Promise((resolve) => setTimeout(resolve, 500));

  return NextResponse.json({ ok: true });
}
