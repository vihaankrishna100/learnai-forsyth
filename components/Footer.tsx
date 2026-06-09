import Link from "next/link";
import Image from "next/image";
import { Mail, Camera } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <Image src="/logo-la.svg" alt="LearnAI" width={36} height={36} className="rounded-lg" />
              <span className="font-extrabold text-white text-lg tracking-tight">
                Learn<span className="brand-gradient-text">AI</span>
                <span className="ml-1 text-gray-400 font-medium text-sm">Forsyth</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Free, student-led AI education for Forsyth County. Less jargon. More clarity.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://instagram.com/LearnAIForsyth"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                title="Camera"
              >
                <Camera className="w-5 h-5" />
              </a>
              <a
                href="mailto:learnai.forsyth@gmail.com"
                className="hover:text-white transition-colors"
                title="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Pages</h4>
            <ul className="space-y-2 text-sm">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Curriculum", "/curriculum"],
                ["Webinars", "/webinars"],
                ["Events", "/events"],
                ["Blog", "/blog"],
                ["Team", "/team"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Get Involved</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/events" className="hover:text-white transition-colors">
                  Attend a Workshop
                </Link>
              </li>
              <li>
                <Link href="/webinars" className="hover:text-white transition-colors">
                  Join a Webinar
                </Link>
              </li>
              <li>
                <Link href="/join" className="hover:text-white transition-colors">
                  Join the Team
                </Link>
              </li>
              <li>
                <a
                  href="mailto:learnai.forsyth@gmail.com?subject=Sponsorship%20%E2%80%94%20LearnAI%20Forsyth"
                  className="hover:text-white transition-colors"
                >
                  Sponsor / Partner
                </a>
              </li>
              <li>
                <a href="mailto:learnai.forsyth@gmail.com" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 text-sm text-center">
          © {new Date().getFullYear()} LearnAI Forsyth · A free, student-led AI education initiative.
        </div>
      </div>
    </footer>
  );
}
