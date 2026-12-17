![Pinuq Preview](./preview/d1.webp)

# Blog `Pinuq`     

### Deploy in one click 

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yojeero/pinuq)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/yojeero/pinuq)

### Features 🧼

- Blog in Tech & Lifestyle
- 100% Lighthouse Performance
- MDX Support
- Built-in RSS Feed & Sitemap
- Built-in LLM json
- PWA - installing to the devices (Android & ..) like App
- PWA icons
- Glossary - autogenerates from posts with category
- SEO Ready (`robots.txt` & centralized `site-config.ts`)
- Cloud & Vercel Hosting Ready
- Responsive Design
- Clean UI & simple architecture
- Lucide icons SVG integrated (@lucide/astro)
- Light / Dark theme
- Social SVG icons included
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

🏷️ When your project gets a different domain name (for example, new.vercel.app)    
or you connect your own domain, update all 4 locations;    
otherwise, the incorrect address will remain.   
> astro.config.mjs   
> public/robots.txt   
> site-config.ts   
> BaseLayout.astro.   

> [!NOTE]
> `bun run astro preferences disable devToolbar` — run in your terminal in the root for disable Astro applet.   


