"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

// True once the page has been scrolled a little, so the header can get a backing while it overlaps content.
const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const isScrolled = () => window.scrollY > 8;

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  const scrolled = useSyncExternalStore(subscribeToScroll, isScrolled, () => false);
  useEffect(() => setLoggedIn(Boolean(localStorage.getItem("thantrajnana_token"))), []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-slate-200/70 bg-white/70 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label="Thanthrajnana home" className="flex items-center gap-2 sm:gap-3">
          <Image src="/logo-mark.png" alt="" width={183} height={192} loading="eager" className="h-10 w-auto sm:h-12" />
          <Image src="/logo-wordmark-v2.png" alt="Thanthrajnana" width={720} height={90} loading="eager" className="h-4 w-auto sm:h-6" />
        </Link>
        <div className="hidden items-center gap-4 whitespace-nowrap text-[13px] text-slate-600 lg:flex xl:gap-7 xl:text-sm">
          <Link href="/#schools" className="nav-link hover:text-brand-blue">For Schools</Link>
          <Link href="/#students" className="nav-link hover:text-brand-blue">For Individual Students</Link>
          <Link href="/#courses" className="nav-link hover:text-brand-blue">Courses</Link>
          <Link href="/kits" className="nav-link hover:text-brand-blue">Kits</Link>
          <Link href="/#platforms" className="nav-link hover:text-brand-blue">Platforms</Link>
          <Link href="/about" className="nav-link hover:text-brand-blue">About</Link>
          <Link href="/contact" className="nav-link hover:text-brand-blue">Contact</Link>
        </div>
        <Link href={loggedIn ? "/dashboard" : "/login"} className="btn-lift rounded-full bg-brand-blue px-5 py-2 text-sm font-bold text-white">
          {loggedIn ? "Dashboard" : "Login"}
        </Link>
      </nav>
    </header>
  );
}
