import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div><p className="text-xl font-black text-cyan-400">Thantrajnana</p><p className="mt-2 text-sm text-slate-400">Learn. Build. Innovate.</p></div>
        <div className="flex gap-5 text-sm text-slate-400"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/kits">Kits</Link></div>
        <p className="text-sm text-slate-500">© 2026 Thantrajnana</p>
      </div>
    </footer>
  );
}
