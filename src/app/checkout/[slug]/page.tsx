import { notFound } from "next/navigation";
import CheckoutClient from "@/src/components/course/CheckoutClient";
import PageHero from "@/src/components/fun/PageHero";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import { getCourseBySlug } from "@/src/services/courseService";

export default async function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug).catch(() => null);
  if (!course) notFound();
  return (
    <main className="min-h-screen overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />
      <PageHero
        badge="🎒 Checkout"
        title={`Start learning ${course.title}`}
        intro="After enrollment, the course appears in your student dashboard with curriculum and progress access."
        aside={<CheckoutClient course={course} />}
      />
      <Footer />
    </main>
  );
}
