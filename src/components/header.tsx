"use client";

import { Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { haptic } from "@/lib/haptic";

const nav = [
  ["Case studies", "/#case-studies"],
  ["Experience", "/#experience"],
  ["Projects", "/#projects"],
  ["Contact", "/#contact"],
];

function toggleTheme() {
  haptic();
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
}

export function Header() {
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setOverHero(entry.isIntersecting), {
      rootMargin: "-52px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="header page-x" data-over-hero={overHero}>
      <Link href="/" className="header-me mr-auto flex items-center min-w-0 gap-2.5 font-semibold">
        <Image src="/portrait.jpg" alt="" width={32} height={32} className="rounded-full min-[861px]:hidden" />
        <span className="min-w-0 text-[14px] leading-tight min-[861px]:text-lg">
          <span className="block truncate">{profile.name}</span>
          <span className="block truncate text-[12px] font-normal text-muted min-[861px]:hidden">{profile.roleShort}</span>
        </span>
      </Link>
      <nav aria-label="Main" className="mr-3 flex gap-1 max-[860px]:hidden">
        {nav.map(([label, href]) => (
          <Link key={href} href={href} className="rounded-full px-3.5 py-2 text-muted hover:bg-tint-1 hover:text-ink">
            {label}
          </Link>
        ))}
      </nav>
      <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark theme" className="btn w-11">
        <svg viewBox="0 0 24 24" width="21" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
        </svg>
      </button>
      <a
        href="/Alvin-Wardhana-Utama-CV.pdf"
        download
        onClick={() => haptic(15)}
        aria-label="Download CV"
        className="btn btn-cv"
      >
        <Download className="mr-2 size-[18px] max-[860px]:mr-1.5 max-[860px]:size-4" aria-hidden="true" />
        <span className="max-[860px]:hidden">Download&nbsp;</span>CV
      </a>
    </header>
  );
}
