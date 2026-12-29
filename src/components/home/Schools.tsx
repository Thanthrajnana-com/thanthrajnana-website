import Link from "next/link";
import { Badge, FunCard } from "@/src/components/fun/ui";
import BlobImage from "@/src/components/home/BlobImage";
import Reveal from "@/src/components/home/Reveal";

const services = [
  { emoji: "🧪", title: "STEM and robotics lab setup", text: "We help you plan and equip a lab with boards, sensors, robot kits and the tools students need." },
  { emoji: "📘", title: "Project-based curriculum", text: "Coding and robotics lessons that progress from first blocks to working Arduino and ESP32 projects." },
  { emoji: "🧑‍🏫", title: "Teacher training", text: "Hands-on sessions so your teachers can run classes with confidence, with guidance as they go." },
  { emoji: "🧰", title: "Classroom hardware kits", text: "Thanthrajnana Brain Board and robotics kits for students to build, test and improve their own ideas." },
  { emoji: "🧩", title: "Visual coding platforms", text: "Scratch-style studios for websites, apps, IoT and robotics, with real code behind the blocks." },
  { emoji: "📈", title: "Progress tracking", text: "Teacher and student dashboards for courses, assignments, submissions and certificates." },
];

export default function Schools() {
  return (
    <section id="schools" className="wrap-page scroll-mt-20 pb-16 md:pb-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal from="left" className="text-center lg:text-left">
          <Badge>🏫 For schools</Badge>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight md:text-[2.75rem] md:leading-[1.2]">
            We bring STEM, coding and robotics to <span className="text-shimmer">your school</span>
          </h2>
          <p className="mt-4 text-lg font-semibold leading-8 text-slate-600">
            Thanthrajnana works with schools so students learn technology by building real things. We help with the lab,
            the lessons and the learning platform, and we support your teachers along the way.
          </p>
        </Reveal>

        <BlobImage
          id="schools"
          src="/school-stem-lab-v2.jpg"
          alt="School students coding and wiring electronics together in a STEM and robotics lab"
          x={-24}
          y={42}
          width={320}
          height={180}
        />
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.title} from="pop" delay={(i % 3) * 110} className="h-full">
            <FunCard index={i} emoji={service.emoji} title={service.title}>{service.text}</FunCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 text-center">
        <Link href="/contact" className="btn-chunky"><span aria-hidden="true">🏫</span>Talk to us about your school</Link>
      </Reveal>
    </section>
  );
}
