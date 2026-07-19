"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  useEffect(() => setLoggedIn(Boolean(localStorage.getItem("thantrajnana_token"))), []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-black text-cyan-400">Thantrajnana</Link>
        <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          <Link href="/#courses" className="hover:text-cyan-300">Courses</Link>
          <Link href="/kits" className="hover:text-cyan-300">Kits</Link>
          <Link href="/#platforms" className="hover:text-cyan-300">Platforms</Link>
          <Link href="/about" className="hover:text-cyan-300">About</Link>
          <Link href="/contact" className="hover:text-cyan-300">Contact</Link>
        </div>
        <Link href={loggedIn ? "/dashboard" : "/login"} className="rounded-full bg-cyan-400 px-5 py-2 text-sm font-bold text-slate-950">
          {loggedIn ? "Dashboard" : "Login"}
        </Link>
      </nav>
    </header>
  );
}
