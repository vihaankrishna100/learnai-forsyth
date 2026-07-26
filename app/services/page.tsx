"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  BarChart3,
  FileText,
  Workflow,
  Presentation,
  Check,
  HeartHandshake,
  MessageSquare,
  Hammer,
  Rocket,
  LifeBuoy,
} from "lucide-react";
import { services, socials } from "@/lib/data";

const serviceIcons = {
  chatbots:         Bot,
  dashboards:       BarChart3,
  "resume-builder": FileText,
  automation:       Workflow,
  training:         Presentation,
} as const;

const serviceAccents = {
  chatbots:         "var(--brand-purple)",
  dashboards:       "var(--brand-blue)",
  "resume-builder": "var(--brand-pink)",
  automation:       "var(--brand-green)",
  training:         "var(--brand-purple)",
} as const;

const contactHref = `mailto:${socials.email}?subject=Project%20Inquiry%20%E2%80%94%20LearnAI%20Forsyth`;

const process = [
  {
    Icon: MessageSquare,
    title: "1 · Discover",
    description:
      "A free 30-minute conversation. Tell us what eats your time or what your community needs — we'll tell you honestly whether AI helps.",
  },
  {
    Icon: Hammer,
    title: "2 · Build",
    description:
      "Our student team builds a working version in weeks, not months. You see progress early and steer the direction.",
  },
  {
    Icon: Rocket,
    title: "3 · Launch",
    description:
      "We deploy it, put it in your hands, and walk your team through everything — no technical background required.",
  },
  {
    Icon: LifeBuoy,
    title: "4 · Support",
    description:
      "A written handoff guide plus check-ins. If something breaks or needs a tweak, we're a message away.",
  },
];

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function HeroFadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "var(--background)" }}>
        <div className="absolute inset-0 brand-grid pointer-events-none opacity-60" />
        <div
          className="brand-glow w-[500px] h-[500px] -top-40 left-1/3 opacity-15"
          style={{ background: "var(--brand-purple)" }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 md:pt-32 md:pb-24 text-center">
          <HeroFadeUp delay={0.05}>
            <div className="badge mb-7">Services</div>
          </HeroFadeUp>
          <HeroFadeUp delay={0.14}>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08] max-w-3xl mx-auto"
              style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
            >
              Real AI tools, built by students,{" "}
              <span className="brand-gradient-text">for your mission.</span>
            </h1>
          </HeroFadeUp>
          <HeroFadeUp delay={0.24}>
            <p className="mt-6 text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
              Chatbots, dashboards, resume builders, automations, and training —{" "}
              <span style={{ color: "var(--brand-green)", fontWeight: 600 }}>
                free for Forsyth County nonprofits
              </span>
              , at-cost for local small businesses.
            </p>
          </HeroFadeUp>
          <HeroFadeUp delay={0.34}>
            <div className="flex flex-wrap gap-3 justify-center mt-10">
              <a href={contactHref} className="btn-primary">
                Start a free conversation <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </HeroFadeUp>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24" style={{ background: "var(--bg-alt)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-5">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.id as keyof typeof serviceIcons];
              const accent = serviceAccents[s.id as keyof typeof serviceAccents];
              return (
                <FadeUp key={s.id} delay={i * 0.06}>
                  <div className="service-card p-8 h-full">
                    <div className="flex items-start justify-between mb-6">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ background: `color-mix(in srgb, ${accent} 12%, transparent)` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: accent }} />
                      </div>
                      <span
                        className="text-xs font-semibold uppercase tracking-wider"
                        style={{ color: accent }}
                      >
                        {s.tagline}
                      </span>
                    </div>
                    <h2
                      className="text-2xl font-bold mb-3"
                      style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                    >
                      {s.title}
                    </h2>
                    <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
                      {s.description}
                    </p>
                    <ul className="space-y-2.5">
                      {s.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2.5 text-sm"
                          style={{ color: "var(--foreground)" }}
                        >
                          <span className="tick">
                            <Check className="w-3 h-3" />
                          </span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>
              );
            })}

            {/* Nonprofit callout */}
            <FadeUp delay={0.3}>
              <div
                className="service-card p-8 h-full flex flex-col justify-between"
                style={{ background: "linear-gradient(160deg, rgba(52,211,153,0.07), var(--card))" }}
              >
                <div>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                    style={{ background: "rgba(52,211,153,0.12)" }}
                  >
                    <HeartHandshake className="w-6 h-6" style={{ color: "var(--brand-green)" }} />
                  </div>
                  <h2
                    className="text-2xl font-bold mb-3"
                    style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                  >
                    Nonprofits build free.
                  </h2>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    We&apos;re a student-led nonprofit ourselves. Serving Forsyth County
                    organizations is the whole point — your project gives our students
                    real-world experience, and you get a real tool at zero cost.
                  </p>
                </div>
                <a href={contactHref} className="btn-primary mt-8 self-start">
                  Tell us about your org <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24" style={{ background: "var(--background)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="section-label mb-3">How it works</div>
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
              >
                From first call to launch
              </h2>
            </div>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map(({ Icon, title, description }, i) => (
              <FadeUp key={title} delay={i * 0.08}>
                <div className="brand-card p-7 h-full">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: "rgba(139,114,255,0.12)" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "var(--brand-purple)" }} />
                  </div>
                  <h3
                    className="text-lg font-bold mb-2"
                    style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                  >
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden" style={{ background: "var(--bg-alt)" }}>
        <div
          className="brand-glow w-[500px] h-[500px] -bottom-40 left-1/2 -translate-x-1/2 opacity-20"
          style={{ background: "var(--brand-purple)" }}
        />
        <div className="relative max-w-2xl mx-auto px-4 text-center">
          <FadeUp>
            <h2
              className="text-3xl md:text-4xl font-bold mb-5"
              style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
            >
              Have a project in mind?
            </h2>
            <p className="mb-8" style={{ color: "var(--muted)" }}>
              The first conversation is always free — and we&apos;ll tell you honestly
              if AI isn&apos;t the right fit.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={contactHref} className="btn-primary">
                Email {socials.email}
              </a>
              <Link href="/events" className="btn-ghost">
                Meet us at an event
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
