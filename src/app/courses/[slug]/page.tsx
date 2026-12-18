import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/src/components/fun/PageHero";
import { SectionHead, toneAt } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import { getCourseBySlug } from "@/src/services/courseService";

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug).catch(() => null);
  if (!course) notFound();

  const facts = [
    { emoji: "⏱️", text: course.duration },
    { emoji: "⭐", text: course.level },
    { emoji: "🧩", text: course.platform_type },
  ];

  return (
    <main className="min-h-screen overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />
      <PageHero
        badge={`🚀 ${course.category}`}
        title={course.title}
        intro={course.description}
        aside={
          <aside className="card-fun mx-auto max-w-sm p-7 text-brand-navy">
            <p className="text-sm font-bold text-slate-500">Course price</p>
            <p className="mt-1 font-display text-5xl font-extrabold">₹{Number(course.price).toLocaleString("en-IN")}</p>
            {course.has_kit && (
              <p className="mt-4 rounded-2xl bg-[#ccf4ef] p-3 text-sm font-bold text-[#0a6b78]">📦 Includes kit option: {course.kit_name}</p>
            )}
            <Link href={`/checkout/${course.slug}`} className="btn-chunky mt-6 w-full"><span aria-hidden="true">🚀</span>Enroll Now</Link>
          </aside>
        }
      >
        <ul className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
          {facts.map((fact) => (
            <li key={fact.emoji} className="rounded-full bg-[#091e50]/25 px-4 py-2 text-sm font-bold">
              <span aria-hidden="true">{fact.emoji}</span> {fact.text.replaceAll("_", " ")}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="wrap-page py-16 md:py-20">
        <Reveal>
          <SectionHead badge="📚 What you'll learn" title="Course curriculum" />
        </Reveal>
        <div className="mx-auto mt-10 max-w-3xl space-y-4">
          {course.modules?.map((module, i) => (
            <Reveal key={module.id} from="pop">
              <details open className="card-fun border-b-[7px] p-5" style={{ borderBottomColor: toneAt(i).color }}>
                <summary className="cursor-pointer font-display text-xl font-extrabold" style={{ color: toneAt(i).color }}>{module.title}</summary>
                <p className="mt-2 text-slate-500">{module.description}</p>
                <div className="mt-4 space-y-2.5">
                  {module.lessons.map((lesson) => (
                    <div key={lesson.id} className="flex items-center justify-between gap-3 rounded-2xl bg-brand-mist p-4">
                      <div>
                        <p className="font-bold">{lesson.title}</p>
                        <p className="mt-1 text-sm text-slate-500">{lesson.lesson_type} · {lesson.duration_minutes} min</p>
                      </div>
                      {lesson.is_free_preview && (
                        <span className="rounded-full bg-[#dcfce7] px-3 py-1.5 text-xs font-extrabold text-[#15803d]">FREE PREVIEW</span>
                      )}
                    </div>
                  ))}
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
