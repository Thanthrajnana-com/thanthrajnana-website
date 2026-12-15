import Image from "next/image";
import Link from "next/link";
import Reveal from "@/src/components/home/Reveal";

const benefits = [
  "Step-by-step video tutorials",
  "Your own student dashboard",
  "Your progress in every course",
  "Lessons, assignments and projects in one place",
];

export default function FreeCourse() {
  return (
    <section id="free-course" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
        <Reveal from="left" className="text-center lg:text-left">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-orange-dark">Free course</p>
          <h2 className="mt-3 text-balance text-3xl font-black md:text-5xl">Free course for students</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            We will provide free video tutorials along with your own student dashboard, so you can learn at your own
            pace.
          </p>

          <ul className="mx-auto mt-6 w-fit space-y-3 text-left text-slate-700 lg:mx-0">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3">
                <span aria-hidden="true" className="font-bold text-brand-blue">✓</span>
                {benefit}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <Link href="/register" className="btn-lift rounded-full bg-brand-blue px-8 py-3 text-center font-bold text-white">
              Create free account
            </Link>
            <Link href="/#courses" className="btn-lift rounded-full border border-brand-blue px-8 py-3 text-center font-bold text-brand-blue">
              Browse courses
            </Link>
          </div>
        </Reveal>

        <Reveal from="right">
        <figure className="card-lift overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
          {/* A plain window bar, so the screenshot reads as an app on screen. */}
          <div aria-hidden="true" className="flex gap-1.5 border-b border-slate-200 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
          <Image
            src="/student-dashboard-v2.jpg"
            alt="The student dashboard, showing active courses, average progress, pending assignments, certificates and weekly learning activity"
            width={1800}
            height={863}
            sizes="(min-width: 1280px) 720px, (min-width: 1024px) 55vw, 100vw"
            className="h-auto w-full"
          />
        </figure>
        </Reveal>
      </div>
    </section>
  );
}
