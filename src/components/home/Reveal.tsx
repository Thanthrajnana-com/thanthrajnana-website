"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Milliseconds to wait before the animation starts, to stagger neighbours. */
  delay?: number;
  /** Where the content comes in from. */
  from?: "bottom" | "left" | "right" | "zoom" | "pop";
};

/**
 * Fades its content in as it scrolls into view.
 *
 * The content is visible in the server HTML and until the page has loaded, so nothing is lost without
 * JavaScript. Once loaded, only things that are still below the fold are hidden, then revealed.
 */
export default function Reveal({ children, className = "", delay = 0, from = "bottom" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen, or above it after a jump to #section: leave it alone.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    el.classList.add("reveal-hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.replace("reveal-hidden", "reveal-shown");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      el.classList.remove("reveal-hidden", "reveal-shown");
    };
  }, []);

  return (
    <div ref={ref} data-from={from} className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
