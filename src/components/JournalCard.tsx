"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { JournalEntry } from "@/data/site-content";
import { formatDate, cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function JournalCard({
  entry,
  reversed = false,
  className,
}: {
  entry: JournalEntry;
  reversed?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      as="article"
      className={cn(
        "grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-14",
        className
      )}
    >
      <Link
        href={`/journal/${entry.slug}`}
        className={cn(
          "group relative block aspect-[4/3] overflow-hidden rounded-sm bg-surface",
          reversed && "lg:order-2"
        )}
      >
        <Image
          src={entry.cover.src}
          alt={entry.cover.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </Link>

      <div className={cn(reversed && "lg:order-1")}>
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
          <span>{entry.category}</span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={entry.date}>{formatDate(entry.date)}</time>
        </div>
        <h3 className="mt-4 text-balance font-serif text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.05] text-foreground">
          <Link href={`/journal/${entry.slug}`} className="hover:text-accent">
            {entry.title}
          </Link>
        </h3>
        <p className="mt-4 max-w-prose text-muted">{entry.excerpt}</p>
        <Link
          href={`/journal/${entry.slug}`}
          className="mask-hover mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.06em] text-foreground"
        >
          <span className="mask-hover__inner flex items-center gap-2">
            Read more <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="mask-hover__clone flex items-center gap-2" aria-hidden="true">
            Read more <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </Reveal>
  );
}
