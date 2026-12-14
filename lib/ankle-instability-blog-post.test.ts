import { describe, expect, it } from "vitest";
import { ankleInstabilityAnswers, ankleInstabilityBlogPost } from "./ankle-instability-blog-post";
import { blogPostsBySlug } from "./blog-posts";
import { answerGroups } from "./site-answers/library";
import { searchSite, type AnswerIndex } from "./site-answers/search";

describe("recurrent ankle sprain education", () => {
  it("registers the new article and cross-links it with the acute guide", () => {
    expect(blogPostsBySlug.get(ankleInstabilityBlogPost.slug)).toMatchObject({ path: ankleInstabilityBlogPost.path, title: ankleInstabilityBlogPost.title });
    const acute = blogPostsBySlug.get("ankle-sprain-when-to-get-checked");
    expect(acute?.related.some(link => link.href === ankleInstabilityBlogPost.path)).toBe(true);
    expect(ankleInstabilityBlogPost.related.some(link => link.href === acute?.path)).toBe(true);
    expect(JSON.stringify(ankleInstabilityBlogPost.sections)).toContain("needs emergency care");
  });

  it("uses the visible FAQ answers for Ask Anything ankle question variants", () => {
    const group = answerGroups.find(g => g.id === "ankle-instability");
    expect(group?.items).toBe(ankleInstabilityAnswers);
    const index: AnswerIndex = { version: 1, pageCount: 1, chunks: ankleInstabilityAnswers.map((q, n) => ({
      path: `/faq-lafayette/patient-questions#ankle-instability-${n + 1}`,
      title: "Relief Plus patient answers", heading: q.question, section: "An ankle that keeps giving way", text: q.answer,
      questions: [q.question, ...q.aliases],
    })) };
    for (const [q, n] of [["ankle keeps rolling", 0], ["weak ankle after sprain", 0], ["ankle gives out", 0], ["brace for sports after ankle sprain", 1], ["MRI for unstable ankle", 2]] as const) {
      expect(searchSite(index, q)[0]?.text).toBe(ankleInstabilityAnswers[n].answer);
    }
  });
});
