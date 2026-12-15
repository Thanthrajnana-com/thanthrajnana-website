"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  useEffect(() => setLoggedIn(Boolean(localStorage.getItem("thantrajnana_token"))), []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label="Thanthrajnana home" className="flex items-center gap-2 sm:gap-3">
          <Image src="/logo-mark.png" alt="" width={183} height={192} loading="eager" className="h-10 w-auto sm:h-12" />
          <Image src="/logo-wordmark-v2.png" alt="Thanthrajnana" width={720} height={90} loading="eager" className="h-4 w-auto sm:h-6" />
        </Link>
        <div className="hidden items-center gap-7 text-sm text-slate-600 md:flex">
          <Link href="/#schools" className="nav-link hover:text-brand-blue">For Schools</Link>
          <Link href="/#students" className="nav-link hover:text-brand-blue">For Students</Link>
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
