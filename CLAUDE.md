# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The public Thanthrajnana website: homepage, courses, kits, login and registration, mock checkout, a simple student page, and certificate verification. It is a Next.js 16 App Router app (React 19, Tailwind CSS v4).

All data comes from the shared FastAPI backend in the sibling repo `thantrajnana-api`, at `NEXT_PUBLIC_API_URL` (default `http://127.0.0.1:8000/api/v1`). The API must be running.

## Commands

```bash
npm run dev            # http://localhost:3000
npm run lint           # eslint (next core-web-vitals + typescript)
npx tsc --noEmit       # type check
npm run build
```

There are no tests. `tsc` writes `tsconfig.tsbuildinfo`; leave it out of commits.

## Code layout

- **Imports:** the `@/*` path alias points at the **repo root**, not `src/`, so imports look like `@/src/components/...`. The dashboards map `@/*` to `src/`.
- **Data fetching:**
  - Server components call the API with `publicApi`, through `src/services/courseService.ts` (`cache: "no-store"`).
  - Client components that need the user call `authApi`.
  - Both are in `src/lib/api.ts`.
- **Sessions:**
  - Kept in `localStorage` as `thantrajnana_token` and `thantrajnana_user`. There is no server-side session, so a server component can't tell whether someone is logged in. Anything that depends on the user is a client component that reads the token after it mounts.
  - `AuthForm` handles login and registration. After login it goes to `?next=` when that is a path on this site (it must start with `/` and not `//`), and to `/dashboard` otherwise.
- **Course pages** (`src/app/courses/[slug]/page.tsx`):
  - The server renders the API's public preview: the first 3 projects, plus `sections` and `project_count`.
  - `src/components/course/CourseProjects.tsx` then asks `GET /courses/{slug}/projects` with the user's token, and shows every project only if the API answers that the student is enrolled.
  - Project names beyond the preview must never be put in the server-rendered page.
- **Homepage courses** (`src/components/home/Courses.tsx`):
  - Shows the API's courses in the order of `learningPaths` in `LearningPaths.tsx`, which also holds each course's picture and emoji, keyed by slug.
  - `LearningPaths` renders on its own only as a fallback when the API returns no courses.
- **Certificates:** `/verify` and `/verify/[code]` look a certificate up with `verifyCertificate`.

## Styling

- Brand colours and the display font are Tailwind v4 `@theme` tokens in `src/app/globals.css`, for example `brand-navy`, `brand-blue`, `brand-mist` and `font-display`. The display font is Baloo 2, loaded in `layout.tsx`.
- Shared component classes are also defined there:
  - `btn-chunky`, styled with `data-tone="white|yellow"` and `data-size="sm"`;
  - `card-fun`;
  - the `wrap-page` utility.
- Helpers in `src/components/fun/ui.tsx`: `SectionHead`, `EmojiTile`, `FunCard`, and the `tones`/`toneAt` colour cycle.
- `src/components/home/Reveal.tsx` animates sections in on scroll.

## Copy

Wording on the site is product copy. Kit and product names are "Thanthrajnana Brain Board", "Automation Kit" and "Thanthrajnana IoT Kits". The site says "student-friendly", not "beginner-friendly". Don't invent facts, numbers or claims in copy.
