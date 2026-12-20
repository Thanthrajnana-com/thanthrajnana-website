import type { CourseProject } from "@/src/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api/v1";

export async function publicApi<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`API request failed: ${response.status}`);
  return response.json() as Promise<T>;
}

export async function authApi<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("thantrajnana_token") : null;
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(body.detail ?? "Request failed");
  }
  return response.json() as Promise<T>;
}

/**
 * Every project of a course. The API gives them only to a student enrolled in the course;
 * otherwise this says what is missing: logging in, or enrolling.
 */
export async function enrolledProjects(slug: string): Promise<{ projects: CourseProject[] } | { locked: "login" | "enroll" }> {
  const token = localStorage.getItem("thantrajnana_token");
  if (!token) return { locked: "login" };
  const response = await fetch(`${API_URL}/courses/${encodeURIComponent(slug)}/projects`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (response.status === 401) return { locked: "login" };
  if (response.status === 403) return { locked: "enroll" };
  if (!response.ok) throw new Error(`API request failed: ${response.status}`);
  return { projects: (await response.json()) as CourseProject[] };
}

/** What the public verify page may show about a certificate. */
export type CertificateCheck = {
  valid: boolean;
  certificate_number: string;
  recipient_name: string;
  course_title: string;
  /** How many projects the student finished to earn it. */
  project_count: number;
  issued_at: string;
};

/** Looks a certificate up by its code. `null` means there is no such certificate. */
export async function verifyCertificate(code: string): Promise<CertificateCheck | null> {
  const response = await fetch(`${API_URL}/certificates/verify/${encodeURIComponent(code)}`, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Verification failed: ${response.status}`);
  return response.json() as Promise<CertificateCheck>;
}
