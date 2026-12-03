import { type CollectionEntry, getCollection } from "astro:content";
import { Resvg } from "@resvg/resvg-js";
import type { APIRoute } from "astro";

// Deterministic seeded random generator from string (slug)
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

// [accent1, accent2, soft, background] — light background, muted accents
const PALETTES = [
  ["#6f8f2a", "#d9b23a", "#dfe4d0", "#faf9f4"],
  ["#c9703a", "#8fa39b", "#e6e0d2", "#fbf8f2"],
  ["#5d87a8", "#c98a5d", "#dde3e8", "#f8fafb"],
  ["#c05b5b", "#9a8fbf", "#ece0dd", "#fdf8f6"],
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

  // Choose palette
  const palette = PALETTES[Math.floor(rand() * PALETTES.length)];
  const [primary, secondary, soft, bg] = palette;

  const width = 1200;
  const height = 750;

  let shapesSvg = "";

  // === Simple geometric composition ===

  // Large circle on the left
  const circleX = rand() * width * 0.25 + width * 0.15;
  const circleY = rand() * height * 0.3 + height * 0.3;
  const circleR = rand() * 120 + 180;
  const circleColor = rand() > 0.5 ? primary : secondary;
  shapesSvg += `<circle cx="${circleX}" cy="${circleY}" r="${circleR}" fill="${circleColor}" opacity="0.9" />`;

  // Small accent circle overlapping the large one
  const dotX = circleX + circleR * 0.7;
  const dotY = circleY - circleR * 0.6;
  const dotR = rand() * 20 + 18;
  shapesSvg += `<circle cx="${dotX}" cy="${dotY}" r="${dotR}" fill="${soft}" />`;

  // Thin lines in different directions
  const lineCount = Math.floor(rand() * 4) + 3;
  for (let i = 0; i < lineCount; i++) {
    const lx1 = rand() * width;
    const ly1 = rand() * height;
    const angle = Math.floor(rand() * 4) * 30 + 15; // 15°, 45°, 75°, 105°
    const sign = rand() > 0.5 ? 1 : -1;
    const length = rand() * 250 + 200;
    const rad = (angle * sign * Math.PI) / 180;
    const lx2 = lx1 + Math.cos(rad) * length;
    const ly2 = ly1 + Math.sin(rad) * length;
    const lineColor = rand() > 0.5 ? primary : secondary;
    shapesSvg += `<line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="${lineColor}" stroke-width="2" stroke-linecap="round" opacity="0.6" />`;
  }

  // Small triangle accent in a corner
  const triS = rand() * 60 + 50;
  const triX = rand() * width * 0.6 + width * 0.2;
  const triY = rand() > 0.5 ? height * 0.12 : height * 0.8;
  const triColor = rand() > 0.5 ? secondary : primary;
  shapesSvg += `<polygon points="${triX},${triY - triS} ${triX - triS * 0.866},${triY + triS * 0.5} ${triX + triS * 0.866},${triY + triS * 0.5}" fill="${triColor}" opacity="0.85" />`;

  // Thin bottom stripe
  shapesSvg += `<rect x="0" y="${height - 14}" width="${width}" height="14" fill="${primary}" opacity="0.75" />`;

  // === FINAL SVG ===
  const svg = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <!-- Background -->
    <rect width="${width}" height="${height}" fill="${bg}" />

    <!-- Bauhaus composition -->
    ${shapesSvg}

    <!-- Border frame -->
    <rect x="0" y="0" width="${width}" height="${height}" fill="none" stroke="${soft}" stroke-width="1" />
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
