"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { Project } from "@/data/site-content";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";

const Lightbox = dynamic(
  () => import("./Lightbox").then((module) => module.Lightbox),
  { ssr: false }
);

const SPAN_CLASS: Record<Project["ratio"], string> = {
  wide: "sm:col-span-2 lg:col-span-6",
  landscape: "sm:col-span-2 lg:col-span-3",
  portrait: "lg:col-span-2",
  square: "lg:col-span-2",
};

export function ProjectGrid({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 300, damping: 30, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 300, damping: 30, mass: 0.4 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  }

  const handleNavigate = useCallback(
    (direction: 1 | -1) => {
      setLightboxIndex((current) => {
        if (current === null) return current;
        return (current + direction + projects.length) % projects.length;
      });
    },
    [projects.length]
  );

  return (
    <div className="relative" onMouseMove={handleMouseMove}>
      <div
        className={cn(
          "grid grid-cols-1 items-start gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 sm:[grid-auto-flow:dense] lg:grid-cols-6 lg:gap-x-8 lg:gap-y-14 lg:[grid-auto-flow:dense]",
          className
        )}
      >
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={i === 0}
            className={SPAN_CLASS[project.ratio]}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onOpenLightbox={() => {
              setLightboxLoaded(true);
              setLightboxIndex(i);
            }}
          />
        ))}
      </div>

      <motion.div
        aria-hidden="true"
        className="custom-cursor"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: hovered ? 1 : 0,
          scale: hovered ? 1 : 0.6,
        }}
        transition={{ duration: 0.3 }}
      >
        Zoom
      </motion.div>

      {lightboxLoaded && (
        <Lightbox
          projects={projects}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
}
