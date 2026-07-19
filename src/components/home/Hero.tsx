import Link from "next/link";

export default function Hero() {
  return (
    <section className="px-6 py-24 text-center md:py-32">
      <div className="mx-auto max-w-5xl">
        <p className="mx-auto w-fit rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300">Visual coding + real hardware</p>
        <h1 className="mt-7 text-4xl font-black leading-tight md:text-7xl">Build apps, websites, IoT projects and robots with <span className="text-cyan-400">Scratch-style coding</span></h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">Thantrajnana combines guided courses, visual programming platforms, and hands-on kits so students learn technology by creating real projects.</p>
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="#courses" className="rounded-full bg-cyan-400 px-8 py-3 font-bold text-slate-950">Explore Courses</Link>
          <Link href="/register" className="rounded-full border border-cyan-400 px-8 py-3 font-bold text-cyan-300">Create Account</Link>
        </div>
      </div>
    </section>
  );
}
