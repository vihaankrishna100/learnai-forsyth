import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  Users,
  Briefcase,
  Building2,
  Heart,
  Share2,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";
import { pillars, values } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — LearnAI Forsyth",
  description:
    "Why LearnAI Forsyth exists, what we're building, and the four groups we serve — students, teachers, businesses, and government.",
};

const pillarIconMap = {
  students: GraduationCap,
  teachers: Users,
  businesses: Briefcase,
  government: Building2,
} as const;

const pillarStyleMap = {
  blue: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400",
  indigo: "bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400",
  purple: "bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400",
  violet: "bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400",
} as const;

const valueIconMap = [Users, Share2, Heart];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden brand-gradient-hero">
        <div className="absolute inset-0 brand-grid pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center text-white">
          <Image
            src="/logo-mark.png"
            alt="LearnAI"
            width={56}
            height={56}
            className="mx-auto mb-6 rounded-xl bg-white"
          />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            About LearnAI
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            A free, student-led initiative making AI easier to understand in Forsyth County, GA.
          </p>
        </div>
      </section>

      {/* Why this exists */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
              Why this <span className="brand-gradient-text">exists</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              AI is everywhere now. But for a lot of people, it still feels confusing, intimidating, or overhyped.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              We wanted to make it simpler. Less jargon. More clarity.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              That&apos;s the gap LearnAI was built to fill — locally, practically, and completely free.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-red-100 dark:border-red-950 bg-red-50/40 dark:bg-red-950/20 p-6">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-semibold text-sm uppercase tracking-wide mb-4">
                <HelpCircle className="w-4 h-4" />
                Confusion
              </div>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>&ldquo;What even is AI?&rdquo;</li>
                <li>&ldquo;How does it work?&rdquo;</li>
                <li>&ldquo;Is it for me?&rdquo;</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-blue-100 dark:border-blue-950 bg-blue-50/40 dark:bg-blue-950/20 p-6">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wide mb-4">
                <CheckCircle2 className="w-4 h-4" />
                Clarity
              </div>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>Understand the basics</li>
                <li>See real examples</li>
                <li>Build confidence</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What LearnAI is */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              What Learn<span className="brand-gradient-text">AI</span> is
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A free, student-led AI education initiative. Simple content, workshops, and community sessions that make AI feel approachable.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                title: "Simple Lessons",
                description:
                  "Short, plain-English content you can finish in a sitting. No textbooks, no prerequisites.",
              },
              {
                title: "Workshops & Events",
                description:
                  "Hands-on sessions at schools, libraries, and community spaces across Forsyth County.",
              },
              {
                title: "Community Sessions",
                description:
                  "Bring your laptop and questions. We&apos;ll figure things out together.",
              },
            ].map(({ title, description }) => (
              <div
                key={title}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
              >
                <div className="w-10 h-10 rounded-xl brand-gradient-bg flex items-center justify-center mb-4">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-semibold">No cost.</span> Every program is free.
              </span>
            </div>
            <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-purple-500 shrink-0" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-semibold">No coding experience</span> needed to start.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Pillars */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
              Our <span className="brand-gradient-text">Pillars</span>
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              The four groups we&apos;re building around. Each one matters.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p) => {
              const Icon = pillarIconMap[p.id as keyof typeof pillarIconMap];
              const style = pillarStyleMap[p.color as keyof typeof pillarStyleMap];
              return (
                <div
                  key={p.id}
                  className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-7 border border-gray-100 dark:border-gray-800"
                >
                  <div className={`w-12 h-12 rounded-xl ${style} flex items-center justify-center mb-5`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                    {p.title}
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500 font-medium mb-3">
                    {p.tagline}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                    {p.description}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400">
            Biggest focus right now: <span className="font-semibold text-gray-800 dark:text-gray-200">middle schoolers</span>, and maybe some elementary too. The goal is to make this real in the community.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-12 tracking-tight">
            How we work
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = valueIconMap[i] ?? Sparkles;
              return (
                <div
                  key={v.title}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-7 border border-gray-100 dark:border-gray-700"
                >
                  <div className="w-12 h-12 rounded-xl brand-gradient-bg flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {v.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 brand-gradient-bg">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            We&apos;re just getting started.
          </h2>
          <p className="text-blue-50 text-lg mb-8 max-w-xl mx-auto">
            Follow along, attend a workshop, or join the team. The more people involved, the further this goes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/curriculum"
              className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              See the Curriculum <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/join"
              className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              Join the Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
