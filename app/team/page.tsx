import Link from "next/link";
import Image from "next/image";
import { teamMembers } from "@/lib/data";
import { ExternalLink, Mail, Plus } from "lucide-react";

export const metadata = {
  title: "Our Team — LearnAI Forsyth",
};

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
  const isOpen = name === "Open Position";

  if (isOpen) {
    return (
      <div className="w-24 h-24 rounded-full bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center mx-auto mb-5">
        <Plus className="w-8 h-8 text-gray-400" />
      </div>
    );
  }

  return (
    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-5">
      <span className="text-white text-2xl font-bold">{initials}</span>
    </div>
  );
}

export default function TeamPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden brand-gradient-hero py-20">
        <div className="absolute inset-0 brand-grid pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <Image
            src="/logo-mark.png"
            alt="LearnAI"
            width={56}
            height={56}
            className="mx-auto mb-6 rounded-xl bg-white"
          />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Meet the Team</h1>
          <p className="text-lg text-blue-100 max-w-xl mx-auto">
            A small, student-led team in Forsyth County making AI feel approachable. We&apos;re just getting started.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className={`bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 text-center border transition-shadow hover:shadow-md ${
                  member.name === "Open Position"
                    ? "border-dashed border-gray-300 dark:border-gray-700"
                    : "border-gray-100 dark:border-gray-800"
                }`}
              >
                <Avatar name={member.name} />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{member.name}</h3>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5">{member.bio}</p>
                <div className="flex justify-center gap-3">
                  {member.linkedin ? (
                    <a href={member.linkedin} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors">
                      <ExternalLink className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </a>
                  ) : (
                    <Link
                      href="/join"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Apply
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Want to join us?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto">
            We&apos;re always looking for volunteers, educators, and community members in Forsyth County. Check the open roles or send us a note.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/join"
              className="px-6 py-3 brand-gradient-bg text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              See open roles
            </Link>
            <a
              href="mailto:learnai.forsyth@gmail.com"
              className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Email us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
