import { FunCard, SectionHead } from "@/src/components/fun/ui";
import BrainBoardKit from "@/src/components/home/BrainBoardKit";
import Reveal from "@/src/components/home/Reveal";

const kits = [
  { emoji: "🔌", name: "Automation Kit", text: "Board, sensors, LEDs, display, breadboard and components." },
  { emoji: "📶", name: "Thanthrajnana IoT Kits", text: "ESP32, sensors, relay, display and connected project parts." },
  { emoji: "🤖", name: "Robotics Kit", text: "Chassis, motors, wheels, motor driver and obstacle sensors." },
];

export default function Kits() {
  return (
    <section className="wrap-page py-16 md:py-20">
      <Reveal>
        <SectionHead badge="🤖 Hardware kits" title="Turn code into real machines" />
      </Reveal>
      <BrainBoardKit />
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {kits.map((kit, i) => (
          <Reveal key={kit.name} from="pop" delay={i * 110} className="h-full">
            <FunCard index={i} emoji={kit.emoji} title={kit.name}>{kit.text}</FunCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
