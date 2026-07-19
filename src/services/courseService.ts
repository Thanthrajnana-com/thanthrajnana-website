import { publicApi } from "@/src/lib/api";
import type { Course } from "@/src/types";

export const getCourses = () => publicApi<Course[]>("/courses");
export const getCourseBySlug = (slug: string) => publicApi<Course>(`/courses/${slug}`);
