"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";
import { EASE_EDITORIAL } from "@/lib/motion";

type AnimatedTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  wordDelay?: number;
};

/**
 * Splits text into words, masks each in an overflow-hidden span, and
 * reveals them on mount with a staggered upward slide — used for the
 * large editorial statements (hero, section intros).
 */
export function AnimatedText({
  text,
  as: Tag = "h1",
  className,
  delay = 0,
  wordDelay = 0.045,
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(" ");

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden pb-[0.08em] align-bottom"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.9,
              ease: EASE_EDITORIAL,
              delay: delay + i * wordDelay,
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
