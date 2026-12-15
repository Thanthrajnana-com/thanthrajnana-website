import Link from "next/link";
import BlobImage from "@/src/components/home/BlobImage";
import Reveal from "@/src/components/home/Reveal";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";

const whatWeDo = [
  {
    title: "School STEM Labs",
    text: "We set up and run hands-on Robotics, AI & Coding labs inside partner schools across Mangaluru, Udupi, Kasaragod and Bengaluru.",
  },
  {
    title: "Hardware & Kits",
    text: "Our own electronics, robotics and IoT products, designed and production-tested in-house.",
  },
  {
    title: "Courses & Certification",
    text: "Structured courses for students (ages 10–16) and a full Robotics & AI Instructor programme for adults who want to teach.",
  },
];

const approach = [
  "Hands-on, project-based learning — not just theory",
  "Trained mentors guiding every student's journey",
  "Partnered with 40+ schools across Karnataka and beyond",
];

export default function About() {
  return (
    <main className="min-h-screen overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal from="left" className="text-center lg:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-orange-dark">About Us</p>
            <h1 className="mt-3 text-4xl font-black md:text-6xl">Who We Are</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Thanthrajnana is a STEM, Robotics, AI &amp; Coding education brand on a mission to move kids and teens from
              passively consuming technology to actively creating it. Through hands-on labs, in-school programs, and
              real project-building, we turn curiosity into confidence — one robot, one line of code, one idea at a
              time.
            </p>
          </Reveal>

          <BlobImage
            id="about"
            src="/school-stem-lab.jpg"
            alt="School students coding and wiring electronics together in a STEM and robotics lab"
            x={-24}
            y={42}
            width={320}
            height={180}
          />
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <h2 className="text-center text-3xl font-black md:text-5xl">What We Do</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {whatWeDo.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="h-full">
                <div className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                  <h3 className="text-xl font-bold text-brand-blue">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-center text-3xl font-black md:text-5xl">Our Approach</h2>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {approach.map((item, i) => (
              <li key={item}>
                <Reveal delay={i * 100} className="h-full">
                  <div className="card-lift flex h-full gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <span aria-hidden="true" className="font-bold text-brand-blue">✓</span>
                    <p className="leading-7 text-slate-700">{item}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <Reveal from="zoom" className="mx-auto max-w-5xl">
          <div className="rounded-3xl bg-linear-to-br from-brand-blue-dark to-brand-purple p-10 text-center text-white md:p-16">
            <p className="mx-auto max-w-3xl text-balance text-xl font-bold leading-9 md:text-2xl">
              Have a question, a partnership idea, or want to bring Thanthrajnana to your school? Get in touch — we&apos;d
              love to hear from you.
            </p>
            <Link href="/contact" className="btn-lift mt-8 inline-block rounded-full bg-white px-8 py-3 font-bold text-brand-blue-dark">
              Get in touch
            </Link>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
