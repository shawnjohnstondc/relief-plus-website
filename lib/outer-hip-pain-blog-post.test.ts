import { describe, expect, it } from "vitest";
import { blogPosts } from "./blog-posts";
import { relatedReading } from "./article-connections";
import { johnstonReviewer } from "./article-review";
import { newYearDeductibleAnswer, outerHipPainAnswers, outerHipPainPost } from "./outer-hip-pain-blog-post";
import { answerGroups } from "./site-answers/library";
import { searchSite, type AnswerIndex } from "./site-answers/search";

describe("December 28 outer hip guide and patient questions", () => {
  it("keeps existing featured article and adds one reviewed hip guide with reciprocal links", () => {
    const post = blogPosts.find(post => post.path === outerHipPainPost.path);
    expect(blogPosts.filter(post => post.path === outerHipPainPost.path)).toHaveLength(1);
    expect(blogPosts.slice(0, 5)).toContain(post);
    expect(post?.reviewedBy).toEqual(johnstonReviewer);
    expect(post?.lastReviewed).toBe("2026-12-28T08:29:37.338744-06:00");
    expect(relatedReading("/hip-bursitis-lafayette").map(item => item.href)).toContain(outerHipPainPost.path);
    expect(relatedReading("/blog/why-your-hip-hurts-when-you-walk-lafayette-la-guide").map(item => item.href)).toContain(outerHipPainPost.path);
    expect(post?.related.map(item => item.href)).toContain("/hip-bursitis-lafayette");
    expect(post?.sources).toHaveLength(5);
  });

  it("retrieves the three specific answers from the patient-question library", () => {
    const index: AnswerIndex = { version: 1, pageCount: 1, chunks: answerGroups.flatMap(group => group.items.map((item, i) => ({
      path: `/faq-lafayette/patient-questions#${group.id}-${i + 1}`,
      title: "Relief Plus patient answers", heading: item.question, section: group.title,
      text: item.answer, questions: [item.question, ...item.aliases],
    }))) };
    for (const item of [newYearDeductibleAnswer, ...outerHipPainAnswers]) {
      expect(searchSite(index, item.question)[0]?.text).toBe(item.answer);
      for (const query of item.aliases) expect(searchSite(index, query)[0]?.text).toBe(item.answer);
    }
    expect(newYearDeductibleAnswer.answer).toContain("different reset date");
    expect(newYearDeductibleAnswer.answer).toContain("not a guarantee");
  });
});
