# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server
npm run build    # production build
npm run start    # start production server
npm run lint     # run ESLint
```

## Architecture

Next.js 16 App Router project with React 19 and Tailwind CSS v4.

- `src/app/` — App Router root: `layout.tsx` (root layout), `page.tsx` (home route), `globals.css`
- No Pages Router — use App Router conventions exclusively
- Tailwind configured via `@tailwindcss/postcss` (v4 plugin-based config, not `tailwind.config.js`)

## Next.js Version Notes

This project uses **Next.js 16** — read `node_modules/next/dist/docs/` before writing any route, navigation, or rendering code. APIs may differ significantly from older versions.
