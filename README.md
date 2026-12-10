# Sachin Gupta — Runtime Portfolio

A personal portfolio website built around a **"Runtime"** concept — each section executes like a function call on a live call stack (`main()` → `about()` → `achievements()` → `projects()` → `skills()` → `leadership()` → `education()` → `certifications()` → `contact()`).

## Tech Stack
- **React 18** (JavaScript) + **Vite**
- **Plain CSS** with custom properties (`src/styles/variables.css`, `src/styles/global.css`, and per-component CSS)
- **Framer Motion** (component entrances, `layoutId` shared element modal morph, active nav pill)
- **GSAP + ScrollTrigger** (pinned horizontal projects scroll)
- **Lenis** (smooth scrolling)
- **Three.js + @react-three/fiber** (lazy-loaded interactive BFS particle graph in the hero)

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

## Updating Portfolio Content

All resume data lives in a single file:

- `src/data/portfolio.js`

Edit any field (projects, competitive programming profiles, achievements, skills, education, positions of responsibility, certifications, contact info, or `sectionOrder`), and every section—along with the floating navbar and left-edge call stack—updates automatically.

To update the downloadable resume PDF, replace:

- `public/sachin_gupta_resume.pdf`

### Contact Form Delivery
By default, submitting the `contact()` terminal form sends directly to `personal.email` via [FormSubmit](https://formsubmit.co/) (`https://formsubmit.co/ajax/<email>`) and prints `Process exited with code 0 ✓`. On the very first submission, FormSubmit sends a one-time activation email to `sachgupta2509@gmail.com` — click **Activate Form** once to receive all future messages directly in your inbox.

Optionally, to use Formspree instead, set:

```bash
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

## Deployment (Vercel or Netlify)

### Vercel
1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Build command: `npm run build` · Output directory: `dist`.
4. Deploy.

### Netlify
1. Push this repository to GitHub.
2. Create a new site from Git in Netlify.
3. Build command: `npm run build` · Publish directory: `dist`.
4. Deploy.
