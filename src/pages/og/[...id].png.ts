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

// Bauhaus-inspired palettes (bold primary + earthy tones)
const PALETTES = [
  ["#E63946", "#457B9D", "#F1FAEE", "#1D3557", "#A8DADC"], // Classic Bauhaus Red/Blue
  ["#FF6B35", "#004E89", "#F7F7F2", "#1A1A2E", "#F0C808"], // Warm Orange/Navy
  ["#E63946", "#2B2D42", "#EDF2F4", "#8D99AE", "#FFD166"], // Red/Dark with Gold
  ["#264653", "#E76F51", "#F4A261", "#2A9D8F", "#E9C46A"], // Earthy Bauhaus
  ["#000000", "#E63946", "#F1FAEE", "#457B9D", "#FFBE0B"], // Black/Red/Yellow (Kandinsky)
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
  const [primary, secondary, bg, dark, highlight] = palette;

  const width = 1200;
  const height = 750;

  let shapesSvg = "";

  // === LAYER 1: Large background geometric shapes ===

  // Large circle (signature Bauhaus element)
  const bgCircleX = rand() * width * 0.4 + width * 0.1;
  const bgCircleY = rand() * height * 0.4 + height * 0.1;
  const bgCircleR = rand() * 150 + 180;
  const bgCircleColor = rand() > 0.5 ? primary : secondary;
  shapesSvg += `<circle cx="${bgCircleX}" cy="${bgCircleY}" r="${bgCircleR}" fill="${bgCircleColor}" opacity="0.9" />`;

  // Large rectangle (offset, overlapping)
  const bgRectX = rand() * width * 0.3 + width * 0.4;
  const bgRectY = rand() * height * 0.3 + height * 0.2;
  const bgRectW = rand() * 200 + 150;
  const bgRectH = rand() * 200 + 150;
  const bgRectRotation = (Math.floor(rand() * 4) * 15) - 22;
  const bgRectColor = rand() > 0.5 ? dark : highlight;
  shapesSvg += `<rect x="${bgRectX}" y="${bgRectY}" width="${bgRectW}" height="${bgRectH}" fill="${bgRectColor}" opacity="0.85" transform="rotate(${bgRectRotation} ${bgRectX + bgRectW / 2} ${bgRectY + bgRectH / 2})" />`;

  // === LAYER 2: Medium geometric forms ===

  // Triangle (Bauhaus staple)
  const triCx = rand() * width * 0.6 + width * 0.2;
  const triCy = rand() * height * 0.6 + height * 0.2;
  const triSize = rand() * 100 + 80;
  const triRotation = Math.floor(rand() * 360);
  const triColor = palette[Math.floor(rand() * palette.length)];
  shapesSvg += `<polygon points="${triCx},${triCy - triSize} ${triCx - triSize * 0.866},${triCy + triSize * 0.5} ${triCx + triSize * 0.866},${triCy + triSize * 0.5}" fill="${triColor}" opacity="0.9" transform="rotate(${triRotation} ${triCx} ${triCy})" />`;

  // Half-circle (arch form)
  const halfCx = rand() * width * 0.5 + width * 0.25;
  const halfCy = rand() * height * 0.5 + height * 0.25;
  const halfR = rand() * 80 + 60;
  const halfRotation = Math.floor(rand() * 4) * 90;
  const halfColor = palette[Math.floor(rand() * palette.length)];
  shapesSvg += `<g transform="rotate(${halfRotation} ${halfCx} ${halfCy})">
    <path d="M ${halfCx - halfR} ${halfCy} A ${halfR} ${halfR} 0 0 1 ${halfCx + halfR} ${halfCy} Z" fill="${halfColor}" opacity="0.85" />
  </g>`;

  // === LAYER 3: Concentric circles (Kandinsky-inspired) ===
  const concCx = rand() * width * 0.5 + width * 0.25;
  const concCy = rand() * height * 0.5 + height * 0.25;
  const concR1 = rand() * 60 + 50;
  const concColor1 = palette[Math.floor(rand() * palette.length)];
  const concColor2 = palette[Math.floor(rand() * palette.length)];
  const concColor3 = palette[Math.floor(rand() * palette.length)];
  shapesSvg += `
    <circle cx="${concCx}" cy="${concCy}" r="${concR1}" fill="none" stroke="${concColor1}" stroke-width="8" />
    <circle cx="${concCx}" cy="${concCy}" r="${concR1 * 0.6}" fill="none" stroke="${concColor2}" stroke-width="6" />
    <circle cx="${concCx}" cy="${concCy}" r="${concR1 * 0.25}" fill="${concColor3}" />
  `;

  // === LAYER 4: Diagonal lines (constructivist grid) ===
  const lineCount = Math.floor(rand() * 3) + 2;
  for (let i = 0; i < lineCount; i++) {
    const lx1 = rand() * width;
    const ly1 = rand() * height;
    const angle = (rand() * 60 + 15) * (rand() > 0.5 ? 1 : -1);
    const length = rand() * 300 + 200;
    const rad = (angle * Math.PI) / 180;
    const lx2 = lx1 + Math.cos(rad) * length;
    const ly2 = ly1 + Math.sin(rad) * length;
    const lineColor = rand() > 0.5 ? dark : primary;
    const lineW = rand() * 4 + 3;
    shapesSvg += `<line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="${lineColor}" stroke-width="${lineW}" stroke-linecap="round" />`;
  }

  // === LAYER 5: Small accent shapes (dots, small squares) ===
  const dotCount = Math.floor(rand() * 5) + 3;
  for (let i = 0; i < dotCount; i++) {
    const dx = rand() * width;
    const dy = rand() * height;
    const dType = Math.floor(rand() * 3);
    const dColor = palette[Math.floor(rand() * palette.length)];
    const dSize = rand() * 15 + 8;

    switch (dType) {
      case 0: // Small filled circle
        shapesSvg += `<circle cx="${dx}" cy="${dy}" r="${dSize}" fill="${dColor}" />`;
        break;
      case 1: // Small square
        shapesSvg += `<rect x="${dx - dSize}" y="${dy - dSize}" width="${dSize * 2}" height="${dSize * 2}" fill="${dColor}" />`;
        break;
      case 2: // Small ring
        shapesSvg += `<circle cx="${dx}" cy="${dy}" r="${dSize}" fill="none" stroke="${dColor}" stroke-width="3" />`;
        break;
    }
  }

  // === LAYER 6: Bold stripe (horizontal or vertical accent bar) ===
  if (rand() > 0.3) {
    const isHorizontal = rand() > 0.5;
    if (isHorizontal) {
      const stripeY = rand() * height * 0.6 + height * 0.2;
      const stripeH = rand() * 20 + 12;
      const stripeColor = rand() > 0.5 ? primary : dark;
      shapesSvg += `<rect x="0" y="${stripeY}" width="${width}" height="${stripeH}" fill="${stripeColor}" opacity="0.7" />`;
    } else {
      const stripeX = rand() * width * 0.6 + width * 0.2;
      const stripeW = rand() * 20 + 12;
      const stripeColor = rand() > 0.5 ? secondary : dark;
      shapesSvg += `<rect x="${stripeX}" y="0" width="${stripeW}" height="${height}" fill="${stripeColor}" opacity="0.7" />`;
    }
  }

  // === LAYER 7: Quarter-circle arcs (decorative corners) ===
  const arcCorner = Math.floor(rand() * 4); // 0=TL, 1=TR, 2=BL, 3=BR
  const arcR = rand() * 100 + 120;
  const arcColor = palette[Math.floor(rand() * palette.length)];
  let arcPath = "";
  switch (arcCorner) {
    case 0: // Top-left
      arcPath = `M 0 ${arcR} A ${arcR} ${arcR} 0 0 1 ${arcR} 0 L 0 0 Z`;
      break;
    case 1: // Top-right
      arcPath = `M ${width - arcR} 0 A ${arcR} ${arcR} 0 0 1 ${width} ${arcR} L ${width} 0 Z`;
      break;
    case 2: // Bottom-left
      arcPath = `M 0 ${height - arcR} A ${arcR} ${arcR} 0 0 0 ${arcR} ${height} L 0 ${height} Z`;
      break;
    case 3: // Bottom-right
      arcPath = `M ${width} ${height - arcR} A ${arcR} ${arcR} 0 0 0 ${width - arcR} ${height} L ${width} ${height} Z`;
      break;
  }
  shapesSvg += `<path d="${arcPath}" fill="${arcColor}" opacity="0.8" />`;

  // === LAYER 8: Grid overlay (subtle Bauhaus grid reference) ===
  const gridOpacity = "0.08";
  shapesSvg += `
    <line x1="${width / 3}" y1="0" x2="${width / 3}" y2="${height}" stroke="${dark}" stroke-width="1" opacity="${gridOpacity}" />
    <line x1="${(width * 2) / 3}" y1="0" x2="${(width * 2) / 3}" y2="${height}" stroke="${dark}" stroke-width="1" opacity="${gridOpacity}" />
    <line x1="0" y1="${height / 3}" x2="${width}" y2="${height / 3}" stroke="${dark}" stroke-width="1" opacity="${gridOpacity}" />
    <line x1="0" y1="${(height * 2) / 3}" x2="${width}" y2="${(height * 2) / 3}" stroke="${dark}" stroke-width="1" opacity="${gridOpacity}" />
  `;

  // === FINAL SVG ===
  const svg = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <!-- Background -->
    <rect width="${width}" height="${height}" fill="${bg}" />

    <!-- Bauhaus composition -->
    ${shapesSvg}

    <!-- Border frame -->
    <rect x="0" y="0" width="${width}" height="${height}" fill="none" stroke="${dark}" stroke-width="4" />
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
