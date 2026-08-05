# Shazib Dev — Portfolio

A 3D interactive developer portfolio built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber.

## Getting started

1. Install [Node.js](https://nodejs.org/) (v18 or newer) if you don't have it.
2. Open a terminal in this folder and install dependencies:

   ```bash
   npm install
   ```

3. Start the local dev server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Editing content

Almost everything on the site — your bio, skills, projects, services, testimonials, and contact info — lives in one file:

```
src/data/content.ts
```

Change the text there and the whole site updates. No need to touch component files for normal edits.

### Adding a profile photo

Drop your photo into the `public/` folder as `avatar.png` (already referenced in `content.ts`).

### Adding background music (optional)

The 3D gallery has a music toggle button, but no audio file ships by default (to keep the repo license-clean). To enable it:

1. Get a royalty-free ambient/lofi track (try [Pixabay Music](https://pixabay.com/music/) or [Uppbeat](https://uppbeat.io/)).
2. Save it as `public/ambient.mp3`.
3. That's it — the toggle button will start playing it automatically.

If no file exists, the toggle button simply does nothing (no errors).

### 3D assets used

- **`public/hdri/studio.hdr`** — downsized from a Poly Haven "Studio Small 03" HDRI (CC0, free to use commercially, no attribution required).
- **`public/models/mechanical_spider.glb`** — the mechanical spider model you provided, compressed with Draco (39.6MB → 1.4MB). ⚠️ This file's filename shows it was exported from Sketchfab — **double-check that model's original license page on Sketchfab** before using this site commercially, since Sketchfab models range from CC0 to "personal use only" to paid-license-required. If you don't have confirmed commercial rights to it, swap it out or remove the `<MechanicalSpider />` component in `src/components/3d/GalleryScene.tsx`.
- The uploaded model had no rigged animation clips, so its movement in the scene is a simple procedural idle sway — not a walk cycle.

### Adding testimonials

Edit the `testimonials` array in `src/data/content.ts` — replace the placeholder quote, name, and role with your real ones once you get them from clients.

### Adding blog posts

For now, `src/components/sections/Blog.tsx` has two placeholder post cards. Once you're ready to publish real posts, this can be upgraded to read Markdown files — ask me when you get there and I'll wire it up.

## Deploying to Vercel

1. Push this project to a GitHub repo.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and import the repo.
3. Vercel auto-detects Next.js — just click **Deploy**.
4. Your site goes live at `your-project.vercel.app` (you can add a custom domain later in Vercel's settings).

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animation
- **React Three Fiber** + **Three.js** + **drei** for the 3D hero scene
- **lucide-react** for icons

## Project structure

```
src/
  app/            → pages, layout, global styles
  components/      → UI components
    3d/            → the 3D hero scene
    sections/       → each page section (Hero, About, Skills, Projects, etc.)
  data/
    content.ts      → ALL your editable content lives here
  lib/
    utils.ts        → small helper functions
```
