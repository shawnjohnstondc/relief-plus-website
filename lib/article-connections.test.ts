import { describe, expect, it } from "vitest";
import { relatedReading } from "./article-connections";
import { blogPosts } from "./blog-posts";
import { backPainPage, neckPainPage, herniatedDiscPage, sciaticaPage, pinchedNervePage } from "./condition-pages";
import { decompressionPage } from "./decompression-page";
import { phaseFiveConditionPages } from "./phase-five-condition-pages";
import { phaseSixConditionPages } from "./phase-six-condition-pages";
import { chiropracticPage, physicalTherapyPage, regenerativePage } from "./pillar-pages";
import { sportsInjuriesPage } from "./sports-injuries-page";
import { prpPage, ozonePage, triggerPointPage, laserPage, shockwavePage, dryNeedlingPage } from "./treatment-pages";

const carePages = [
  chiropracticPage, physicalTherapyPage, regenerativePage, decompressionPage,
  prpPage, ozonePage, triggerPointPage, laserPage, shockwavePage, dryNeedlingPage,
  backPainPage, neckPainPage, herniatedDiscPage, sciaticaPage, pinchedNervePage,
  ...phaseFiveConditionPages, ...phaseSixConditionPages, sportsInjuriesPage,
];
const allPages = [...carePages, ...blogPosts];
const carePaths = new Set<string>(carePages.map(page => page.path));
const postPaths = new Set<string>(blogPosts.map(page => page.path));

// Include links embedded in prose and existing related-care lists in the graph.
function existingLinks(data: unknown): string[] {
  if (typeof data !== "object" || !data) return [];
  if ("href" in data && typeof data.href === "string") return [data.href.split("#")[0]];
  return Object.values(data).flatMap(existingLinks);
}

const graph = new Map(allPages.map(page => [page.path, [
  ...existingLinks(page), ...relatedReading(page.path).map(link => link.href),
]]));

describe("related reading", () => {
  it("gives each guide an incoming link from care and from another guide, plus a route back to care", () => {
    const fromCare = new Set(carePages.flatMap(page => graph.get(page.path) ?? []));
    const fromArticles = new Set(blogPosts.flatMap(post => graph.get(post.path) ?? []));
    for (const { path } of blogPosts) {
      expect(fromCare, path).toContain(path);
      expect(fromArticles, path).toContain(path);
      expect(graph.get(path)?.some(href => carePaths.has(href)), path).toBe(true);
    }
  });

  it("adds at most three distinct destinations without repeating existing links", () => {
    for (const page of allPages) {
      const links = relatedReading(page.path);
      const seen = new Set([...existingLinks(page), page.path]);
      expect(links.length, page.path).toBeLessThanOrEqual(3);
      for (const { href, title, readTime } of links) {
        expect(seen, page.path).not.toContain(href);
        expect(readTime ? postPaths : carePaths, page.path).toContain(href);
        expect(title.trim()).not.toBe("");
        seen.add(href);
      }
    }
    expect(relatedReading("/privacy-policy")).toEqual([]);
  });

  it("connects specific procedures to articles about those procedures", () => {
    for (const [page, term] of [
      [prpPage, /PRP/], [triggerPointPage, /trigger-point injections/i], [ozonePage, /ozone injections/i],
    ] as const) {
      expect(relatedReading(page.path).some(link => term.test(link.title))).toBe(true);
    }
  });
});
