"use client";

import { useState } from "react";

/** Chippy, the little microchip mascot. They blink, look around, wave, and hop and say something new when tapped. */
export default function Chippy({ messages, size = 1 }: { messages: string[]; size?: number }) {
  const [taps, setTaps] = useState(0);

  return (
    <div className="flex flex-col items-center">
      <p aria-live="polite" className="relative max-w-[230px] rounded-2xl bg-white px-4 py-2.5 text-center text-sm font-extrabold text-brand-navy shadow-[0_8px_20px_rgb(26_42_72/0.18)]">
        {messages[taps % messages.length]}
        <span aria-hidden="true" className="absolute -bottom-1.5 left-1/2 size-3.5 -translate-x-1/2 rotate-45 rounded-[3px] bg-white" />
      </p>

      <button
        type="button"
        aria-label="Say hi to Chippy"
        onClick={() => setTaps((n) => n + 1)}
        className="relative cursor-pointer"
        style={{ width: 160 * size, height: 150 * size }}
      >
        <span aria-hidden="true" className="absolute left-0 top-0 block h-[150px] w-[160px] origin-top-left" style={{ transform: `scale(${size})` }}>
          <span className="anim-bob absolute inset-0 block">
            {/* A new key each tap restarts the hop. */}
            <span key={taps} className={`absolute inset-0 block ${taps ? "anim-hop" : ""}`}>
              <span className="absolute left-[77px] top-4 h-[26px] w-1.5 rounded-full bg-[#9fc3ff]" />
              <span className="anim-glow absolute left-[68px] top-0.5 size-6 rounded-full bg-brand-yellow shadow-[0_0_18px_6px_rgb(255_228_92/0.75)]" />
              {[0, 1, 2].map((pin) => (
                <span key={`l${pin}`} className="absolute left-3 h-[13px] w-[26px] rounded-full bg-[#9fc3ff]" style={{ top: 58 + pin * 26 }} />
              ))}
              {[0, 1, 2].map((pin) => (
                <span key={`r${pin}`} className="absolute right-3 h-[13px] w-[26px] rounded-full bg-[#9fc3ff]" style={{ top: 58 + pin * 26 }} />
              ))}
              <span className="anim-wave absolute -right-2 top-3 z-10 text-[34px] leading-none">👋</span>
              <span className="absolute left-7 top-9 grid h-[108px] w-[104px] place-items-center rounded-[32px] border-[5px] border-white bg-brand-blue shadow-[0_12px_24px_rgb(18_56_140/0.35)]">
                <span className="relative block h-[72px] w-[78px] rounded-3xl bg-[#0f1f3d]">
                  <span className="anim-look absolute inset-x-0 top-3.5 flex justify-center gap-4">
                    {[0, 1].map((eye) => (
                      <span key={eye} className="anim-blink relative block h-6 w-[17px] rounded-full bg-[#7cf2c9]">
                        <span className="absolute left-1 top-1 size-1.5 rounded-full bg-white" />
                      </span>
                    ))}
                  </span>
                  <span className="absolute left-1/2 top-[43px] h-[13px] w-7 -translate-x-1/2 rounded-b-2xl bg-[#7cf2c9]" />
                  <span className="absolute left-2 top-[42px] h-[7px] w-[11px] rounded-full bg-[#ff8fb3]" />
                  <span className="absolute right-2 top-[42px] h-[7px] w-[11px] rounded-full bg-[#ff8fb3]" />
                </span>
              </span>
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
