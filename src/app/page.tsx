import About from "@/src/components/home/About";
import CTA from "@/src/components/home/CTA";
import CodingPlatforms from "@/src/components/home/CodingPlatforms";
import Courses from "@/src/components/home/Courses";
import FreeCourse from "@/src/components/home/FreeCourse";
import Hero from "@/src/components/home/Hero";
import Highlights from "@/src/components/home/Highlights";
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
  return (
    <main className="min-h-screen overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />
      <Hero />
      <Highlights />
      <About />
      <Schools />
      <Students />
      <FreeCourse />
      <Courses courses={courses} />
      <Kits />
      <CodingPlatforms />
      <Platforms />
      <WhyChooseUs />
      <CTA />
      <Footer />
    </main>
  );
}
