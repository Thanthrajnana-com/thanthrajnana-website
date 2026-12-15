import Image from "next/image";
import Link from "next/link";
import Reveal from "@/src/components/home/Reveal";

const contents = [
  "Tinkerbot brain board with ESP32",
  "Ultrasonic distance sensor",
  "2 micro servo motors",
  "2 geared motors with wheels",
  "LED, buzzer and button modules",
  "Laser and infrared sensor modules",
  "Connector cables and USB cable",
  "Battery holder and screwdriver",
  "STEM Learning Guide booklet",
];

const projects = [
  "A parking sensor that beeps as you get closer",
  "A gate that opens when someone approaches",
  "Light patterns you control with buttons",
];

export default function BrainBoardKit() {
  return (
    <article id="brain-board-kit" className="mt-10 scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal from="left">
          <p className="text-sm font-bold text-brand-orange-dark">STEM, Robotics and Electronics Learning Kit</p>
          <h3 className="mt-2 text-3xl font-black">The Brain Board Kit</h3>
          <p className="mt-4 leading-7 text-slate-600">
            A hands-on kit built around an ESP32 brain board. Plug sensors and motors into its connectors, then program it
            with visual blocks or Arduino code and see your ideas work in the real world.
          </p>

          <h4 className="mt-6 font-bold">What&apos;s in the kit</h4>
          <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm text-slate-600 sm:grid-cols-2">
            {contents.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="font-bold text-brand-blue">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <h4 className="mt-6 font-bold">Projects to try</h4>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
            {projects.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <Link href="/contact" className="btn-lift mt-8 inline-block rounded-full bg-brand-blue px-8 py-3 font-bold text-white">
            Enquire about this kit
          </Link>
        </Reveal>

        <Reveal from="right" className="order-first overflow-hidden rounded-2xl lg:order-last">
        <Image
          src="/brain-board-kit-v2.jpg"
          alt="Thanthrajnana Brain Board Kit laid out on a table: box, learning guide, brain board, sensors, motors with wheels and cables"
          width={1400}
          height={1400}
          sizes="(min-width: 1280px) 570px, (min-width: 1024px) 45vw, 100vw"
          className="h-auto w-full transition-transform duration-700 ease-out hover:scale-105"
        />
        </Reveal>
      </div>
    </article>
  );
}
