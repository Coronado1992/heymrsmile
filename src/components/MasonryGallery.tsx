import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/site-content";

/**
 * Pure-image masonry gallery: no titles, captions, or overlays — every
 * item is just a clickable photo linking to its project page. Column
 * count and spacing are driven entirely by the `.gallery` / `.gallery-item`
 * rules in globals.css (shared --gallery-gap custom property).
 */
export function MasonryGallery({ projects }: { projects: Project[] }) {
  return (
    <div className="gallery">
      {projects.map((project, i) => (
        <Link
          key={project.slug}
          href={`/work/${project.slug}`}
          className="gallery-item"
          aria-label={project.title}
        >
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            sizes="(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw"
            priority={i < 3}
          />
        </Link>
      ))}
    </div>
  );
}
