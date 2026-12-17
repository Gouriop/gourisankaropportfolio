# Gourisankar OP — "The Maker's Workbench" Portfolio

Single-page interactive portfolio built with **Vite + React + TypeScript**, **Tailwind CSS**, **Three.js (`@react-three/fiber` & `@react-three/drei`)**, and **GSAP + ScrollTrigger**.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing Content (`src/data/content.ts`)

All copy, stats, projects, experience layers, leadership nodes, filament rack skills, recognitions, and contact details live in a single file:

- `src/data/content.ts`
  - Update `brand.resumeUrl` to `'/resume-gourisankar-op.pdf'` once you place your PDF in `public/`.
  - Update `contact`, `experience`, `leadership`, `skills`, and `recognition` directly in the exported `content` object.

## Adding Project Media & GitHub Links

In `src/data/content.ts`, inside `projects.items`, each project object has three optional slots:

```ts
imageUrl: '/media/flexible-link-arm.webp', // optional static photo/render
videoUrl: '/media/flexible-link-demo.mp4',  // optional demo video (takes priority over imageUrl)
githubUrl: 'https://github.com/Gouriop/your-repo',
```

1. Place your images or `.mp4` clips inside `public/media/`.
2. Set `imageUrl` or `videoUrl` to `'/media/<filename>'`. When left empty (`''`), the card renders its lazy-loaded interactive 3D CAD assembly preview with an exploded-view hover effect.

## Deploying to Vercel or Netlify

### Vercel
1. Push your branch to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Vite** · Build command: `npm run build` · Output directory: `dist`.

### Netlify
1. Push your branch to GitHub.
2. Create a new site from Git at [app.netlify.com](https://app.netlify.com).
3. Build command: `npm run build` · Publish directory: `dist`.
