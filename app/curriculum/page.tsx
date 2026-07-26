import { ArrowRight, BookOpen, BriefcaseBusiness, Clock, GraduationCap, School, Sparkles } from "lucide-react";
import { curriculum, socials } from "@/lib/data";
import { PageCTA, PageHero } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning roadmap",
  description: "Preview the free AI curriculum LearnAI is developing for future workshops in Forsyth County.",
};

const trackMeta = {
  students: { icon: GraduationCap, note: "Planned for curious beginners." },
  teachers: { icon: School, note: "Being shaped for real classrooms." },
  businesses: { icon: BriefcaseBusiness, note: "Practical before flashy." },
} as const;

export default function CurriculumPage() {
  const totalModules = curriculum.reduce((sum, track) => sum + track.modules.length, 0);

  return (
    <>
      <PageHero
        variant="course"
        eyebrow={`${totalModules} planned modules · 3 future learning paths`}
        title={<>What we plan<br /><span>to teach next.</span></>}
        description="This is the curriculum roadmap we are developing for future workshops. We have not taught these modules in person yet; for now, our active educational content lives on Instagram."
      >
        <div className="curriculum-map-card">
          <div className="map-card-heading"><BookOpen aria-hidden="true" /><div><strong>Planned LearnAI paths</strong><span>In development</span></div></div>
          {curriculum.map((track, index) => {
            const Icon = trackMeta[track.track as keyof typeof trackMeta].icon;
            return <a href={`#${track.track}`} key={track.track}><span>0{index + 1}</span><Icon aria-hidden="true" /><div><strong>{track.label}</strong><small>{track.modules.length} planned modules</small></div><ArrowRight aria-hidden="true" /></a>;
          })}
          <p><Sparkles aria-hidden="true" /> A public roadmap, not a finished course.</p>
        </div>
      </PageHero>

      <nav className="track-nav" aria-label="Planned curriculum tracks">
        <div className="inner-shell">
          <span>Preview</span>
          {curriculum.map((track) => <a href={`#${track.track}`} key={track.track}>{track.label}</a>)}
        </div>
      </nav>

      <div className="curriculum-tracks">
        {curriculum.map((track, trackIndex) => {
          const meta = trackMeta[track.track as keyof typeof trackMeta];
          const Icon = meta.icon;
          return (
            <section className={`curriculum-track ${trackIndex % 2 ? "inner-alt" : ""}`} id={track.track} key={track.track}>
              <div className="inner-shell curriculum-track-grid">
                <header>
                  <div className="track-icon"><Icon aria-hidden="true" /></div>
                  <p className="section-kicker">Planned path 0{trackIndex + 1}</p>
                  <h2>{track.label}</h2>
                  <p>{track.description}</p>
                  <span>{meta.note}</span>
                </header>
                <ol className="module-list">
                  {track.modules.map((module, index) => (
                    <li key={module.id}>
                      <span className="module-number">{String(index + 1).padStart(2, "0")}</span>
                      <div><h3>{module.title}</h3><p>{module.description}</p></div>
                      <span className="module-time"><Clock aria-hidden="true" /> Planned</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          );
        })}
      </div>

      <section className="curriculum-open-note">
        <div className="inner-shell"><div><p className="section-kicker">Still in development</p><h2>We are building it before we teach it.</h2></div><p>These outlines are the topics we intend to turn into future lessons and workshops. Until then, we are learning in public and sharing what we know through social media.</p><a href={`${socials.instagram}`} target="_blank" rel="noopener noreferrer">Learn with us on Instagram <ArrowRight aria-hidden="true" /></a></div>
      </section>

      <PageCTA
        variant="course"
        eyebrow="Learning is happening on social now"
        title={<>Follow the lessons today.<br />Help shape the workshops next.</>}
        description="Our first workshop is planned for the next few months. Until then, Instagram is where we are actively publishing educational content."
        primary={{ label: "Follow LearnAI on Instagram", href: socials.instagram, external: true }}
        secondary={{ label: "Workshops coming soon", href: "/events" }}
      />
    </>
  );
}
