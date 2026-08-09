"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Check, Loader2, TriangleAlert } from "lucide-react";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";
import { contactInfo } from "@/data/site-content";
import { cn } from "@/lib/utils";
import { EASE_EDITORIAL } from "@/lib/motion";

type SubmitState = "idle" | "loading" | "success" | "error";

function FloatingField({
  id,
  label,
  error,
  as = "input",
  ...rest
}: {
  id: string;
  label: string;
  error?: string;
  as?: "input" | "textarea";
} & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const Field = as;
  return (
    <div className="relative">
      <Field
        id={id}
        placeholder=" "
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "peer w-full min-h-[44px] resize-none border-b bg-transparent pb-2 pt-6 text-foreground placeholder-transparent focus:outline-none",
          error ? "border-red-500" : "border-border focus:border-foreground"
        )}
        {...(rest as Record<string, unknown>)}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-6 text-muted transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] peer-focus:top-0 peer-focus:text-xs peer-focus:text-foreground peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  id,
  label,
  error,
  options,
  ...rest
}: {
  id: string;
  label: string;
  error?: string;
  options: readonly string[];
} & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase tracking-[0.06em] text-muted">
        {label}
      </label>
      <select
        id={id}
        defaultValue=""
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "min-h-[44px] w-full border-b bg-transparent pb-2 text-foreground focus:outline-none",
          error ? "border-red-500" : "border-border focus:border-foreground"
        )}
        {...rest}
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ className }: { className?: string }) {
  const [state, setState] = useState<SubmitState>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  async function onSubmit(values: ContactFormValues) {
    setState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("success");
      reset();
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
        role="status"
        className={cn(
          "flex flex-col items-start gap-3 rounded-md border border-border bg-surface p-8",
          className
        )}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="font-serif text-2xl text-foreground">Message sent.</h3>
        <p className="text-muted">
          Thanks for reaching out — we read every note and reply within two business days.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-2 text-sm font-semibold uppercase tracking-[0.06em] text-foreground underline underline-offset-4 hover:text-accent"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn("flex flex-col gap-8", className)}>
      {/* Honeypot — hidden from real users, visible to bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <FloatingField id="name" label="Your name" error={errors.name?.message} {...register("name")} />
        <FloatingField id="email" label="Email address" type="email" error={errors.email?.message} {...register("email")} />
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <FloatingField id="company" label="Company (optional)" error={errors.company?.message} {...register("company")} />
        <SelectField
          id="projectType"
          label="Project type"
          error={errors.projectType?.message}
          options={contactInfo.projectTypes}
          {...register("projectType")}
        />
      </div>

      <SelectField
        id="budget"
        label="Estimated budget"
        error={errors.budget?.message}
        options={contactInfo.budgetRanges}
        {...register("budget")}
      />

      <FloatingField
        id="message"
        label="Tell us about your project"
        as="textarea"
        rows={5}
        error={errors.message?.message}
        {...register("message")}
      />

      {state === "error" && (
        <p role="alert" className="flex items-center gap-2 text-sm text-red-500">
          <TriangleAlert className="h-4 w-4" aria-hidden="true" />
          Something went wrong sending your message. Please try again or email us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={state === "loading"}
        className="group relative inline-flex min-h-[44px] w-fit items-center justify-center gap-2 overflow-hidden rounded-full bg-foreground px-8 py-4 text-sm font-semibold uppercase tracking-[0.06em] text-background transition-colors duration-300 hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending
          </>
        ) : (
          "Send message"
        )}
      </button>
    </form>
  );
}
