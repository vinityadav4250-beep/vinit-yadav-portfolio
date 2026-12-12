# Vinit Yadav — 3D Portfolio

.NET Full Stack Developer portfolio. React 18 + TypeScript, Vite, Tailwind CSS, Three.js
(@react-three/fiber, drei), GSAP ScrollTrigger, Lenis and Lucide icons.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview
npm run lint
```

## Edit content

Everything visible comes from `src/data/portfolio.ts`: profile, availability badge, links, stats,
skills, projects, experience and certifications. The resume is `public/resume/Vinit_Yadav_Resume.pdf`.
Project photos are in `public/projects/` (illustrative Unsplash images).

## Contact form

Without configuration the form opens the visitor's email app with a pre-filled draft and says so.
To send directly, copy `.env.example` to `.env.local` and fill in your EmailJS service, template and
public key (template variables: `from_name`, `reply_to`, `subject`, `message`). On Vercel add the same
three variables under Project Settings, then redeploy.

## Structure

```
src/
  components/layout    Navbar, Footer, Loader
  components/sections  Hero, About, Skills, Projects, Experience, Certifications, Contact
  components/three     Scene, HeroObject, FloatingObjects, EnvironmentSetup, poster, error boundary
  components/ui        Button, SectionHeading, SkillCard, ProjectCard, ProjectModal, ProjectPreview
  hooks/  lib/  data/  styles/
```

## 3D performance

- Three.js loads in a separate chunk after the page; a static poster shows until it is ready, and
  permanently if WebGL is unavailable.
- Pixel ratio is capped at 2 (1.5 on phones), phones get less geometry and no contact shadow.
- Rendering pauses when a canvas is off screen; reduced motion renders a still frame.
- No external models or HDR files: geometry is procedural and lighting uses drei Lightformers.

## Deploy

- Vercel: pushes to `main` deploy automatically (`vercel.json`).
- GitHub Pages: `npm run deploy`.

Note: if the folder is in OneDrive and Vite fails with `EPERM ... node_modules\.vite`, delete
`node_modules/.vite` and start again.

## Image credits

Unsplash License: photos `JKUTrJ4vK00`, `LOuffSFpWQI`, `ZRns2R5azu0`, `79hRh262lpY` (unsplash.com/photos/<id>).
