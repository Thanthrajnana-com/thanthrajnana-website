"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { authApi } from "@/src/lib/api";
import { isMobileNumber, MOBILE_HELP } from "@/src/lib/mobile";
import type { User } from "@/src/types";

type TokenResponse = { access_token: string; token_type: string; user: User };

const field =
  "mt-1.5 w-full rounded-2xl border-2 border-slate-200 bg-white p-3 font-normal outline-none transition-colors focus:border-brand-blue";
const label = "mt-4 block text-sm font-bold first:mt-0";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const login = mode === "login";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const fd = new FormData(event.currentTarget);
    if (!login && !isMobileNumber(String(fd.get("phone") ?? ""))) {
      setError(MOBILE_HELP);
      return;
    }
    setLoading(true);
    const payload = login
      ? { email: fd.get("email"), password: fd.get("password") }
      : {
          first_name: fd.get("first_name"),
          last_name: fd.get("last_name") || null,
          email: fd.get("email"),
          phone: fd.get("phone"),
          password: fd.get("password"),
        };
    try {
      const data = await authApi<TokenResponse>(`/auth/${mode}`, { method: "POST", body: JSON.stringify(payload) });
      localStorage.setItem("thantrajnana_token", data.access_token);
      localStorage.setItem("thantrajnana_user", JSON.stringify(data.user));
      // Back to the page that sent them here, like a course page. Only paths on this site.
      const next = new URLSearchParams(window.location.search).get("next");
      router.push(next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "/dashboard");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="card-fun mx-auto max-w-md p-6 text-brand-navy md:p-7">
      {!login && (
        <>
          <label className={label}>
            First name
            <input required name="first_name" autoComplete="given-name" className={field} />
          </label>
          <label className={label}>
            Last name
            <input name="last_name" autoComplete="family-name" className={field} />
          </label>
          <label className={label}>
            Mobile number
            <input required type="tel" name="phone" autoComplete="tel" className={field} />
          </label>
        </>
      )}
      <label className={label}>
        Email
        <input required type="email" name="email" autoComplete="email" className={field} />
      </label>
      <label className={label}>
        Password
        <input required minLength={8} type="password" name="password" autoComplete={login ? "current-password" : "new-password"} className={field} />
      </label>
      {error && <p role="alert" className="mt-4 rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
      <button disabled={loading} className="btn-chunky mt-6 w-full">
        {loading ? (
          "Please wait..."
        ) : (
          <>
            <span aria-hidden="true">{login ? "🚀" : "✨"}</span>
            {login ? "Login" : "Create Account"}
          </>
        )}
      </button>
      <p className="mt-5 text-center text-sm text-slate-500">
        {login ? "New to Thanthrajnana? " : "Already registered? "}
        <Link className="font-bold text-brand-blue" href={login ? "/register" : "/login"}>
          {login ? "Create account" : "Login"}
        </Link>
      </p>
    </form>
  );
}
