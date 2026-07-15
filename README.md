# Forum Aspirasi MPK SMKN 1 Kandeman

A modern web application designed for students of SMKN 1 Kandeman to communicate their aspirations, suggestions, and feedback to the Student Representative Body (MPK - Majelis Perwakilan Kelas).

## Overview

This project serves as a digital bridge between the student body and the MPK. It allows students to submit their concerns or ideas through a structured platform, which can then be managed and processed by the MPK administrators.

## Tech Stack

The application is built using a modern and high-performance technology stack:

- **Framework**: [SvelteKit](https://svelte.dev/docs/kit) - Full-stack framework for building fast web apps.
- **UI Components**: [Svelte 5](https://svelte.dev/) - For interactive and reactive user interface elements.
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) - For a clean, responsive, and utility-first design.
- **Backend/API**: [ElysiaJS](https://elysiajs.com/) - A fast and type-safe backend framework, mounted at `/api`.
- **Runtime**: [Bun](https://bun.sh/) - A fast all-in-one JavaScript runtime and package manager.
- **Database/Storage**: [Firebase](https://firebase.google.com/) and [Vercel Blob](https://vercel.com/docs/storage/vercel-blob).
- **Deployment**: [Vercel](https://vercel.com/) via `@sveltejs/adapter-vercel`.

## Features

- **Student Aspirations**: Secure submission form for students to provide feedback.
- **Admin Dashboard**: Comprehensive management system for MPK administrators to track and respond to aspirations.
- **Information Hub**: A blog/news section to share updates and school information.
- **Organizational Structure**: Interactive display of the MPK management and committees.
- **Responsive Design**: Optimized for viewing on both desktop and mobile devices.

## Project Structure

The project follows a standard SvelteKit organization:

```text
/
├── public/              # Static assets (favicon)
├── src/
│   ├── api/             # ElysiaJS backend API definitions and routes
│   ├── components/      # Shared Svelte components
│   │   └── ui/          # Shadcn UI component library
│   ├── data/            # Static data, schemas, and constant definitions
│   ├── hooks/           # Svelte runes and custom hooks
│   ├── lib/             # Core logic, Firebase config, assets, utilities
│   │   └── assets/      # Local images optimized via @sveltejs/enhanced-img
│   ├── routes/          # File-based routing (SvelteKit)
│   │   ├── admin/       # Management dashboard routes (client-only)
│   │   ├── api/[...slugs]/  # ElysiaJS mount point
│   │   ├── blog/        # Public news and information routes
│   │   └── i/[...path]/ # Blob image redirect
│   ├── app.css          # Global CSS and Tailwind configuration
│   └── app.html         # HTML shell
├── svelte.config.js     # SvelteKit + adapter configuration
├── vite.config.ts       # Vite plugins (SvelteKit, Tailwind, enhanced-img)
├── biome.json           # Linting and formatting configuration
├── package.json         # Dependencies and project scripts
└── tsconfig.json        # TypeScript compiler configuration
```

## License

This project is developed for SMKN 1 Kandeman.
