import Link from "next/link";
import { ArrowRight, Headphones, MessageCircle, Play, Radio } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { socials } from "@/lib/data";
import { PageCTA, PageHero, SectionIntro } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online learning coming soon",
  description: "LearnAI currently teaches through social media and is planning live online learning for the future.",
};

const listHref = `mailto:${socials.email}?subject=LearnAI%20online%20learning%20updates`;

export default function WebinarsPage() {
  return (
    <>
      <PageHero
        variant="broadcast"
        eyebrow="Live online sessions are still ahead"
        title={<>Social lessons now.<br /><span>Live learning later.</span></>}
        description="We have not hosted a LearnAI webinar yet. Today, our educational work happens through social media; live online sessions are something we plan to build thoughtfully in the future."
      >
        <div className="webinar-player-card">
          <div className="player-window"><div className="player-wave" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /></div><span className="player-play" aria-hidden="true"><Play /></span></div>
          <div className="player-meta"><span>Coming later</span><strong>LearnAI live, when it is ready.</strong><small>No fake replays. No placeholder sessions.</small></div>
        </div>
      </PageHero>

      <section className="inner-section">
        <div className="inner-shell">
          <SectionIntro eyebrow="What we hope live learning becomes" title="More conversation than broadcast." description="These are the principles we plan to use when our first online session is ready." />
          <div className="online-promise-grid">
            {[
              [Radio, "Live and focused", "One clear topic, one useful outcome, and no hour-long preamble."],
              [MessageCircle, "Questions encouraged", "A future space for the basic question, the specific question, and the one everyone else is quietly wondering."],
              [Headphones, "Useful after the call", "When recordings eventually exist, we plan to pair them with a simple recap and practical next steps."],
            ].map(([Icon, title, copy], index) => { const OnlineIcon = Icon as typeof Radio; return <article key={String(title)}><span>0{index + 1}</span><OnlineIcon aria-hidden="true" /><h3>{String(title)}</h3><p>{String(copy)}</p></article>; })}
          </div>
        </div>
      </section>

      <section className="inner-section inner-alt">
        <div className="inner-shell">
          <SectionIntro eyebrow="Where to learn today" title="Start with what is actually live." description="Our Instagram is the only LearnAI teaching channel active right now. That is where we share beginner-friendly ideas while the larger program takes shape." />
          <div className="webinar-status-note"><span>Teaching now: social media</span><p>Follow along for practical AI explanations, updates from the team, and the first announcement when a live online session becomes real.</p><a href={socials.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon aria-hidden="true" /> Follow {socials.instagramHandle}</a></div>
        </div>
      </section>

      <section className="online-bridge">
        <div className="inner-shell"><div><p className="section-kicker">Curious what comes next?</p><h2>Preview the learning roadmap.</h2></div><p>The curriculum page shows the topics we are developing for future workshops and online sessions. It is a plan—not a finished course library.</p><Link href="/curriculum">See what we are building <ArrowRight aria-hidden="true" /></Link></div>
      </section>

      <PageCTA
        variant="broadcast"
        eyebrow="No dates until the dates are real"
        title={<>We will send one note<br />when live learning begins.</>}
        description="Tell us what you want to learn and we may turn it into a future session."
        primary={{ label: "Join online updates", href: listHref, external: true }}
        secondary={{ label: "First workshop coming soon", href: "/events" }}
      />
    </>
  );
}
