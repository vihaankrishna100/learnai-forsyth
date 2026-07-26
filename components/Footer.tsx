import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import { socials } from "@/lib/data";

const explore = [
  ["Our story", "/about"],
  ["Curriculum", "/curriculum"],
  ["Community builds", "/services"],
  ["Events", "/events"],
  ["Ideas", "/blog"],
  ["Meet the team", "/team"],
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-lead">
          <Link href="/" className="footer-brand" aria-label="LearnAI Forsyth home">
            <span className="footer-mark">
              <Image src="/logo-mark.png" alt="" width={50} height={50} />
            </span>
            <span>LearnAI</span>
          </Link>
          <h2>Curiosity looks good on everyone.</h2>
          <p>
            Free, practical AI education on social media today—with workshops and a
            fuller curriculum being built for Forsyth County next.
          </p>
          <Link href="/join" className="footer-cta">
            Find your place here <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>

        <div className="footer-nav">
          <div>
            <p className="footer-kicker">Explore</p>
            <ul>
              {explore.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-kicker">Say hello</p>
            <ul>
              <li>
                <a href={`mailto:${socials.email}`}>
                  <Mail className="w-4 h-4" aria-hidden="true" /> Email us
                </a>
              </li>
              <li>
                <a href={socials.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon className="w-4 h-4" /> {socials.instagramHandle}
                </a>
              </li>
              <li className="footer-location">
                <MapPin className="w-4 h-4" aria-hidden="true" /> Forsyth County, Georgia
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} LearnAI Forsyth</span>
          <span>Student-led. Community-powered. Human, always.</span>
        </div>
      </div>
    </footer>
  );
}
