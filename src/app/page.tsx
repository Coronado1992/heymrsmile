import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { MasonryGallery } from "@/components/MasonryGallery";
import { JournalCard } from "@/components/JournalCard";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import { projects, recentJournalEntries } from "@/data/site-content";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section id="work" className="border-t border-border py-24 lg:py-32">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <Reveal as="h2" className="font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-none text-foreground">
              Selected Work
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/work"
                className="mask-hover inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.06em] text-foreground"
              >
                <span className="mask-hover__inner flex items-center gap-2">
                  View all projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mask-hover__clone flex items-center gap-2" aria-hidden="true">
                  View all projects <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1600px]">
          <MasonryGallery projects={projects} />
        </div>
      </section>

      <section className="border-t border-border px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Reveal as="h2" className="font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-none text-foreground">
            Recent Stories
          </Reveal>

          <div className="mt-14 flex flex-col gap-20 lg:gap-28">
            {recentJournalEntries.map((entry, i) => (
              <JournalCard key={entry.slug} entry={entry} reversed={i % 2 === 1} />
            ))}
          </div>

          <Reveal delay={0.1} className="mt-16 flex justify-center">
            <MagneticButton href="/journal" variant="outline">
              View all stories
            </MagneticButton>
          </Reveal>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
