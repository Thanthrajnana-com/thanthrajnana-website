import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-brand-mist px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div><Image src="/logo-full-v2.png" alt="Thanthrajnana: Learn, Build, Innovate" width={1200} height={383} className="h-auto w-80 max-w-full" /></div>
        <div className="flex gap-5 text-sm text-slate-500"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/kits">Kits</Link></div>
        <p className="text-sm text-slate-500">© 2026 Thanthrajnana</p>
      </div>
    </footer>
  );
}
