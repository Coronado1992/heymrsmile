"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

/**
 * Development-only newsletter handler. Replace the fake delay below with a
 * real integration (e.g. Mailchimp, Resend Audiences, ConvertKit) — see
 * README.md "Contact form integration" for guidance, the same pattern
 * applies here.
 */
export function NewsletterForm({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <p className={cn("flex items-center gap-2 text-sm font-medium text-foreground", className)}>
        <Check className="h-4 w-4 text-accent" aria-hidden="true" />
        You&apos;re on the list.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("flex flex-col gap-2", className)} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center border-b border-border pb-2 transition-colors focus-within:border-foreground">
        <input
          id="newsletter-email"
          type="email"
          required
          placeholder="your@email.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "newsletter-error" : undefined}
          className="min-h-[44px] w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          aria-label="Subscribe to newsletter"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-foreground transition-transform duration-300 hover:translate-x-0.5 hover:text-accent disabled:opacity-50"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {status === "error" && (
        <p id="newsletter-error" role="alert" className="text-xs text-red-500">
          Please enter a valid email address.
        </p>
      )}
    </form>
  );
}
