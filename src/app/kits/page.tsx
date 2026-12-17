import Chippy from "@/src/components/fun/Chippy";
import PageHero from "@/src/components/fun/PageHero";
import CodingPlatforms from "@/src/components/home/CodingPlatforms";
import Kits from "@/src/components/home/Kits";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";

export default function KitsPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />
      <PageHero
        badge="📦 Kits"
        title="Hardware Kits"
        intro="Practical components selected for each hardware course."
        aside={<Chippy messages={["Which kit will you pick?", "I like the one with wheels!", "Beep boop! 🎉"]} />}
      />
      <Kits />
      <CodingPlatforms />
      <Footer />
    </main>
  );
}
