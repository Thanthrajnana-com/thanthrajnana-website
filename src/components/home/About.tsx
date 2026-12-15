import Link from "next/link";
import Reveal from "@/src/components/home/Reveal";

// Learn, Build, Innovate is the line under the logo.
const pillars = [
  { title: "Learn", text: "Guided courses and visual coding platforms that take you from your first blocks to real code." },
  { title: "Build", text: "Hands-on Arduino, ESP32 and robotics kits, so ideas turn into working projects." },
  { title: "Innovate", text: "Students create their own apps, websites, IoT projects and robots." },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-orange-dark">About Us</p>
          <h2 className="mt-3 text-balance text-3xl font-black md:text-5xl">Technology education through creation</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Thanthrajnana helps students learn software, electronics, IoT and robotics through visual coding, guided
            projects and practical hardware kits.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 100} className="h-full">
              <div className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold text-brand-blue">{pillar.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{pillar.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center">
          <Link href="/about" className="font-bold text-brand-blue hover:underline">
            More about Thanthrajnana →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
