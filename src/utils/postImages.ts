import type { ImageMetadata } from "astro";

const postImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/content/blog/*/*.{webp,png,jpg,jpeg}",
  { eager: true },
);

const imagesBySlug = new Map<string, ImageMetadata[]>();

const sortedEntries = Object.entries(postImages).sort(([a], [b]) =>
  a.localeCompare(b, undefined, { numeric: true }),
);

for (const [path, mod] of sortedEntries) {
  const match = path.match(/\/src\/content\/blog\/([^/]+)\//);
  if (!match) continue;

  const slug = match[1];
  const list = imagesBySlug.get(slug) ?? [];
  list.push(mod.default);
  imagesBySlug.set(slug, list);
}

export function getPostImage(slug: string): ImageMetadata | undefined {
  return imagesBySlug.get(slug)?.[0];
}

export function getAllPostImages(slug: string): ImageMetadata[] {
  return imagesBySlug.get(slug) ?? [];
}
