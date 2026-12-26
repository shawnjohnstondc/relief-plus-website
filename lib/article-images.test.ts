import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { articleImage } from "./article-images";
import { blogPosts } from "./blog-posts";
import { absoluteUrl, createArticleMetadata, createBlogPostingStructuredData } from "./seo";

describe("article illustrations and credits", () => {
  it("uses a distinct local cover for each article, including search and social previews", () => {
    const sources = new Set<string>();
    for (const post of blogPosts) {
      const image = articleImage(post.path);
      expect(image?.alt, post.path).toBeTruthy();
      if (!image) throw new Error(post.path);
      expect(sources.has(image.src)).toBe(false);
      sources.add(image.src);
      const file = readFileSync("public" + image.src);
      expect(file.toString("ascii", 8, 12)).toBe("WEBP");
      const url = absoluteUrl(image.src);
      const metadata = createArticleMetadata(post);
      for (const meta of [metadata.openGraph, metadata.twitter]) {
        expect(meta?.images).toMatchObject([{ url, alt: image.alt, width: image.width, height: image.height }]);
      }
      const schema = createBlogPostingStructuredData({ ...post, headline: post.title });
      const [article, page] = schema["@graph"] as Record<string, unknown>[];
      const id = absoluteUrl(post.path) + "#cover";
      expect(article.image).toMatchObject({ "@id": id, url, width: image.width, height: image.height });
      expect(page.primaryImageOfPage).toEqual({ "@id": id });
      expect(article.dateModified).toBe(post.dateModified);
      expect(article.author).toMatchObject({ url: absoluteUrl(post.author?.href ?? "/clinical-standards-editorial-review") });
      expect(article.reviewedBy).toBeUndefined();
      expect(Boolean(post.reviewedBy), post.path).toBe(Boolean(post.lastReviewed));
      expect(page.lastReviewed).toBe(post.lastReviewed?.slice(0, 10));
      if (post.reviewedBy) expect(page.reviewedBy).toMatchObject({ url: absoluteUrl(post.reviewedBy.href) });
      else expect(page.reviewedBy).toBeUndefined();
    }
  });

  it("does not infer clinical review from authorship, contributions or partial review details", () => {
    const person = { name: "Test clinician", href: "/clinician" } as const;
    for (const fields of [{}, { reviewedBy: person }, { lastReviewed: "2026-09-03" }]) {
      const data = createBlogPostingStructuredData({
        path: "/blog/example", title: "Example", headline: "Example", description: "Test article",
        author: person, contributor: { ...person, role: "Contributor" }, datePublished: "2026-09-03", ...fields,
      });
      expect(JSON.stringify(data)).not.toMatch(/reviewedBy|lastReviewed/);
    }
  });
});
