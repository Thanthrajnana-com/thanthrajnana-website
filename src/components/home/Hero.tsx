import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-mist px-6 py-24 text-center md:py-32">
      <Image src="/hero-projects.jpg" alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="anim-kenburns -z-20 object-cover" />
      {/* Wash over the photos, only where the text sits: light all over on phones, and on wider screens an oval behind the text that fades out so the photos stay clear. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-mist/80 md:bg-[radial-gradient(ellipse_42%_60%_at_center,rgba(241,246,253,0.93)_0%,rgba(241,246,253,0.9)_55%,rgba(241,246,253,0.3)_85%,rgba(241,246,253,0)_100%)]" />
      <div className="mx-auto max-w-5xl">
        <p className="anim-fade-up mx-auto w-fit rounded-full border border-brand-blue/20 bg-white px-4 py-2 text-sm font-semibold text-brand-blue">Visual coding + real hardware</p>
        <h1 style={{ animationDelay: "0.12s" }} className="anim-fade-up mt-7 text-4xl font-black leading-tight md:text-7xl">Build apps, websites, IoT projects and robots with <span className="text-shimmer">Scratch-style coding</span></h1>
        <p style={{ animationDelay: "0.28s" }} className="anim-fade-up mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">Thanthrajnana combines guided courses, visual programming platforms, and hands-on kits so students learn technology by creating real projects.</p>
        <div style={{ animationDelay: "0.44s" }} className="anim-fade-up mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="#courses" className="btn-lift rounded-full bg-brand-blue px-8 py-3 font-bold text-white">Explore Courses</Link>
          <Link href="/register" className="btn-lift rounded-full border border-brand-blue bg-white px-8 py-3 font-bold text-brand-blue">Create Account</Link>
        </div>
      </div>
    </section>
  );
}
