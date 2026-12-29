import Link from "next/link";
import type { CSSProperties } from "react";
import Band from "@/src/components/fun/Band";
import { Badge, toneAt } from "@/src/components/fun/ui";
import BlobImage from "@/src/components/home/BlobImage";
import Reveal from "@/src/components/home/Reveal";

const offers = [
  "📦 A Brain Board Kit for individual students",
  "🎥 Free video tutorials",
  "📊 Your own student dashboard",
];

const steps = [
  { emoji: "🔧", title: "Build", text: "Put your own robot together with the Brain Board Kit, motors, wheels and sensors." },
  { emoji: "🧩", title: "Code", text: "Snap visual blocks together and see the real Arduino code behind them." },
  { emoji: "🎮", title: "Test", text: "Try your program in the simulator, then send it to your board." },
  { emoji: "🌱", title: "Grow", text: "Follow courses, save your projects and earn certificates." },
];

export default function Students() {
  return (
    <Band tone="purple" id="students" className="py-14 md:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <Reveal from="right" className="text-center lg:text-left">
          <Badge onDark>🤖 For individual students</Badge>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight md:text-[2.75rem] md:leading-[1.2]">
            Build a robot and <span className="text-brand-yellow">bring it to life</span>
          </h2>
          <p className="mt-4 text-lg font-semibold leading-8 text-white/90">
            Learn at your own desk. Wire up real hardware, write your program with colourful blocks and watch your idea
            move.
          </p>

          <ul className="mx-auto mt-6 w-fit space-y-2.5 text-left lg:mx-0">
            {offers.map((offer) => (
              <li key={offer} className="w-fit rounded-2xl border border-white/30 bg-white/15 px-4 py-2 font-bold">{offer}</li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link href="/register" className="btn-chunky" data-tone="yellow"><span aria-hidden="true">🚀</span>Create student account</Link>
            <Link href="/#brain-board-kit" className="btn-chunky" data-tone="white"><span aria-hidden="true">📦</span>See the kit</Link>
          </div>
        </Reveal>

        <BlobImage
          id="students"
          src="/student-robot-v2.jpg"
          alt="A student at a desk building a small robot with the Brain Board Kit, with block code open on a tablet"
          x={46}
          y={40}
          width={212}
          height={212}
          side="left"
          onDark
        />
      </div>

      <Reveal className="mt-12 text-center">
        <h3 className="text-2xl font-extrabold md:text-3xl">Easy as 1, 2, 3, 4</h3>
      </Reveal>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => {
          const { color } = toneAt(i);
          return (
            <li key={step.title}>
              <Reveal from="pop" delay={i * 140} className="h-full">
                <div className="card-fun card-pop flex h-full flex-col items-center px-5 py-6 text-center text-brand-navy">
                  <span aria-hidden="true" className="grid size-10 place-items-center rounded-full font-display text-xl font-extrabold text-white" style={{ background: color }}>{i + 1}</span>
                  <span aria-hidden="true" className="anim-bob mt-2 text-5xl" style={{ "--delay": `${i * 0.35}s` } as CSSProperties}>{step.emoji}</span>
                  <h4 className="mt-2 font-display text-2xl font-extrabold">{step.title}</h4>
                  <p className="mt-1 text-sm font-semibold leading-6 text-slate-600">{step.text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Band>
  );
}
