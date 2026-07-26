import Link from "next/link";
import Image from "next/image";
import { teamMembers, socials } from "@/lib/data";
import { TeamAvatar } from "@/components/TeamAvatar";
import { Mail, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Our Team — LearnAI Forsyth",
};

export default function TeamPage() {
  const founders = teamMembers.filter((m) => m.role === "Co-Founder");
  const openRoles = teamMembers.filter((m) => m.name === "Open Position");

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden" style={{ background: "var(--background)" }}>
        <div className="absolute inset-0 brand-grid pointer-events-none opacity-60" />
        <div
          className="brand-glow w-[500px] h-[500px] -top-40 left-1/3 opacity-15"
          style={{ background: "var(--brand-purple)" }}
        />
        <div className="relative max-w-4xl mx-auto px-4 pt-24 pb-16 md:pt-32 md:pb-20 text-center">
          <Image
            src="/logo-mark.png"
            alt="LearnAI"
            width={56}
            height={56}
            className="mx-auto mb-6 rounded-xl bg-white"
          />
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
          >
            Meet the Team
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--muted)" }}>
            A student-led team in Forsyth County making AI feel approachable.
            We&apos;re just getting started.
          </p>
        </div>
      </section>

      {/* Founders */}
      <section className="py-20" style={{ background: "var(--bg-alt)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label mb-3">Founders</div>
            <h2
              className="text-3xl md:text-4xl font-bold"
              style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
            >
              The people behind <span className="brand-gradient-text">LearnAI</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {founders.map((member) => (
              <div key={member.name} className="brand-card p-8 text-center">
                <TeamAvatar name={member.name} image={member.image} />
                <h3
                  className="text-lg font-bold mb-1"
                  style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-xs font-semibold uppercase tracking-wider mb-4"
                  style={{ color: "var(--brand-purple)" }}
                >
                  {member.role}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="py-20" style={{ background: "var(--background)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label mb-3">Hiring</div>
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
            >
              Roles we&apos;re looking to fill
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {openRoles.map((member) => (
              <div
                key={member.role}
                className="rounded-2xl p-8 text-center border border-dashed"
                style={{ borderColor: "var(--border-strong)", background: "rgba(139,114,255,0.03)" }}
              >
                <TeamAvatar name={member.name} image={member.image} />
                <h3
                  className="text-lg font-bold mb-3"
                  style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
                >
                  {member.role}
                </h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
                  {member.bio}
                </p>
                <Link href="/join" className="btn-ghost text-sm py-2.5 px-5">
                  <Mail className="w-4 h-4" />
                  Apply
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-20 relative overflow-hidden" style={{ background: "var(--bg-alt)" }}>
        <div
          className="brand-glow w-[400px] h-[400px] -bottom-32 left-1/2 -translate-x-1/2 opacity-20"
          style={{ background: "var(--brand-purple)" }}
        />
        <div className="relative max-w-2xl mx-auto px-4 text-center">
          <h2
            className="text-3xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
          >
            Want to join us?
          </h2>
          <p className="mb-8" style={{ color: "var(--muted)" }}>
            We&apos;re always looking for volunteers, educators, and community members
            in Forsyth County.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/join" className="btn-primary">
              See open roles <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`mailto:${socials.email}`} className="btn-ghost">
              Email us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
