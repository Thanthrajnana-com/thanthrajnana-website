import type { ReactNode } from "react";
import Band from "@/src/components/fun/Band";
import { Badge } from "@/src/components/fun/ui";

type PageHeroProps = {
  badge: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  /** Shown beside the text on wide screens, under it on phones. */
  aside?: ReactNode;
  /** Shown under the intro: buttons, chips. */
  children?: ReactNode;
};

/** The blue top of an inner page. It runs up behind the floating header. */
export default function PageHero({ badge, title, intro, aside, children }: PageHeroProps) {
  return (
    <Band tone="blue" stars className="-mt-24 rounded-b-[36px] pb-14 pt-32 md:pb-16 md:pt-36">
      <div className={aside ? "grid items-center gap-10 lg:grid-cols-[1.15fr_0.95fr]" : ""}>
        <div className={`anim-fade-up ${aside ? "text-center lg:text-left" : "mx-auto max-w-3xl text-center"}`}>
          <Badge onDark>{badge}</Badge>
          <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.2] md:text-5xl">{title}</h1>
          {intro && <p className={`mt-4 text-lg font-semibold leading-8 text-white/90 ${aside ? "mx-auto max-w-2xl lg:mx-0" : ""}`}>{intro}</p>}
          {children}
        </div>
        {aside && <div style={{ animationDelay: "0.15s" }} className="anim-fade-up min-w-0">{aside}</div>}
      </div>
    </Band>
  );
}
