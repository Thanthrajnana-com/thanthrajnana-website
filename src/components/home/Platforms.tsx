import type { CSSProperties } from "react";
import Band from "@/src/components/fun/Band";
import { SectionHead, toneAt } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";

const platforms = [
  { emoji: "📱", name: "Mobile App Builder" },
  { emoji: "🌐", name: "Web App Builder" },
  { emoji: "📶", name: "ESP32 IoT Builder" },
  { emoji: "⚡", name: "Arduino Builder" },
  { emoji: "🤖", name: "Robotics Builder" },
];

export default function Platforms() {
  return (
    <Band tone="teal" className="py-14 md:py-16">
      <Reveal>
        <SectionHead onDark badge="🧩 Platforms" title="One visual engine, many possibilities" />
      </Reveal>
      <ul className="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-5">
        {platforms.map((platform, i) => (
          <li key={platform.name} className="last:col-span-2 lg:last:col-span-1">
            <Reveal from="pop" delay={i * 110} className="h-full">
              <div className="card-fun card-pop flex h-full flex-col items-center px-4 py-6 text-center">
                <span aria-hidden="true" className="anim-bob grid size-16 place-items-center rounded-full text-4xl leading-none" style={{ background: toneAt(i).tint, "--tilt": "7deg", "--delay": `${i * 0.28}s` } as CSSProperties}>{platform.emoji}</span>
                <h3 className="mt-3 text-lg font-extrabold leading-snug" style={{ color: toneAt(i).color }}>{platform.name}</h3>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Band>
  );
}
