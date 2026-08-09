import type { Metadata } from "next";
import { AnimatedText } from "@/components/AnimatedText";
import { PrintCatalog } from "@/components/PrintCatalog";
import { Reveal } from "@/components/Reveal";
import { prints, printsIntro } from "@/data/prints-content";

export const metadata: Metadata = {
  title: "Prints",
  description:
    "A curated collection of fine art photography prints from Hey Mr Smile.",
};

export default function PrintsPage() {
  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12 lg:pb-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="max-w-[58ch]">
          <Reveal
            as="p"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-muted"
          >
            {printsIntro.eyebrow}
          </Reveal>
          <AnimatedText
            as="h1"
            text={printsIntro.heading}
            delay={0.1}
            className="mt-6 text-balance font-serif text-[clamp(2.25rem,6vw,5rem)] leading-[1.02] text-foreground"
          />
          <Reveal delay={0.2} as="p" className="mt-6 text-lg leading-relaxed text-muted">
            {printsIntro.body}
          </Reveal>
        </div>

        <PrintCatalog prints={prints} />
      </div>
    </div>
  );
}
