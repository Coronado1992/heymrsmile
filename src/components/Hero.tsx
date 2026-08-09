"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { AnimatedText } from "./AnimatedText";
import { MagneticButton } from "./MagneticButton";
import { SmileMark } from "./SmileMark";
import { EASE_EDITORIAL } from "@/lib/motion";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden px-5 pb-10 pt-32 sm:px-8 sm:pt-40 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
        className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted"
      >
        <SmileMark className="h-4 w-4 text-accent" />
        <span>Creative studio &mdash; est. 2016</span>
      </motion.div>

      <div className="mt-10 max-w-[20ch] sm:max-w-none">
        <AnimatedText
          as="h1"
          text={"Hey, we're Hey Mr Smile — Bringing memorable images and smiles"}
          delay={0.15}
          wordDelay={0.03}
          className="text-balance font-serif text-[clamp(2.1rem,6vw,5.75rem)] font-normal leading-[1.03] tracking-tight text-foreground sm:max-w-[22ch]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_EDITORIAL, delay: 1.1 }}
        className="mt-14 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end"
      >
        <p className="max-w-[42ch] text-balance text-base text-muted sm:text-lg">
          Brand, photography, art direction and film — made by people who
          think good work should feel human first and clever second.
        </p>

        <MagneticButton href="/work" variant="solid">
          View our work <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </MagneticButton>
      </motion.div>

      {!prefersReducedMotion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted sm:flex"
        >
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em]">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        </motion.div>
      )}
    </section>
  );
}
