"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";

// True once the page has been scrolled a little, so the header can get a backing while it overlaps content.
const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const isScrolled = () => window.scrollY > 8;

const subscribeToStorage = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};
const isLoggedIn = () => Boolean(localStorage.getItem("thantrajnana_token"));

const links = [
  { href: "/#schools", label: "For Schools" },
  { href: "/#students", label: "For Individual Students" },
  { href: "/#courses", label: "Courses" },
  { href: "/kits", label: "Kits" },
  { href: "/#platforms", label: "Platforms" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const loggedIn = useSyncExternalStore(subscribeToStorage, isLoggedIn, () => false);
  const scrolled = useSyncExternalStore(subscribeToScroll, isScrolled, () => false);

  // A floating white pill: the header itself stays transparent, so coloured page tops show behind it.
  return (
    <header className="pointer-events-none sticky top-0 z-50">
      <div className="wrap-page py-3 !px-3 sm:!px-5">
        <nav
          className={`pointer-events-auto flex items-center justify-between gap-2 rounded-full border py-2 pl-3 pr-2 transition-[background-color,box-shadow] duration-300 sm:pl-4 ${
            scrolled
              ? "border-slate-200/70 bg-white/85 shadow-[0_10px_28px_rgb(26_42_72/0.14)] backdrop-blur-md"
              : "border-white/60 bg-white shadow-[0_8px_22px_rgb(9_30_80/0.14)]"
          }`}
        >
          <Link href="/" aria-label="Thanthrajnana home" className="flex min-w-0 items-center gap-2">
            <Image src="/logo-mark.png" alt="" width={183} height={192} loading="eager" className="h-10 w-auto" />
            <Image src="/logo-wordmark-v2.png" alt="Thanthrajnana" width={720} height={90} loading="eager" className="h-4 w-auto min-w-0 lg:h-3.5 xl:h-[18px]" />
          </Link>
          <div className="hidden items-center whitespace-nowrap text-xs font-bold text-slate-600 lg:flex xl:text-[13px]">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-full px-[7px] py-2 transition-colors hover:bg-brand-mist hover:text-brand-blue xl:px-2.5">
                {link.label}
              </Link>
            ))}
          </div>
          <Link href={loggedIn ? "/dashboard" : "/login"} className="btn-chunky shrink-0" data-size="sm">
            <span aria-hidden="true" className="hidden sm:inline lg:hidden xl:inline">{loggedIn ? "🎒" : "👋"}</span>
            {loggedIn ? "Dashboard" : "Login"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
