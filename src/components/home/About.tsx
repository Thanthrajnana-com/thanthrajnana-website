import Link from "next/link";
import { FunCard, SectionHead } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";

// Learn, Build, Innovate is the line under the logo.
const pillars = [
  { emoji: "📚", title: "Learn", text: "Guided courses and visual coding platforms that take you from your first blocks to real code." },
  { emoji: "🔧", title: "Build", text: "Hands-on Arduino, ESP32 and robotics kits, so ideas turn into working projects." },
  { emoji: "💡", title: "Innovate", text: "Students create their own apps, websites, IoT projects and robots." },
];

export default function About() {
  return (
    <section id="about" className="wrap-page scroll-mt-20 py-16 md:py-20">
      <Reveal>
        <SectionHead badge="💙 About us" title="Technology education through creation">
          Thanthrajnana helps students learn software, electronics, IoT and robotics through visual coding, guided
          projects and practical hardware kits.
        </SectionHead>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {pillars.map((pillar, i) => (
          <Reveal key={pillar.title} from="pop" delay={i * 110} className="h-full">
            <FunCard index={i} emoji={pillar.emoji} title={pillar.title}>{pillar.text}</FunCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 text-center">
        <Link href="/about" className="btn-chunky" data-tone="white">More about Thanthrajnana →</Link>
      </Reveal>
    </section>
  );
}
