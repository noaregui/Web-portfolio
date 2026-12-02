# Ainhoa León · Portfolio

Personal portfolio of a Full Stack Developer specialised in applied AI.

**Live site:** https://noaregui.github.io/Web-portfolio/

## What's inside

- **One-page Home** with sections for the kinds of project I build, my tech stack, selected projects and a contact form.
- **Project pages** (`/projects/:slug`) written as short case studies, each with a "How it works" diagram.
- **English and Spanish**, detected from the browser and switchable at any time.
- Responsive layout, keyboard navigation and `prefers-reduced-motion` support for every animation.

## Tech

- [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`) and [Vue Router](https://router.vuejs.org/)
- [vue-i18n](https://vue-i18n.intlify.dev/) for translations
- [Vite](https://vite.dev/) for development and builds
- Plain CSS with design tokens (`src/assets/theme.css`), no UI framework
- [EmailJS](https://www.emailjs.com/) for the contact form
- ESLint + Prettier, Vitest

## Project structure

```
src/
├── assets/        global styles (reset, design tokens, base) and images
├── components/    reusable components; sections/ holds the Home sections
├── composables/   shared logic (section scrolling and scroll-spy)
├── data/          site content: projects, services, skills, experience, links
├── i18n/          vue-i18n setup and language detection
├── locales/       UI texts per language
├── router/        routes, redirects and scroll behaviour
└── views/         pages: Home, project detail, 404
```

Projects are plain data files in `src/data/projects/`, one per project, with their texts in every language.

## Run locally

Requires Node.js `^20.19.0 || >=22.12.0`.

```bash
npm install
npm run dev       # development server
npm run build     # production build in dist/
npm run lint      # ESLint
npm test          # Vitest
```

The contact form sends emails through [EmailJS](https://www.emailjs.com/). Copy `.env.example` to `.env` (git-ignored) and fill in your EmailJS IDs.

## Tests and CI

Vitest covers the data files (every project complete in every language), translations, routes and redirects, language switching and the contact form. GitHub Actions runs lint, formatting, tests and the build on every pull request.

## Deploy

`npm run deploy` builds the site and publishes `dist/` to GitHub Pages. The build also copies `index.html` to `404.html` so deep links work on Pages.
