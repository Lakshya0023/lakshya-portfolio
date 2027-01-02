# Lakshya Gupta — Interactive Portfolio

**Live site: [lakshya-portfolio-two-psi.vercel.app](https://lakshya-portfolio-two-psi.vercel.app)**

An animated, responsive developer portfolio featuring an explorable **3D city world**, project showcases, skills, achievements, and contact information.

## What is included

- React 18 + Vite
- Three.js via React Three Fiber and Drei (low-poly 3D city)
- Framer Motion scroll/section animations
- Nine project dashboard illustrations: Kavach AI, PatchPilot, GridSense, AI Maintenance Copilot, Kubernetes Auto-Healing, Warehouse & Supply Chain, BhoomiSeva, NIDS, and AI Campaign Planner
- Responsive design, mobile movement controls, keyboard navigation and motion-reduction support
- Resume PDF in `public/`
- Automatic deployment to Vercel on every push to `main`

## Run locally

Install **Node.js 20 or later** first from https://nodejs.org/ . You need an internet connection the first time, for installing the packages.

```bash
git clone https://github.com/Lakshya0023/lakshya-portfolio.git
cd lakshya-portfolio
npm install
npm run dev
```

Then open the local link shown in the terminal (normally `http://localhost:5173/`).

**To stop** the local server press `Control + C` in Terminal.

## Controls

- Click **ENTER MY WORLD** or **Explore 3D world**.
- Use **W, A, S, D**, the arrow keys, or on-screen movement buttons.
- Click project landmarks or project list buttons to jump to a project.
- Press **Escape** or **EXIT WORLD** to leave the 3D experience.

## Customize content

- `src/data.js`: name, GitHub, LinkedIn, email, project descriptions, repository links, filters, and skills.
- `src/App.jsx`: section content, layouts, and interactions.
- `src/styles.css`: typography, colors, breakpoints, and animations.
- `src/World.jsx`: 3D scene and controls.
- `src/ProjectVisuals.jsx`: the illustration on each project card.
- `public/Lakshya_Gupta_Resume.pdf`: replace with an updated resume PDF when needed.

See [UPDATE_GUIDE.md](UPDATE_GUIDE.md) for step-by-step instructions, such as adding a project.

**Note:** the charts and screens on the project cards are illustrative designs, not live data from the projects.

## Build the production version

```bash
npm run build
npm run preview
```

`dist/` contains the generated static site.

## Deployment

The site is hosted on **Vercel**, which builds and publishes every push to `main`. It uses Vercel's standard Vite settings: build command `npm run build`, output directory `dist`, no environment variables.

A GitHub Pages workflow (`.github/workflows/deploy.yml`) also runs on pushes to `main` and publishes a copy to the site's original address, https://lakshya0023.github.io/lakshya-portfolio/, so older links keep working.

## Quality / performance

The 3D scene needs WebGL; if WebGL isn't supported, the portfolio includes a project navigation fallback. The design is optimized for typical modern desktop and mobile browsers, but should be tested on your actual devices. If animation is slow on older phones, consider reducing the DPR or shadows in `src/World.jsx`.

## License

Personal portfolio source shared for Lakshya's own use.
