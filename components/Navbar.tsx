"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { href: "/about", label: "Our story" },
  { href: "/curriculum", label: "Learn" },
  { href: "/services", label: "Build" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Ideas" },
  { href: "/team", label: "Meet our team" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary navigation">
        <Link href="/" className="nav-brand" aria-label="LearnAI home">
          <span className="nav-emblem" aria-hidden="true">
            <span className="nav-emblem-orbit" />
            <Image src="/logo-mark.png" alt="" width={40} height={40} priority />
          </span>
          <span className="nav-live-wordmark">Learn<span>AI</span></span>
        </Link>

        <div className="nav-links" aria-label="Main pages">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}>
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="nav-actions">
          <ThemeToggle />
          <Link href="/join" className="nav-join">
            Join us <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="nav-menu-button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`mobile-nav ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        {[{ href: "/", label: "Home" }, ...navLinks].map(
          (link, index) => (
            <Link key={`${link.href}-${index}`} href={link.href}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {link.label}
            </Link>
          ),
        )}
        <Link href="/join" className="btn-primary mobile-join">
          Join the team <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
