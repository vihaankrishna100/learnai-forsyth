"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Check,
  FileText,
  GraduationCap,
  Heart,
  Lightbulb,
  School,
  Sparkles,
  Users,
} from "lucide-react";
import { pillars, services, socials, teamMembers } from "@/lib/data";

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const paths = [
  {
    number: "01",
    word: "Learn it.",
    text: "Plain-English social posts today, with a fuller curriculum and friendly workshops being built for the months ahead.",
    href: "/curriculum",
    link: "Preview the learning roadmap",
    icon: GraduationCap,
  },
  {
    number: "02",
    word: "Build it.",
    text: "Real projects for real local organizations, guided by curiosity and grounded in what people actually need.",
    href: "/services",
    link: "See what we build",
    icon: Lightbulb,
  },
  {
    number: "03",
    word: "Pass it on.",
    text: "Open resources, peer mentoring, and a community that gets smarter when knowledge moves freely.",
    href: "/about",
    link: "Meet the mission",
    icon: Heart,
  },
];

const pillarIcons = [GraduationCap, School, BriefcaseBusiness, Users];
const serviceIcons = [Bot, BarChart3, FileText];

// Real orgs we built and staff-tested prototypes for — same names already public on /services.
// Marks come from each org's own site; the strip renders them monochrome (see .hero-marquee-row img).
const heroOrgLogos: Record<string, { src: string; width: number; height: number } | null> = {
  "the-place": { src: "/partners/the-place.webp", width: 399, height: 71 },
  "bald-ridge-lodge": { src: "/partners/bald-ridge-lodge.webp", width: 381, height: 152 },
  "mentor-me": { src: "/partners/mentor-me-north-georgia.png", width: 394, height: 127 },
};
const heroOrgs = services.map((service) => ({
  id: service.id,
  name: service.title,
  logo: heroOrgLogos[service.id] ?? null,
}));
const heroOrgSet = [...heroOrgs, ...heroOrgs];

export default function Home() {
  const founders = teamMembers.filter((member) => member.image).slice(0, 3);

  return (
    <>
      <section className="home-hero">
        <div className="hero-noise" aria-hidden="true" />
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />

        <div className="hero-shell">
          <div className="hero-copy">
            <motion.div
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="eyebrow-dot" />
              Student-led in Forsyth County
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              AI belongs
              <span className="hero-gradient-line">to everyone.</span>
            </motion.h1>

            <motion.p
              className="hero-intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              We teach our community how to actually use AI — in plain English, for free.
              Lessons are live now, and our first workshop lands in the months ahead.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
            >
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="btn-primary btn-large">
                Start learning — it’s free <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link href="/join" className="btn-text">
                Get involved <span aria-hidden="true">↗</span>
              </Link>
            </motion.div>

            <motion.div
              className="hero-proof"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.42 }}
            >
              <div className="proof-faces" aria-hidden="true">
                {founders.map((founder) => (
                  <Image
                    key={founder.name}
                    src={founder.image!}
                    alt=""
                    width={38}
                    height={38}
                  />
                ))}
              </div>
              <p>
                <strong>Built by three Forsyth County students.</strong>
                <span>Teaching what we wish someone had taught us.</span>
              </p>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            aria-label="LearnAI community learning illustration"
          >
            <div className="visual-grid" aria-hidden="true" />
            <div className="visual-ring ring-one" aria-hidden="true" />
            <div className="visual-ring ring-two" aria-hidden="true" />

            <div className="brand-center">
              <div className="brand-center-glow" aria-hidden="true" />
              <Image src="/logo-mark.png" alt="LearnAI" width={190} height={190} priority />
              <span>LearnAI</span>
            </div>

            <div className="floating-card lesson-card">
              <div className="card-topline">
                <span>Today’s tiny lesson</span>
                <span className="status-dot" />
              </div>
              <p>What makes a prompt useful?</p>
              <div className="prompt-chips">
                <span>context</span><span>goal</span><span>voice</span>
              </div>
            </div>

            <div className="floating-card progress-card">
              <div className="progress-head">
                <span>Your path</span>
                <strong>72%</strong>
              </div>
              <div className="progress-track"><span /></div>
              <ul>
                <li><Check aria-hidden="true" /> Ask better questions</li>
                <li><Check aria-hidden="true" /> Build something useful</li>
                <li className="is-next"><span /> Share what you learned</li>
              </ul>
            </div>

            <div className="floating-note">
              <span className="note-spark">✦</span>
              <p>“Wait—I can actually do this.”</p>
              <small>The feeling we are building toward</small>
            </div>

            <span className="orbit-dot dot-one" aria-hidden="true" />
            <span className="orbit-dot dot-two" aria-hidden="true" />
            <span className="orbit-dot dot-three" aria-hidden="true" />
          </motion.div>
        </div>

        <div className="hero-values" aria-label="Our commitments">
          <span>100% free education</span>
          <span>Real-world projects</span>
          <span>People before platforms</span>
          <span>Forsyth County, GA</span>
        </div>

        <div className="hero-marquee">
          <p className="hero-marquee-label">
            Prototypes built and staff-tested with local organizations
          </p>
          <div className="hero-marquee-track">
            <div className="hero-marquee-row">
              {[...heroOrgSet, ...heroOrgSet].map((org, index) => {
                const isClone = index >= heroOrgSet.length;
                return (
                  <span
                    key={`${org.id}-${index}`}
                    className={`logo-${org.id}${isClone ? " is-clone" : ""}`}
                    aria-hidden={isClone || undefined}
                  >
                    {org.logo ? (
                      <Image
                        src={org.logo.src}
                        alt={org.name}
                        width={org.logo.width}
                        height={org.logo.height}
                      />
                    ) : (
                      org.name
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto-section">
        <div className="section-shell">
          <Reveal className="manifesto-heading">
            <p className="section-kicker">Our kind of AI education</p>
            <h2>Less “future of everything.”<br /><em>More useful by Tuesday.</em></h2>
            <p className="section-deck">
              We make intimidating technology feel understandable, practical, and genuinely
              worth caring about.
            </p>
          </Reveal>

          <div className="path-grid">
            {paths.map((path, index) => {
              const Icon = path.icon;
              return (
                <Reveal key={path.word} delay={index * 0.08} className="path-card">
                  <div className="path-card-top">
                    <span>{path.number}</span>
                    <Icon aria-hidden="true" />
                  </div>
                  <h3>{path.word}</h3>
                  <p>{path.text}</p>
                  <Link href={path.href}>
                    {path.link} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="human-section">
        <div className="section-shell human-grid">
          <Reveal className="human-portrait">
            <div className="portrait-backdrop" aria-hidden="true">local<br />on purpose.</div>
            <div className="founder-collage">
              {founders.map((founder, index) => (
                <figure key={founder.name} className={`founder-photo founder-${index + 1}`}>
                  <Image
                    src={founder.image!}
                    alt={founder.name}
                    width={260}
                    height={320}
                    sizes="(max-width: 768px) 44vw, 240px"
                  />
                  <figcaption>{founder.name.split(" ")[0]}</figcaption>
                </figure>
              ))}
            </div>
            <div className="hand-note">yes, actual humans →</div>
          </Reveal>

          <Reveal className="human-copy" delay={0.1}>
            <p className="section-kicker">Born in Forsyth</p>
            <h2>Made here, by people who live here.</h2>
            <p className="human-lead">
              We’re three Forsyth students who kept seeing the same problem: AI was moving
              fast, while practical education felt expensive, intimidating, or vague.
            </p>
            <p>
              So we started building the thing we wished existed. Today that begins with
              social content; next comes a welcoming first workshop and a fuller curriculum.
            </p>
            <div className="human-links">
              <Link href="/team" className="btn-primary">
                Meet the team <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="btn-text">
                Follow the journey <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="people-section">
        <div className="section-shell">
          <Reveal className="split-heading">
            <div>
              <p className="section-kicker">A seat for every kind of learner</p>
              <h2>Start exactly where you are.</h2>
            </div>
            <p>
              Different starting points, one goal: build learning that gives people more
              clarity, more confidence, and something useful to try next.
            </p>
          </Reveal>

          <div className="people-grid">
            {pillars.map((pillar, index) => {
              const Icon = pillarIcons[index];
              return (
                <Reveal key={pillar.id} delay={index * 0.06} className="people-card">
                  <div className="people-card-number">0{index + 1}</div>
                  <Icon aria-hidden="true" />
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <span className="people-tag">{pillar.tagline}</span>
                </Reveal>
              );
            })}
          </div>

          <div className="impact-strip">
            <div><strong>100%</strong><span>free social learning</span></div>
            <div><strong>4</strong><span>audiences we are designing for</span></div>
            <div><strong>1</strong><span>county we call home</span></div>
            <div><strong>0</strong><span>jargon required</span></div>
          </div>
        </div>
      </section>

      <section className="build-section">
        <div className="section-shell">
          <Reveal className="build-heading">
            <p className="section-kicker">Learning gets real when you make something</p>
            <h2>We don’t just talk about AI.<br /><span>We put it to work.</span></h2>
          </Reveal>

          <div className="build-grid">
            {services.slice(0, 3).map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <Reveal key={service.id} delay={index * 0.08} className={`build-card build-card-${index + 1}`}>
                  <div className="build-icon"><Icon aria-hidden="true" /></div>
                  <p className="build-tag">{service.tagline}</p>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.deliverables.slice(0, 2).map((item) => (
                      <li key={item}><Check aria-hidden="true" /> {item}</li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}

            <Reveal className="nonprofit-card" delay={0.22}>
              <div>
                <span className="nonprofit-icon"><Heart aria-hidden="true" /></span>
                <p className="section-kicker">For Forsyth nonprofits</p>
                <h3>Your mission is the budget.</h3>
                <p>
                  Our builds are free for local nonprofits. You get a useful tool; students
                  get meaningful experience. Everyone wins.
                </p>
              </div>
              <Link href="/services">
                Tell us what you need <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-orbit" aria-hidden="true" />
        <div className="closing-shell">
          <Reveal>
            <p className="section-kicker">Your next question is a good one</p>
            <h2>Bring your curiosity.<br />We’ll bring the whiteboard.</h2>
            <p>
              Learn with us, build with us, or help us make practical AI education
              available to more people in Forsyth County.
            </p>
            <div className="closing-actions">
              <Link href="/events" className="btn-light">
                Workshops coming soon <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/join" className="btn-outline-light">Join LearnAI</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
