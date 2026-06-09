import Link from "next/link";
import {
  GraduationCap,
  Users,
  Briefcase,
  Clock,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { curriculum } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Curriculum — LearnAI Forsyth",
  description:
    "A free AI curriculum for students, teachers, and businesses in Forsyth County. Plain-English modules you can finish in a sitting.",
};

const trackMeta = {
  students: {
    icon: GraduationCap,
    accent: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400",
    chip: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  },
  teachers: {
    icon: Users,
    accent: "bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400",
    chip: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
  },
  businesses: {
    icon: Briefcase,
    accent: "bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400",
    chip: "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
  },
} as const;

export default function CurriculumPage() {
  const totalModules = curriculum.reduce((sum, t) => sum + t.modules.length, 0);

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden brand-gradient-hero">
        <div className="absolute inset-0 brand-grid pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center text-white">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6 border border-white/20 backdrop-blur-sm">
            <BookOpen className="w-3.5 h-3.5" />
            {totalModules} free modules · 3 tracks
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            The LearnAI <span className="text-white">Curriculum</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Less jargon. More clarity. Pick the track that fits you and start anywhere.
          </p>
        </div>
      </section>

      {/* Track jump nav */}
      <section className="py-8 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-900 sticky top-16 z-30 backdrop-blur-md bg-white/80 dark:bg-gray-950/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-2">
          {curriculum.map((t) => (
            <a
              key={t.track}
              href={`#${t.track}`}
              className="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            >
              {t.label}
            </a>
          ))}
        </div>
      </section>

      {/* Tracks */}
      {curriculum.map((track, idx) => {
        const meta = trackMeta[track.track as keyof typeof trackMeta];
        const Icon = meta.icon;
        const isAlt = idx % 2 === 1;
        return (
          <section
            key={track.track}
            id={track.track}
            className={`py-20 scroll-mt-32 ${
              isAlt ? "bg-gray-50 dark:bg-gray-900" : "bg-white dark:bg-gray-950"
            }`}
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-start gap-5 mb-10">
                <div className={`w-14 h-14 rounded-2xl ${meta.accent} flex items-center justify-center shrink-0`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">
                    {track.label}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed">
                    {track.description}
                  </p>
                </div>
              </div>
              <ol className="space-y-4">
                {track.modules.map((m, mIdx) => (
                  <li
                    key={m.id}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row sm:items-start gap-5 hover:shadow-md transition-shadow"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-900 flex items-center justify-center font-bold text-gray-500 dark:text-gray-400">
                      {String(mIdx + 1).padStart(2, "0")}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {m.title}
                        </h3>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${meta.chip}`}>
                          <Clock className="w-3 h-3" />
                          {m.duration}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {m.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 text-sm text-gray-500 dark:text-gray-400">
                More modules added as we run workshops. Got a topic you want covered?{" "}
                <a
                  href="mailto:learnai.forsyth@gmail.com?subject=Curriculum%20idea"
                  className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                >
                  Tell us
                </a>
                .
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="py-20 brand-gradient-bg">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Want to learn this in person?
          </h2>
          <p className="text-blue-50 text-lg mb-8 max-w-xl mx-auto">
            Most of these modules become workshops in Forsyth County. Free. No coding experience needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/events"
              className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              See Upcoming Workshops <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/webinars"
              className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              Join a Webinar
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
