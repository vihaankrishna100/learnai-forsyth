import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Heart, Lightbulb, MapPin, Share2, Users } from "lucide-react";
import { pillars, values } from "@/lib/data";
import { PageCTA, PageHero, SectionIntro } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our story",
  description: "Why three Forsyth students started LearnAI—and the community they are building around practical, free AI education.",
};

const beliefIcons = [Users, Share2, Heart];

export default function AboutPage() {
  return (
    <>
      <PageHero
        variant="story"
        eyebrow="Our story"
        title={<>Technology moves fast.<br /><span>People deserve a way in.</span></>}
        description="LearnAI started with a simple frustration: the tools shaping our future were becoming more powerful, while learning how to use them still felt expensive, intimidating, or vague."
      >
        <div className="story-hero-card">
          <div className="story-card-brand">
            <Image src="/logo-mark.png" alt="" width={68} height={68} />
            <div><strong>LearnAI</strong><span>Forsyth County, Georgia</span></div>
          </div>
          <div className="story-card-lines">
            <span><BookOpen aria-hidden="true" /> Learn here</span>
            <span><Lightbulb aria-hidden="true" /> Build here</span>
            <span><Heart aria-hidden="true" /> Give back here</span>
          </div>
          <p>Local on purpose. Open to everyone.</p>
        </div>
      </PageHero>

      <section className="inner-section story-origin">
        <div className="inner-shell story-origin-grid">
          <div className="story-origin-sticky">
            <p className="section-kicker">The beginning</p>
            <h2>It started with the questions people were afraid to ask.</h2>
          </div>
          <div className="story-chapters">
            <article><span>01</span><h3>We noticed the gap.</h3><p>Students were using AI without understanding it. Teachers were being asked to respond without enough support. Local organizations knew AI mattered, but not where to begin.</p></article>
            <article><span>02</span><h3>We started where we could.</h3><p>Our first educational work has happened through social media: plain-English ideas, practical examples, and an invitation to keep asking questions.</p></article>
            <article><span>03</span><h3>Now we are building the next step.</h3><p>Our first in-person workshop is planned for the next few months, while the broader curriculum remains openly in development.</p></article>
          </div>
        </div>
      </section>

      <section className="inner-section inner-alt">
        <div className="inner-shell">
          <SectionIntro
            eyebrow="What makes us different"
            title={<>Not a tech club.<br /><span className="brand-gradient-text">A community promise.</span></>}
            description="We care less about sounding impressive and more about whether someone leaves feeling capable."
          />
          <div className="belief-grid">
            {values.map((value, index) => {
              const Icon = beliefIcons[index];
              return (
                <article className="belief-card" key={value.title}>
                  <span className="belief-number">0{index + 1}</span>
                  <Icon aria-hidden="true" />
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-shell">
          <SectionIntro
            eyebrow="One mission, four doorways"
            title="Who we build with"
            description="AI literacy changes shape depending on who is in the room. We meet each group where they are."
          />
          <div className="story-pillar-list">
            {pillars.map((pillar, index) => (
              <article key={pillar.id}>
                <span>0{index + 1}</span>
                <div><p>{pillar.tagline}</p><h3>{pillar.title}</h3></div>
                <p>{pillar.description}</p>
                <Link href={pillar.id === "students" || pillar.id === "teachers" ? "/curriculum" : "/services"} aria-label={`Learn more for ${pillar.title}`}>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <div className="story-local-note">
            <MapPin aria-hidden="true" />
            <p><strong>Forsyth first.</strong> We are building depth in one community before chasing scale everywhere else.</p>
          </div>
        </div>
      </section>

      <PageCTA
        variant="story"
        eyebrow="The next chapter needs more people"
        title={<>LearnAI is still becoming.<br />Help shape what comes next.</>}
        description="Help shape a future session, connect us with your school, offer a project, or learn with us on social media today."
        primary={{ label: "Find your place", href: "/join" }}
        secondary={{ label: "Meet the team", href: "/team" }}
      />
    </>
  );
}
