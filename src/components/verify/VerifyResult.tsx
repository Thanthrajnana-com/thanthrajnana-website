"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { verifyCertificate, type CertificateCheck } from "@/src/lib/api";
import VerifyForm from "@/src/components/verify/VerifyForm";

type State = { kind: "checking" } | { kind: "found"; certificate: CertificateCheck } | { kind: "missing" } | { kind: "failed" };

const issued = (value: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(value));


export default function VerifyResult({ code }: { code: string }) {
  const [state, setState] = useState<State>({ kind: "checking" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    verifyCertificate(code)
      .then((certificate) => current && setState(certificate ? { kind: "found", certificate } : { kind: "missing" }))
      .catch(() => current && setState({ kind: "failed" }));
    return () => {
      current = false;
    };
  }, [code, attempt]);

  return (
    <div className="card-fun mx-auto max-w-md p-6 text-brand-navy md:p-7" aria-live="polite">
      {state.kind === "checking" && (
        <div className="py-8 text-center">
          <p className="anim-bob text-5xl" aria-hidden="true">🔎</p>
          <p className="mt-4 text-lg font-extrabold">Checking the certificate…</p>
        </div>
      )}

      {state.kind === "found" && (
        <>
          <div className="text-center">
            <span aria-hidden="true" className="grid size-16 place-items-center rounded-3xl bg-[#dcfce7] text-4xl mx-auto">✅</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#15803d]">This certificate is genuine</h2>
            <p className="mt-1 text-sm font-semibold text-slate-600">Thanthrajnana issued it, and it matches the code you entered.</p>
          </div>
          <dl className="mt-6 divide-y divide-slate-100 rounded-2xl bg-brand-mist px-4 text-sm">
            {[
              ["Awarded to", state.certificate.recipient_name],
              ["Course", state.certificate.course_title],
              ["Projects finished", `${state.certificate.project_count} ${state.certificate.project_count === 1 ? "project" : "projects"}`],
              ["Issued on", issued(state.certificate.issued_at)],
              ["Certificate ID", state.certificate.certificate_number],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3">
                <dt className="font-semibold text-slate-500">{label}</dt>
                <dd className="text-right font-extrabold">{value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/verify" className="mt-5 block text-center text-sm font-extrabold text-brand-blue hover:underline">Check another certificate</Link>
        </>
      )}

      {state.kind === "missing" && (
        <>
          <div className="text-center">
            <span aria-hidden="true" className="mx-auto grid size-16 place-items-center rounded-3xl bg-[#ffe4e6] text-4xl">🤔</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight">We couldn&apos;t find that certificate</h2>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-600">
              Check the code and try again. It is printed on the certificate, under the QR code, and looks like K7M4-Q92W-ZC8X.
            </p>
          </div>
          <div className="mt-6"><VerifyForm initial={code} /></div>
        </>
      )}

      {state.kind === "failed" && (
        <div className="text-center">
          <span aria-hidden="true" className="mx-auto grid size-16 place-items-center rounded-3xl bg-[#fff0a3] text-4xl">📡</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight">We couldn&apos;t check it right now</h2>
          <p className="mt-2 text-sm font-semibold leading-6 text-slate-600">
            We couldn&apos;t reach the Thanthrajnana server. Check your internet connection and try again. This does not mean the certificate is fake.
          </p>
          <button type="button" onClick={() => {
            setState({ kind: "checking" });
            setAttempt((value) => value + 1);
          }} className="btn-chunky mt-6 w-full"><span aria-hidden="true">🔄</span>Try again</button>
        </div>
      )}
    </div>
  );
}
