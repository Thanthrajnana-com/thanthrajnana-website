import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/about", label: "💙 About" },
  { href: "/contact", label: "💌 Contact" },
  { href: "/kits", label: "📦 Kits" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-9">
      <div className="wrap-page flex flex-col items-center gap-6 md:flex-row md:justify-between">
        <Image src="/logo-full-v2.png" alt="Thanthrajnana: Learn, Build, Innovate" width={1200} height={383} className="h-auto w-64 max-w-full" />
        <div className="flex flex-wrap justify-center gap-2 text-sm font-bold text-slate-600">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-full bg-brand-mist px-4 py-2 transition-colors hover:bg-[#dbeafe] hover:text-brand-blue">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="text-center text-sm font-semibold text-slate-500 md:text-right">
          <p>Made with 💙 for young makers</p>
          <p className="mt-1">© 2026 Thanthrajnana</p>
        </div>
      </div>
    </footer>
  );
}
