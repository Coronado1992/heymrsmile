import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { journalEntries } from "@/data/site-content";
import { formatDate } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { AnimatedText } from "@/components/AnimatedText";
import { ShareLinks } from "@/components/ShareLinks";
import { MagneticButton } from "@/components/MagneticButton";

export function generateStaticParams() {
  return journalEntries.map((entry) => ({ slug: entry.slug }));
}

function getEntry(slug: string) {
  return journalEntries.find((e) => e.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) return {};

  return {
    title: entry.title,
    description: entry.excerpt,
    openGraph: {
      title: entry.title,
      description: entry.excerpt,
      images: [{ url: entry.cover.src, width: entry.cover.width, height: entry.cover.height }],
      type: "article",
      publishedTime: entry.date,
    },
  };
}

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();

  const index = journalEntries.findIndex((e) => e.slug === slug);
  const previous = journalEntries[(index - 1 + journalEntries.length) % journalEntries.length];
  const next = journalEntries[(index + 1) % journalEntries.length];

  return (
    <article className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12 lg:pb-36">
      <div className="mx-auto max-w-[74ch]">
        <Reveal as="div" className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          <span>{entry.category}</span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={entry.date}>{formatDate(entry.date)}</time>
          <span aria-hidden="true">&middot;</span>
          <span>{entry.readTime}</span>
        </Reveal>

        <AnimatedText
          as="h1"
          text={entry.title}
          delay={0.1}
          className="mt-6 text-balance font-serif text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.02] text-foreground"
        />
      </div>

      <Reveal delay={0.1} y={40} className="relative mx-auto mt-12 aspect-[16/9] w-full max-w-[1400px] overflow-hidden rounded-sm bg-surface lg:mt-16">
        <Image src={entry.cover.src} alt={entry.cover.alt} fill priority sizes="100vw" className="object-cover" />
      </Reveal>

      <div className="mx-auto mt-14 max-w-[68ch] lg:mt-20">
        <div className="flex flex-col gap-8 text-lg leading-relaxed text-foreground [&_p]:text-balance">
          {entry.body.map((block, i) => {
            if (block.type === "paragraph") {
              return (
                <Reveal as="p" key={i} delay={Math.min(i * 0.03, 0.2)}>
                  {block.text}
                </Reveal>
              );
            }
            if (block.type === "quote") {
              return (
                <Reveal
                  as="blockquote"
                  key={i}
                  className="border-l-2 border-accent py-1 pl-6 font-serif text-2xl italic leading-snug text-foreground sm:text-3xl"
                >
                  &ldquo;{block.text}&rdquo;
                  {block.attribution && (
                    <cite className="mt-3 block text-sm font-sans not-italic text-muted">
                      &mdash; {block.attribution}
                    </cite>
                  )}
                </Reveal>
              );
            }
            return (
              <Reveal
                key={i}
                y={40}
                className="relative -mx-5 aspect-[3/2] overflow-hidden rounded-sm bg-surface sm:-mx-10 lg:-mx-20"
              >
                <Image
                  src={block.image.src}
                  alt={block.image.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </Reveal>
            );
          })}
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-border pt-8">
          <ShareLinks title={entry.title} />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[68ch]">
        <Reveal className="flex justify-center">
          <MagneticButton href="/journal" variant="outline">
            All stories
          </MagneticButton>
        </Reveal>
      </div>

      <nav
        aria-label="More stories"
        className="mx-auto mt-16 grid max-w-[1600px] grid-cols-1 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:mt-24"
      >
        <Link
          href={`/journal/${previous.slug}`}
          className="group flex items-center gap-4 bg-background p-8 transition-colors hover:bg-surface sm:p-10"
        >
          <ArrowLeft className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">Previous</span>
            <h3 className="mt-2 font-serif text-2xl text-foreground">{previous.title}</h3>
          </div>
        </Link>
        <Link
          href={`/journal/${next.slug}`}
          className="group flex items-center justify-between gap-4 bg-background p-8 text-right transition-colors hover:bg-surface sm:p-10"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">Next</span>
            <h3 className="mt-2 font-serif text-2xl text-foreground">{next.title}</h3>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
