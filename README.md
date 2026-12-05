![Pinuq Preview](./preview/d1.webp)

[![Pinuq](https://shields.io)](https://vercel.app)
[![License: MIT](https://shields.io)](./LICENSE)
[![Astro](https://shields.io)](https://astro.build)
[![Tailwind CSS](https://shields.io)](https://tailwindcss.com)
[![TypeScript](https://shields.io)](https://typescriptlang.org)

### Deploy in one click

[![Deploy with Vercel](https://vercel.com)](https://vercel.com)
[![Deploy to Cloudflare](https://cloudflare.com)](https://cloudflare.com)

### Features 🧼

- Blog in Tech & Lifestyle
- 100% Lighthouse Performance
- MDX Support
- Built-in RSS Feed & Sitemap
- SEO Ready (`robots.txt` & centralized `site-config.ts`)
- Cloud & Vercel Hosting Ready
- Responsive Design
- Clean UI
- Light / Dark theme
- MIT Licensed

#### Tech Stack

Astro | Bun | Vite | Biome | Tailwind CSS | TypeScript


## Commands

All commands are run from the root of the project:

| Command           | Action                                          |
| :---------------- | :---------------------------------------------- |
| `bun install`     | Installs dependencies                           |
| `bun run dev`     | Starts local dev server at `localhost:4321`     |
| `bun run build`   | Builds the production site to `./dist/`         |
| `bun run preview` | Previews the build locally                      |
| `bun run check`   | Lints + formats (Biome, applies safe fixes)     |
| `bun run ci`      | Non-mutating Biome check for CI                 |
| `bun astro sync`  | Clear Astro fonts cache after changing fonts    |

> [!IMPORTANT]
> **https://pinuq.vercel.app** — now using in the config files on production.   

When your project gets a different domain name (for example, new.vercel.app)    
or you connect your own domain, update all 4 locations;    
otherwise, the incorrect address will remain.   
> astro.config.mjs   
> public/robots.txt   
> site-config.ts   
> BaseLayout.astro.   

> [!NOTE]
> `bun run astro preferences disable devToolbar` — run in your terminal in the root for disable Astro applet.   


