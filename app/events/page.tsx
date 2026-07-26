import { events, socials } from "@/lib/data";
import { ArrowRight, Calendar, Clock, MapPin, School, Sparkles, Users } from "lucide-react";
import { PageCTA, PageHero, SectionIntro } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description: "Hands-on LearnAI workshops, community sessions, and learning programs in Forsyth County, Georgia.",
};

const interestHref = `mailto:${socials.email}?subject=Keep%20me%20posted%20about%20LearnAI%20events`;

export default function EventsPage() {
  return (
    <>
      <PageHero
        variant="poster"
        eyebrow="Learn in the room with us"
        title={<>Questions welcome.<br /><span>Laptops optional.</span></>}
        description="Our events are built for participation, not passive listening. Expect plain language, real examples, and enough space to try things yourself."
      >
        <div className="event-ticket-card">
          <div className="ticket-punch ticket-punch-one" /><div className="ticket-punch ticket-punch-two" />
          <p>Next LearnAI season</p><h3>Community workshops<br />are being planned.</h3>
          <div className="ticket-details"><span><MapPin aria-hidden="true" /> Forsyth County</span><span><Users aria-hidden="true" /> Beginners welcome</span><span><Sparkles aria-hidden="true" /> Free programs</span></div>
          <a href={interestHref}>Get the first invite <ArrowRight aria-hidden="true" /></a>
        </div>
      </PageHero>

      <section className="inner-section">
        <div className="inner-shell">
          <SectionIntro
            eyebrow="The kinds of rooms we create"
            title={<>Not lectures.<br /><span className="brand-gradient-text">Shared working sessions.</span></>}
            description="We design every format around a specific group and a useful outcome."
          />
          <div className="event-format-grid">
            {[
              [School, "Student build labs", "A first AI project, made alongside peers and mentors. Messy drafts encouraged."],
              [Users, "Teacher working sessions", "Classroom-ready tools, honest policy conversations, and time to test before adopting."],
              [Sparkles, "Community roundtables", "A jargon-free place for nonprofits, families, and local leaders to ask what AI means for their work."],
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
            eyebrow="Our 2026 pilot season"
            title="What we set out to test"
            description="These early program concepts shaped the formats we are refining now. Dates are preserved here as part of the story—not as active registrations."
          />
          <div className="event-archive-list">
            {events.map((event, index) => (
              <article key={event.id}>
                <div className="archive-index">{String(index + 1).padStart(2, "0")}</div>
                <div className="archive-main"><div><span>{event.type}</span><span>{event.audience}</span></div><h3>{event.title}</h3><p>{event.description}</p></div>
                <div className="archive-details"><span><Calendar aria-hidden="true" /> {event.date}</span><span><Clock aria-hidden="true" /> {event.time}</span><span><MapPin aria-hidden="true" /> {event.location}</span></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="host-workshop-band">
        <div className="inner-shell"><div><p className="section-kicker">Bring LearnAI to your people</p><h2>Your room. Your questions.<br />A workshop shaped around both.</h2></div><div><p>Schools, libraries, nonprofits, and community groups can request a tailored session. Tell us who is coming and what they are curious about.</p><a href={`mailto:${socials.email}?subject=Workshop%20request`}>Request a workshop <ArrowRight aria-hidden="true" /></a></div></div>
      </section>

      <PageCTA
        variant="poster"
        eyebrow="We are planning the next calendar"
        title={<>Be the first to know<br />when a new seat opens.</>}
        description="Send us a quick note and tell us whether you are a student, educator, parent, nonprofit, or simply curious."
        primary={{ label: "Join the event list", href: interestHref, external: true }}
        secondary={{ label: "Learn online", href: "/webinars" }}
      />
    </>
  );
}
