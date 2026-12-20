import Link from "next/link";
import { notFound } from "next/navigation";
import CourseProjects from "@/src/components/course/CourseProjects";
import PageHero from "@/src/components/fun/PageHero";
import { SectionHead } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import { getCourseBySlug } from "@/src/services/courseService";

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug).catch(() => null);
  if (!course) notFound();

  // Only the first few projects come with the page; enrolled students load the rest.
  const preview = course.projects ?? [];
  const total = course.project_count ?? preview.length;
  const sections = course.sections ?? [{ title: null, tools: null, project_count: total }];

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
          <SectionHead badge="🛠️ What you'll build" title="Course projects" />
        </Reveal>
        <CourseProjects slug={course.slug} preview={preview} sections={sections} total={total} />
      </section>
      <Footer />
    </main>
  );
}
