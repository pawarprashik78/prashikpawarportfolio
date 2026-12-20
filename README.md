# Prashik — Creative Developer Portfolio

An editorial, illustrated + modern developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Inspired by illustrated graphic designer portfolios and tailored for a **Java Full Stack Developer | Software Engineer**, this site combines warm cream surfaces (`#F7F3E9`), bold teal editorial panels (`#0789A5`), yellow highlights (`#F4CB62`), custom inline-SVG illustrations, and recruiter-friendly navigation.

---

## Features

- **Editorial Illustrated Design**: Hand-drawn looped/curved arrows, sketched banners, Polaroid-style portrait frame, cream badge trays for skills, and a custom inline-SVG developer avatar — zero external image URL dependencies.
- **Full Homepage Architecture**:
  1. Sticky Floating Navigation with active-section indicator & mobile drawer
  2. Hero — Welcome to My World
  3. About Me (asymmetric editorial grid + verified stats strip)
  4. What I Do. What I Use. (4 interactive skill clusters, no fake percentages)
  5. Featured Projects (alternating layouts + bespoke vector previews)
  6. Experience & Education (scroll-animated vertical timeline)
  7. What I'm Learning (playful tilted cards)
  8. Contact (validated form + Resend-ready API route)
  9. Footer (dynamic year + closing note)
- **Dynamic Case-Study Pages**: `/projects` and `/projects/[slug]` with architecture flows, problem statements, objectives, features, process, challenges, and results.
- **Dedicated Subpages**: `/about`, `/contact`, `/projects`, custom `404` and loading states.
- **Accessible Contact Form**: React Hook Form + Zod validation backed by `/api/contact` with optional Resend delivery via server-side environment variables.
- **SEO & Performance**: Metadata API, canonical URLs, Open Graph, Twitter cards, dynamic `sitemap.xml` and `robots.txt`, `next/font/google`, `prefers-reduced-motion` support, and desktop-only optional custom cursor.

---

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Commands

```bash
npm run lint
npm run typecheck
npm run build
```

---

## Environment Variables

Copy `.env.example` to `.env.local`:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Deployed canonical URL (no trailing slash), used for SEO, sitemap, and robots.txt |
| `RESEND_API_KEY` | Optional | Server-side Resend API key for live email delivery from `/api/contact` |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender email in Resend (default `onboarding@resend.dev`) |
| `CONTACT_TO_EMAIL` | Optional | Destination inbox that receives contact form messages |

> Without `RESEND_API_KEY` and `CONTACT_TO_EMAIL`, the contact form still validates inputs end-to-end and returns a preview/simulated success response so you can test locally.

---

## Deploying to Vercel

1. Push this repository to **GitHub**.
2. Import the repository in **Vercel** (`Add New...` → `Project`).
3. Keep the default Next.js build settings (`npm run build`).
4. Add your environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`) in **Project Settings → Environment Variables**.
5. Deploy!

---

## Checklist: Personal Details & Assets to Replace

All portfolio content lives in `/data`:

- **`/data/personal.ts`**
  - Replace `email` (`prashik@example.com`)
  - Replace `location` (`[Your City, India]`)
  - Replace `socials` GitHub and LinkedIn placeholder URLs
  - Update `phonePlaceholder` if needed
- **`/data/projects.ts`**
  - Replace each project's `githubUrl` placeholder with your real GitHub repository URL
  - Add `liveDemoUrl` where deployed
  - Update `yearPlaceholder` (`[Add Year]`)
  - Confirm final tech stack used in **EV Charging Station Finder**
  - Optionally add real screenshots in `/public/images/projects/` and render them with `next/image`
- **`/data/experience.ts`**
  - Replace college/university names, cities, and `[Start Year – End Year]` placeholders for Diploma & B.Tech
  - Replace or remove the `[Verified Internship or Experience Title]` placeholder card with real experience
- **`/components/sections/About.tsx`**
  - Replace `[Add #]` for GitHub Repositories with your actual repo count
- **`/public/resume.pdf`**
  - Replace the placeholder PDF with your real updated resume
- **`/public/images/profile.jpg`**
  - Drop your real portrait photo here and swap the Polaroid placeholder box in `components/sections/About.tsx` with `<Image src="/images/profile.jpg" ... />`
