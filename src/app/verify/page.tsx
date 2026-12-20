import type { Metadata } from "next";
import PageHero from "@/src/components/fun/PageHero";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import VerifyForm from "@/src/components/verify/VerifyForm";

export const metadata: Metadata = {
  title: "Verify a certificate | Thanthrajnana",
  description: "Check that a Thanthrajnana certificate is real.",
  robots: { index: false, follow: false },
};

export default function Verify() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />
      <PageHero
        badge="✅ Verify a certificate"
        title="Is this certificate real?"
        intro="Every Thanthrajnana certificate has a verification code and a QR code. Scan the QR code, or type the code here."
        aside={
          <div className="card-fun mx-auto max-w-md p-6 text-brand-navy md:p-7">
            <VerifyForm />
          </div>
        }
      />
      <div className="mt-auto"><Footer /></div>
    </main>
  );
}
