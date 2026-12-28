import { describe, expect, it } from "vitest";
import { blogPosts, blogPostsBySlug } from "./blog-posts";
import { relatedReading } from "./article-connections";
import { johnstonReviewer } from "./article-review";
import { dryNeedlingPage } from "./treatment-pages";

const slug = "what-40000-dry-needling-visits-taught-me";
const post = blogPostsBySlug.get(slug)!;

describe("Dr. Johnston’s dry needling article", () => {
  it("features one signed article and links it from dry needling care", () => {
    expect(blogPosts[0]).toBe(post);
    expect(blogPosts.filter(item => item.path === post.path)).toHaveLength(1);
    expect(post.author).toEqual(johnstonReviewer);
    expect(post.reviewedBy).toEqual(johnstonReviewer);
    expect(relatedReading(dryNeedlingPage.path)[0].href).toBe(post.path);
  });

  it("distinguishes clinical experience from the linked research", () => {
    const observations = post.sections.find(section => section.clinicalPerspective);
    expect(observations?.heading).toMatch(/in my practice/);
    expect(post.sections.some(section => section.heading === "What the research says" && !section.clinicalPerspective)).toBe(true);
    const links = post.sections.flatMap(section => section.paragraphs.flatMap(p =>
      typeof p === "string" ? [] : p.flatMap(part => typeof part === "string" ? [] : [part.href])
    ));
    expect(links).toContain("/dry-needling-lafayette#visit-pricing");
    expect(links.filter(href => href.startsWith("https://")).sort()).toEqual(post.sources.map(source => source.href).sort());
    expect(post.sources).toHaveLength(11);
  });
});
