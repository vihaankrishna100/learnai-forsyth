import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowRight } from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import { socials } from "@/lib/data";

export function Footer() {
  return (
    <footer
      className="border-t"
      style={{ background: "var(--bg-alt)", borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand col */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <Image
                src="/logo-mark.png"
                alt="LearnAI logo"
                width={32}
                height={32}
                className="w-8 h-8 rounded-lg bg-white"
              />
              <span
                className="font-bold text-base tracking-tight"
                style={{ color: "var(--foreground)", fontFamily: "var(--font-display)" }}
              >
                Learn<span className="brand-gradient-text">AI</span>
                <span className="ml-1 text-sm font-medium" style={{ color: "var(--muted)" }}>
                  Forsyth
                </span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--muted)" }}>
              Free, student-led AI education and AI builds for Forsyth County.
              Less jargon. More clarity.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-muted inline-flex items-center gap-2 text-sm font-medium"
                aria-label={`Instagram ${socials.instagramHandle}`}
              >
                <InstagramIcon className="w-5 h-5" />
                {socials.instagramHandle}
              </a>
              <a
                href={`mailto:${socials.email}`}
                className="link-muted"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className="section-label mb-5">Pages</h4>
            <ul className="space-y-3 text-sm">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Services", "/services"],
                ["Curriculum", "/curriculum"],
                ["Events", "/events"],
                ["Blog", "/blog"],
                ["Team", "/team"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="link-muted">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="section-label mb-5">Work With Us</h4>
            <ul className="space-y-3 text-sm">
              {[
                ["Request a Build", "/services"],
                ["Attend a Workshop", "/events"],
                ["Join a Webinar", "/webinars"],
                ["Join the Team", "/join"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="link-muted">
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${socials.email}?subject=Sponsorship%20%E2%80%94%20LearnAI%20Forsyth`}
                  className="link-muted"
                >
                  Sponsor / Partner
                </a>
              </li>
            </ul>

            <div className="mt-8">
              <Link href="/events" className="btn-primary text-sm py-2.5 px-5">
                Register Free <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div
          className="mt-12 pt-6 border-t text-sm text-center"
          style={{ borderColor: "var(--border)", color: "var(--muted)" }}
        >
          © {new Date().getFullYear()} LearnAI Forsyth · A free, student-led AI education initiative.
        </div>
      </div>
    </footer>
  );
}
