# Next.js Portfolio

A simple portfolio built with Next.js App Router. It includes page-based routes,
shared components, CSS Modules, and remote images rendered with the Next.js
`Image` component.

## Pages

- `/` - home page with hero content and featured projects
- `/about` - profile and skills overview
- `/projects` - project gallery
- `/contact` - contact links

## Project Structure

```text
src/
  app/
    about/page.tsx
    contact/page.tsx
    projects/page.tsx
    layout.tsx
    page.tsx
    globals.css
  components/
    Header.tsx
    Hero.tsx
    ProjectCard.tsx
    projects.ts
  styles/
    Header.module.css
    Hero.module.css
    Pages.module.css
    ProjectCard.module.css
```

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Checks

```bash
npm run lint
npm run build
```
