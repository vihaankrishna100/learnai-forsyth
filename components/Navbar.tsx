"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Blog" },
  { href: "/team", label: "Team" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 backdrop-blur-xl border-b"
      style={{ background: "rgba(6,6,15,0.88)", borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo-mark.png"
              alt="LearnAI logo"
              width={32}
              height={32}
              priority
              className="w-8 h-8 rounded-lg flex-shrink-0 bg-white"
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
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150"
                  style={{
                    color: active ? "var(--brand-purple)" : "var(--muted)",
                    background: active ? "rgba(139,114,255,0.1)" : "transparent",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <Link href="/join" className="hidden md:inline-flex btn-primary py-2 px-4 text-sm">
              Join the Team
            </Link>
            <button
              className="md:hidden p-2 rounded-lg transition-colors link-muted"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t px-4 py-4 space-y-1"
          style={{ borderColor: "var(--border)", background: "var(--bg-alt)" }}
        >
          {[{ href: "/", label: "Home" }, ...navLinks, { href: "/join", label: "Join" }].map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  color: active ? "var(--brand-purple)" : "var(--muted)",
                  background: active ? "rgba(139,114,255,0.1)" : "transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/events"
            onClick={() => setOpen(false)}
            className="block mt-3 btn-primary text-center text-sm"
          >
            Register Free
          </Link>
        </div>
      )}
    </nav>
  );
}
