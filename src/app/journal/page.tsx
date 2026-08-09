import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { journalEntries } from "@/data/site-content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes on craft, behind-the-scenes stories and perspective from the Hey Mr Smile studio.",
};

const PAGE_SIZE = 9;

export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const totalPages = Math.max(1, Math.ceil(journalEntries.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, Number(pageParam) || 1), totalPages);
  const entries = journalEntries.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12 lg:pb-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="max-w-[52ch]">
          <Reveal as="p" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Journal
          </Reveal>
          <AnimatedText
            as="h1"
            text="Notes on craft, and the work behind the work."
            delay={0.1}
            className="mt-6 text-balance font-serif text-[clamp(2.25rem,6vw,5rem)] leading-[1.02] text-foreground"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {entries.map((entry, i) => (
            <Reveal key={entry.slug} as="article" delay={(i % 3) * 0.06}>
              <Link href={`/journal/${entry.slug}`} className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-surface">
                  <Image
                    src={entry.cover.src}
                    alt={entry.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  <span>{entry.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <time dateTime={entry.date}>{formatDate(entry.date)}</time>
                </div>
                <h2 className="mt-3 text-balance font-serif text-2xl leading-tight text-foreground group-hover:text-accent">
                  {entry.title}
                </h2>
                <p className="mt-3 text-sm text-muted">{entry.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        {totalPages > 1 && (
          <nav aria-label="Journal pagination" className="mt-16 flex items-center justify-center gap-3">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? "/journal" : `/journal?page=${p}`}
                aria-current={p === page ? "page" : undefined}
                className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm font-semibold transition-colors ${
                  p === page
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-foreground hover:border-foreground"
                }`}
              >
                {p}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
