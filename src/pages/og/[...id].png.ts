import { type CollectionEntry, getCollection } from "astro:content";
import { Resvg } from "@resvg/resvg-js";
import type { APIRoute } from "astro";

// Детерминированный генератор случайных чисел по строке (slug)
function createSeededRandom(seedStr: string) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash << 5) - hash + seedStr.charCodeAt(i);
    hash |= 0;
  }
  return () => {
    hash = (hash * 1664525 + 1013904223) % 4294967296;
    return Math.abs(hash) / 4294967296;
  };
}

// Спокойные журнальные палитры для светлого фона (в духе Swiss Design)
const PALETTES = [
  ["#18181B", "#EA580C", "#D4D4D8"], // Graphite + Terracotta (ideal for Solarized/Retro)
  ["#18181B", "#0D9488", "#CBD5E1"], // Graphite + Sage/Tyl
  ["#1E293B", "#4F46E5", "#E2E8F0"], // Dark blue + Indigo
  ["#18181B", "#65A30D", "#D4D4D8"], // Graphite + Olive (Gruvbox reference)
];

export async function getStaticPaths() {
  const posts = await getCollection("blog");
  return posts.map((post) => ({
    params: { id: post.id },
    props: { post },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: CollectionEntry<"blog"> };
  const rand = createSeededRandom(post.id);

  // Choosing a palette for a specific post
  const palette = PALETTES[Math.floor(rand() * PALETTES.length)];
  const [ink, accent, muted] = palette;

  // Modular grid options (1200 x 750 - 16:10 aspect ratio, looks great in cards and OG)
  const width = 1200;
  const height = 750;
  const padding = 60;
  const cols = 4;
  const rows = 2;
  const gap = 24;

  const cellW = (width - padding * 2 - gap * (cols - 1)) / cols;
  const cellH = (height - padding * 2 - gap * (rows - 1)) / rows;

  let shapesSvg = "";

  // Generating a unique shape for each grid cell
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = padding + c * (cellW + gap);
      const y = padding + r * (cellH + gap);
      const cx = x + cellW / 2;
      const cy = y + cellH / 2;
      const radius = Math.min(cellW, cellH) / 2;

      // Select the color of the cell (accent appears in about 25% of cases)
      const colorRoll = rand();
      const fill = colorRoll < 0.25 ? accent : colorRoll < 0.65 ? ink : muted;
      const shapeType = Math.floor(rand() * 5);

      switch (shapeType) {
        case 0: // Full circle
          shapesSvg += `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${fill}" />`;
          break;
        case 1: // Concentric rings (technical style)
          shapesSvg += `
            <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${fill}" stroke-width="16" />
            <circle cx="${cx}" cy="${cy}" r="${radius * 0.45}" fill="${fill}" />
          `;
          break;
        case 2: // Rounded rectangle (capsule)
          shapesSvg += `<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="${radius}" fill="${fill}" />`;
          break;
        case 3: {
          //Half a circle (arch) rotated 0, 90, 180 or 270 degrees
          const angle = Math.floor(rand() * 4) * 90;
          shapesSvg += `
            <g transform="rotate(${angle} ${cx} ${cy})">
              <path d="M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy} Z" fill="${fill}" />
            </g>
          `;
          break;
        }
        case 4: {
          // Modular matrix of 4 points inside a cell
          const dotR = radius * 0.28;
          const offset = radius * 0.48;
          shapesSvg += `
            <circle cx="${cx - offset}" cy="${cy - offset}" r="${dotR}" fill="${fill}" />
            <circle cx="${cx + offset}" cy="${cy - offset}" r="${dotR}" fill="${fill}" />
            <circle cx="${cx - offset}" cy="${cy + offset}" r="${dotR}" fill="${fill}" />
            <circle cx="${cx + offset}" cy="${cy + offset}" r="${dotR}" fill="none" stroke="${fill}" stroke-width="6" />
          `;
          break;
        }
      }
    }
  }

  // Assembling the final SVG with a thin guide grid on the background
  const svg = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <!-- light bg -->
      <rect width="${width}" height="${height}" fill="#F4F4F5" />

      <!-- Swiss Grid -->
      <line x1="${width / 2}" y1="0" x2="${width / 2}" y2="${height}" stroke="#E4E4E7" stroke-width="2" />
      <line x1="0" y1="${height / 2}" x2="${width}" y2="${height / 2}" stroke="#E4E4E7" stroke-width="2" />

      <!-- Generated figures -->
      ${shapesSvg}

      <rect x="1" y="1" width="${width - 2}" height="${height - 2}" fill="none" stroke="#E4E4E7" stroke-width="2" />
    </svg>`;

  const resvg = new Resvg(svg);
  const pngBuffer = resvg.render().asPng();

  return new Response(new Uint8Array(pngBuffer), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
};
