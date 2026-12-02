# Kobirul Web Portfolio

A modern, motion-rich personal portfolio website for **Md. Kobirul Islam** (Full Stack Developer) built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Motion. Designed to showcase full-stack applications, frontend landing pages, backend API architectures, interactive skills, GitHub activity, experience, and contact workflows.

## Key Features

- **Interactive Hero & Cursor Effects**: Hero introduction paired with a hover pixel-shatter portrait (`ShatterImage`), resume download, and a global canvas cursor trail (`CanvasCursor`).
- **3D Fan Skills Carousel**: Continuous interactive 3D skills showcase (`MySkills`) with drag support and theme-aware styling.
- **GitHub Contributions & Live Stats**: Real-time GitHub stats (`Contributions`, `Longest Streak`, `Public Repos`, `Top Language`), animated year switcher, and interactive contribution calendar (`GithubCalendarSection`).
- **Immersive Projects Showcase (`/` & `/projects`)**:
  - **Main Projects (Sticky Scroll Choreography)**: Full-screen pinned scroll-linked animation on desktop (`HomeProjectsAnimation`) and right-to-left pinned scroll sequence on mobile/tablet (`HomeProjectsMobileAnimation`).
  - **Landing Pages & UI Showcase**: Dedicated homepage grid (`FrontendLandingProjects`) featuring *Black Design Studio*, *Poller*, and *Care Guide*.
  - **Dedicated `/projects` Page with Tabs**: Switch cleanly between **Main Projects** and **Landing Pages** (supports `/projects?tab=landing`).
- **Backend API Projects**: Interactive sidebar selector with a center-origin 3D card flip transition (`BackendProjects`), plus Overview and Screenshots views.
- **Timeline, About & Contact**: Experience and education timelines, dedicated `/about`, `/skills`, and `/contact` routes with EmailJS + `/api/send-email`, plus idle-deferred visitor analytics (`/api/track-click` backed by MongoDB).
- **Transitions, Theme & SEO**: Lightweight GPU-accelerated stair page transitions, light/dark theme toggle, self-hosted Google Fonts (`next/font/google`), AVIF/WebP image optimization, JSON-LD structured data, `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`.

## Tech Stack

- **Framework**: Next.js 16 (App Router & Turbopack)
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 & `tailwindcss-animate`
- **Animations**: Motion (`motion/react`)
- **UI Primitives & Icons**: Radix UI, Lucide React, React Icons, Swiper
- **Data & Integrations**: MongoDB, EmailJS (`@emailjs/browser`), `react-github-calendar`

## Pages & Routes

| Route | Description |
| --- | --- |
| `/` | Homepage (Hero, 3D Skills, GitHub Stats, Pinned Projects, Landing Pages, Backend APIs, Experience, Education) |
| `/about` | Detailed biography and background |
| `/skills` | Full skills overview |
| `/projects` | Tabbed showcase for **Main Projects** and **Landing Pages** (`/projects?tab=landing`) |
| `/contact` | Contact form and details |
| `/api/send-email` | Server route for email handling |
| `/api/track-click` | MongoDB-backed visitor & click tracking API |

## Project Structure

- `src/app/` — App Router pages (`/`, `/about`, `/skills`, `/projects`, `/contact`), metadata routes (`sitemap.xml`, `robots.txt`, `manifest.webmanifest`), and API routes (`api/send-email`, `api/track-click`)
- `src/app/components/` — Homepage sections (`Banner`, `BannerPhoto`, `MySkills`, `GithubCalendarSection`, `BackendProjects`, and `home-projects/` scroll & landing page modules)
- `src/components/` — Shared layout chrome (`Header`, `Footer`, `Nav`, `MobileNav`, `ThemeToggle`, `StairTransition`, `Corsor`, `Experience`, `Education`, and `ui/` primitives)
- `src/data/` — Separated project data (`projectss.ts` for main projects, `landingProjects.ts` for frontend landing pages, `backendProjects.ts` for server-side systems)
- `src/lib/` — SEO metadata helpers (`seo.ts`), MongoDB client (`mongodb.ts`), and utilities (`utils.ts`)
- `public/` — Static assets, resume PDF, and organized project screenshots (`assets/`, `black_studio/`, `poller/`, `careguide/`, `projects/`, `together/`, `tuitioni/`, `web/`)

## Getting Started

### Prerequisites

- Node.js 20+ recommended
- npm or Bun

### Install Dependencies

```bash
npm install
# or
bun install
```

### Run Locally

```bash
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Start for Production

```bash
npm run build
npm run start
```

## Available Scripts

- `npm run dev` — Start the Next.js development server with Turbopack
- `npm run build` — Compile and optimize the production build
- `npm run start` — Start the compiled production server

## Deployment

Optimized for deployment on Vercel or any hosting platform supporting Next.js 16 (configure your MongoDB and EmailJS environment variables if using email/analytics routes in production).

## Contact

Use the portfolio's `/contact` page or social links in the header and footer to get in touch.
