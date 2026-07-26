import { ArrowRight, CalendarDays, MapPin, School, Sparkles, Users } from "lucide-react";
import { socials } from "@/lib/data";
import { PageCTA, PageHero, SectionIntro } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workshops coming soon",
  description: "LearnAI is planning its first free, beginner-friendly workshop in Forsyth County for the next few months.",
};

const interestHref = `mailto:${socials.email}?subject=Keep%20me%20posted%20about%20the%20first%20LearnAI%20workshop`;

export default function EventsPage() {
  return (
    <>
      <PageHero
        variant="poster"
        eyebrow="Our first workshop is coming soon"
        title={<>The first room<br /><span>is still ahead of us.</span></>}
        description="We have not hosted an in-person workshop yet. We are planning our first beginner-friendly session for the next few months, and we will share the date and location as soon as they are real."
      >
        <div className="event-ticket-card">
          <div className="ticket-punch ticket-punch-one" /><div className="ticket-punch ticket-punch-two" />
          <p>First LearnAI workshop</p><h3>Planned for the<br />next few months.</h3>
          <div className="ticket-details"><span><CalendarDays aria-hidden="true" /> Date coming soon</span><span><MapPin aria-hidden="true" /> Forsyth County</span><span><Users aria-hidden="true" /> Beginners welcome</span></div>
          <a href={interestHref}>Get the first invite <ArrowRight aria-hidden="true" /></a>
        </div>
      </PageHero>

      <section className="inner-section">
        <div className="inner-shell">
          <SectionIntro
            eyebrow="What we are planning"
            title={<>Three ideas.<br /><span className="brand-gradient-text">One honest first step.</span></>}
            description="These are formats we hope to grow into after the first pilot. They are plans, not past programs."
          />
          <div className="event-format-grid">
            {[
              [School, "Student build labs", "A future space for students to try a first AI project alongside peers and mentors."],
              [Users, "Teacher working sessions", "Planned conversations about classroom tools, responsible use, and what educators actually need."],
              [Sparkles, "Community roundtables", "A future jargon-free room for families, nonprofits, and local leaders to ask practical questions."],
            ].map(([Icon, title, copy], index) => {
              const EventIcon = Icon as typeof School;
              return <article key={String(title)}><span>0{index + 1}</span><EventIcon aria-hidden="true" /><h3>{String(title)}</h3><p>{String(copy)}</p></article>;
            })}
          </div>
        </div>
      </section>

      <section className="inner-section inner-alt">
        <div className="inner-shell">
          <SectionIntro
            eyebrow="Where things actually stand"
            title="No pretend archive. Just the real timeline."
            description="We would rather be clear about being early than make LearnAI look more established than it is."
          />
          <div className="event-archive-list">
            <article>
              <div className="archive-index">01</div>
              <div className="archive-main"><div><span>Happening now</span><span>Online</span></div><h3>Learning through social media</h3><p>Our educational work so far has been the beginner-friendly content we share on Instagram.</p></div>
              <div className="archive-details"><span><Sparkles aria-hidden="true" /> Live now</span><span><MapPin aria-hidden="true" /> Wherever you are</span></div>
            </article>
            <article>
              <div className="archive-index">02</div>
              <div className="archive-main"><div><span>Coming next</span><span>In person</span></div><h3>Our first beginner workshop</h3><p>We are designing the first session now and expect it to happen within the next few months.</p></div>
              <div className="archive-details"><span><CalendarDays aria-hidden="true" /> Date TBD</span><span><MapPin aria-hidden="true" /> Forsyth County</span></div>
            </article>
            <article>
              <div className="archive-index">03</div>
              <div className="archive-main"><div><span>After the pilot</span><span>Shaped by feedback</span></div><h3>The next LearnAI calendar</h3><p>What we offer next will be based on what the first group finds useful—not a schedule invented in advance.</p></div>
              <div className="archive-details"><span><Users aria-hidden="true" /> Community-led</span></div>
            </article>
          </div>
        </div>
      </section>

      <section className="host-workshop-band">
        <div className="inner-shell"><div><p className="section-kicker">Help shape the first one</p><h2>What would make a first<br />workshop worth attending?</h2></div><div><p>If you are a student, educator, parent, nonprofit, or simply curious, tell us what you would want explained or built into the first session.</p><a href={`mailto:${socials.email}?subject=An%20idea%20for%20the%20first%20LearnAI%20workshop`}>Share an idea <ArrowRight aria-hidden="true" /></a></div></div>
      </section>

      <PageCTA
        variant="poster"
        eyebrow="Date and location still to come"
        title={<>Be the first to know<br />when the first seat opens.</>}
        description="Send us a quick note and we will let you know when the first workshop is officially scheduled."
        primary={{ label: "Join the workshop list", href: interestHref, external: true }}
        secondary={{ label: "See what we plan to teach", href: "/curriculum" }}
      />
    </>
  );
}
