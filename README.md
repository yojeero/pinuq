![Pinuq Preview](./preview/astro-1.png)

# Blog `Pinuq`     

#### Look at the [Astro Themes Directory](https://portal.astro.build/themes/pinuq).

#### Deploy in one click on [Vercel](https://vercel.com/new/clone?repository-url=https://github.com/yojeero/pinuq) or [Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/yojeero/pinuq).

### Features 🧼

- Blog in Tech & Lifestyle
- 100% Lighthouse Performance
- MDX Support
- Built-in RSS Feed | Sitemap | LLM json
- PWA - installing to the devices like App
- Share button on posts
- Glossary - autogenerates from posts with category
- SEO Ready (`robots.txt` & centralized `site-config.ts`)
- Cloud & Vercel Hosting Ready
- Responsive Design
- Clean UI & simple architecture
- Lucide icons SVG integrated (@lucide/astro)
- Light / Dark theme
- Social SVG & PWA icons included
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

#### Glossary indexation
The terms themselves are taken from the static file src/data/glossary (RAW_GLOSSARY_TERMS). Add the term there - it will appear on the page during the next build/dev server.


