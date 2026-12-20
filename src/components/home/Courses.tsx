import Image from "next/image";
import Link from "next/link";
import { SectionHead, toneAt } from "@/src/components/fun/ui";
import LearningPaths, { learningPaths } from "@/src/components/home/LearningPaths";
import Reveal from "@/src/components/home/Reveal";
import type { Course } from "@/src/types";

const platformLabels: Record<string, string> = {
  mobile_builder: "📱 Mobile App Scratch Platform",
  web_builder: "🌐 Web App Scratch Platform",
  iot_builder: "📶 IoT Scratch Platform",
  esp32_builder: "📶 ESP32 Scratch Platform",
  arduino_builder: "⚡ Arduino Scratch Platform",
  robotics_builder: "🤖 Robotics Scratch Platform",
};

const pictureFor = (slug: string) => learningPaths.find((path) => path.slug === slug);
const positionOf = (slug: string) => {
  const index = learningPaths.findIndex((path) => path.slug === slug);
  return index === -1 ? learningPaths.length : index;
};

export default function Courses({ courses }: { courses: Course[] }) {
  // A course we have no picture for keeps its API position after the others.
  const ordered = [...courses].sort((a, b) => positionOf(a.slug) - positionOf(b.slug));
  return (
    <section id="courses" className="wrap-page scroll-mt-20 pb-16 md:pb-20">
      <Reveal>
        <SectionHead badge="🚀 Courses" title="Choose your learning path">
          Every course includes access to a dedicated visual coding platform.
        </SectionHead>
      </Reveal>
      {ordered.length === 0 ? (
        <LearningPaths />
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ordered.map((course, i) => {
            const { color, tint } = toneAt(i);
            const picture = pictureFor(course.slug);
            return (
              <Reveal key={course.id} from="pop" delay={i * 110} className="h-full">
                <article className="card-fun card-pop group flex h-full flex-col overflow-hidden border-b-[7px]" style={{ borderBottomColor: color }}>
                  {picture && (
                    <div className="overflow-hidden">
                      <Image
                        src={picture.image}
                        alt={picture.alt}
                        width={1000}
                        height={563}
                        sizes="(min-width: 1160px) 270px, (min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    </div>
                  )}
                  <div className={`relative flex flex-1 flex-col p-5 ${picture ? "pt-8" : ""}`}>
                    {picture && (
                      <span aria-hidden="true" className="absolute -top-7 left-4 grid size-14 place-items-center rounded-[20px] border-4 border-white text-3xl leading-none shadow-sm" style={{ background: tint }}>{picture.emoji}</span>
                    )}
                    <div className="flex flex-wrap gap-2 text-xs font-extrabold" style={{ color }}>
                      <span className="rounded-full px-3 py-1.5" style={{ background: tint }}>⏱️ {course.duration}</span>
                      <span className="rounded-full px-3 py-1.5" style={{ background: tint }}>⭐ {course.level}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold leading-snug" style={{ color }}>{course.title}</h3>
                    <p className="mt-2 flex-1 leading-6 text-slate-600">{course.short_description}</p>
                    <div className="mt-4 rounded-2xl bg-brand-mist p-3 text-sm font-bold">{platformLabels[course.platform_type.toLowerCase()] ?? course.platform_type}</div>
                    {course.has_kit && <p className="mt-3 text-sm font-bold text-[#0a7f8f]">📦 Kit available: {course.kit_name}</p>}
                    <div className="mt-6 flex items-center justify-between gap-3">
                      <p className="font-display text-2xl font-extrabold">₹{Number(course.price).toLocaleString("en-IN")}</p>
                      <Link href={`/courses/${course.slug}`} className="btn-chunky" data-size="sm">View Course</Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
