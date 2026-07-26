"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

const easing = "cubic-bezier(0.22, 1, 0.36, 1)";

const scrollRevealSelectors = [
  ".inner-section-intro",
  ".story-origin-sticky",
  ".story-chapters article",
  ".belief-card",
  ".story-pillar-list article",
  ".story-local-note",
  ".service-editorial-card",
  ".service-process-grid > :first-child",
  ".service-process-list article",
  ".nonprofit-feature > *",
  ".curriculum-track-grid > :first-child",
  ".module-list li",
  ".curriculum-open-note .inner-shell > *",
  ".event-format-grid article",
  ".event-archive-list article",
  ".host-workshop-band .inner-shell > *",
  ".online-promise-grid article",
  ".webinar-library article",
  ".webinar-status-note",
  ".online-bridge .inner-shell > *",
  ".featured-essay > *",
  ".ideas-divider",
  ".essay-grid > a",
  ".ideas-bottom-note > *",
  ".article-section .article-shell > *",
  ".more-ideas-heading",
  ".more-ideas-grid a",
  ".founder-editorial-grid article",
  ".team-principles .inner-shell > :first-child",
  ".team-principle-list article",
  ".team-open-grid article",
  ".join-fit-grid article",
  ".role-list article",
  ".join-process .inner-shell > *",
  ".join-final-card > div:last-child > *",
  ".inner-page-cta-content > *",
].join(",");

export function PageLoadMotion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations: Animation[] = [];
    const revealNodes = Array.from(
      document.querySelectorAll<HTMLElement>(scrollRevealSelectors),
    );
    const copyItems = document.querySelectorAll<HTMLElement>(
      ".inner-hero-copy > *, .article-hero .article-shell > *",
    );
    const heroVisual = document.querySelector<HTMLElement>(".inner-hero-visual");

    copyItems.forEach((element, index) => {
      animations.push(
        element.animate(
          [
            { opacity: 0, translate: "0 22px" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: 480,
            delay: 35 + index * 70,
            easing,
            fill: "both",
          },
        ),
      );
    });

    if (heroVisual) {
      animations.push(
        heroVisual.animate(
          [
            { opacity: 0, translate: "28px 0", scale: "0.98" },
            { opacity: 1, translate: "0 0", scale: "1" },
          ],
          { duration: 520, delay: 125, easing, fill: "both" },
        ),
      );
    }

    const siblingIndexes = new Map<HTMLElement, number>();
    const parentCounts = new Map<Element, number>();

    revealNodes.forEach((node) => {
      const parent = node.parentElement;
      const index = parent ? parentCounts.get(parent) ?? 0 : 0;
      siblingIndexes.set(node, index);
      if (parent) parentCounts.set(parent, index + 1);
      node.style.opacity = "0";
      node.style.translate = "0 18px";
      node.style.willChange = "opacity, translate";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const node = entry.target as HTMLElement;
          const animation = node.animate(
            [
              { opacity: 0, translate: "0 18px" },
              { opacity: 1, translate: "0 0" },
            ],
            {
              duration: 420,
              delay: Math.min(siblingIndexes.get(node) ?? 0, 4) * 45,
              easing,
              fill: "both",
            },
          );

          animations.push(animation);
          observer.unobserve(node);
          animation.finished
            .then(() => {
              node.style.removeProperty("opacity");
              node.style.removeProperty("translate");
              node.style.removeProperty("will-change");
              animation.cancel();
            })
            .catch(() => undefined);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    revealNodes.forEach((node) => observer.observe(node));

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      revealNodes.forEach((node) => {
        node.style.removeProperty("opacity");
        node.style.removeProperty("translate");
        node.style.removeProperty("will-change");
      });
    };
  }, [pathname]);

  return null;
}
