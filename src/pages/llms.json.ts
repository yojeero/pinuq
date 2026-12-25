import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import siteConfig from "@/data/site-config.ts";
import { sortItemsByDateDesc } from "@/utils/data-utils.ts";

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection("blog")).sort(sortItemsByDateDesc);
  const siteUrl = String(site).replace(/\/$/, "");

  const data = {
    name: siteConfig.title,
    description: siteConfig.description,
    url: siteUrl,
    llmsTxt: `${siteUrl}/llms.txt`,
    sitemap: `${siteUrl}/sitemap-index.xml`,
    feed: `${siteUrl}/rss.xml`,
    pages: [
      { title: "Home", url: `${siteUrl}/` },
      { title: "Blog", url: `${siteUrl}/blog/all/` },
      { title: "Tags", url: `${siteUrl}/tags/` },
      { title: "Glossary", url: `${siteUrl}/glossary/` },
    ],
    posts: posts.map((post) => ({
      title: post.data.title,
      excerpt: post.data.excerpt,
      url: `${siteUrl}/blog/${post.id}/`,
      publishedAt: post.data.publishDate,
      updatedAt: post.data.updatedDate ?? undefined,
      tags: post.data.tags,
    })),
  };

  return new Response(JSON.stringify(data, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
