import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  GraduationCap,
  Users,
  Briefcase,
  Calendar,
  Video,
  Sparkles,
  Building2,
  Camera,
} from "lucide-react";
import { blogPosts, events, webinars, pillars, igSlides } from "@/lib/data";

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

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden brand-gradient-hero">
        <div className="absolute inset-0 brand-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-36 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6 border border-white/20 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Free workshops & webinars — Forsyth County, GA
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.05] tracking-tight max-w-4xl mx-auto">
            AI shouldn&apos;t feel{" "}
            <span className="relative inline-block">
              <span className="relative z-10">impossible.</span>
              <span className="absolute inset-x-0 bottom-1 h-3 bg-white/20 -z-0 rounded" />
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            So we&apos;re building LearnAI — a free, student-led initiative making AI easier to understand in Forsyth County.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
            >
              Find an Event <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              Learn more about us
            </Link>
          </div>
          <p className="mt-8 text-sm text-blue-100/80">
            Less jargon. More clarity.
          </p>
        </div>
      </section>

      {/* Our Pillars (4 tiles) */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Our <span className="brand-gradient-text">Pillars</span>
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              The four groups we&apos;re building LearnAI around. Different needs, same goal: make AI feel approachable.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p) => {
              const Icon = pillarIconMap[p.id as keyof typeof pillarIconMap];
              const style = pillarStyleMap[p.color as keyof typeof pillarStyleMap];
              return (
                <div
                  key={p.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-7 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:-translate-y-0.5 transition-all"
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
            Biggest focus right now: <span className="font-semibold text-gray-800 dark:text-gray-200">middle schoolers</span> — and maybe some elementary too.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "100%", label: "Free Programs" },
              { value: "4", label: "Audiences Served" },
              { value: "Forsyth", label: "County Focus" },
              { value: "2026", label: "Founded" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-3xl font-extrabold brand-gradient-text">{value}</div>
                <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Camera strip */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Camera className="w-7 h-7 text-purple-500" />
                On Camera
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Follow <a href="https://instagram.com/LearnAIForsyth" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">@LearnAIForsyth</a> for the latest.
              </p>
            </div>
            <a
              href="https://instagram.com/LearnAIForsyth"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
            >
              View profile <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
            {igSlides.map((slide) => (
              <a
                key={slide.id}
                href="https://instagram.com/LearnAIForsyth"
                target="_blank"
                rel="noopener noreferrer"
                className="relative shrink-0 w-56 aspect-[4/5] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow snap-start"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Upcoming Events</h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">In-person workshops across Forsyth County</p>
            </div>
            <Link
              href="/events"
              className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline flex items-center gap-1"
            >
              All events <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {events.slice(0, 2).map((event) => (
              <div
                key={event.id}
                className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      event.type === "In-Person"
                        ? "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400"
                        : "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-400"
                    }`}
                  >
                    {event.type}
                  </span>
                  {event.free && (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400">
                      Free
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">{event.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                  <Calendar className="w-4 h-4" />
                  {event.date} · {event.time}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{event.description}</p>
                <Link
                  href="/events"
                  className="mt-4 inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
                >
                  Register <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Webinars Preview */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Online Webinars</h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">Join from anywhere — always free</p>
            </div>
            <Link
              href="/webinars"
              className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline flex items-center gap-1"
            >
              All webinars <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {webinars.map((w) => (
              <div
                key={w.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950 flex items-center justify-center mb-4">
                  <Video className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{w.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{w.date}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{w.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Latest from the Blog</h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">Plain-English writing about AI, learning, and Forsyth.</p>
            </div>
            <Link
              href="/blog"
              className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline flex items-center gap-1"
            >
              All posts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all"
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">{post.excerpt}</p>
                <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">{post.date}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 brand-gradient-bg">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Sparkles className="w-12 h-12 text-white mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            We&apos;re just getting started.
          </h2>
          <p className="text-blue-50 text-lg mb-8 max-w-xl mx-auto">
            If you&apos;re in Forsyth County, follow along and help us make AI more accessible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/join"
              className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
            >
              Join the Team
            </Link>
            <a
              href="https://instagram.com/LearnAIForsyth"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-colors backdrop-blur-sm inline-flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4" />
              Follow @LearnAIForsyth
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
