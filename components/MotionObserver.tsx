"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const revealSelectors = [
  ".inner-hero-copy",
  ".inner-hero-visual",
  ".article-hero .article-shell",
  ".inner-section-intro",
  ".path-card",
  ".people-card",
  ".build-card",
  ".nonprofit-card",
  ".story-chapters article",
  ".belief-card",
  ".story-pillar-list article",
  ".service-editorial-card",
  ".service-process-list article",
  ".module-list li",
  ".event-format-grid article",
  ".event-archive-list article",
  ".webinar-library article",
  ".essay-grid > a",
  ".founder-editorial-grid article",
  ".team-open-grid article",
  ".role-list article",
  ".more-ideas-grid a",
].join(",");

export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(revealSelectors));
    root.classList.add("motion-ready");

    nodes.forEach((node) => {
      const siblings = nodes.filter((candidate) => candidate.parentElement === node.parentElement);
      const siblingIndex = Math.max(0, siblings.indexOf(node));
      node.classList.add("motion-reveal");
      node.style.setProperty("--motion-delay", `${Math.min(siblingIndex, 5) * 70}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));

    return () => {
      observer.disconnect();
      nodes.forEach((node) => {
        node.classList.remove("motion-reveal", "is-visible");
        node.style.removeProperty("--motion-delay");
      });
    };
  }, [pathname]);

  return null;
}
