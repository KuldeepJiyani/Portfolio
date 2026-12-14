# Kuldeep Jiyani — Portfolio

React 18 + Vite, Three.js (WebGL hero of floating project cards), Framer Motion (reveals, magnetic CTA, tilt cards, custom cursor), Lenis smooth scroll.

## Run
npm install
npm run dev          # local dev at http://localhost:5173
npm run build        # production build in dist/ (deploy to Vercel / Netlify / GitHub Pages)
npm run build:single # one self-contained dist-single/index.html

## Edit content
Everything (projects, links, experience, services) lives in `src/data.js`.
Project images live in `public/work/<project-slug>.webp` (taken from the Notion gallery).
To swap an image, replace the file with the same name. If an image is missing, a generated cover (src/covers.js) is shown.

## Structure
src/Hero3D.jsx  — Three.js scene
src/App.jsx     — sections + motion
src/covers.js   — procedural cover art
src/styles.css  — design tokens and layout
