import Chippy from "@/src/components/fun/Chippy";
import PageHero from "@/src/components/fun/PageHero";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";

const field =
  "mt-1.5 w-full rounded-2xl border-2 border-slate-200 bg-white p-3 font-normal outline-none transition-colors focus:border-brand-blue";

const points = [
  "🏫 STEM, coding and robotics for your school",
  "📦 A Brain Board Kit for individual students",
  "💬 Questions about courses and platforms",
];

export default function Contact() {
  return (
    <main className="min-h-screen overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />
      <PageHero
        badge="💌 Contact"
        title="Contact Thanthrajnana"
        intro="Tell us what you are looking for and we will get back to you."
        aside={
          <form className="card-fun mx-auto max-w-md p-6 text-brand-navy md:p-7">
            <label className="block text-sm font-bold">
              Name
              <input name="name" className={field} />
            </label>
            <label className="mt-4 block text-sm font-bold">
              Email
              <input name="email" type="email" className={field} />
            </label>
            <label className="mt-4 block text-sm font-bold">
              School name <span className="font-normal text-slate-500">(optional)</span>
              <input name="school" autoComplete="organization" className={field} />
            </label>
            <label className="mt-4 block text-sm font-bold">
              Location <span className="font-normal text-slate-500">(city and state)</span>
              <input name="location" autoComplete="address-level2" className={field} />
            </label>
            <label className="mt-4 block text-sm font-bold">
              Message
              <textarea name="message" rows={5} className={field} />
            </label>
            {/* Not connected to email or a CRM yet, so it does not send anything. */}
            <button type="button" className="btn-chunky mt-6 w-full"><span aria-hidden="true">💌</span>Send Message</button>
          </form>
        }
      >
        <ul className="mx-auto mt-6 w-fit space-y-2.5 text-left lg:mx-0">
          {points.map((point) => (
            <li key={point} className="w-fit rounded-2xl border border-white/30 bg-white/15 px-4 py-2 font-bold">{point}</li>
          ))}
        </ul>
        <div className="mt-10 hidden justify-center lg:flex">
          <Chippy messages={["Say hello!", "What shall we build?", "Beep boop! 🎉"]} />
        </div>
      </PageHero>
      <Footer />
    </main>
  );
}
