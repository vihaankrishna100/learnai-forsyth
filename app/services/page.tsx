import Link from "next/link";
import { ArrowRight, ArrowUpRight, BarChart3, Bot, Check, FileText, HeartHandshake, MessageSquare, Presentation, Rocket, Workflow } from "lucide-react";
import { services, socials } from "@/lib/data";
import { PageCTA, PageHero, SectionIntro } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community builds",
  description: "Practical AI tools built by LearnAI students for Forsyth County nonprofits and small businesses.",
};

const icons = { chatbots: Bot, dashboards: BarChart3, "resume-builder": FileText, automation: Workflow, training: Presentation } as const;
const contactHref = `mailto:${socials.email}?subject=Project%20idea%20for%20LearnAI%20Forsyth`;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        variant="blueprint"
        eyebrow="Community builds"
        title={<>Useful AI.<br /><span>Built with you, not at you.</span></>}
        description="Our student team turns real local problems into thoughtful tools—then makes sure the people using them feel confident owning what comes next."
      >
        <div className="build-brief-card">
          <div className="brief-card-top"><span>Community project brief</span><span>Open</span></div>
          <h3>“We spend hours answering the same questions.”</h3>
          <div className="brief-arrow">↓</div>
          <div className="brief-solution"><Bot aria-hidden="true" /><div><strong>A friendly FAQ assistant</strong><span>Built around your voice and your actual information.</span></div></div>
          <p>No buzzwords in the handoff. Promise.</p>
        </div>
      </PageHero>

      <section className="inner-section inner-alt">
        <div className="inner-shell">
          <SectionIntro
            eyebrow="What we can make together"
            title={<>Small team.<br /><span className="brand-gradient-text">Surprisingly useful builds.</span></>}
            description="We choose projects where students can learn deeply and a local organization can feel the difference."
          />
          <div className="services-editorial-grid">
            {services.map((service, index) => {
              const Icon = icons[service.id as keyof typeof icons];
              return (
                <article key={service.id} className={`service-editorial-card service-tone-${(index % 4) + 1}`}>
                  <div className="service-editorial-top"><span>0{index + 1}</span><Icon aria-hidden="true" /></div>
                  <p className="service-editorial-tag">{service.tagline}</p>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  <ul>{service.deliverables.map((item) => <li key={item}><Check aria-hidden="true" /> {item}</li>)}</ul>
                  <a href={contactHref}>Talk through an idea <ArrowUpRight aria-hidden="true" /></a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-shell service-process-grid">
          <SectionIntro
            eyebrow="How the work feels"
            title="Clear at every step."
            description="You should never have to wonder what we are building, why it matters, or what happens after launch."
          />
          <div className="service-process-list">
            {[
              [MessageSquare, "Listen first", "We start with the work—not the technology. What is frustrating? Repetitive? Easy to lose?"],
              [Workflow, "Make it tangible", "A working first version arrives early, so you can react to something real instead of a slide deck."],
              [Rocket, "Hand over confidence", "Our goal is to launch, document, explain, and stay close enough that the tool never feels like a black box."],
            ].map(([Icon, title, copy], index) => {
              const ProcessIcon = Icon as typeof MessageSquare;
              return <article key={String(title)}><span>0{index + 1}</span><ProcessIcon aria-hidden="true" /><div><h3>{String(title)}</h3><p>{String(copy)}</p></div></article>;
            })}
          </div>
        </div>
      </section>

      <section className="inner-section inner-alt">
        <div className="inner-shell nonprofit-feature">
          <div className="nonprofit-feature-icon"><HeartHandshake aria-hidden="true" /></div>
          <div><p className="section-kicker">Forsyth County nonprofits</p><h2>Your mission is the budget.</h2></div>
          <div><p>Qualifying local nonprofits pay nothing. Your organization gets something useful; our students get to learn through work that matters.</p><a href={contactHref}>Tell us what would help <ArrowRight aria-hidden="true" /></a></div>
        </div>
      </section>

      <PageCTA
        variant="blueprint"
        eyebrow="No polished brief required"
        title={<>Start with the messy version<br />of the problem.</>}
        description="A 30-minute conversation is enough to find out whether AI belongs in the solution. We will tell you honestly if it does not."
        primary={{ label: "Start a conversation", href: contactHref, external: true }}
        secondary={{ label: "Our learning roadmap", href: "/curriculum" }}
      />
    </>
  );
}
