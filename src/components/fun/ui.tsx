import type { CSSProperties, ReactNode } from "react";

/** The colours cards take turns with. `color` is dark enough to read as text on white. */
export const tones = [
  { color: "#1259ca", tint: "#dbeafe" },
  { color: "#6d3fd6", tint: "#ede9fe" },
  { color: "#0a7f8f", tint: "#ccf4ef" },
  { color: "#b0257f", tint: "#fce7f3" },
  { color: "#15803d", tint: "#dcfce7" },
  { color: "#4338ca", tint: "#e0e7ff" },
];

export const toneAt = (index: number) => tones[index % tones.length];

export function Badge({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-[1.5px] px-4 py-1.5 text-sm font-extrabold ${
        onDark ? "border-white/40 bg-white/20 text-white" : "border-brand-blue/20 bg-white text-brand-blue shadow-sm"
      }`}
    >
      {children}
    </span>
  );
}

type SectionHeadProps = {
  badge: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  onDark?: boolean;
};

export function SectionHead({ badge, title, children, onDark = false }: SectionHeadProps) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Badge onDark={onDark}>{badge}</Badge>
      <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight md:text-[2.75rem] md:leading-[1.2]">{title}</h2>
      {children && (
        <p className={`mt-3 text-lg font-semibold leading-8 ${onDark ? "text-white/90" : "text-slate-600"}`}>{children}</p>
      )}
    </div>
  );
}

/** An emoji on a soft tile that bobs and rocks a little. */
export function EmojiTile({ emoji, tint, index = 0, size = "md" }: { emoji: string; tint: string; index?: number; size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden="true"
      className={`anim-bob grid shrink-0 place-items-center leading-none ${size === "sm" ? "size-12 rounded-2xl text-2xl" : "size-16 rounded-3xl text-4xl"}`}
      style={{ background: tint, "--tilt": "7deg", "--rise": "-6px", "--delay": `${index * 0.22}s` } as CSSProperties}
    >
      {emoji}
    </span>
  );
}

type FunCardProps = {
  emoji: string;
  title: ReactNode;
  children: ReactNode;
  index: number;
};

/** Emoji, coloured title, a line of text, and a thick coloured edge along the bottom. */
export function FunCard({ emoji, title, children, index }: FunCardProps) {
  const { color, tint } = toneAt(index);
  return (
    <div className="card-fun card-pop h-full border-b-[7px] p-6" style={{ borderBottomColor: color }}>
      <EmojiTile emoji={emoji} tint={tint} index={index} />
      <h3 className="mt-4 text-[1.35rem] font-extrabold leading-snug" style={{ color }}>{title}</h3>
      <p className="mt-1.5 leading-7 text-slate-600">{children}</p>
    </div>
  );
}
