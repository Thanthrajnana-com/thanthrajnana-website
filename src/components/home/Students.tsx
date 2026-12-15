import Link from "next/link";
import BlobImage from "@/src/components/home/BlobImage";
import Reveal from "@/src/components/home/Reveal";

const offers = [
  "A Brain Board Kit for individual students",
  "Free video tutorials",
  "Your own student dashboard",
];

const steps = [
  { title: "Build", text: "Put your own robot together with the Brain Board Kit, motors, wheels and sensors." },
  { title: "Code", text: "Snap visual blocks together and see the real Arduino code behind them." },
  { title: "Test", text: "Try your program in the simulator, then send it to your board." },
  { title: "Grow", text: "Follow courses, save your projects and earn certificates." },
];

export default function Students() {
  return (
    <section id="students" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <Reveal from="right" className="text-center lg:text-left">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-orange-dark">For Individual Students</p>
          <h2 className="mt-3 text-balance text-3xl font-black md:text-5xl">Build a robot and bring it to life</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Learn at your own desk. Wire up real hardware, write your program with colourful blocks and watch your idea
            move.
          </p>

          <ul className="mx-auto mt-6 w-fit space-y-3 text-left text-slate-700 lg:mx-0">
            {offers.map((offer) => (
              <li key={offer} className="flex gap-3">
                <span aria-hidden="true" className="font-bold text-brand-blue">✓</span>
                {offer}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 90} className="h-full">
                <div className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-lg font-bold text-brand-blue">{step.title}</h3>
                  <p className="mt-1 leading-7 text-slate-600">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <Link href="/register" className="btn-lift rounded-full bg-brand-blue px-8 py-3 text-center font-bold text-white">
              Create student account
            </Link>
            <Link href="/#brain-board-kit" className="btn-lift rounded-full border border-brand-blue px-8 py-3 text-center font-bold text-brand-blue">
              See the kit
            </Link>
          </div>
        </Reveal>

        <BlobImage
          id="students"
          src="/student-robot.jpg"
          alt="A student at a desk building a small robot with the Brain Board Kit, with block code open on a tablet"
          x={46}
          y={40}
          width={212}
          height={212}
          side="left"
        />
      </div>
    </section>
  );
}
