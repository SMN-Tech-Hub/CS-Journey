import { posts } from "@/data/posts";
import type { BlogPost } from "@/types/blog";

export interface PostFilter {
  category?: string;
  tag?: string;
  query?: string;
  image?: string;
}

export function getAllPosts(): BlogPost[] {
  return [...posts];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.id === slug);
}

export function getPostPosition(slug: string): number {
  return posts.findIndex((post) => post.id === slug);
}

export function filterPosts(filter: PostFilter): BlogPost[] {
  const query = filter.query?.trim().toLowerCase() ?? "";
  return posts.filter((post) => {
    if (filter.category && filter.category !== "All" && post.category !== filter.category) return false;
    if (filter.tag && !post.tags.includes(filter.tag)) return false;
    if (!query) return true;
    const searchable = [
      post.title,
      post.subtitle,
      ...post.tags,
      ...post.content.flatMap((block) => "text" in block ? [block.text] : [])
    ].join(" ").toLowerCase();
    return searchable.includes(query);
  });
}

export function getAllTags(): string[] {
  return [...new Set(posts.flatMap((post) => post.tags))];
}
