import Link from "next/link";
import { ArrowRight, Clock, Headphones, MessageCircle, Play, Radio, User, Video } from "lucide-react";
import { socials, webinars } from "@/lib/data";
import { PageCTA, PageHero, SectionIntro } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learn online",
  description: "Free, beginner-friendly LearnAI webinars and online learning sessions for the Forsyth community.",
};

const listHref = `mailto:${socials.email}?subject=LearnAI%20online%20session%20updates`;

export default function WebinarsPage() {
  return (
    <>
      <PageHero
        variant="broadcast"
        eyebrow="Learn online"
        title={<>Come as you are.<br /><span>Leave with something useful.</span></>}
        description="Short, live sessions for people who want clarity without another three-hour video or a tab full of unexplained acronyms."
      >
        <div className="webinar-player-card">
          <div className="player-window"><div className="player-wave" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /></div><span className="player-play" aria-hidden="true"><Play /></span></div>
          <div className="player-meta"><span>LearnAI live</span><strong>AI, explained like a person.</strong><small>Questions stay on. Jargon stays off.</small></div>
        </div>
      </PageHero>

      <section className="inner-section">
        <div className="inner-shell">
          <SectionIntro eyebrow="What live feels like" title="More conversation than broadcast." description="Every session is designed around participation, so you can test an idea while someone is there to help." />
          <div className="online-promise-grid">
            {[
              [Radio, "Live and focused", "One clear topic, one useful outcome, and no hour-long preamble."],
              [MessageCircle, "Questions encouraged", "Ask the basic thing, the specific thing, or the thing everyone else is quietly wondering."],
              [Headphones, "Replay-friendly", "When recordings are available, registered learners get a link and a simple recap."],
            ].map(([Icon, title, copy], index) => { const OnlineIcon = Icon as typeof Radio; return <article key={String(title)}><span>0{index + 1}</span><OnlineIcon aria-hidden="true" /><h3>{String(title)}</h3><p>{String(copy)}</p></article>; })}
          </div>
        </div>
      </section>

      <section className="inner-section inner-alt">
        <div className="inner-shell">
          <SectionIntro eyebrow="From the first LearnAI season" title="Sessions that shaped the series" description="Our pilot webinars helped us learn what students, teachers, and local organizations wanted explained next. New dates are being planned." />
          <div className="webinar-library">
            {webinars.map((webinar, index) => (
              <article key={webinar.id}>
                <div className="webinar-library-icon"><Video aria-hidden="true" /><span>0{index + 1}</span></div>
                <div className="webinar-library-copy"><div><span>Free</span><span>Pilot session</span></div><h3>{webinar.title}</h3><p>{webinar.description}</p><footer><span><Clock aria-hidden="true" /> {webinar.date} · {webinar.time}</span><span><User aria-hidden="true" /> {webinar.host}</span></footer></div>
              </article>
            ))}
          </div>
          <div className="webinar-status-note"><span>New calendar in progress</span><p>We would rather announce real sessions than fill this page with placeholder dates. Join the update list and we will send the next one when it is ready.</p><a href={listHref}>Keep me posted <ArrowRight aria-hidden="true" /></a></div>
        </div>
      </section>

      <section className="online-bridge">
        <div className="inner-shell"><div><p className="section-kicker">Prefer learning at your own pace?</p><h2>The curriculum never closes.</h2></div><p>Use the same plain-English learning paths whenever you have time, then bring the questions to a live session later.</p><Link href="/curriculum">Explore the curriculum <ArrowRight aria-hidden="true" /></Link></div>
      </section>

      <PageCTA
        variant="broadcast"
        eyebrow="Next session, straight to your inbox"
        title={<>No spam. Just a note<br />when we are going live.</>}
        description="Tell us what you want to learn and we may turn it into an upcoming session."
        primary={{ label: "Join online updates", href: listHref, external: true }}
        secondary={{ label: "See in-person events", href: "/events" }}
      />
    </>
  );
}
