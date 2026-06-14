# yusyuan9224.github.io

My personal landing page — **[yusyuan9224.github.io](https://yusyuan9224.github.io/)**.

A living WebGL particle field (~80k GPU particles flowing through a hand-written
GLSL curl-noise field, parting around your cursor), **seeded by the real embedding
clusters of my open-source work** — so the cloud is literally a portrait of the
projects. Built with the same engine as
[Murmuration](https://github.com/yusyuan9224/murmuration).

— **Justin Liu · 劉宇軒**, Full-Stack Developer · local-first AI · Taipei.

## Tech

Next.js 16 (static export) · React 19 · Three.js · React Three Fiber · GLSL
(simplex + curl noise) · Tailwind v4 · GitHub Pages.

## Run

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # static export → out/
```

The particle seed (`public/seed.json`) is the UMAP layout of my projects'
embedding clusters, from [Latentscape](https://github.com/yusyuan9224/latentscape).

MIT © yusyuan9224
