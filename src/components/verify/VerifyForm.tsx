"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const field =
  "mt-1.5 w-full rounded-2xl border-2 border-slate-200 bg-white p-3 text-center font-display text-xl font-extrabold uppercase tracking-widest outline-none transition-colors placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:normal-case placeholder:tracking-normal focus:border-brand-blue";

/** K7M4Q92WZC8X, k7m4 q92w-zc8x, ... all become K7M4-Q92W-ZC8X. */
function tidy(raw: string): string {
  const letters = raw.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  return (letters.match(/.{1,4}/g) ?? []).join("-");
}

export default function VerifyForm({ initial = "" }: { initial?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(initial);
  const [hint, setHint] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const code = tidy(value);
    if (code.replace(/-/g, "").length !== 12) {
      setHint("The code has 12 letters and numbers, like K7M4-Q92W-ZC8X.");
      return;
    }
    setHint("");
    router.push(`/verify/${code}`);
  }

  return (
    <form onSubmit={submit} className="w-full text-left">
      <label className="block text-sm font-bold">
        Verification code
        <input
          name="code"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="K7M4-Q92W-ZC8X"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={24}
          className={field}
        />
      </label>
      {hint && <p role="alert" className="mt-2 text-sm font-bold text-rose-700">{hint}</p>}
      <button type="submit" className="btn-chunky mt-5 w-full"><span aria-hidden="true">🔎</span>Check certificate</button>
    </form>
  );
}
