"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

type MagneticButtonProps = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
  variant?: "solid" | "outline";
  disabled?: boolean;
};

const BASE =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-4 text-sm font-semibold uppercase tracking-[0.06em] transition-colors duration-300 min-h-[44px]";

const VARIANTS: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
  solid:
    "bg-foreground text-background hover:bg-accent hover:text-accent-foreground",
  outline:
    "border border-border text-foreground hover:border-foreground",
};

const MotionLink = motion.create(Link);

export function MagneticButton({
  href,
  onClick,
  children,
  className,
  type = "button",
  variant = "solid",
  disabled,
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (window.matchMedia("(hover: none)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.28);
    y.set(relY * 0.4);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const content = (
    <span className="mask-hover">
      <span className="mask-hover__inner">{children}</span>
      <span className="mask-hover__clone" aria-hidden="true">
        {children}
      </span>
    </span>
  );

  const sharedProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: { x: springX, y: springY },
    className: `${BASE} ${VARIANTS[variant]} ${className ?? ""}`,
  };

  if (href) {
    return (
      <MotionLink href={href} {...sharedProps}>
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      {...sharedProps}
    >
      {content}
    </motion.button>
  );
}
