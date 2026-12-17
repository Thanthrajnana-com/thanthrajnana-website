import CountUp from "@/src/components/fun/CountUp";
import { toneAt } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";
import type { CSSProperties } from "react";

const topics = [
  "🤖 Robotics", "💡 Electronics", "📶 IoT", "🌐 Web development", "📱 Mobile apps",
  "⚡ Arduino", "🧠 ESP32", "🧩 Visual coding", "🏠 Automation",
];

const stats = [
  { emoji: "🏫", count: 40, suffix: "+", label: "partner schools" },
  { emoji: "🧩", count: 5, suffix: "", label: "coding platforms" },
  { emoji: "📍", count: 4, suffix: "", label: "cities with our labs" },
  { emoji: "🎂", text: "10–16", label: "years old? It's for you" },
];

/** What you can learn, scrolling past, and four numbers that count up. */
export default function Highlights() {
  return (
    <section className="wrap-page pt-12">
      <Reveal>
        <div className="card-fun overflow-hidden py-4">
          <h2 className="text-center text-sm font-bold text-slate-500">What you can learn here</h2>
          <div className="mt-3 overflow-hidden">
            <div className="anim-marquee flex w-max">
              {[false, true].map((copy) => (
                <ul key={String(copy)} aria-hidden={copy} className="flex gap-3 pr-3">
                  {topics.map((topic) => (
                    <li key={topic} className="whitespace-nowrap rounded-full bg-brand-mist px-4 py-2.5 text-sm font-extrabold">{topic}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-4 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {stats.map((stat, i) => {
          const { color, tint } = toneAt([0, 2, 1, 3][i]);
          return (
            <Reveal key={stat.label} from="pop" delay={i * 110} className="h-full">
              <div className="h-full rounded-[28px] px-3 py-5 text-center" style={{ background: tint }}>
                <span aria-hidden="true" className="anim-bob inline-block text-4xl" style={{ "--tilt": "6deg", "--rise": "-6px", "--delay": `${i * 0.3}s` } as CSSProperties}>{stat.emoji}</span>
                <p className="font-display text-4xl font-extrabold" style={{ color }}>
                  {stat.count !== undefined ? <CountUp to={stat.count} suffix={stat.suffix} /> : stat.text}
                </p>
                <p className="text-sm font-bold text-slate-600">{stat.label}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
