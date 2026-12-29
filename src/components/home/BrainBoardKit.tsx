import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Badge, toneAt } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";

const contents = [
  "Thanthrajnana Brain Board with ESP32",
  "Ultrasonic distance sensor",
  "2 micro servo motors",
  "2 geared motors with wheels",
  "LED, buzzer and button modules",
  "Laser and infrared sensor modules",
  "Connector cables and USB cable",
  "Battery holder and screwdriver",
  "STEM Learning Guide booklet",
];

const projects = [
  "🚗 A parking sensor that beeps as you get closer",
  "🚪 A gate that opens when someone approaches",
  "💡 Light patterns you control with buttons",
];

export default function BrainBoardKit() {
  return (
    <article id="brain-board-kit" className="card-fun mt-10 scroll-mt-24 p-5 md:p-9">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal from="left">
          <Badge>🔋 STEM, Robotics and Electronics Learning Kit</Badge>
          <h3 className="mt-3 text-3xl font-extrabold md:text-4xl">The Brain Board Kit</h3>
          <p className="mt-3 leading-7 text-slate-600">
            A hands-on kit built around an ESP32 brain board. Plug sensors and motors into its connectors, then program it
            with visual blocks or Arduino code and see your ideas work in the real world.
          </p>

          <h4 className="mt-6 font-display text-xl font-extrabold text-brand-blue">What&apos;s in the kit</h4>
          <ul className="mt-3 grid gap-x-5 gap-y-2.5 text-sm font-semibold text-slate-600 sm:grid-cols-2">
            {contents.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-[#dcfce7] text-[11px] font-black text-[#15803d]">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <h4 className="mt-6 font-display text-xl font-extrabold text-brand-blue">Projects to try</h4>
          <ul className="mt-3 space-y-2 text-sm font-bold">
            {projects.map((item, i) => (
              <li key={item} className="w-fit rounded-2xl px-3.5 py-2" style={{ background: toneAt(i).tint, color: toneAt(i).color }}>{item}</li>
            ))}
          </ul>

          <Link href="/contact" className="btn-chunky mt-7"><span aria-hidden="true">📦</span>Enquire about this kit</Link>
        </Reveal>

        <Reveal from="right" className="order-first lg:order-last">
          <div className="relative">
            <div className="rotate-1 overflow-hidden rounded-[26px] border-[7px] border-white shadow-[0_20px_50px_rgb(18_56_140/0.2)]">
              <Image
                src="/brain-board-kit-v4.jpg"
                alt="Thanthrajnana Brain Board Kit laid out on a table: box, learning guide, brain board, sensors, motors with wheels and cables"
                width={1400}
                height={1400}
                sizes="(min-width: 1160px) 520px, (min-width: 1024px) 45vw, 100vw"
                className="h-auto w-full transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
            <span aria-hidden="true" className="anim-bob absolute -left-2 -top-4 rounded-full border-[3px] border-white bg-brand-blue px-4 py-2 text-sm font-extrabold text-white shadow-[0_8px_20px_rgb(26_42_72/0.25)]" style={{ "--tilt": "4deg" } as CSSProperties}>
              ⚡ ESP32 inside
            </span>
            <span aria-hidden="true" className="anim-bob absolute -right-2 top-[30%] rounded-full border-[3px] border-white bg-[#6d3fd6] px-4 py-2 text-sm font-extrabold text-white shadow-[0_8px_20px_rgb(26_42_72/0.25)]" style={{ "--tilt": "4deg", "--delay": "0.8s" } as CSSProperties}>
              🧰 Sensors & motors
            </span>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
