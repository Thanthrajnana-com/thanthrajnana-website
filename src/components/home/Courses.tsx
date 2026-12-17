import Link from "next/link";
import { SectionHead, toneAt } from "@/src/components/fun/ui";
import LearningPaths from "@/src/components/home/LearningPaths";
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

export default function Courses({ courses }: { courses: Course[] }) {
  return (
    <section id="courses" className="wrap-page scroll-mt-20 pb-16 md:pb-20">
      <Reveal>
        <SectionHead badge="🚀 Courses" title="Choose your learning path">
          Every course includes access to a dedicated visual coding platform.
        </SectionHead>
      </Reveal>
      <LearningPaths />
      {courses.length > 0 && (
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, i) => {
            const { color, tint } = toneAt(i);
            return (
              <Reveal key={course.id} from="pop" delay={(i % 3) * 110} className="h-full">
                <article className="card-fun card-pop flex h-full flex-col border-b-[7px] p-6" style={{ borderBottomColor: color }}>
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
                </article>
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
