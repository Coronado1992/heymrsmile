import { ArrowRight } from "lucide-react";
import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import { SmileMark } from "@/components/SmileMark";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 py-32 text-center sm:px-8">
      <Reveal>
        <SmileMark className="mx-auto h-14 w-14 text-accent" />
      </Reveal>
      <AnimatedText
        as="h1"
        text="This page wandered off somewhere sunnier."
        delay={0.15}
        className="mt-8 max-w-[24ch] text-balance font-serif text-[clamp(2rem,5.5vw,4rem)] leading-[1.05] text-foreground"
      />
      <Reveal delay={0.3} as="p" className="mt-6 max-w-[46ch] text-lg text-muted">
        404 &mdash; the page you&apos;re looking for doesn&apos;t exist, or
        moved. Let&apos;s get you back to something worth smiling about.
      </Reveal>
      <Reveal delay={0.4} className="mt-10">
        <MagneticButton href="/" variant="solid">
          Back to home <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </MagneticButton>
      </Reveal>
    </div>
  );
}
