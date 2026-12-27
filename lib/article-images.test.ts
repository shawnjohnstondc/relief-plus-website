import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { articleImage } from "./article-images";
import { clinicalReviewTime, johnstonReviewer } from "./article-review";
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
      if (post.lastReviewed) expect(post.reviewedBy, post.path).toBeDefined();
      expect(page.lastReviewed).toBe(post.lastReviewed && clinicalReviewTime(post.lastReviewed).date);
      if (post.reviewedBy) expect(page.reviewedBy).toMatchObject({ url: absoluteUrl(post.reviewedBy.href) });
      else expect(page.reviewedBy).toBeUndefined();
    }
  });

  it("does not infer clinical review from authorship, contributions or a date alone", () => {
    const person = { name: "Test clinician", href: "/clinician" } as const;
    for (const fields of [{}, { lastReviewed: "2026-09-03" }]) {
      const data = createBlogPostingStructuredData({
        path: "/blog/example", title: "Example", headline: "Example", description: "Test article",
        author: person, contributor: { ...person, role: "Contributor" }, datePublished: "2026-09-03", ...fields,
      });
      expect(JSON.stringify(data)).not.toMatch(/reviewedBy|lastReviewed/);
    }
  });

  it("credits a confirmed reviewer independently of a date or individual authorship", () => {
    const schema = createBlogPostingStructuredData({
      path: "/blog/example", title: "Example", headline: "Example", description: "Test article",
      datePublished: "2026-09-03", dateModified: "2026-09-07", reviewedBy: johnstonReviewer,
    });
    const [article, page] = schema["@graph"] as Record<string, unknown>[];
    expect(article.author).toMatchObject({ "@type": "Organization", name: "Relief Plus Editorial" });
    expect(page.reviewedBy).toMatchObject({
      "@id": absoluteUrl("/dr-shawn-johnston-dc#person"),
      "@type": "Person", name: "Shawn D. Johnston", honorificSuffix: "D.C.",
    });
    expect(page).not.toHaveProperty("lastReviewed");
  });

  it.each([
    ["2026-12-26T05:41:08Z", "2026-12-25", "11:41 PM CST"],
    ["2026-07-08T05:15:00Z", "2026-07-08", "12:15 AM CDT"],
    ["2026-09-03", "2026-09-03", undefined],
  ] as const)("uses Lafayette time for %s without substituting a release date", (lastReviewed, date, clock) => {
    const schema = createBlogPostingStructuredData({
      path: "/blog/example", title: "Example", headline: "Example", description: "Test article",
      datePublished: "2026-07-01", lastReviewed, reviewedBy: johnstonReviewer,
    });
    const [article, page] = schema["@graph"] as Record<string, unknown>[];
    expect(page.lastReviewed).toBe(date);
    expect(article.datePublished).toBe("2026-07-01");
    expect(clinicalReviewTime(lastReviewed).clock).toBe(clock);
  });

  it("rejects an ambiguous approval time", () => {
    expect(() => clinicalReviewTime("2026-09-03T11:15:00")).toThrow(/time zone/);
  });
});
