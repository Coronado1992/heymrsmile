import Image from "next/image";
import Link from "next/link";
import type { Print } from "@/data/prints-content";

/**
 * Pure-image gallery item for the Prints catalog — same visual system as
 * MasonryGallery's `.gallery-item` (10px radius, no caption/overlay text),
 * just linking to a print's detail page instead of a project page.
 */
export function PrintCard({ print, priority }: { print: Print; priority?: boolean }) {
  return (
    <Link href={`/prints/${print.id}`} className="gallery-item" aria-label={print.title}>
      <Image
        src={print.src}
        alt={print.alt}
        width={print.width}
        height={print.height}
        sizes="(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw"
        priority={priority}
      />
    </Link>
  );
}
