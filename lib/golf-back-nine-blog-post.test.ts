import { describe, expect, it } from "vitest";
import { blogPostsBySlug, blogPosts } from "./blog-posts";
import { johnstonReviewer } from "./article-review";
import { relatedReading } from "./article-connections";

const post = blogPostsBySlug.get("lower-back-pain-back-nine-golf")!;

describe("Thomas Wartelle approved golf article", () => {
  it("publishes the approved title, social handles, and dated clinical review", () => {
    expect(blogPosts.filter(item => item.path === post.path)).toHaveLength(1);
    expect(blogPosts.slice(0, 5)).toContain(post);
    expect(post.title).toContain("Thomas T. Wartelle, WGTF & PGA Pro");
    expect(post.author?.href).toBe(johnstonReviewer.href);
    expect(post.lastReviewed).toBe("2026-12-30T18:45:27.271725-06:00");
    const copy = JSON.stringify(post.sections);
    expect(copy).toContain("@ttwgolf");
    expect(copy).toContain("@Thomas T Wartelle");
    expect(copy).toContain("TTW Golf Lab");
    expect(copy).toContain("Simply staying in motion between shots late in the round often helps finish the round.");
    expect(copy).toContain("no conclusive link between poor technique and back pain");
  });

  it("links to the clinical evidence and nearby sports care", () => {
    expect(post.sources.some(source => source.href.includes("38446499"))).toBe(true);
    expect(relatedReading("/sports-injuries-lafayette").map(item => item.href)).toContain(post.path);
    expect(relatedReading("/blog/back-pain-better-with-movement").map(item => item.href)).toContain(post.path);
    expect(post.related.map(item => item.href)).toContain("/back-pain-lafayette");
  });
});
