import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-brand-mist px-6 py-24 text-center md:py-32">
      <div className="mx-auto max-w-5xl">
        <p className="mx-auto w-fit rounded-full border border-brand-blue/20 bg-brand-blue/5 px-4 py-2 text-sm font-semibold text-brand-blue">Visual coding + real hardware</p>
        <h1 className="mt-7 text-4xl font-black leading-tight md:text-7xl">Build apps, websites, IoT projects and robots with <span className="text-brand-blue">Scratch-style coding</span></h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">Thanthrajnana combines guided courses, visual programming platforms, and hands-on kits so students learn technology by creating real projects.</p>
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="#courses" className="rounded-full bg-brand-blue px-8 py-3 font-bold text-white">Explore Courses</Link>
          <Link href="/register" className="rounded-full border border-brand-blue px-8 py-3 font-bold text-brand-blue">Create Account</Link>
        </div>
      </div>
    </section>
  );
}
