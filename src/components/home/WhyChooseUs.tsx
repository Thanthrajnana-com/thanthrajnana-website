import { EmojiTile, SectionHead, toneAt } from "@/src/components/fun/ui";
import Reveal from "@/src/components/home/Reveal";

const items = [
  { emoji: "🧩", text: "Beginner-friendly visual coding" },
  { emoji: "📚", text: "Project-based curriculum" },
  { emoji: "💻", text: "Real code generation" },
  { emoji: "🛠️", text: "Hands-on hardware learning" },
  { emoji: "🏆", text: "Progress tracking and certificates" },
  { emoji: "📊", text: "Dedicated student dashboard" },
];

export default function WhyChooseUs() {
  return (
    <section className="wrap-page py-16 md:py-20">
      <Reveal>
        <SectionHead badge="💙 Why us" title="Why Thanthrajnana?" />
      </Reveal>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={item.text}>
            <Reveal from="pop" delay={(i % 3) * 110} className="h-full">
              <div className="card-fun card-pop flex h-full items-center gap-4 p-4 font-bold text-slate-700">
                <EmojiTile emoji={item.emoji} tint={toneAt(i).tint} index={i} size="sm" />
                {item.text}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
