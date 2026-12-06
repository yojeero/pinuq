![Pinuq Preview](./preview/d1.webp)

[![Pinuq](https://img.shields.io/badge/Pinuq-7678ed)](https://github.com/yojeero/pinuq) [![MIT License](https://img.shields.io/badge/MIT%20License-FFFFFF)](#) [![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=fff)](#) [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-%2338B2AC.svg?logo=tailwind-css&logoColor=white)](#) [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff)](#)

### Deploy in one click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yojeero/pinuq&project-name=personal-blog)

[![Deploy to Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?logo=Cloudflare&logoColor=white)](#)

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


