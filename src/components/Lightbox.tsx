"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/data/site-content";
import { EASE_EDITORIAL } from "@/lib/motion";

type LightboxProps = {
  projects: Project[];
  index: number | null;
  onClose: () => void;
  onNavigate: (direction: 1 | -1) => void;
};

export function Lightbox({ projects, index, onClose, onNavigate }: LightboxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const project = open ? projects[index] : null;

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add("no-scroll");
    closeButtonRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onNavigate(1);
      } else if (e.key === "ArrowLeft") {
        onNavigate(-1);
      } else if (e.key === "Tab" && containerRef.current) {
        const focusables = containerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("no-scroll");
      previouslyFocused?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <AnimatePresence>
      {open && project && (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size photo — ${project.title}`}
          className="fixed inset-0 z-[100] flex flex-col bg-[#0b0b0b]/97 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8">
            <div className="min-w-0 text-[#f4f1ea]">
              <p className="truncate text-xs font-semibold uppercase tracking-[0.1em] text-[#a8a8a8]">
                {project.category} &middot; {project.year}
              </p>
              <h2 className="truncate font-serif text-xl sm:text-2xl">{project.title}</h2>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Link
                href={`/work/${project.slug}`}
                className="hidden items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#f4f1ea] transition-colors hover:border-white/60 sm:flex"
              >
                View project <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close full-size photo"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#f4f1ea] transition-colors hover:border-white/60"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-10">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-[#f4f1ea] transition-colors hover:border-white/60 sm:left-6"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              key={project.slug}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="relative flex max-h-[78vh] max-w-[92vw] items-center justify-center"
            >
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                quality={95}
                sizes="92vw"
                priority
                className="h-auto max-h-[78vh] w-auto max-w-[92vw] rounded-sm object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-[#f4f1ea] transition-colors hover:border-white/60 sm:right-6"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <Link
            href={`/work/${project.slug}`}
            className="mx-auto mb-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#f4f1ea] underline underline-offset-4 sm:hidden"
          >
            View project <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
