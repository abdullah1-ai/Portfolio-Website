# Muhammad Asim — Shopify Developer Portfolio

A modern, responsive personal portfolio website for **Muhammad Asim**, a Senior Shopify Theme Developer & E-Commerce Solutions Specialist with 4+ years of experience building and scaling high-converting D2C storefronts. The site highlights Online Store 2.0 architecture, custom Liquid engineering, Core Web Vitals optimization, analytics/attribution setups, and live client storefronts.

## Features

- **Responsive Dark Glassmorphic UI** built with React and Tailwind CSS v4
- **Hero Section** featuring a Shopify & e-commerce tech stack marquee, social links, and one-click PDF CV download
- **About Section** detailing core Shopify OS 2.0 competencies and a categorized technical stack
- **Featured Work Showcase** presenting live D2C Shopify storefronts with browser mockup previews and project highlights
- **Experience Timeline** covering leadership and agency roles across multi-store Shopify Plus ecosystems
- **Interactive 8-Store Directory** in the footer with hover preview cards and direct links to live client stores
- **Validated Contact Form** powered by EmailJS (`@emailjs/browser`) alongside direct contact info and remote availability status
- **Smooth Navigation & Animations** using `react-scroll`, `motion`, and custom UI animation components

## Sections

- `Navbar` — Fixed navigation bar with smooth scrolling and mobile menu drawer
- `Hero` — Introduction, CV download, availability badge, social links, and scrolling skills marquee
- `About` — Engineering highlights and 3-row tech stack breakdown
- `Projects` — Alternating showcase of 5 featured live Shopify D2C storefronts
- `Experience` — Career timeline (**Digital Brains** & **Intangible Solutions**)
- `Contact` — Validated contact form (EmailJS) and direct contact details
- `Footer` — Interactive 8-store production portfolio index, quick navigation, and oversized shimmering watermark

## Live Client Storefronts Showcased

### Featured Projects

- **HairMax** (`hairmax.com`) — Shopify Plus • Multi-Store Ecosystem (4 Live Sites)
- **Printfresh** (`printfresh.com`) — Shopify Storefront • 1.5-Year Retention
- **Nextrition Pet** (`nextritionpet.com`) — Shopify OS 2.0 • Custom Landing Pages
- **Jona Health** (`jona.health`) — Shopify Storefront • Health & Wellness
- **Venta Super** (`ventasuper.com`) — Shopify Engineering • Ongoing Support

### Additional Storefronts in Footer Directory

- **HairMax Direct** (`hairmaxdirect.com`) — Direct Response E-Commerce
- **MyHairMax** (`myhairmax.com`) — Customer Portal & Store
- **Center for Hair Health** (`centerforhairhealth.org`) — Medical & Educational Hub

## Tech Stack

- **Core:** React 19, JavaScript (ES6+), Vite 8
- **Styling & UI:** Tailwind CSS v4 (`@tailwindcss/vite`), `tw-animate-css`, `@base-ui/react`, `shadcn`, `@fontsource-variable/geist`
- **Motion & Icons:** `motion`, `lucide-react`, `react-icons`
- **Navigation & Forms:** `react-scroll`, `@emailjs/browser`, `class-variance-authority`, `cn`

## Project Structure

```text
├── public/                  # Hero background, profile photo, and storefront screenshots
├── src/
│   ├── Assets/              # Downloadable resume (Muhammad_Asim_CV.pdf)
│   ├── Components/          # Shared Button and UI primitives (blur-fade, gradient-text, shimmering-text)
│   ├── Layout/              # Navbar and Footer (with 8-Store Portfolio Index)
│   ├── Sections/            # Hero, About, Projects, Experience, Contact
│   ├── lib/                 # Utility functions (utils.js)
│   ├── App.jsx              # Main application layout
│   ├── index.css            # Global theme tokens, glassmorphism utilities, and animations
│   └── main.jsx             # React entry point
├── eslint.config.js         # ESLint configuration
├── index.html               # HTML entry point
├── jsconfig.json            # Path alias config (@/* -> ./src/*)
├── package.json             # Dependencies and npm scripts
└── vite.config.js           # Vite + Tailwind CSS v4 configuration
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-github-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

The contact form in `src/Sections/Contact.jsx` uses **EmailJS**. Create a `.env` file in the project root (ignored by Git) and add your EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

> Without these environment variables, submitting the contact form will display a configuration error.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

## Available Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the Vite development server        |
| `npm run build`   | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint across the codebase           |

## Live Demo

- Portfolio URL: `<your-live-portfolio-url>` _(replace with your deployed Vercel/Netlify/custom domain link)_

## Author

**Fahad Abdullah**  
React Js Developer & Shopify theme Developer
