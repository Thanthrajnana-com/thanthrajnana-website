"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toneAt } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";
import { enrolledProjects } from "@/src/lib/api";
import type { CourseProject, CourseSection } from "@/src/types";

/** Who is looking: anyone, a logged-in student who has not enrolled, or a student enrolled in the course. */
type Access = "visitor" | "not-enrolled" | "enrolled";

const plural = (n: number) => `${n} ${n === 1 ? "project" : "projects"}`;

/** Splits the projects (in course order) into the course's levels. */
function group(sections: CourseSection[], projects: CourseProject[]) {
  let start = 0;
  return sections.map((section) => {
    const items = projects.slice(start, start + section.project_count);
    start += section.project_count;
    return { ...section, items };
  });
}

/** The levels of a list of projects, for when the API sends no summary. */
function sectionsOf(projects: CourseProject[]): CourseSection[] {
  const sections: CourseSection[] = [];
  for (const project of projects) {
    const last = sections[sections.length - 1];
    if (last && last.title === project.section) last.project_count += 1;
    else sections.push({ title: project.section, tools: project.section_tools, project_count: 1 });
  }
  return sections;
}

/**
 * The projects of a course. Everyone sees the first few; a student enrolled in the course
 * who is logged in sees them all.
 */
export default function CourseProjects({ slug, preview, sections, total }: {
  slug: string;
  preview: CourseProject[];
  sections: CourseSection[];
  total: number;
}) {
  const [all, setAll] = useState<CourseProject[] | null>(null);
  const [access, setAccess] = useState<Access>("visitor");

  useEffect(() => {
    if (!localStorage.getItem("thantrajnana_token")) return;
    let cancelled = false;
    enrolledProjects(slug)
      .then((result) => {
        if (cancelled) return;
        if ("projects" in result) {
          setAll(result.projects);
          setAccess("enrolled");
        } else {
          setAccess(result.locked === "enroll" ? "not-enrolled" : "visitor");
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const groups = all ? group(sectionsOf(all), all) : group(sections, preview);
  const hidden = total - preview.length;

  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-4">
      {all && (
        <p className="rounded-2xl bg-[#dcfce7] p-4 text-center font-bold text-[#166534]">
          ✅ You are enrolled in this course, so you can see all {plural(all.length)}.
        </p>
      )}

      {groups.map((section, i) => {
        const locked = section.project_count - section.items.length;
        return (
          <Reveal key={section.title ?? "all"} from="pop">
            <details open className="card-fun border-b-[7px] p-5" style={{ borderBottomColor: toneAt(i).color }}>
              <summary className="cursor-pointer font-display text-xl font-extrabold" style={{ color: toneAt(i).color }}>
                {section.title ?? "Projects"}
                <span className="ml-2 text-sm font-bold text-slate-500">{plural(section.project_count)}{section.tools ? ` · ${section.tools}` : ""}</span>
              </summary>
              <div className="mt-4 space-y-2.5">
                {section.items.map((project) => (
                  <div key={project.id} className="flex items-center gap-3 rounded-2xl bg-brand-mist p-4">
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-sm font-extrabold" style={{ color: toneAt(i).color }}>{project.order_no}</span>
                    <div>
                      <p className="font-bold">{project.title}</p>
                      {project.description && <p className="mt-1 text-sm text-slate-500">{project.description}</p>}
                    </div>
                  </div>
                ))}
                {locked > 0 && (
                  <div className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 p-4 text-slate-500">
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-base">🔒</span>
                    <p className="font-bold">{locked} {section.items.length ? "more " : ""}{locked === 1 ? "project" : "projects"} for enrolled students</p>
                  </div>
                )}
              </div>
            </details>
          </Reveal>
        );
      })}

      {!all && hidden > 0 && (
        <Reveal from="pop">
          <div className="card-fun p-6 text-center">
            <p className="font-display text-2xl font-extrabold">🔒 {hidden} more {hidden === 1 ? "project is" : "projects are"} waiting</p>
            <p className="mx-auto mt-2 max-w-md text-slate-600">
              {access === "not-enrolled"
                ? `You are logged in, but not enrolled in this course yet. Enroll to see all ${plural(total)}.`
                : `You can see ${preview.length} of the ${plural(total)} in this course. Enroll to see every one of them.`}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href={`/checkout/${slug}`} className="btn-chunky" data-size="sm"><span aria-hidden="true">🚀</span>Enroll Now</Link>
              {access === "visitor" && (
                <Link href={`/login?next=${encodeURIComponent(`/courses/${slug}`)}`} className="btn-chunky" data-tone="white" data-size="sm">Already enrolled? Log in</Link>
              )}
            </div>
          </div>
        </Reveal>
      )}
    </div>
  );
}
