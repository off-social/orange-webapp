import type {
  BlogPost,
  BlogPostListItem,
  PostSection,
} from "@/data/blog.types";

import { sanityClient } from "./client";

const postListFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  "updatedAt": _updatedAt,
  "section": coalesce(section, "insights"),
  category,
  featured,
  readTime,
  coverImage,
  author
`;

function sectionFilter(section: PostSection): string {
  return `coalesce(section, "insights") == "${section}"`;
}

export async function getPostsBySection(
  section: PostSection,
): Promise<BlogPostListItem[]> {
  return sanityClient.fetch<BlogPostListItem[]>(
    `*[_type == "post" && defined(slug.current) && ${sectionFilter(section)}] | order(publishedAt desc) {
      ${postListFields}
    }`,
  );
}

export async function getPosts(): Promise<BlogPostListItem[]> {
  return getPostsBySection("insights");
}

export async function getFeaturedPostBySection(
  section: PostSection,
): Promise<BlogPostListItem | null> {
  return sanityClient.fetch<BlogPostListItem | null>(
    `*[_type == "post" && featured == true && defined(slug.current) && ${sectionFilter(section)}] | order(publishedAt desc)[0] {
      ${postListFields}
    }`,
  );
}

export async function getFeaturedPost(): Promise<BlogPostListItem | null> {
  return getFeaturedPostBySection("insights");
}

/** Route params arrive URL-encoded ("&" as "%26"); Sanity stores the raw slug. */
function decodeSlug(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

export async function getPostBySlug(
  slug: string,
  section?: PostSection,
): Promise<BlogPost | null> {
  const sectionClause = section ? ` && ${sectionFilter(section)}` : "";

  return sanityClient.fetch<BlogPost | null>(
    `*[_type == "post" && slug.current == $slug${sectionClause}][0] {
      ${postListFields},
      metaTitle,
      metaDescription,
      body
    }`,
    { slug: decodeSlug(slug) },
  );
}

export async function getPostSlugsBySection(
  section: PostSection,
): Promise<string[]> {
  return sanityClient.fetch<string[]>(
    `*[_type == "post" && defined(slug.current) && ${sectionFilter(section)}].slug.current`,
  );
}

export async function getPostSlugs(): Promise<string[]> {
  const [insightsSlugs, successStorySlugs] = await Promise.all([
    getPostSlugsBySection("insights"),
    getPostSlugsBySection("success-stories"),
  ]);

  return [...new Set([...insightsSlugs, ...successStorySlugs])];
}

export type PostSitemapEntry = {
  slug: string;
  updatedAt: string;
};

export async function getPostSitemapEntries(
  sections: PostSection[],
): Promise<PostSitemapEntry[]> {
  return sanityClient.fetch<PostSitemapEntry[]>(
    `*[_type == "post" && defined(slug.current) && coalesce(section, "insights") in $sections] | order(publishedAt desc) {
      "slug": slug.current,
      "updatedAt": _updatedAt
    }`,
    { sections },
  );
}
