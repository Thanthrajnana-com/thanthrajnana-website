import Link from "next/link";
import Band from "@/src/components/fun/Band";
import Chippy from "@/src/components/fun/Chippy";
import PageHero from "@/src/components/fun/PageHero";
import { EmojiTile, FunCard, SectionHead, toneAt } from "@/src/components/fun/ui";
import BlobImage from "@/src/components/home/BlobImage";
import Reveal from "@/src/components/home/Reveal";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";

const whatWeDo = [
  {
    emoji: "🏫",
    title: "School STEM Labs",
    text: "We set up and run hands-on Robotics, AI & Coding labs inside partner schools across Mangaluru, Udupi, Kasaragod and Bengaluru.",
  },
  {
    emoji: "🧰",
    title: "Hardware & Kits",
    text: "Our own electronics, robotics and IoT products, designed and production-tested in-house.",
  },
  {
    emoji: "🎓",
    title: "Courses & Certification",
    text: "Structured courses for students (ages 10–16) and a full Robotics & AI Instructor programme for adults who want to teach.",
  },
];

const approach = [
  { emoji: "🛠️", text: "Hands-on, project-based learning — not just theory" },
  { emoji: "🧑‍🏫", text: "Trained mentors guiding every student's journey" },
  { emoji: "🤝", text: "Partnered with 40+ schools across Karnataka and beyond" },
];

export default function About() {
  return (
    <main className="min-h-screen overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />

      <PageHero
        badge="💙 About us"
        title="Who We Are"
        intro={
          <>
            Thanthrajnana is a STEM, Robotics, AI &amp; Coding education brand on a mission to move kids and teens from
            passively consuming technology to actively creating it. Through hands-on labs, in-school programs, and
            real project-building, we turn curiosity into confidence — one robot, one line of code, one idea at a time.
          </>
        }
        aside={
          <BlobImage
            id="about"
            src="/school-stem-lab-v2.jpg"
            alt="School students coding and wiring electronics together in a STEM and robotics lab"
            x={-24}
            y={42}
            width={320}
            height={180}
            onDark
          />
        }
      />

      <section className="wrap-page py-16 md:py-20">
        <Reveal>
          <SectionHead badge="🚀 Our work" title="What We Do" />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {whatWeDo.map((item, i) => (
            <Reveal key={item.title} from="pop" delay={i * 110} className="h-full">
              <FunCard index={i} emoji={item.emoji} title={item.title}>{item.text}</FunCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap-page pb-16 md:pb-20">
        <Reveal>
          <SectionHead badge="💡 How we teach" title="Our Approach" />
        </Reveal>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {approach.map((item, i) => (
            <li key={item.text}>
              <Reveal from="pop" delay={i * 110} className="h-full">
                <div className="card-fun card-pop flex h-full items-center gap-4 border-b-[7px] p-5" style={{ borderBottomColor: toneAt(i + 1).color }}>
                  <EmojiTile emoji={item.emoji} tint={toneAt(i + 1).tint} index={i} size="sm" />
                  <p className="font-bold leading-6 text-slate-700">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Band tone="finale" stars className="py-14 md:py-16" contentClassName="text-center">
        <Reveal from="zoom" className="flex flex-col items-center">
          <Chippy messages={["Say hello!", "We'd love to hear from you", "High five! ✋"]} />
          <p className="mt-4 max-w-3xl text-balance font-display text-2xl font-extrabold leading-snug md:text-3xl">
            Have a question, a partnership idea, or want to bring Thanthrajnana to your school? Get in touch — we&apos;d
            love to hear from you.
          </p>
          <Link href="/contact" className="btn-chunky mt-7" data-tone="yellow"><span aria-hidden="true">💌</span>Get in touch</Link>
        </Reveal>
      </Band>

      <Footer />
    </main>
  );
}
