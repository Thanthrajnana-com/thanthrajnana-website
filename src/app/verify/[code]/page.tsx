import type { Metadata } from "next";
import PageHero from "@/src/components/fun/PageHero";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import VerifyResult from "@/src/components/verify/VerifyResult";

// A certificate is not a page for search engines to list.
export const metadata: Metadata = {
  title: "Verify a certificate | Thanthrajnana",
  robots: { index: false, follow: false },
};

export default async function VerifyCertificate({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return (
    <main className="flex min-h-screen flex-col overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />
      <PageHero
        badge="✅ Verify a certificate"
        title="Is this certificate real?"
        intro="Here is what the Thanthrajnana records say about this code."
        aside={<VerifyResult key={code} code={decodeURIComponent(code)} />}
      />
      <div className="mt-auto"><Footer /></div>
    </main>
  );
}
