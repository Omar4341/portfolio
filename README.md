<div align="center">
  <img src="./public/favicon.svg" alt="Omar Mostafa Logo" width="84" height="84" />

  # Omar Mostafa — Portfolio

  **Cybersecurity & Web Application Developer**

  [![Live Website](https://img.shields.io/badge/Live_Site-omar--mostafa--rho.vercel.app-2c58ee?style=for-the-badge&logo=vercel&logoColor=white)](https://omar-mostafa-rho.vercel.app)
  [![Astro](https://img.shields.io/badge/Astro-7.5-ff5d01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
</div>

---

## Overview

Personal portfolio showcasing my work across **web application security**, **penetration testing labs**, **frontend & desktop engineering**, and **verified technical credentials**. Engineered for instant load times, strict visual hierarchy, full keyboard accessibility, and 120fps compositor-driven interactions without heavy client-side UI frameworks.

**Live Production URL:** [https://omar-mostafa-rho.vercel.app](https://omar-mostafa-rho.vercel.app)

## Key Engineering Highlights

- **Zero-Reflow Capabilities Console:** Interactive technical inspection deck powered exclusively by GPU-composited `transform` and `opacity` transitions (`0px` document layout shift on hover, click, and keyboard navigation).
- **Dual Theme System (Obsidian Dark & Soft Slate Light):** Flash-free (`0` FOUC) theme persistence with a non-glare architectural light palette (`#e8edf6`) and dynamic theme-aware HTML5 Canvas ASCII portrait rendering.
- **Editorial Bento Case Studies:** Asymmetric project hierarchy featuring **Dawai** (Arabic medicine & AI prescription platform), **Etqan** (university exam portal), and **Coffee POS** (offline Electron + SQLite desktop system), complete with native `<dialog>` image galleries.
- **Isolated GPU Circuit Backdrop:** Custom SVG PCB margin traces and traveling signal packets promoted to dedicated compositor layers that automatically pause when the browser tab is hidden or `prefers-reduced-motion` is enabled.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Astro 7](https://astro.build) (Static Output, Zero JS Framework Overhead) |
| **Language** | TypeScript (Strict Mode) |
| **Styling** | Custom Modular CSS (`site.css`, `sections.css`, `backdrop.css`, `contact.css`, `responsive.css`) |
| **Typography** | Self-hosted `Inter`, `Manrope`, and `IBM Plex Mono` (`@fontsource`) |
| **Graphics** | Custom Vector SVG Emblem & Circuits, HTML5 `<canvas>` Halftone ASCII Renderer |
| **Deployment** | [Vercel](https://vercel.com) |

## Project Structure

```text
├── public/
│   ├── art/                 # Portrait & OpenGraph preview assets
│   ├── certificates/        # Optimized WebP verified credentials
│   ├── work/                # Project case-study screenshots
│   ├── favicon.svg          # Vector Shield-Keyhole OM favicon
│   ├── mark.svg             # Vector brand mark
│   └── Omar-Mostafa-CV.pdf  # Downloadable resume
├── src/
│   ├── components/          # Astro UI components (Portfolio, Projects, Certificates, Contact, Portrait, Backdrop)
│   ├── data/
│   │   └── profile.ts       # Centralized projects, capabilities, credentials, and social links
│   ├── pages/
│   │   └── index.astro      # Main route entry
│   ├── scripts/             # Client-side TypeScript (theme switcher, zero-reflow console, dialogs, ASCII canvas)
│   └── styles/              # Modular CSS architecture & responsive breakpoints
├── astro.config.mjs
├── package.json
└── vercel.json
```

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server at http://localhost:4321
npm run dev

# Run Astro & TypeScript diagnostics
npm run check

# Build static production output into dist/
npm run build
```

## Connect

- **Portfolio:** [omar-mostafa-rho.vercel.app](https://omar-mostafa-rho.vercel.app)
- **LinkedIn:** [linkedin.com/in/omar-mostafa-61975b35a](https://www.linkedin.com/in/omar-mostafa-61975b35a/)
- **GitHub:** [github.com/Omar4341](https://github.com/Omar4341)
- **HackerOne:** [hackerone.com/lanos](https://hackerone.com/lanos)
- **TryHackMe:** [tryhackme.com/p/engomarmostafa1](https://tryhackme.com/p/engomarmostafa1)
- **Email:** [engomarmostafa1@gmail.com](mailto:engomarmostafa1@gmail.com)

## License

Released under the [MIT License](./LICENSE).
