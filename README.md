# Hammad Ahmad - Full Stack Developer Portfolio

A premium dark, animated portfolio built with **Next.js 14 (App Router)**,
**TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Sections

- Hero with Hammad's full-stack positioning and CV download
- About section aligned with the CV summary
- Project cards for NutriPak, SSP Statify, and Apple Clone
- Academic project engineering experience
- Education, certifications, and languages
- Categorized skills
- Contact details and UI-only contact form

## Structure

```text
app/
  layout.tsx        # fonts, metadata, root shell
  page.tsx          # page section composition
  globals.css       # design tokens, Tailwind layers, utilities
components/         # Nav, Hero, About, Projects, Experience, Skills, Contact
lib/
  data.ts           # centralized CV-aligned portfolio content
  useActiveSection.ts
public/
  Hammad-Ahmad-CV.pdf
```

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Build

```bash
npm run build
```
