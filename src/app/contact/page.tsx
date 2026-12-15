import AuthShell from "@/src/components/auth/AuthShell";

const field = "mt-2 w-full rounded-lg border border-slate-300 bg-white p-3";

export default function Contact() {
  return (
    <AuthShell
      eyebrow="Contact"
      title="Contact Thanthrajnana"
      intro="Tell us what you are looking for and we will get back to you."
      points={[
        "STEM, coding and robotics for your school",
        "A Brain Board Kit for individual students",
        "Questions about courses and platforms",
      ]}
    >
      <form className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl">
        <label className="block text-sm">
          Name
          <input name="name" className={field} />
        </label>
        <label className="mt-4 block text-sm">
          Email
          <input name="email" type="email" className={field} />
        </label>
        <label className="mt-4 block text-sm">
          School name <span className="text-slate-500">(optional)</span>
          <input name="school" autoComplete="organization" className={field} />
        </label>
        <label className="mt-4 block text-sm">
          Location <span className="text-slate-500">(city and state)</span>
          <input name="location" autoComplete="address-level2" className={field} />
        </label>
        <label className="mt-4 block text-sm">
          Message
          <textarea name="message" rows={5} className={field} />
        </label>
        {/* Not connected to email or a CRM yet, so it does not send anything. */}
        <button type="button" className="btn-lift mt-6 w-full rounded-full bg-brand-blue p-3 font-bold text-white">
          Send Message
        </button>
      </form>
    </AuthShell>
  );
}
