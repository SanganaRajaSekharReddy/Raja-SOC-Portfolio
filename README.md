# S. Raja Sekhar Reddy — Cybersecurity & SOC Analyst Portfolio

A personal cybersecurity portfolio for **S. Raja Sekhar Reddy (Entry-Level SOC Analyst)** built with **React**, **Vite**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion**, and **Lucide React**.

## Highlights

- **Dark Violet SOC Aesthetic** (`#050508`, `#0D0B16`, `#8B5CF6`, `#A855F7`, `#C4B5FD`) with locally hosted **Inter**, **Space Grotesk**, and **JetBrains Mono** fonts (`src/fonts/` and `src/violet/assets/`)
- **Interactive Hero Stage**: Automatic opposite-direction rotating purple orbital canvas behind a transparent suit portrait, optional Pause/Play motion controls, reduced-motion support, SR shield branding (`src/violet/assets/sr-shield.webp`), and an interactive simulated SOC terminal
- **Projects & Case Studies**: 18 curated cards (preserving all 23 original lab investigations plus the Burp Suite Web Application Security Lab, 119 WebP screenshots, and 20 public GitHub repository links), photographic covers (`Photo covers`) + individual `Lab previews` toggle, category filtering, search, and detailed walkthrough modals (including `SafeLine + Wazuh` investigation & PDF and an expanded `pfSense + Wazuh SOC Lab` with seven reviewed screenshots)
- **Technical Skills & Simulated SOC Lab**: Skill cross-reference panel, simulated authentication/alert triage telemetry board, and a lazy-loaded Three.js 3D threat globe (loaded only when visible on desktop WebGL browsers)
- **Credentials & Résumé**: Integrated zoomable résumé preview (`resume-preview.webp`), original PDF download (`RajaSekhar_Resume.pdf`), all 7 credentials with lightbox zoom/navigation, and combined `Raja-Credentials.pdf` download
- **Vercel Deployment Ready**: Configured in `vercel.json` with SPA rewrites, strict HTTPS/security headers (`HSTS`, `CSP`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), immutable `/assets/` caching, and rate-limited/honeypot-protected EmailJS contact integration

## Local Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional, for the Contact form):**

   Copy `.env.example` to `.env` and populate your EmailJS public configuration:

   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

   Template variables sent by the form:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{reply_to}}`
   - `{{subject}}`
   - `{{message}}`
   - `{{to_name}}`

   *(When `VITE_EMAILJS_*` variables are omitted, the form stays hidden cleanly and Direct Email, GitHub, and LinkedIn options remain active.)*

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. **Build for production:**

   ```bash
   npm run build
   npm run preview
   ```

## Deploying to Vercel

1. Import **`SanganaRajaSekharReddy/Raja-SOC-Portfolio`** in Vercel (Framework Preset: **Vite**).
2. Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` under **Project Settings → Environment Variables**.
3. Deploy — `vercel.json` handles SPA rewrites, security headers, and static asset caching, and every push to `main` triggers an automatic deployment.
