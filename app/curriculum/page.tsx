import Link from "next/link";
import { ArrowRight, BookOpen, BriefcaseBusiness, Clock, GraduationCap, School, Sparkles } from "lucide-react";
import { curriculum } from "@/lib/data";
import { PageCTA, PageHero } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learn",
  description: "A free, plain-English AI curriculum for students, teachers, and local organizations in Forsyth County.",
};

const trackMeta = {
  students: { icon: GraduationCap, note: "Start curious. Leave building." },
  teachers: { icon: School, note: "Useful on Monday morning." },
  businesses: { icon: BriefcaseBusiness, note: "Practical before flashy." },
} as const;

export default function CurriculumPage() {
  const totalModules = curriculum.reduce((sum, track) => sum + track.modules.length, 0);

  return (
    <>
      <PageHero
        variant="course"
        eyebrow={`${totalModules} free modules · 3 learning paths`}
        title={<>Understand it.<br /><span>Then make it useful.</span></>}
        description="No prerequisites, no performative complexity. Choose the path closest to your world and learn at a pace that still leaves room for questions."
      >
        <div className="curriculum-map-card">
          <div className="map-card-heading"><BookOpen aria-hidden="true" /><div><strong>Your LearnAI path</strong><span>Start anywhere</span></div></div>
          {curriculum.map((track, index) => {
            const Icon = trackMeta[track.track as keyof typeof trackMeta].icon;
            return <a href={`#${track.track}`} key={track.track}><span>0{index + 1}</span><Icon aria-hidden="true" /><div><strong>{track.label}</strong><small>{track.modules.length} modules</small></div><ArrowRight aria-hidden="true" /></a>;
          })}
          <p><Sparkles aria-hidden="true" /> Free forever. Built to be shared.</p>
        </div>
      </PageHero>

      <nav className="track-nav" aria-label="Curriculum tracks">
        <div className="inner-shell">
          <span>Jump to</span>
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
                  <p className="section-kicker">Path 0{trackIndex + 1}</p>
                  <h2>{track.label}</h2>
                  <p>{track.description}</p>
                  <span>{meta.note}</span>
                </header>
                <ol className="module-list">
                  {track.modules.map((module, index) => (
                    <li key={module.id}>
                      <span className="module-number">{String(index + 1).padStart(2, "0")}</span>
                      <div><h3>{module.title}</h3><p>{module.description}</p></div>
                      <span className="module-time"><Clock aria-hidden="true" /> {module.duration}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          );
        })}
      </div>

      <section className="curriculum-open-note">
        <div className="inner-shell"><div><p className="section-kicker">A living curriculum</p><h2>We teach it, listen, and make it better.</h2></div><p>These modules grow out of real workshop questions. If something is confusing, missing, or too abstract, tell us—that feedback becomes the next revision.</p><a href="mailto:learnai.forsyth@gmail.com?subject=Curriculum%20idea">Suggest a lesson <ArrowRight aria-hidden="true" /></a></div>
      </section>

      <PageCTA
        variant="course"
        eyebrow="Learning is better in a room together"
        title={<>Want to turn a module<br />into a workshop?</>}
        description="Bring LearnAI to your school, library, team, or community space. We will shape the session around the people in the room."
        primary={{ label: "Explore workshops", href: "/events" }}
        secondary={{ label: "Join online", href: "/webinars" }}
      />
    </>
  );
}
