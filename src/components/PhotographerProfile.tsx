"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import type { Photographer } from "@/data/site-content";

/**
 * Editorial portrait + bio card for a single photographer. Falls back to a
 * simple placeholder (instead of a broken image) until a real photo is
 * placed at `photographer.image.src` — see README.md.
 */
export function PhotographerProfile({ photographer }: { photographer: Photographer }) {
  const [imageFailed, setImageFailed] = useState(false);

  const meta = [
    photographer.location && { label: "Location", value: photographer.location },
    photographer.specialty && { label: "Specialty", value: photographer.specialty },
    photographer.startYear && { label: "Photographing since", value: photographer.startYear },
  ].filter((item): item is { label: string; value: string } => Boolean(item));

  return (
    <div>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[10px] bg-surface">
        {imageFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted">
            <Camera className="h-8 w-8" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.08em]">
              Photo coming soon
            </span>
          </div>
        ) : (
          <Image
            src={photographer.image.src}
            alt={photographer.image.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>

      <h3 className="mt-6 font-serif text-2xl text-foreground sm:text-3xl">
        {photographer.name}
      </h3>
      <p className="mt-3 max-w-[46ch] text-balance text-muted">{photographer.bio}</p>

      {meta.length > 0 && (
        <dl className="mt-5 flex flex-col gap-1.5 text-sm">
          {meta.map((item) => (
            <div key={item.label} className="flex gap-2">
              <dt className="text-muted">{item.label}:</dt>
              <dd className="text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {photographer.link && (
        <a
          href={photographer.link.href}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block text-sm font-medium text-foreground underline underline-offset-4 hover:text-accent"
        >
          {photographer.link.label}
        </a>
      )}
    </div>
  );
}
