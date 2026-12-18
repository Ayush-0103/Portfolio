# Ayush Saxena — Portfolio

Live: https://portfoliowebsite-ten-steel.vercel.app/

A premium, recruiter-focused portfolio for a Computer Science undergraduate
focused on backend engineering, software development and AI engineering.

## Profile

Ayush Saxena is a B.Tech Computer Science and Engineering undergraduate at
SRM Institute of Science and Technology (CGPA 9.83/10, expected graduation
2028), currently working as an AI Engineer Intern at Idealabs. His work spans
backend systems, REST APIs, relational database design, and AI/agentic
applications.

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** with a custom design system (CSS variable tokens)
- **shadcn/ui** component primitives (Radix UI underneath)
- **Framer Motion** for lightweight, reduced-motion-aware animation
- **React Router** for client-side routing
- **Vitest** + Testing Library for unit tests

## Design System

| Token | Value |
|---|---|
| Background | `#09090B` |
| Surface (secondary bg) | `#111318` |
| Card | `#16181D` |
| Foreground | `#F5F5F5` |
| Muted foreground | `#A1A1AA` |
| Accent | `#8B9CF7` |
| Border | `#27272A` |

Typography: **Space Grotesk** (headings), **Inter** (body), **JetBrains Mono**
(technical labels, eyebrows, code).

## Sections

1. Navigation — sticky, blurred on scroll, resume download, mobile menu
2. Hero — headline, tech strip, terminal-inspired visual
3. About — profile summary with quick-fact highlights
4. Technical Skills — categorized languages, frameworks, tools
5. Professional Experience — vertical timeline
6. Featured Projects — ResumeForge AI, ReconAgent+, Missionaries & Cannibals
   Solver, Planora
7. Education — SRM IST, coursework, academic achievement
8. Certifications — Oracle, DeepLearning.AI, NVIDIA, Guidewire (in progress)
9. Achievements
10. Currently Exploring
11. Contact
12. Footer

## Project Structure

```
src/
  components/
    sections/      # One component per page section
    motion/         # Shared Framer Motion wrappers (FadeIn, StaggerGroup)
    icons/          # Brand SVG icons for languages/frameworks
    ui/             # shadcn/ui primitives
  hooks/            # useScrollReveal / useActiveSection
  pages/            # Route-level components (Index, NotFound)
  lib/              # Utilities (cn helper)
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run lint
npm run test
```

## Contact

- Email: saxenaayush0103@gmail.com
- GitHub: https://github.com/Ayush-0103
- LinkedIn: https://www.linkedin.com/in/ayush-saxena-ab36a432a/
