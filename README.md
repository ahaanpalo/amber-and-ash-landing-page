# Amber & Ash — Responsive Landing Page

A responsive landing page for a fictional single-origin tea brand, built as
a Week 1 task to demonstrate semantic HTML5, modern CSS (Flexbox + Grid),
and vanilla JavaScript interactivity.

## Live structure

- **`index.html`** — semantic markup: `header`, `nav`, `main`, `section`, `footer`
- **`styles.css`** — token-based design system, Flexbox/Grid layout, mobile-first media queries
- **`script.js`** — responsive nav toggle, form validation demo, scroll-based header shadow

## Features

- Fully responsive from mobile (< 420px) through desktop, with breakpoints at 420px, 640px, 700px, and 860px
- Accessible mobile menu: keyboard-dismissible (Escape), backdrop click-to-close, `aria-expanded` synced for screen readers
- Visible focus states throughout for keyboard navigation
- Respects `prefers-reduced-motion`
- No frameworks or build step — plain HTML/CSS/JS, works by opening `index.html` directly in a browser

## Design notes

The palette, typography, and layout were chosen specifically for the tea-brand
subject rather than a generic template: a hero "shipping stamp" built from
the batch's real data (lot number, garden, pick date) instead of a stock
icon, and tasting-note cards styled with real brewing specs (steep time,
temperature, yield) in monospace type — the same way tea is actually
labeled on the bag.

## Running locally

Clone the repo and open `index.html` in any browser — no build step or
dependencies required.

```bash
git clone https://github.com/ahaanpalo/amber-and-ash-landing-page.git
cd amber-and-ash-landing-page
open index.html   # or just double-click the file
```
