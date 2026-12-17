import Image from "next/image";
import Link from "next/link";
import Band from "@/src/components/fun/Band";
import BlockDemo from "@/src/components/fun/BlockDemo";
import Chippy from "@/src/components/fun/Chippy";
import { Badge } from "@/src/components/fun/ui";

const chips = ["🏫 40+ partner schools", "🧒 Ages 10–16", "🧩 5 coding platforms"];

export default function Hero() {
  return (
    <Band
      tone="blue"
      stars
      className="-mt-24 rounded-b-[36px] pb-16 pt-32 md:pt-36 lg:pb-20"
      contentClassName="grid items-center gap-10 lg:grid-cols-[1.15fr_0.95fr]"
      backdrop={
        // The project photos, kept faint so they show through the blue.
        <Image src="/hero-projects.jpg" alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="anim-kenburns object-cover opacity-[0.17] mix-blend-luminosity" />
      }
    >
      <div className="text-center lg:text-left">
        <div className="anim-fade-up">
          <Badge onDark>🎉 Coding and robotics for young makers</Badge>
        </div>
        <h1 style={{ animationDelay: "0.12s" }} className="anim-fade-up mt-5 text-balance text-[2.15rem] font-extrabold leading-[1.2] md:text-5xl md:leading-[1.18] lg:text-[3.25rem]">
          Build apps, websites, IoT projects and robots with <span className="text-brand-yellow">Scratch-style coding ✨</span>
        </h1>
        <p style={{ animationDelay: "0.28s" }} className="anim-fade-up mx-auto mt-5 max-w-2xl text-lg font-semibold leading-8 text-white/90 lg:mx-0">
          Thanthrajnana combines guided courses, visual programming platforms, and hands-on kits so students learn technology by creating real projects.
        </p>
        <div style={{ animationDelay: "0.44s" }} className="anim-fade-up mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
          <Link href="#courses" className="btn-chunky" data-tone="yellow"><span aria-hidden="true">🚀</span>Explore Courses</Link>
          <Link href="/register" className="btn-chunky" data-tone="white"><span aria-hidden="true">✨</span>Create Account</Link>
        </div>
        <ul style={{ animationDelay: "0.58s" }} className="anim-fade-up mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
          {chips.map((chip) => (
            <li key={chip} className="rounded-full bg-[#091e50]/25 px-3 py-1.5 text-[13px] font-bold">{chip}</li>
          ))}
        </ul>
      </div>

      <div style={{ animationDelay: "0.3s" }} className="anim-fade-up flex min-w-0 flex-col items-center gap-1.5">
        <Chippy size={0.82} messages={["Hi! I'm Chippy. Tap me!", "Let's build a robot!", "Beep boop! 🎉", "I love blinking lights", "That tickles!"]} />
        <BlockDemo />
      </div>
    </Band>
  );
}
