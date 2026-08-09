import { ArrowUpRight } from "lucide-react";
import { contactInfo, company } from "@/data/site-content";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <Reveal as="p" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Get in touch
          </Reveal>
          <Reveal as="h2" delay={0.05} className="mt-6 text-balance font-serif text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.02] text-foreground">
            {contactInfo.heading}
          </Reveal>
          <Reveal as="p" delay={0.1} className="mt-6 max-w-[46ch] text-balance text-lg text-muted">
            {contactInfo.supportingCopy}
          </Reveal>

          <Reveal delay={0.15} className="mt-10 flex flex-col gap-4 text-sm">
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
        </div>

        <Reveal delay={0.1} className="rounded-md border border-border bg-surface p-6 sm:p-10">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
