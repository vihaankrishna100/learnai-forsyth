import Link from "next/link";
import { ArrowRight, Check, Clock, Heart, Mail, MessageCircle, Sparkles } from "lucide-react";
import { openRoles, socials } from "@/lib/data";
import { PageHero, SectionIntro } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join LearnAI",
  description: "Volunteer with LearnAI Forsyth and help make practical AI education more welcoming and accessible.",
};

const mailto = (title: string) => `mailto:${socials.email}?subject=${encodeURIComponent(`I want to help with ${title}`)}&body=${encodeURIComponent(`Hi LearnAI team,\n\nI'd love to help with the ${title} role.\n\nA little about me:\n\nWhy this work matters to me:\n\nThanks!`)}`;

export default function JoinPage() {
  return (
    <>
      <PageHero
        variant="invitation"
        eyebrow="Join LearnAI"
        title={<>Bring what you know.<br /><span>Learn the rest with us.</span></>}
        description="You do not need an AI degree, a polished portfolio, or the loudest voice in the room. You need care, follow-through, and a reason this mission matters to you."
      >
        <div className="join-note-card">
          <div className="join-note-tape" aria-hidden="true" />
          <p>We would love to meet people who are…</p>
          <ul><li><Check aria-hidden="true" /> patient with beginners</li><li><Check aria-hidden="true" /> curious without pretending</li><li><Check aria-hidden="true" /> willing to show up</li></ul>
          <span>Perfect is not on the list.</span>
        </div>
      </PageHero>

      <section className="inner-section join-fit-section">
        <div className="inner-shell">
          <SectionIntro eyebrow="You might belong here if" title="The person matters more than the résumé." description="We are building a culture people can feel—not a checklist people have to perform for." />
          <div className="join-fit-grid">
            {[
              [Heart, "You care about teaching", "You enjoy the moment when something finally clicks for someone else."],
              [Clock, "You can follow through", "A few reliable hours are more valuable than a big promise that disappears."],
              [MessageCircle, "You communicate kindly", "Our learners arrive with different contexts, confidence levels, and questions."],
            ].map(([Icon, title, copy], index) => { const FitIcon = Icon as typeof Heart; return <article key={String(title)}><span>0{index + 1}</span><FitIcon aria-hidden="true" /><h3>{String(title)}</h3><p>{String(copy)}</p></article>; })}
          </div>
        </div>
      </section>

      <section className="inner-section inner-alt">
        <div className="inner-shell">
          <SectionIntro eyebrow="Open roles" title={<>Real responsibility.<br /><span className="brand-gradient-text">Room to make it yours.</span></>} description="Every role is volunteer-based and flexible. We care about clear expectations, useful work, and not wasting your time." />
          <div className="role-list">
            {openRoles.map((role, index) => (
              <article key={role.id}>
                <div className="role-list-index">{String(index + 1).padStart(2, "0")}</div>
                <div className="role-list-main"><div><span>{role.audience}</span><span>Volunteer</span></div><h2>{role.title}</h2><p>{role.summary}</p></div>
                <div className="role-list-fit"><p>Looks like</p><ul>{role.looksLike.map((item) => <li key={item}><Check aria-hidden="true" /> {item}</li>)}</ul></div>
                <a href={mailto(role.title)}>Apply by email <ArrowRight aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="join-process">
        <div className="inner-shell"><div><p className="section-kicker">Applying should feel human too</p><h2>No portal. No cover-letter theater.</h2><p>Click a role, send a real note, and tell us what pulls you toward the work. We read every message and usually reply within a week.</p></div><div className="join-process-steps"><span><strong>01</strong>Choose a role—or invent one.</span><span><strong>02</strong>Tell us who you are.</span><span><strong>03</strong>Have a conversation with the team.</span></div></div>
      </section>

      <section className="join-final-card">
        <div className="join-final-orbit" aria-hidden="true" />
        <div><Sparkles aria-hidden="true" /><p className="section-kicker">No exact fit?</p><h2>Good people rarely fit neatly in a dropdown.</h2><p>If the mission feels like yours, write anyway. Tell us what you are good at and what you want to learn.</p><div><a href={`mailto:${socials.email}?subject=I%20want%20to%20help%20LearnAI`} className="btn-light">Introduce yourself <Mail aria-hidden="true" /></a><Link href="/team" className="btn-outline-light">Meet the team</Link></div></div>
      </section>
    </>
  );
}
