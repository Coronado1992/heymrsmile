"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Expand } from "lucide-react";
import type { Project } from "@/data/site-content";
import { cn } from "@/lib/utils";
import { EASE_EDITORIAL } from "@/lib/motion";

const RATIO_CLASS: Record<Project["ratio"], string> = {
  landscape: "aspect-[3/2]",
  portrait: "aspect-[2/3]",
  square: "aspect-square",
  wide: "aspect-[21/9]",
};

type ProjectCardProps = {
  project: Project;
  className?: string;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
  onOpenLightbox?: () => void;
  priority?: boolean;
};

export function ProjectCard({
  project,
  className,
  onPointerEnter,
  onPointerLeave,
  onOpenLightbox,
  priority,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
      className={cn("group", className)}
    >
      <button
        type="button"
        onClick={onOpenLightbox}
        onMouseEnter={onPointerEnter}
        onMouseLeave={onPointerLeave}
        aria-label={`View full-size photo — ${project.title}`}
        className="block w-full cursor-zoom-in text-left"
      >
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-sm bg-surface",
            RATIO_CLASS[project.ratio]
          )}
        >
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
            priority={priority}
            className={cn(
              "object-cover transition-[filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grayscale",
              !prefersReducedMotion && "group-hover:scale-[1.05]"
            )}
          />
          <div
            className={cn(
              "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 opacity-0",
              !prefersReducedMotion &&
                "transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
            )}
          />
          <span
            className={cn(
              "pointer-events-none absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0",
              !prefersReducedMotion &&
                "transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
            )}
            aria-hidden="true"
          >
            <Expand className="h-4 w-4" />
          </span>
          {project.featured && (
            <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-accent-foreground">
              Featured
            </span>
          )}
        </div>
      </button>

      <Link href={`/work/${project.slug}`} className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="mask-hover font-serif text-xl leading-tight text-foreground sm:text-2xl">
            <span className="mask-hover__inner">{project.title}</span>
            <span className="mask-hover__clone" aria-hidden="true">
              {project.title}
            </span>
          </h3>
          <p className="mt-1 text-sm text-muted">{project.category}</p>
        </div>
        <span className="shrink-0 pt-1 font-sans text-sm text-muted">
          {project.year}
        </span>
      </Link>
    </motion.div>
  );
}
