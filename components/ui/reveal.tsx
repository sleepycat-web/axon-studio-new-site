"use client";
import React, { useEffect, useRef } from "react";

/**
 * A short rise as content enters the screen. It only ever moves the content and
 * never hides it, so nothing goes missing on fast scrolls or if scripts fail.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  stillOnPhones = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stillOnPhones?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (stillOnPhones && window.matchMedia("(max-width: 639px)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const animation = el.animate(
      [
        { transform: "translateY(32px)" },
        { transform: "none" },
      ],
      { duration: 800, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
    );
    animation.pause();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        animation.play();
        observer.disconnect();
      },
      { rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      animation.cancel();
    };
  }, [delay, stillOnPhones]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
