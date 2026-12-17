import Image from "next/image";
import type { CSSProperties } from "react";
import { Badge, SectionHead, toneAt } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";

// Set these to the studios' real addresses when the website is deployed.
const ARDUINO_STUDIO_URL = process.env.NEXT_PUBLIC_ARDUINO_STUDIO_URL || "http://localhost:3004";
const WEB_STUDIO_URL = process.env.NEXT_PUBLIC_WEB_STUDIO_URL || "http://localhost:3002";

const platforms = [
  {
    id: "arduino-studio",
    badge: "⚡ For boards, sensors and robots",
    title: "Arduino & ESP32 Coding Platform",
    text: "Snap colourful blocks together and the platform writes the Arduino code for you. Try your idea in the simulator first, then send it to a real board.",
    features: [
      "Drag and drop coding blocks",
      "See the real Arduino code as you build",
      "Test in the simulator, no board needed",
      "Compile and upload to a real board",
      "Nine boards, from Arduino Uno to ESP32",
      "Save your projects and come back later",
    ],
    ideas: ["💡 Make an LED blink", "📡 Read a sensor", "🤖 Get a robot moving"],
    action: { emoji: "⚡", label: "Try Arduino coding", href: ARDUINO_STUDIO_URL },
    image: {
      src: "/platform-arduino-studio.jpg",
      alt: "The Thanthrajnana Arduino coding platform: blocks that blink an LED on the left, and the Arduino code they produce on the right",
    },
    stickers: ["🧩 Drag & drop", "▶️ Simulate it first"],
  },
  {
    id: "web-studio",
    badge: "🌐 For websites",
    title: "Web Coding Platform",
    text: "Build a real website with blocks and watch it appear as you go. When it is ready, read the code behind it or export the whole site.",
    features: [
      "Drag and drop website blocks",
      "Start from a ready-made template",
      "Live preview while you build",
      "See it on desktop, tablet and phone",
      "Read the HTML, CSS and JavaScript",
      "Export your finished website",
    ],
    ideas: ["🎨 A student portfolio", "🔐 A login form", "🛍️ A product showcase"],
    action: { emoji: "🌐", label: "Try web coding", href: WEB_STUDIO_URL },
    image: {
      src: "/platform-web-studio-v2.jpg",
      alt: "The Thanthrajnana web coding platform: website blocks on the left, and a live preview of the website they make on the right",
    },
    stickers: ["👀 Live preview", "📦 Export your site"],
  },
];

const stickerClass =
  "anim-bob absolute rounded-full border-[3px] border-white px-4 py-2 text-sm font-extrabold text-white shadow-[0_8px_20px_rgb(26_42_72/0.25)]";

/** The two coding platforms, shown the same way as the Brain Board Kit: what it is, what you can do, and a real screenshot. */
export default function CodingPlatforms() {
  return (
    <section id="platforms" className="wrap-page scroll-mt-20 pb-16 md:pb-20">
      <Reveal>
        <SectionHead badge="💻 Coding platforms" title="Then bring it to life with code">
          Start with colourful blocks, see your idea working, and learn the real code behind it.
        </SectionHead>
      </Reveal>

      {platforms.map((platform, index) => {
        // The kit above has its picture on the right, so these start on the left and take turns.
        const pictureLeft = index % 2 === 0;
        return (
          <article key={platform.id} id={platform.id} className="card-fun mt-10 scroll-mt-24 p-5 md:p-9">
            <div className={`grid items-center gap-10 ${pictureLeft ? "lg:grid-cols-[1.12fr_1fr]" : "lg:grid-cols-[1fr_1.12fr]"}`}>
              <Reveal from={pictureLeft ? "right" : "left"} className={pictureLeft ? "lg:order-last" : ""}>
                <Badge>{platform.badge}</Badge>
                <h3 className="mt-3 text-balance text-3xl font-extrabold md:text-4xl">{platform.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{platform.text}</p>

                <h4 className="mt-6 font-display text-xl font-extrabold text-brand-blue">What you can do</h4>
                <ul className="mt-3 grid gap-x-5 gap-y-2.5 text-sm font-semibold text-slate-600 sm:grid-cols-2">
                  {platform.features.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-[#dcfce7] text-[11px] font-black text-[#15803d]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <h4 className="mt-6 font-display text-xl font-extrabold text-brand-blue">Projects to try</h4>
                <ul className="mt-3 flex flex-wrap gap-2 text-sm font-bold">
                  {platform.ideas.map((item, i) => (
                    <li key={item} className="rounded-2xl px-3.5 py-2" style={{ background: toneAt(i).tint, color: toneAt(i).color }}>{item}</li>
                  ))}
                </ul>

                <a href={platform.action.href} target="_blank" rel="noopener noreferrer" className="btn-chunky mt-7">
                  <span aria-hidden="true">{platform.action.emoji}</span>
                  {platform.action.label}
                </a>
              </Reveal>

              <Reveal from={pictureLeft ? "left" : "right"} className={`order-first ${pictureLeft ? "" : "lg:order-last"}`}>
                <div className="relative">
                  <div className={`${pictureLeft ? "-rotate-1" : "rotate-1"} overflow-hidden rounded-[26px] border-[7px] border-white bg-white shadow-[0_20px_50px_rgb(18_56_140/0.2)]`}>
                    <Image
                      src={platform.image.src}
                      alt={platform.image.alt}
                      width={1600}
                      height={1000}
                      sizes="(min-width: 1160px) 560px, (min-width: 1024px) 48vw, 100vw"
                      className="h-auto w-full transition-transform duration-700 ease-out hover:scale-105"
                    />
                  </div>
                  <span aria-hidden="true" className={`${stickerClass} -left-2 -top-5 bg-brand-blue`} style={{ "--tilt": "4deg" } as CSSProperties}>
                    {platform.stickers[0]}
                  </span>
                  <span aria-hidden="true" className={`${stickerClass} -bottom-5 -right-2 bg-[#6d3fd6]`} style={{ "--tilt": "4deg", "--delay": "0.8s" } as CSSProperties}>
                    {platform.stickers[1]}
                  </span>
                </div>
              </Reveal>
            </div>
          </article>
        );
      })}
    </section>
  );
}
