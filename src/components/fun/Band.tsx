import type { ReactNode } from "react";

// Fixed positions, so the sky looks the same on the server and in the browser. [left %, top %, size px]
const stars = [
  [6, 12, 16], [18, 78, 12], [31, 8, 11], [44, 90, 15], [52, 18, 13], [63, 70, 10],
  [72, 6, 17], [86, 84, 13], [94, 30, 12], [12, 46, 10], [80, 48, 11], [38, 58, 9],
] as const;

const tones = {
  blue: "from-[#0f4fb8] via-[#1669dd] to-[#05a3ee]",
  purple: "from-[#43249b] via-[#6d3fd6] to-[#8b5cf6]",
  teal: "from-[#08707e] to-[#1259ca]",
  finale: "from-[#1259ca] to-[#4a28a3]",
};

type BandProps = {
  tone: keyof typeof tones;
  id?: string;
  /** Twinkling stars behind the content. */
  stars?: boolean;
  /** Classes for the full-width section: vertical padding, corners. */
  className?: string;
  /** Classes for the 1120px column inside it. */
  contentClassName?: string;
  /** Drawn behind everything, above the gradient: a faint photo, for example. */
  backdrop?: ReactNode;
  children: ReactNode;
};

/** A full-width coloured section with drifting bubbles. The background spans the screen, the content does not. */
export default function Band({ tone, id, stars: showStars, className = "", contentClassName = "", backdrop, children }: BandProps) {
  return (
    <section id={id} className={`relative isolate scroll-mt-20 overflow-hidden bg-linear-to-br ${tones[tone]} text-white ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {backdrop}
        <span className="anim-bubble absolute -right-20 -top-28 size-64 rounded-full bg-white/10" />
        <span className="anim-bubble absolute -bottom-24 -left-16 size-48 rounded-full bg-white/10 [--dur:8.6s]" />
        {showStars &&
          stars.map(([left, top, size], i) => (
            <span
              key={i}
              className="anim-twinkle absolute leading-none"
              style={{ left: `${left}%`, top: `${top}%`, fontSize: size, animationDuration: `${1.8 + (i % 4) * 0.45}s`, animationDelay: `${i * 0.17}s` }}
            >
              ✦
            </span>
          ))}
      </div>
      <div className={`wrap-page ${contentClassName}`}>{children}</div>
    </section>
  );
}
