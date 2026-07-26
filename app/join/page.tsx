import Link from "next/link";
import { Mail, CheckCircle2, Sparkles, Heart, ArrowRight } from "lucide-react";
import { openRoles } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join the Team — LearnAI Forsyth",
  description:
    "We're a free, student-led AI education nonprofit in Forsyth County. Help us build it — open roles for educators, organizers, volunteers, and content creators.",
};

const mailto = (roleTitle: string) =>
  `mailto:learnai.forsyth@gmail.com?subject=${encodeURIComponent(
    `Application — ${roleTitle}`
  )}&body=${encodeURIComponent(
    `Hi LearnAI team,\n\nI'd like to apply for the ${roleTitle} role.\n\nA bit about me:\n- \n- \n- \n\nThanks!`
  )}`;

export default function JoinPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden brand-gradient-hero">
        <div className="absolute inset-0 brand-grid pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center text-white">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6 border border-white/20 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Rolling applications · Forsyth County, GA
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Help us build <span className="text-white">LearnAI</span>.
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            We&apos;re a free, student-led initiative. Everyone here is a volunteer who believes AI shouldn&apos;t feel impossible.
          </p>
        </div>
      </section>

      {/* Who we're looking for */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              What we&apos;re looking for
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              You don&apos;t need a degree or a fancy resume. You need to care about making AI easier for people who don&apos;t.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                title: "You care about teaching",
                description:
                  "Not necessarily certified — just patient, curious, and good at explaining hard things simply.",
              },
              {
                title: "You can show up",
                description:
                  "A few hours a week. Most work is remote, with workshops in Forsyth County here and there.",
              },
              {
                title: "You're kind",
                description:
                  "We work with middle schoolers, first-time AI users, and small business owners. Kindness matters.",
              },
            ].map(({ title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-6"
              >
                <div className="w-10 h-10 rounded-xl brand-gradient-bg flex items-center justify-center mb-4">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">
                Open <span className="brand-gradient-text">roles</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                All volunteer. All remote-friendly. All free programs.
              </p>
            </div>
            <a
              href="mailto:learnai.forsyth@gmail.com?subject=I%27d%20like%20to%20help"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 text-sm font-semibold rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Don&apos;t see a fit? Email us
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {openRoles.map((role) => (
              <div
                key={role.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-7 border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {role.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    {role.audience}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
                  {role.summary}
                </p>
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500 font-medium mb-3">
                    Looks like
                  </p>
                  <ul className="space-y-2">
                    {role.looksLike.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={mailto(role.title)}
                  className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 brand-gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity"
                >
                  Apply by email <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to apply */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
            How applying works
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Click any &ldquo;Apply by email&rdquo; button — a draft email opens with the role pre-filled. Tell us a little about yourself. We read every one and usually reply within a week.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/about"
              className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Read more about LearnAI
            </Link>
            <a
              href="https://www.instagram.com/LearnAIForsyth/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 brand-gradient-bg text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              Follow @LearnAIForsyth
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
