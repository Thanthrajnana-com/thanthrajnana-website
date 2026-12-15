import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate -mt-20 flex min-h-[min(100svh,54rem)] items-center overflow-hidden bg-brand-mist px-6 pb-28 pt-36 text-center md:pb-32 md:pt-40">
      <Image src="/hero-projects.jpg" alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="anim-kenburns -z-20 object-cover saturate-[1.15] contrast-[1.05]" />
      {/* Wash over the photos, only where the text sits: light all over on phones, and on wider screens an oval behind the text that fades out so the photos stay clear. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-mist/80 md:bg-[radial-gradient(ellipse_37%_46%_at_center,rgba(241,246,253,0.92)_0%,rgba(241,246,253,0.88)_50%,rgba(241,246,253,0.3)_80%,rgba(241,246,253,0)_100%)]" />
      {/* Fades the photos in under the transparent header, so the nav links stay easy to read. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-brand-mist via-brand-mist/70 to-transparent" />
      <div className="mx-auto w-full max-w-5xl">
        <h1 style={{ animationDelay: "0.12s" }} className="anim-fade-up text-4xl font-black leading-tight [text-shadow:0_2px_24px_rgba(241,246,253,0.95)] md:text-7xl">Build apps, websites, IoT projects and robots with <span className="text-shimmer">Scratch-style coding</span></h1>
        <p style={{ animationDelay: "0.28s" }} className="anim-fade-up mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-700 [text-shadow:0_1px_14px_rgba(241,246,253,0.95)]">Thanthrajnana combines guided courses, visual programming platforms, and hands-on kits so students learn technology by creating real projects.</p>
        <div style={{ animationDelay: "0.44s" }} className="anim-fade-up mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="#courses" className="btn-lift rounded-full bg-brand-blue px-9 py-3.5 font-bold text-white">Explore Courses</Link>
          <Link href="/register" className="btn-lift rounded-full border border-brand-blue bg-white px-9 py-3.5 font-bold text-brand-blue">Create Account</Link>
        </div>
      </div>
      {/* Soft wave into the page, like the liquid shapes around the pictures. */}
      <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full md:h-20">
        <path className="fill-brand-mist/60" d="M0 50 C200 100 420 10 720 50 C1020 90 1240 20 1440 55 V90 H0 Z" />
        <path className="fill-brand-mist" d="M0 70 C240 30 480 100 760 65 C1040 30 1260 85 1440 60 V90 H0 Z" />
      </svg>
    </section>
  );
}
