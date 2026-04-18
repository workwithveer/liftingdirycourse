# UI Coding Standards

## Color Palette

Use only the `zinc` color scale. Never introduce other palettes (e.g., `gray`, `slate`, `neutral`).

Every color class must include a `dark:` counterpart.

| Role | Light | Dark |
|---|---|---|
| Page background | `bg-white` | `dark:bg-zinc-900` |
| Card background | `bg-white` | `dark:bg-zinc-900` |
| Input background | _(inherit)_ | `dark:bg-zinc-800` |
| Primary text | `text-zinc-900` | `dark:text-zinc-100` |
| Secondary text | `text-zinc-500` | `dark:text-zinc-400` |
| Tertiary/data text | `text-zinc-700` | `dark:text-zinc-300` |
| Muted/placeholder | `text-zinc-400` | _(same)_ |
| Border (card) | `border-zinc-200` | `dark:border-zinc-700` |
| Border (subtle) | `border-zinc-100` | `dark:border-zinc-800` |
| Border (input) | `border-zinc-300` | `dark:border-zinc-600` |
| Overlay | `bg-black/50` | _(same)_ |

Dark mode is CSS-only (`prefers-color-scheme: dark`) — no JavaScript toggle.

---

## Typography

**Fonts:** `Geist` (sans, default) and `Geist Mono` (mono). Loaded via Next.js Google Fonts and exposed as CSS variables `--font-geist-sans` / `--font-geist-mono`. Apply `antialiased` at the root body.

| Use | Classes |
|---|---|
| Page title | `text-2xl font-bold` |
| Section/card header | `text-lg font-semibold` |
| Nav/brand title | `text-lg font-bold tracking-tight` |
| Category label | `text-sm font-medium uppercase tracking-wide` |
| Body / general | `text-sm` |
| Table header | `text-sm font-normal text-zinc-400` |
| Table data | `text-sm text-zinc-700 dark:text-zinc-300` |
| Secondary label | `text-sm text-zinc-500 dark:text-zinc-400` |

---

## Spacing

Use gap utilities for space between elements — avoid manual margin stacks.

| Context | Class |
|---|---|
| Between major page sections | `gap-6` |
| Between card contents | `gap-4` |
| Between label and value | `gap-2` |
| Page main padding | `px-4 py-8` |
| Header padding | `px-6 py-4` |
| Card padding | `p-5` |
| Input padding | `px-3 py-2` |

---

## Layout

**Page container:**
```html
<main class="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
```
Centered, column-flex, max width `2xl`.

**Header:**
```html
<header class="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-700">
```

**Root body:** `min-h-full flex flex-col`

---

## Components

Use **shadcn/ui** for all UI components. Do not build custom replacements for components shadcn/ui provides (buttons, inputs, cards, tables, dialogs, etc.). Extend with Tailwind utility classes only when the built-in variants are insufficient.

Install new components with:
```bash
npx shadcn@latest add <component>
```

### Cards

Use `Card`, `CardHeader`, `CardTitle`, `CardContent` from shadcn/ui.

```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

<Card>
  <CardHeader>
    <CardTitle>Workout Name</CardTitle>
  </CardHeader>
  <CardContent className="flex flex-col gap-4">
    ...
  </CardContent>
</Card>
```

Override card appearance via `className` using the zinc color palette — never edit `components/ui/card.tsx` directly.

### Inputs

Use `Input` from shadcn/ui.

```tsx
import { Input } from '@/components/ui/input'

<Input type="date" className="text-sm" />
```

### Buttons

Use `Button` from shadcn/ui with the appropriate variant.

```tsx
import { Button } from '@/components/ui/button'

<Button variant="ghost">Cancel</Button>
<Button variant="outline">Save</Button>
<Button>Submit</Button>
```

For text/link-style actions prefer `variant="link"`. For icon-only buttons pass `size="icon"`.

### Tables

Use `Table`, `TableHeader`, `TableRow`, `TableHead`, `TableBody`, `TableCell` from shadcn/ui.

```tsx
import {
  Table, TableHeader, TableRow, TableHead,
  TableBody, TableCell,
} from '@/components/ui/table'

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Set</TableHead>
      <TableHead>Reps</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>1</TableCell>
      <TableCell>10</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Modals / Dialogs

Use `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle` from shadcn/ui. Do not build custom backdrop/overlay markup.

```tsx
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog'

<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
    </DialogHeader>
    ...
  </DialogContent>
</Dialog>
```

---

## Date Formatting

All date formatting must use **date-fns**. Never use `Date.toLocaleDateString`, `Intl.DateTimeFormat`, or manual string manipulation.

```ts
import { format, parseISO } from 'date-fns'
```

| Use | Format string | Example output |
|---|---|---|
| Full date display | `'MMMM d, yyyy'` | `April 18, 2026` |
| Short date | `'MMM d, yyyy'` | `Apr 18, 2026` |
| Date input value (`type="date"`) | `'yyyy-MM-dd'` | `2026-04-18` |
| Day + date heading | `'EEEE, MMMM d'` | `Saturday, April 18` |
| Compact table cell | `'MM/dd/yyyy'` | `04/18/2026` |

**Parsing:** Always parse ISO strings with `parseISO` before formatting — never pass raw strings to `format`.

```ts
import { format, parseISO } from 'date-fns'

format(parseISO(workout.date), 'MMMM d, yyyy')
```

---

## Animations & Transitions

Keep them minimal. No custom keyframes unless a feature explicitly requires them.

- Hover: `hover:text-zinc-900`, `hover:no-underline`
- Focus: `focus:ring-2 focus:ring-zinc-500`
- No `transition-*` classes unless adding one resolves a specific UX issue.

---

## Component Architecture

| Type | Rule |
|---|---|
| Server component | Default for all pages and data-fetching components. Query the DB directly. |
| Client component | Add `'use client'` only when React hooks (`useState`, `useRouter`, `useSearchParams`) are required. Keep logic minimal. |
| Async server components | Wrap in `<Suspense>` when co-located with a streaming boundary. |

**Authentication:** All auth UI is delegated to Clerk (`SignInButton`, `SignUpButton`, `UserButton`, `SignIn`, `SignUp`). Do not build custom auth forms.

---

## Imports

Order: React → external libraries → internal aliases → types.

```ts
import { Suspense } from 'react'

import { format, parseISO } from 'date-fns'
import { auth } from '@clerk/nextjs/server'
import { eq } from 'drizzle-orm'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import db from '@/db'
import { workouts } from '@/db/schema'
import DatePicker from './DatePicker'

import type { Metadata } from 'next'
```

- Use the `@/` alias for all paths under `src/`. Never use relative `../../` imports.
- Use `import type` for type-only imports.

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout: fonts, ClerkProvider, global header
│   ├── page.tsx            # Home/landing page
│   ├── globals.css         # Tailwind theme and CSS variables
│   └── <route>/
│       ├── page.tsx        # Route page (server component by default)
│       └── <Component>.tsx # Co-located client components
├── db/
│   ├── index.ts            # Drizzle DB instance
│   └── schema.ts           # Table definitions
└── middleware.ts            # Clerk auth middleware
```

- Co-locate client components next to the page that owns them.
- Shared components that are used across multiple routes belong in `src/components/`.
- One component per file. File name matches the exported component name (PascalCase).
