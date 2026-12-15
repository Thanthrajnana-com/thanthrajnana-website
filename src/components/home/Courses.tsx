import Link from "next/link";
import LearningPaths from "@/src/components/home/LearningPaths";
import Reveal from "@/src/components/home/Reveal";
import type { Course } from "@/src/types";

const platformLabels: Record<string, string> = {
  mobile_builder: "Mobile App Scratch Platform",
  web_builder: "Web App Scratch Platform",
  iot_builder: "IoT Scratch Platform",
  arduino_builder: "Arduino Scratch Platform",
  robotics_builder: "Robotics Scratch Platform",
};

export default function Courses({ courses }: { courses: Course[] }) {
  return (
    <section id="courses" className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 text-center"><p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-orange-dark">Courses</p><h2 className="mt-3 text-3xl font-black md:text-5xl">Choose your learning path</h2><p className="mt-4 text-slate-600">Every course includes access to a dedicated visual coding platform.</p></Reveal>
        <LearningPaths />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, i) => (
            <Reveal key={course.id} delay={(i % 3) * 100} className="h-full">
            <article className="card-lift flex h-full flex-col rounded-2xl border border-slate-200 bg-white shadow-sm p-6">
              <div className="flex justify-between text-sm text-brand-blue"><span>{course.duration}</span><span>{course.level}</span></div>
              <h3 className="mt-6 text-xl font-bold text-brand-blue">{course.title}</h3>
              <p className="mt-4 flex-1 leading-6 text-slate-600">{course.short_description}</p>
              <div className="mt-5 rounded-lg bg-brand-mist p-3 text-sm">{platformLabels[course.platform_type] ?? course.platform_type}</div>
              {course.has_kit && <p className="mt-4 text-sm font-bold text-brand-orange-dark">Kit available: {course.kit_name}</p>}
              <div className="mt-7 flex items-center justify-between"><p className="text-xl font-black">₹{Number(course.price).toLocaleString("en-IN")}</p><Link href={`/courses/${course.slug}`} className="btn-lift rounded-full bg-brand-blue px-5 py-2 text-sm font-bold text-white">View Course</Link></div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
