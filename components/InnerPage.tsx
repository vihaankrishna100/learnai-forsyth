import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  variant = "default",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  children?: React.ReactNode;
  variant?: "default" | "story" | "blueprint" | "course" | "poster" | "broadcast" | "editorial" | "people" | "invitation";
}) {
  return (
    <section className={`inner-hero inner-hero-${variant}`}>
      <div className="inner-hero-dots" aria-hidden="true" />
      <div className="inner-hero-orbit" aria-hidden="true" />
      <div className="inner-shell inner-hero-grid">
        <div className="inner-hero-copy">
          <p className="inner-eyebrow"><Sparkles aria-hidden="true" /> {eyebrow}</p>
          <h1>{title}</h1>
          <p className="inner-hero-lede">{description}</p>
        </div>
        {children ? <div className="inner-hero-visual">{children}</div> : null}
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`inner-section-intro ${align === "center" ? "is-center" : ""}`}>
      <p className="section-kicker">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function PageCTA({
  eyebrow,
  title,
  description,
  primary,
  secondary,
  variant = "default",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  primary: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string };
  variant?: "default" | "story" | "blueprint" | "course" | "poster" | "broadcast" | "people";
}) {
  const primaryClass = "btn-light";
  return (
    <section className={`inner-page-cta inner-page-cta-${variant}`}>
      <div className="inner-page-cta-orbit" aria-hidden="true" />
      <div className="inner-page-cta-content">
        <p className="section-kicker">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <div>
          {primary.external ? (
            <a href={primary.href} className={primaryClass}>
              {primary.label} <ArrowRight aria-hidden="true" />
            </a>
          ) : (
            <Link href={primary.href} className={primaryClass}>
              {primary.label} <ArrowRight aria-hidden="true" />
            </Link>
          )}
          {secondary ? (
            <Link href={secondary.href} className="btn-outline-light">{secondary.label}</Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
