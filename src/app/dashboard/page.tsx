"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import PageHero from "@/src/components/fun/PageHero";
import { EmojiTile, toneAt } from "@/src/components/fun/ui";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import { authApi } from "@/src/lib/api";
import type { Enrollment, User } from "@/src/types";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("thantrajnana_token")) {
      router.replace("/login");
      return;
    }
    Promise.all([authApi<User>("/auth/me"), authApi<Enrollment[]>("/enrollments/me")])
      .then(([u, e]) => {
        setUser(u);
        setItems(e);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Unable to load dashboard");
        localStorage.removeItem("thantrajnana_token");
      })
      .finally(() => setLoading(false));
  }, [router]);

  function logout() {
    localStorage.removeItem("thantrajnana_token");
    localStorage.removeItem("thantrajnana_user");
    router.push("/");
    router.refresh();
  }

  const stats = [
    { emoji: "📚", label: "Enrolled courses", value: items.length },
    { emoji: "🛠️", label: "Projects", value: 0 },
    { emoji: "🏆", label: "Certificates", value: 0 },
  ];

  return (
    <main className="min-h-screen overflow-x-clip bg-brand-mist text-brand-navy">
      <Navbar />
      <PageHero badge="🎒 Student dashboard" title={user ? `Welcome, ${user.first_name} 👋` : "Welcome 👋"}>
        <button onClick={logout} className="btn-chunky mt-6" data-tone="white" data-size="sm">Logout</button>
      </PageHero>

      <section className="wrap-page py-12 md:py-16">
        {loading && <p className="text-center font-bold text-slate-500">Loading your courses...</p>}
        {error && <p className="rounded-2xl bg-red-50 p-4 text-red-700">{error}</p>}
        {!loading && !error && (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-4 rounded-[28px] p-5" style={{ background: toneAt(i).tint }}>
                  <EmojiTile emoji={stat.emoji} tint="#ffffff" index={i} size="sm" />
                  <div>
                    <p className="text-sm font-bold text-slate-600">{stat.label}</p>
                    <p className="font-display text-3xl font-extrabold" style={{ color: toneAt(i).color }}>{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="mt-12 text-3xl font-extrabold">My courses</h2>
            {items.length === 0 ? (
              <div className="card-fun mt-6 p-8 text-center">
                <span aria-hidden="true" className="anim-bob inline-block text-6xl">🚀</span>
                <p className="mt-3 font-bold text-slate-600">You have not enrolled in a course yet.</p>
                <Link href="/#courses" className="btn-chunky mt-5">Browse courses</Link>
              </div>
            ) : (
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item, i) => {
                  const { color, tint } = toneAt(i);
                  return (
                    <article key={item.id} className="card-fun card-pop border-b-[7px] p-6" style={{ borderBottomColor: color }}>
                      <p className="w-fit rounded-full px-3 py-1.5 text-xs font-extrabold" style={{ background: tint, color }}>{item.course.category}</p>
                      <h3 className="mt-3 text-xl font-extrabold leading-snug" style={{ color }}>{item.course.title}</h3>
                      <div className="mt-6 h-3 overflow-hidden rounded-full" style={{ background: tint }}>
                        <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${item.progress_percent}%`, background: color }} />
                      </div>
                      <p className="mt-2 text-sm font-bold text-slate-500">{item.progress_percent}% complete</p>
                      <Link href={`/courses/${item.course.slug}`} className="btn-chunky mt-6" data-size="sm">Continue Learning</Link>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>
      <Footer />
    </main>
  );
}
