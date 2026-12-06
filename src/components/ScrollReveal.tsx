"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * ScrollReveal — Wraps children in a scroll-triggered fade-up animation.
 *
 * Uses Framer Motion's whileInView so the animation triggers when the
 * element scrolls into the viewport, and reverses if it scrolls back out.
 * Respects prefers-reduced-motion via the global CSS rule.
 *
 * Content already inside the viewport on load is rendered as-is, with no
 * animation: above-the-fold content must never wait on an observer callback
 * to become readable, including on a fast jump or a restored scroll position.
 *
 * Props:
 * - children: content to animate
 * - delay: stagger delay in seconds (default 0)
 * - direction: "up" (default) or "none" (fade only)
 * - className: passed through to the wrapper
 * - once: if true, animation plays once and stays visible (default true)
 * - immediate: skip the reveal entirely and render children as-is
 */

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "none";
  className?: string;
  once?: boolean;
  immediate?: boolean;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// useLayoutEffect warns during SSR; fall back to useEffect on the server so the
// above-the-fold check runs at the same point in the commit either way.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  once = true,
  immediate = false,
}: ScrollRevealProps) {
  const variants = direction === "none" ? fadeOnly : fadeUp;
  const ref = useRef<HTMLDivElement | null>(null);
  const [renderStatic, setRenderStatic] = useState(immediate);

  useIsomorphicLayoutEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;
    // Anything on screen at load renders visible immediately. Runs before
    // paint, so there is no flash of hidden content.
    if (el.getBoundingClientRect().top < window.innerHeight) {
      setRenderStatic(true);
    }
  }, [immediate]);

  if (renderStatic) {
    return (
      <div className={className} data-scroll-reveal-shown>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "0px 0px 120px 0px" }}
      variants={variants}
      transition={{ delay }}
      className={className}
      data-scroll-reveal
    >
      {children}
    </motion.div>
  );
}
