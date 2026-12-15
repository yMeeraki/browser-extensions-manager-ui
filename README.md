# Browser Extension Manager UI

A responsive, theme-aware **Browser Extension Manager** dashboard built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**. Inspired by the Frontend Mentor challenge, this project focuses on URL-driven filter state, hydration-safe theme switching, and modular component architecture.

## Live Demo & Challenge

- **Live Demo:** `[https://browserextensions-manager.netlify.app/]`
- **Challenge:** [Frontend Mentor - Browser Extension Manager UI](https://frontendmentor.io)

## Key Features

- **URL-Driven Status Filtering:** Filter extensions dynamically by **All**, **Active**, or **Inactive** using URL query parameters (`?status=active`, `?status=inactive`), keeping filtered views shareable, bookmarkable, and persistent across page reloads.
- **Hydration-Safe Light & Dark Mode:** Integrated `next-themes` with a client `mounted` guard to eliminate server-client hydration mismatches while switching between crisp light gradients and high-contrast dark navy surfaces.
- **Semantic Design Tokens:** Mapped custom HSL color variables directly into Tailwind CSS v4 (`@theme inline`) for consistent surface, border, and typography contrast across both themes.
- **Interactive Extension Controls:** Toggle individual extension active states or remove extensions cleanly from the list.
- **Responsive CSS Grid Layout:** Adapts smoothly from a single-column mobile layout to a balanced three-column desktop dashboard.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Theming:** `next-themes`

## Project Structure

```text
src/
├── app/
│   ├── globals.css            # Tailwind v4 setup & HSL semantic color tokens
│   ├── layout.tsx             # Root layout, SEO metadata & ThemeProvider
│   └── page.tsx               # Server entry point with Suspense boundary
├── components/
│   ├── ExtensionCard.tsx      # Individual extension card, toggle switch & remove action
│   ├── FilterTabs.tsx         # Client component syncing tabs with URL searchParams
|   ├── Logo.tsx  
│   └── ThemeToggle.tsx        # Hydration-safe light/dark mode switcher
└── data/
    └── extensions.json        # Structured JSON dataset of browser extensions
```

## Getting Started

1. **Clone the repository:**

   ```bash
   git clone https://github.com
   cd browser-extension-manager
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser to view the application.

## What I Learned

- Separating Server Components and Client Components cleanly in Next.js App Router while wrapping `useSearchParams()` inside `<Suspense>` boundaries for static prerendering compatibility.
- Preventing React hydration mismatches when rendering theme-dependent SVG icons on initial page load.
- Structuring scalable CSS custom properties in Tailwind CSS v4 using `@custom-variant dark` and `@theme inline`.
