import type { Metadata } from "next";
import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projects } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected brand, photography, art direction and film projects from Hey Mr Smile.",
};

export default function WorkPage() {
  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12 lg:pb-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="max-w-[52ch]">
          <Reveal as="p" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Selected Work
          </Reveal>
          <AnimatedText
            as="h1"
            text="Work we're proud to have our name on."
            delay={0.1}
            className="mt-6 text-balance font-serif text-[clamp(2.25rem,6vw,5rem)] leading-[1.02] text-foreground"
          />
          <Reveal delay={0.2} as="p" className="mt-6 text-lg text-muted">
            {projects.length} projects across brand, photography, art
            direction, film and editorial — a running record of what makes
            us happiest at work.
          </Reveal>
        </div>

        <ProjectGrid projects={projects} className="mt-16 lg:mt-24" />
      </div>
    </div>
  );
}
