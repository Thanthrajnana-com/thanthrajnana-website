import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Badge, EmojiTile, toneAt } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";

const benefits = [
  { emoji: "🎥", text: "Step-by-step video tutorials" },
  { emoji: "📊", text: "Your own student dashboard" },
  { emoji: "📈", text: "Your progress in every course" },
  { emoji: "📚", text: "Lessons, assignments and projects in one place" },
];

const callouts = [
  { text: "🎥 Video lessons", color: "#1259ca", position: "-left-3 -top-5", delay: "0s" },
  { text: "📈 Your progress", color: "#6d3fd6", position: "-right-3 top-[38%]", delay: "0.6s" },
  { text: "📝 Assignments", color: "#15803d", position: "left-[18%] -bottom-5", delay: "1.1s" },
];

export default function FreeCourse() {
  return (
    <section id="free-course" className="wrap-page scroll-mt-20 py-16 md:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal from="left" className="text-center lg:text-left">
          <Badge>🎁 Free course</Badge>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight md:text-[2.75rem] md:leading-[1.2]">
            Free course <span className="text-shimmer">for students</span>
          </h2>
          <p className="mt-4 text-lg font-semibold leading-8 text-slate-600">
            We will provide free video tutorials along with your own student dashboard, so you can learn at your own
            pace.
          </p>

          <ul className="mx-auto mt-6 w-fit space-y-3 text-left font-bold text-slate-700 lg:mx-0">
            {benefits.map((benefit, i) => (
              <li key={benefit.text} className="flex items-center gap-3">
                <EmojiTile emoji={benefit.emoji} tint={toneAt(i).tint} index={i} size="sm" />
                {benefit.text}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link href="/register" className="btn-chunky"><span aria-hidden="true">🎒</span>Create free account</Link>
            <Link href="/#courses" className="btn-chunky" data-tone="white"><span aria-hidden="true">🔎</span>Browse courses</Link>
          </div>
        </Reveal>

        <Reveal from="right">
          <div className="relative">
            <figure className="-rotate-1 overflow-hidden rounded-[26px] border-[7px] border-white bg-white shadow-[0_20px_50px_rgb(18_56_140/0.22)]">
              <Image
                src="/student-dashboard-v3.jpg"
                alt="The student dashboard, showing active courses, projects finished, pending assignments, certificates and the projects a teacher has given to the student"
                width={1800}
                height={863}
                sizes="(min-width: 1160px) 620px, (min-width: 1024px) 55vw, 100vw"
                className="h-auto w-full"
              />
            </figure>
            {callouts.map((callout) => (
              <span
                key={callout.text}
                aria-hidden="true"
                className={`anim-bob absolute hidden rounded-full border-[3px] border-white px-4 py-2 text-sm font-extrabold text-white shadow-[0_8px_20px_rgb(26_42_72/0.25)] md:block ${callout.position}`}
                style={{ background: callout.color, "--delay": callout.delay, "--rise": "-9px" } as CSSProperties}
              >
                {callout.text}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
