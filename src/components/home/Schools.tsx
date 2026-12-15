import Link from "next/link";
import BlobImage from "@/src/components/home/BlobImage";
import Reveal from "@/src/components/home/Reveal";

const services = [
  { title: "STEM and robotics lab setup", text: "We help you plan and equip a lab with boards, sensors, robot kits and the tools students need." },
  { title: "Project-based curriculum", text: "Coding and robotics lessons that progress from first blocks to working Arduino and ESP32 projects." },
  { title: "Teacher training", text: "Hands-on sessions so your teachers can run classes with confidence, with guidance as they go." },
  { title: "Classroom hardware kits", text: "Arduino, ESP32 and robotics kits for students to build, test and improve their own ideas." },
  { title: "Visual coding platforms", text: "Scratch-style studios for websites, apps, IoT and robotics, with real code behind the blocks." },
  { title: "Progress tracking", text: "Teacher and student dashboards for courses, assignments, submissions and certificates." },
];

export default function Schools() {
  return (
    <section id="schools" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal from="left" className="text-center lg:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-orange-dark">For Schools</p>
            <h2 className="mt-3 text-3xl font-black md:text-5xl">We bring STEM, coding and robotics to your school</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Thanthrajnana works with schools so students learn technology by building real things. We help with the lab,
              the lessons and the learning platform, and we support your teachers along the way.
            </p>
          </Reveal>

          <BlobImage
            id="schools"
            src="/school-stem-lab.jpg"
            alt="School students coding and wiring electronics together in a STEM and robotics lab"
            x={-24}
            y={42}
            width={320}
            height={180}
          />
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100} className="h-full">
              <div className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold text-brand-blue">{service.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{service.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link href="/contact" className="btn-lift inline-block rounded-full bg-brand-blue px-8 py-3 font-bold text-white">
            Talk to us about your school
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
