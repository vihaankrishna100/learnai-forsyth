"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  Users,
  Briefcase,
  Calendar,
  Sparkles,
  Building2,
  Zap,
  Bot,
  BarChart3,
  FileText,
  Workflow,
  Presentation,
  Check,
  HeartHandshake,
} from "lucide-react";
import { blogPosts, events, pillars, services, socials } from "@/lib/data";
import { InstagramIcon } from "@/components/InstagramIcon";
import { HeroMark } from "@/components/HeroMark";

/*  Animation helpers  */

// For hero (always visible on load — animates on mount)
function HeroFadeUp({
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
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// For below-fold sections (animates on scroll)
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

/*  Config maps  */
const pillarConfig = {
  students:   { Icon: GraduationCap, accent: "var(--brand-blue)" },
  teachers:   { Icon: Users,          accent: "var(--brand-purple)" },
  businesses: { Icon: Briefcase,      accent: "var(--brand-pink)" },
  government: { Icon: Building2,      accent: "var(--brand-green)" },
} as const;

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

export default function Home() {
  return (
    <>
      {/*  Hero  */}
      <section className="relative overflow-hidden" style={{ background: "var(--background)" }}>
        <div className="absolute inset-0 brand-grid pointer-events-none opacity-60" />
        <div
          className="brand-glow w-[600px] h-[600px] -top-40 -left-32 opacity-20"
          style={{ background: "var(--brand-purple)" }}
        />
        <div
          className="brand-glow w-[400px] h-[400px] top-10 right-0 opacity-10"
          style={{ background: "var(--brand-pink)" }}
        />

        {/* Oversized brand mark, cropped by the viewport edge */}
        <HeroMark
          className="
            pointer-events-none select-none absolute
            hidden md:block
            w-[560px] lg:w-[680px] xl:w-[780px]
            -right-[9rem] lg:-right-[11rem] xl:-right-[13rem]
            top-1/2 -translate-y-1/2
            opacity-[0.17]
          "
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 md:pt-40 md:pb-32">
          <HeroFadeUp delay={0.05}>
            <div className="badge mb-7">
              <Sparkles className="w-3 h-3" />
              Free · Student-Led · Forsyth County
            </div>
          </HeroFadeUp>

          <HeroFadeUp delay={0.14}>
            <h1
              className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.06] max-w-3xl"
              style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
            >
              We teach AI.<br />
              We <span className="brand-gradient-text">build with it</span> too.
            </h1>
          </HeroFadeUp>

          <HeroFadeUp delay={0.24}>
            <p
              className="mt-6 text-lg md:text-xl max-w-2xl leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              Free AI workshops for students and teachers — plus real AI tools
              (chatbots, dashboards, automations) built by our student team for{" "}
              <span style={{ color: "var(--foreground)" }}>
                Forsyth County businesses and nonprofits
              </span>.
            </p>
          </HeroFadeUp>

          <HeroFadeUp delay={0.34}>
            <div className="flex flex-wrap gap-3 mt-10">
              <Link href="/services" className="btn-primary">
                See what we build <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/events" className="btn-ghost">
                <Calendar className="w-4 h-4" />
                Find a workshop
              </Link>
            </div>
          </HeroFadeUp>

          <HeroFadeUp delay={0.44}>
            <p
              className="mt-14 text-sm max-w-lg leading-relaxed border-l-2 pl-4"
              style={{ borderColor: "var(--brand-purple)", color: "var(--muted)" }}
            >
              Run a nonprofit in Forsyth County?{" "}
              <span style={{ color: "var(--foreground)" }}>
                We&apos;ll build your chatbot, dashboard, or automation for free.
              </span>{" "}
              Students get real experience; you get a real tool.
            </p>
          </HeroFadeUp>
        </div>
      </section>

      {/*  Services (bento)  */}
      <section id="services" className="py-24 relative" style={{ background: "var(--bg-alt)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="section-label mb-3">What we build</div>
                <h2
                  className="text-4xl md:text-5xl font-bold"
                  style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                >
                  AI tools for local{" "}
                  <span className="brand-gradient-text">businesses & nonprofits</span>
                </h2>
                <p className="mt-4" style={{ color: "var(--muted)" }}>
                  Our student team designs, builds, and hands off real AI products.{" "}
                  <span style={{ color: "var(--brand-green)", fontWeight: 600 }}>
                    Free for Forsyth nonprofits
                  </span>{" "}
                  — at-cost for local small businesses.
                </p>
              </div>
              <Link
                href="/services"
                className="btn-ghost self-start md:self-auto whitespace-nowrap"
              >
                All services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-5">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.id as keyof typeof serviceIcons];
              const accent = serviceAccents[s.id as keyof typeof serviceAccents];
              const featured = s.featured;
              return (
                <FadeUp
                  key={s.id}
                  delay={i * 0.07}
                  className={featured ? "md:col-span-2" : ""}
                >
                  <a
                    href={contactHref}
                    className="service-card block p-7 md:p-8 h-full group"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ background: `color-mix(in srgb, ${accent} 12%, transparent)` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: accent }} />
                      </div>
                      <span
                        className="text-xs font-semibold uppercase tracking-wider"
                        style={{ color: accent }}
                      >
                        {s.tagline}
                      </span>
                    </div>
                    <h3
                      className="text-xl md:text-2xl font-bold mb-3"
                      style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
                      {s.description}
                    </p>
                    <ul className="space-y-2.5">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2.5 text-sm" style={{ color: "var(--foreground)" }}>
                          <span className="tick">
                            <Check className="w-3 h-3" />
                          </span>
                          {d}
                        </li>
                      ))}
                    </ul>
                    <div
                      className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold transition-transform group-hover:translate-x-1"
                      style={{ color: "var(--brand-purple)" }}
                    >
                      Start a conversation <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </a>
                </FadeUp>
              );
            })}

            {/* Nonprofit callout fills the last bento cell */}
            <FadeUp delay={0.35}>
              <div
                className="service-card p-7 md:p-8 h-full flex flex-col justify-between"
                style={{ background: "linear-gradient(160deg, rgba(52,211,153,0.06), var(--card))" }}
              >
                <div>
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-6"
                    style={{ background: "rgba(52,211,153,0.12)" }}
                  >
                    <HeartHandshake className="w-5 h-5" style={{ color: "var(--brand-green)" }} />
                  </div>
                  <h3
                    className="text-xl font-bold mb-3"
                    style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                  >
                    Run a nonprofit?
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    Every service on this page is free for Forsyth County nonprofits.
                    Students get real-world experience; your mission gets real tools.
                  </p>
                </div>
                <a
                  href={contactHref}
                  className="btn-primary mt-7 self-start text-sm py-2.5 px-5"
                >
                  Tell us what you need
                </a>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/*  Pillars  */}
      <section className="py-24 relative" style={{ background: "var(--background)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="section-label mb-3">Who we serve</div>
              <h2
                className="text-4xl md:text-5xl font-bold"
                style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
              >
                Our <span className="brand-gradient-text">Pillars</span>
              </h2>
              <p className="mt-4 max-w-xl mx-auto" style={{ color: "var(--muted)" }}>
                Four audiences. One mission — make AI feel approachable for everyone in Forsyth County.
              </p>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p, i) => {
              const cfg = pillarConfig[p.id as keyof typeof pillarConfig];
              if (!cfg) return null;
              const { Icon, accent } = cfg;
              return (
                <FadeUp key={p.id} delay={i * 0.08}>
                  <div className="brand-card p-7 h-full">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                      style={{ background: `color-mix(in srgb, ${accent} 12%, transparent)` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: accent }} />
                    </div>
                    <h3
                      className="text-lg font-bold mb-1"
                      style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                    >
                      {p.title}
                    </h3>
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-3"
                      style={{ color: accent }}
                    >
                      {p.tagline}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                      {p.description}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/*  Stats bar  */}
      <section className="py-16" style={{ background: "var(--bg-surf)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "100%", label: "Free Programs", accent: "var(--brand-purple)" },
              { value: "5",    label: "Services Offered", accent: "var(--brand-blue)" },
              { value: "$0",   label: "Cost to Nonprofits", accent: "var(--brand-green)" },
              { value: "2026", label: "Founded", accent: "var(--brand-pink)" },
            ].map(({ value, label, accent }, i) => (
              <FadeUp key={label} delay={i * 0.06} className="text-center">
                <div
                  className="text-4xl font-extrabold mb-1"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: `linear-gradient(135deg, ${accent}, var(--foreground))`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {value}
                </div>
                <div className="text-sm font-medium" style={{ color: "var(--muted)" }}>
                  {label}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/*  Upcoming Events  */}
      <section className="py-24" style={{ background: "var(--background)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="flex items-end justify-between mb-12">
              <div>
                <div className="section-label mb-2">Learn with us</div>
                <h2
                  className="text-3xl md:text-4xl font-bold"
                  style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                >
                  Upcoming Events
                </h2>
                <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                  In-person workshops and free online webinars
                </p>
              </div>
              <Link
                href="/events"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold link-purple"
              >
                All events <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-5">
            {events.slice(0, 2).map((event, i) => (
              <FadeUp key={event.id} delay={i * 0.1}>
                <div className="brand-card p-7 h-full">
                  <div className="flex items-center gap-2 mb-5">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ background: "rgba(96,165,250,0.12)", color: "var(--brand-blue)" }}
                    >
                      {event.type}
                    </span>
                    {event.free && (
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold"
                        style={{ background: "rgba(52,211,153,0.12)", color: "var(--brand-green)" }}
                      >
                        Free
                      </span>
                    )}
                  </div>
                  <h3
                    className="text-xl font-bold mb-2"
                    style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                  >
                    {event.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm mb-3" style={{ color: "var(--muted)" }}>
                    <Calendar className="w-4 h-4" />
                    {event.date} · {event.time}
                  </div>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--muted)" }}>
                    {event.description}
                  </p>
                  <Link
                    href="/events"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold link-purple"
                  >
                    Register free <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/*  Instagram  */}
      <section className="py-24" style={{ background: "var(--bg-alt)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div
              className="service-card p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
            >
              <div className="flex items-start gap-5">
                <div className="ig-gradient w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <InstagramIcon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2
                    className="text-2xl md:text-3xl font-bold"
                    style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                  >
                    Follow the journey
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    Workshop announcements, AI explainers, and behind-the-scenes from the team —
                    all on{" "}
                    <span style={{ color: "var(--foreground)", fontWeight: 600 }}>
                      {socials.instagramHandle}
                    </span>.
                  </p>
                </div>
              </div>
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary whitespace-nowrap"
              >
                <InstagramIcon className="w-4 h-4" />
                Follow on Instagram
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/*  Blog  */}
      <section className="py-24" style={{ background: "var(--background)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="flex items-end justify-between mb-12">
              <div>
                <div className="section-label mb-2">Writing</div>
                <h2
                  className="text-3xl md:text-4xl font-bold"
                  style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                >
                  From the Blog
                </h2>
                <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                  Plain-English writing about AI, learning, and Forsyth.
                </p>
              </div>
              <Link
                href="/blog"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold link-purple"
              >
                All posts <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-5">
            {blogPosts.map((post, i) => (
              <FadeUp key={post.slug} delay={i * 0.08}>
                <Link href={`/blog/${post.slug}`} className="brand-card p-6 h-full flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                        style={{ background: "rgba(139,114,255,0.1)", color: "var(--brand-purple)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3
                    className="font-bold mb-2 line-clamp-2 flex-1"
                    style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                  >
                    {post.title}
                  </h3>
                  <p className="text-sm leading-relaxed line-clamp-2 mb-4" style={{ color: "var(--muted)" }}>
                    {post.excerpt}
                  </p>
                  <p className="text-xs font-medium" style={{ color: "var(--muted)" }}>
                    {post.date}
                  </p>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/*  CTA  */}
      <section className="py-28 relative overflow-hidden" style={{ background: "var(--bg-alt)" }}>
        <div
          className="brand-glow w-[500px] h-[500px] -bottom-32 left-1/2 -translate-x-1/2 opacity-20"
          style={{ background: "var(--brand-purple)" }}
        />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <FadeUp>
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-8"
              style={{ background: "rgba(139,114,255,0.15)", border: "1px solid var(--border)" }}
            >
              <Zap className="w-7 h-7" style={{ color: "var(--brand-purple)" }} />
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold mb-5"
              style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
            >
              Let&apos;s build something for Forsyth.
            </h2>
            <p className="text-lg mb-10" style={{ color: "var(--muted)" }}>
              Whether you want to learn AI, need a tool built, or want to join the team —
              we&apos;d love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={contactHref} className="btn-primary">
                Start a project <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/join" className="btn-ghost">
                Join the Team
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
