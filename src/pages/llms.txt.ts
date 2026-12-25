import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import siteConfig from "@/data/site-config.ts";
import { sortItemsByDateDesc } from "@/utils/data-utils.ts";

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection("blog")).sort(sortItemsByDateDesc);
  const siteUrl = String(site).replace(/\/$/, "");

  const lines = [
    `# ${siteConfig.title}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Pages",
    "",
    `- [Home](${siteUrl}/): Pinuq landing page`,
    `- [Blog](${siteUrl}/blog/all/): All blog posts`,
    `- [Tags](${siteUrl}/tags/): Posts by tag`,
    `- [Glossary](${siteUrl}/glossary/): Technical glossary with indexed terms and cross-references`,
    "",
    "## Blog posts",
    "",
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${siteUrl}/blog/${post.id}/): ${post.data.excerpt}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
