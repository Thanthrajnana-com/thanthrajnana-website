"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authApi } from "@/src/lib/api";
import type { Course } from "@/src/types";

export default function CheckoutClient({ course }: { course: Course }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function checkout() {
    if (!localStorage.getItem("thantrajnana_token")) {
      router.push(`/login?next=/checkout/${course.slug}`);
      return;
    }
    setLoading(true);
    setError("");
    try {
      await authApi("/orders/checkout", { method: "POST", body: JSON.stringify({ course_id: course.id, payment_method: "MOCK" }) });
      router.push("/dashboard?enrolled=1");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card-fun mx-auto max-w-md p-7 text-brand-navy">
      <h2 className="text-2xl font-extrabold">🧾 Order summary</h2>
      <div className="mt-5 flex justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="font-bold text-brand-blue">{course.title}</p>
          <p className="mt-1 text-sm text-slate-500">{course.duration} · {course.level}</p>
        </div>
        <p className="font-black">₹{Number(course.price).toLocaleString("en-IN")}</p>
      </div>
      {course.has_kit && <p className="mt-5 rounded-2xl bg-[#ccf4ef] p-3 text-sm font-bold text-[#0a6b78]">📦 Kit support: {course.kit_name}</p>}
      <div className="mt-6 flex justify-between font-display text-2xl font-extrabold">
        <span>Total</span>
        <span>₹{Number(course.price).toLocaleString("en-IN")}</span>
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">This MVP uses a mock successful payment. Replace this endpoint with Razorpay or Stripe before production.</p>
      {error && <p className="mt-4 rounded-2xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button onClick={checkout} disabled={loading} className="btn-chunky mt-6 w-full">
        {loading ? "Processing..." : <><span aria-hidden="true">🚀</span>Complete Enrollment</>}
      </button>
    </div>
  );
}
