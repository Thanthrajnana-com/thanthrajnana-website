"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";

const steps = [
  { emoji: "💡", block: "turn light ON", code: "digitalWrite(13, HIGH);", color: "#0f9f90", lit: true },
  { emoji: "⏱️", block: "wait 1 second", code: "delay(1000);", color: "#8b5cf6", lit: true },
  { emoji: "🌙", block: "turn light OFF", code: "digitalWrite(13, LOW);", color: "#c93fb0", lit: false },
  { emoji: "⏱️", block: "wait 1 second", code: "delay(1000);", color: "#2e7be8", lit: false },
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const prefersReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;

/** Blocks drop into a stack, then run one by one while their line of Arduino code lights up and the LED follows. */
export default function BlockDemo() {
  const still = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, () => false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => setActive((current) => (current + 1) % steps.length), 1100);
    return () => clearInterval(timer);
  }, [still]);

  const lit = steps[active].lit;
  const pins = (
    <span className="flex gap-1.5">
      {[0, 1, 2, 3, 4].map((pin) => (
        <span key={pin} className="h-[13px] w-[9px] rounded-[3px] bg-brand-yellow" />
      ))}
    </span>
  );

  return (
    <div
      role="img"
      aria-label="A program made of coding blocks makes a light blink on and off"
      className="anim-bob mx-auto w-full max-w-[470px]"
      style={{ "--dur": "4.2s", "--rise": "-9px" } as CSSProperties}
    >
      <div aria-hidden="true" className="rounded-[28px] border-4 border-white/30 bg-[#0f1f3d] p-3.5 text-left text-white shadow-[0_24px_48px_rgb(9_30_80/0.38)]">
        <div className="flex items-center gap-1.5">
          <span className="size-[11px] rounded-full bg-[#ff6b6b]" />
          <span className="size-[11px] rounded-full bg-brand-yellow" />
          <span className="size-[11px] rounded-full bg-[#3ddc84]" />
          <span className="ml-1.5 flex-1 text-[11.5px] font-bold text-[#8fa6cf]">my-first-blink</span>
          <span className="rounded-full bg-[#3ddc84]/20 px-2.5 py-1 text-[11px] font-extrabold text-[#3ddc84]">● Running</span>
        </div>

        <div className="mt-3 flex gap-3">
          <div className="flex min-w-0 flex-[1.35] flex-col gap-[5px]">
            <div className="flex items-center gap-[7px] rounded-t-[22px] rounded-b-[14px] bg-[#2f9e4f] px-2.5 py-[11px] text-xs font-extrabold">
              <span className="text-sm leading-none">🔁</span>forever
            </div>
            {steps.map((step, i) => (
              <div key={i} className="anim-drop-in" style={{ animationDelay: `${0.5 + i * 0.26}s` }}>
                <div
                  className={`ml-2.5 flex items-center gap-[7px] rounded-[14px] border-[2.5px] px-2.5 py-[9px] text-xs font-extrabold transition-all duration-300 ${
                    i === active ? "translate-x-2 border-white shadow-[0_0_16px_rgb(255_255_255/0.55)]" : "border-transparent"
                  }`}
                  style={{ background: step.color }}
                >
                  <span className="text-sm leading-none">{step.emoji}</span>
                  {step.block}
                </div>
              </div>
            ))}
          </div>

          <div className="flex min-w-0 flex-1 flex-col items-center justify-between gap-2 rounded-[20px] bg-[#0a7f8f] px-1.5 py-2.5">
            {pins}
            <span
              className={`grid size-[82px] place-items-center rounded-full border-4 text-[38px] transition-all duration-300 ${
                lit ? "border-[#fff6b8] bg-brand-yellow shadow-[0_0_34px_14px_rgb(255_228_92/0.75)]" : "border-[#4b679b] bg-[#35507d]"
              }`}
            >
              {lit ? "😄" : "😴"}
            </span>
            <span className="text-center text-[11.5px] font-extrabold">{lit ? "Light is ON!" : "Light is off"}</span>
            {pins}
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-white/[0.06] p-2">
          {steps.map((step, i) => (
            <p
              key={i}
              className={`truncate rounded-lg px-2 py-0.5 font-mono text-[11px] leading-[17px] transition-colors duration-300 ${
                i === active ? "bg-[#7cf2c9] text-[#0f1f3d]" : "text-[#8fa6cf]"
              }`}
            >
              {step.code}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
