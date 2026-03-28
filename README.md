# Visual — AI Presentation Generator

An AI-powered presentation generator built with Next.js 14, Supabase, Framer Motion, GSAP, and Tailwind CSS — following the Visual Design System v1.0.

## Stack

- **Next.js 14** — App Router, file-based routing, API routes
- **Supabase** — Auth (email + Google OAuth), PostgreSQL database, RLS
- **Framer Motion + GSAP** — Purposeful animations, scroll triggers, physics-based motion
- **Tailwind CSS** — Design token-driven styling
- **Recharts** — Chart slides (bar, pie, line)
- **Zustand** — Global state (theme, preferences)
- **Claude AI** — Slide content generation via Anthropic API

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Supabase setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in your Supabase SQL editor
3. Enable Google OAuth in Auth → Providers (optional)

### 3. Environment variables

```bash
cp .env.example .env.local
```

Fill in:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
ANTHROPIC_API_KEY=sk-ant-...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Features

- **AI Generation** — Describe any topic → instant slide deck
- **5 Slide Types** — Title, Content, Quote, Chart, Summary, Image
- **4 Templates** — Minimal, Corporate, Gradient, Glass
- **Presentation Mode** — Fullscreen with keyboard navigation
- **Light / Dark Theme** — True dual personality, token-driven
- **Responsive** — 375px mobile to 1536px+ desktop
- **5-Step Onboarding** — Role, theme, template preferences
- **Confetti** — Completion celebration 🎉

## Design System

Follows Visual Design System v1.0:
- **Colors**: 117 CSS tokens across light/dark modes
- **Typography**: Instrument Serif + DM Sans + Fira Code
- **Spacing**: Base-8 scale
- **Motion**: Spring physics, `prefers-reduced-motion` respected
- **WCAG 2.1 AA** accessible throughout

## Project Structure

```
src/
  app/                  # Next.js app router pages
    api/generate/       # AI generation endpoint
    api/presentations/  # CRUD API
    auth/               # Login/signup
    dashboard/          # Main dashboard + settings
    editor/[id]/        # Slide editor
    onboarding/         # 5-step onboarding
    present/[id]/       # Fullscreen presentation mode
  components/
    dashboard/          # GenerateModal, PresentationCard, EmptyState
    editor/             # SlidePanel, EditorToolbar
    layout/             # Sidebar, Topbar, MobileNav, ThemeProvider
    slides/             # SlideRenderer (core engine)
    ui/                 # Button, Input, Badge, Toaster, Skeleton
  lib/
    supabase/           # client, server, middleware
    store.ts            # Zustand global store
    utils.ts            # cn, helpers
  types/index.ts        # All TypeScript types
  styles/globals.css    # Design tokens + global styles
```
