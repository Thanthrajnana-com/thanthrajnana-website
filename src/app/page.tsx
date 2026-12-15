import About from "@/src/components/home/About";
import CTA from "@/src/components/home/CTA";
import Courses from "@/src/components/home/Courses";
import FreeCourse from "@/src/components/home/FreeCourse";
import Hero from "@/src/components/home/Hero";
import Kits from "@/src/components/home/Kits";
import Platforms from "@/src/components/home/Platforms";
import Schools from "@/src/components/home/Schools";
import Students from "@/src/components/home/Students";
import WhyChooseUs from "@/src/components/home/WhyChooseUs";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import { getCourses } from "@/src/services/courseService";
import type { Course } from "@/src/types";

export default async function Home() {
  let courses: Course[] = [];
  try { courses = await getCourses(); } catch { courses = []; }
  return <main className="min-h-screen overflow-x-clip bg-brand-mist text-brand-navy"><Navbar/><Hero/><About/><Schools/><Students/><FreeCourse/><Courses courses={courses}/><Kits/><Platforms/><WhyChooseUs/><CTA/><Footer/></main>;
}
