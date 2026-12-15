import Image from "next/image";
import type { ReactNode } from "react";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  intro: string;
  /** Short points shown beside the form. */
  points?: string[];
  /** Small note under the form. */
  note?: string;
  children: ReactNode;
};

/** The page around the login and register forms: project photos behind a light wash, text on the left, form on the right. */
export default function AuthShell({ eyebrow, title, intro, points = [], note, children }: AuthShellProps) {
  return (
    <main className="min-h-screen bg-brand-mist text-brand-navy">
      <Navbar />
      <section className="relative isolate overflow-hidden px-6 py-14 md:py-28">
        <Image src="/hero-projects.jpg" alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="anim-kenburns -z-20 object-cover" />
        {/* Stronger on the text side so it stays easy to read, lighter on the right so the photos show around the form. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-mist/70 lg:bg-linear-to-r lg:from-brand-mist/90 lg:via-brand-mist/65 lg:to-brand-mist/10" />

        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="anim-fade-up text-center lg:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-orange-dark">{eyebrow}</p>
            <h1 className="mt-3 text-balance text-4xl font-black leading-tight md:text-5xl">{title}</h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-600 lg:mx-0">{intro}</p>
            {points.length > 0 && (
              <ul className="mx-auto mt-6 w-fit space-y-3 text-left text-slate-700 lg:mx-0">
                {points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="font-bold text-brand-blue">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div style={{ animationDelay: "0.15s" }} className="anim-fade-up">
            {children}
            {note && (
              <p className="mx-auto mt-5 w-fit max-w-full rounded-full bg-white/90 px-4 py-2 text-center text-sm text-slate-600 shadow-sm">{note}</p>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
