import type { ReactNode } from "react";
import Band from "@/src/components/fun/Band";
import Chippy from "@/src/components/fun/Chippy";
import { Badge } from "@/src/components/fun/ui";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";

type AuthShellProps = {
  badge: ReactNode;
  title: ReactNode;
  intro: string;
  /** Short points shown beside the form. */
  points?: string[];
  /** Small note under the form. */
  note?: string;
  /** What Chippy says above the form, one line per tap. */
  messages: string[];
  children: ReactNode;
};

/** The page around the login and register forms: a blue sky with stars, text on the left, Chippy and the form on the right. */
export default function AuthShell({ badge, title, intro, points = [], note, messages, children }: AuthShellProps) {
  return (
    <main className="min-h-screen overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />
      <Band
        tone="blue"
        stars
        className="-mt-24 flex min-h-[92svh] items-center rounded-b-[36px] pb-14 pt-28 md:pb-16 md:pt-32"
        contentClassName="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16"
      >
        <div className="anim-fade-up text-center lg:text-left">
          <Badge onDark>{badge}</Badge>
          <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.2] md:text-5xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg font-semibold leading-8 text-white/90 lg:mx-0">{intro}</p>
          {points.length > 0 && (
            <ul className="mx-auto mt-6 hidden w-fit space-y-2.5 text-left sm:block lg:mx-0">
              {points.map((point) => (
                <li key={point} className="w-fit rounded-2xl border border-white/30 bg-white/15 px-4 py-2 font-bold">{point}</li>
              ))}
            </ul>
          )}
        </div>

        <div style={{ animationDelay: "0.15s" }} className="anim-fade-up min-w-0">
          <Chippy size={0.72} messages={messages} />
          <div className="mt-1">{children}</div>
          {note && (
            <p className="mx-auto mt-4 w-fit max-w-full rounded-full bg-[#091e50]/25 px-4 py-2 text-center text-sm font-bold">{note}</p>
          )}
        </div>
      </Band>
      <Footer />
    </main>
  );
}
