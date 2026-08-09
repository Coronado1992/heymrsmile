import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import { PhotographerProfile } from "@/components/PhotographerProfile";
import {
  company,
  services,
  values,
  process,
  clients,
  photographers,
  photographersIntro,
} from "@/data/site-content";

export const metadata: Metadata = {
  title: "About",
  description: company.description,
};

export default function AboutPage() {
  return (
    <div className="pb-24 pt-32 sm:pt-40 lg:pb-36">
      <section className="px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-[60ch]">
            <Reveal as="p" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {photographersIntro.eyebrow}
            </Reveal>
            <AnimatedText
              as="h1"
              text={photographersIntro.heading}
              delay={0.1}
              className="mt-6 text-balance font-serif text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.05] text-foreground"
            />
            <Reveal delay={0.2} as="p" className="mt-6 text-lg text-muted">
              {photographersIntro.body}
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-24">
            {photographers.map((photographer, i) => (
              <Reveal key={photographer.slug} delay={i * 0.08}>
                <PhotographerProfile photographer={photographer} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-20 px-5 sm:px-8 lg:mt-28 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <Reveal as="h2" className="font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] text-foreground">
            What we do
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={(i % 3) * 0.06} className="border-t border-border pt-6">
                <h3 className="font-serif text-xl text-foreground">{service.title}</h3>
                <p className="mt-3 text-sm text-muted">{service.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-20 px-5 sm:px-8 lg:mt-28 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <Reveal as="h2" className="font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] text-foreground">
            What we believe
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={(i % 2) * 0.08} className="flex gap-5">
                <span className="font-serif text-3xl text-accent">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-xl text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-20 px-5 sm:px-8 lg:mt-28 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <Reveal as="h2" className="font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] text-foreground">
            How we work
          </Reveal>
          <div className="mt-10 flex flex-col divide-y divide-border border-t border-border">
            {process.map((step, i) => (
              <Reveal
                key={step.step}
                delay={i * 0.05}
                as="div"
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[5rem_1fr_2fr] sm:items-baseline sm:gap-8"
              >
                <span className="font-serif text-2xl text-muted">{step.step}</span>
                <h3 className="font-serif text-xl text-foreground">{step.title}</h3>
                <p className="text-sm text-muted">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-20 px-5 sm:px-8 lg:mt-28 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <Reveal as="h2" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Selected clients &mdash; placeholder
          </Reveal>
          <Reveal
            delay={0.05}
            className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 font-serif text-xl text-muted sm:grid-cols-3 lg:grid-cols-5"
          >
            {clients.map((client) => (
              <span key={client} className="transition-colors hover:text-foreground">
                {client}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="mt-24 px-5 sm:px-8 lg:mt-32 lg:px-12">
        <Reveal className="mx-auto flex max-w-[1600px] flex-col items-start gap-8 border-t border-border pt-16 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-balance font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-foreground">
            Got an idea worth smiling about?
          </h2>
          <MagneticButton href="/contact" variant="solid">
            Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </Reveal>
      </section>
    </div>
  );
}
