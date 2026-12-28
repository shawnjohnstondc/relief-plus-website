import { describe, expect, it } from "vitest";
import { blogPosts } from "./blog-posts";
import { spinalStenosisBlogPost, walkingLegPainAnswers } from "./spinal-stenosis-blog-post";
import { answerGroups } from "./site-answers/library";
import { searchSite, type AnswerIndex } from "./site-answers/search";

describe("December walking-related leg pain guide", () => {
  it("features one refreshed guide without creating a competing URL", () => {
    const featured = blogPosts.slice(0, 5);
    expect(featured.map(post => post.path)).toContain(spinalStenosisBlogPost.path);
    expect(blogPosts.filter(p => p.path === spinalStenosisBlogPost.path)).toHaveLength(1);
    expect(blogPosts.some(p => p.slug === "leg-pain-when-walking-relieved-by-sitting")).toBe(false);
  });

  it("routes patient questions to visible answers, with no coverage promise", () => {
    const index: AnswerIndex = {
      version: 1, pageCount: 1,
      chunks: answerGroups.flatMap(g => g.items.map((q, i) => ({
        path: `/faq-lafayette/patient-questions#${g.id}-${i + 1}`,
        title: "Relief Plus patient answers", heading: q.question, section: g.title,
        text: q.answer, questions: [q.question, ...q.aliases],
      }))),
    };
    for (const [query, i] of [["shopping cart sign", 0], ["MRI for legs that hurt on walks", 1], ["why do my legs hurt when i walk but feel better when i sit", 0]] as const) {
      expect(searchSite(index, query)[0]?.text).toBe(walkingLegPainAnswers[i].answer);
    }
    const referral = searchSite(index, "Do I need a referral for Medicare PT?")[0]?.text;
    expect(referral).toContain("At Relief Plus");
    expect(referral).toContain("ongoing physical therapy with Medicare");
    expect(referral).toContain("does not guarantee coverage");
  });
});
