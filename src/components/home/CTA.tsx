import Link from "next/link";
import Band from "@/src/components/fun/Band";
import Chippy from "@/src/components/fun/Chippy";
import Reveal from "@/src/components/home/Reveal";

export default function CTA() {
  return (
    <Band tone="finale" stars className="py-14 md:py-16" contentClassName="text-center">
      <Reveal from="zoom" className="flex flex-col items-center">
        <Chippy messages={["Come on, let's build!", "Your robot is waiting", "High five! ✋"]} />
        <h2 className="mt-4 text-balance text-3xl font-extrabold leading-tight md:text-5xl md:leading-[1.2]">Start building your first project</h2>
        <p className="mt-3 max-w-2xl text-lg font-semibold text-white/90">Create an account, choose a learning path, and begin your guided visual coding journey.</p>
        <Link href="/register" className="btn-chunky mt-7" data-tone="yellow"><span aria-hidden="true">🚀</span>Get Started</Link>
      </Reveal>
    </Band>
  );
}
