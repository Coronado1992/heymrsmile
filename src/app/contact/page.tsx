import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { contactInfo, company } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Hey Mr Smile — brand, photography, art direction and film.",
};

export default function ContactPage() {
  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12 lg:pb-36">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <Reveal as="p" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Contact
          </Reveal>
          <AnimatedText
            as="h1"
            text={contactInfo.heading}
            delay={0.1}
            className="mt-6 text-balance font-serif text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.02] text-foreground"
          />
          <Reveal delay={0.2} as="p" className="mt-6 max-w-[46ch] text-balance text-lg text-muted">
            {contactInfo.supportingCopy}
          </Reveal>

          <Reveal delay={0.25} className="mt-10 flex flex-col gap-4 text-sm">
            <a
              href={`mailto:${contactInfo.email}`}
              className="mask-hover inline-flex w-fit items-center gap-2 font-serif text-2xl text-foreground sm:text-3xl"
            >
              <span className="mask-hover__inner">{contactInfo.email}</span>
              <span className="mask-hover__clone" aria-hidden="true">
                {contactInfo.email}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
              <span>{contactInfo.location}</span>
              <a
                href={company.social[0].href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                {contactInfo.instagram}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.3} className="mt-14 hidden sm:block">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Prefer to skip the form?
            </span>
            <p className="mt-2 max-w-[42ch] text-sm text-muted">
              Email us directly at {contactInfo.email} with a few details
              about your project and timeline — we reply within two
              business days.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="rounded-md border border-border bg-surface p-6 sm:p-10">
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
