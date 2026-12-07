import { getCollection } from "astro:content";
import {
  GLOSSARY_CATEGORIES,
  type GlossaryCategory,
  type GlossaryPostRef,
  type IndexedGlossaryTerm,
  RAW_GLOSSARY_TERMS,
} from "@/data/glossary";

export interface GlossaryData {
  allTerms: IndexedGlossaryTerm[];
  categories: { name: GlossaryCategory; count: number }[];
  letters: { char: string; count: number }[];
  letterGroups: {
    letter: string;
    count: number;
    terms: IndexedGlossaryTerm[];
  }[];
  stats: {
    totalTerms: number;
    totalArticlesIndexed: number;
    totalDomains: number;
    totalCrossReferences: number;
  };
}

export const ALL_ALPHABET_LETTERS = [
  "#",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

export async function getGlossaryData(): Promise<GlossaryData> {
  const blogPosts = await getCollection("blog");
  const postMap = new Map<string, (typeof blogPosts)[0]>();

  for (const post of blogPosts) {
    postMap.set(post.id, post);
  }

  const uniqueArticles = new Set<string>();
  let totalCrossReferences = 0;

  const allTerms: IndexedGlossaryTerm[] = RAW_GLOSSARY_TERMS.map((raw) => {
    const posts: GlossaryPostRef[] = [];

    for (const postId of raw.postIds) {
      const foundPost = postMap.get(postId);
      if (foundPost) {
        uniqueArticles.add(postId);
        totalCrossReferences++;
        posts.push({
          id: postId,
          title: foundPost.data.title,
          url: `/blog/${postId}/`,
          date: foundPost.data.publishDate.toISOString(),
          excerpt: foundPost.data.excerpt,
        });
      }
    }

    return {
      id: raw.id,
      name: raw.name,
      letter: raw.letter,
      fullName: raw.fullName,
      category: raw.category,
      definition: raw.definition,
      aliases: raw.aliases,
      posts,
      mentionCount: posts.length,
    };
  }).sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: "base" }),
  );

  // Group by letter
  const letterMap = new Map<string, IndexedGlossaryTerm[]>();
  for (const letter of ALL_ALPHABET_LETTERS) {
    letterMap.set(letter, []);
  }

  for (const term of allTerms) {
    const l = term.letter.toUpperCase();
    const groupKey = ALL_ALPHABET_LETTERS.includes(l) ? l : "#";
    const group = letterMap.get(groupKey);
    if (group) {
      group.push(term);
    } else {
      letterMap.set(groupKey, [term]);
    }
  }

  const letterGroups = ALL_ALPHABET_LETTERS.map((char) => ({
    letter: char,
    count: letterMap.get(char)?.length ?? 0,
    terms: letterMap.get(char) ?? [],
  })).filter((group) => group.terms.length > 0);

  const letters = ALL_ALPHABET_LETTERS.map((char) => ({
    char,
    count: letterMap.get(char)?.length ?? 0,
  }));

  // Categories count
  const categoryCounts = new Map<GlossaryCategory, number>();
  for (const cat of GLOSSARY_CATEGORIES) {
    categoryCounts.set(cat, 0);
  }

  for (const term of allTerms) {
    const current = categoryCounts.get(term.category) ?? 0;
    categoryCounts.set(term.category, current + 1);
  }

  const categories = GLOSSARY_CATEGORIES.map((name) => ({
    name,
    count: categoryCounts.get(name) ?? 0,
  }));

  return {
    allTerms,
    categories,
    letters,
    letterGroups,
    stats: {
      totalTerms: allTerms.length,
      totalArticlesIndexed: uniqueArticles.size,
      totalDomains: categories.filter((c) => c.count > 0).length,
      totalCrossReferences,
    },
  };
}
