import CTA from "@/src/components/home/CTA";
import Courses from "@/src/components/home/Courses";
import Hero from "@/src/components/home/Hero";
import Kits from "@/src/components/home/Kits";
import Platforms from "@/src/components/home/Platforms";
import WhyChooseUs from "@/src/components/home/WhyChooseUs";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import { getCourses } from "@/src/services/courseService";
import type { Course } from "@/src/types";

export default async function Home() {
  let courses: Course[] = [];
  try { courses = await getCourses(); } catch { courses = []; }
  return <main className="min-h-screen bg-brand-mist text-brand-navy"><Navbar/><Hero/><Courses courses={courses}/><Kits/><Platforms/><WhyChooseUs/><CTA/><Footer/></main>;
}
