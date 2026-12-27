import { johnstonReviewer } from "./article-review";
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { blogPosts } from './blog-posts';
import { chiropracticPage, physicalTherapyPage } from './pillar-pages';
import { backPainPage } from './condition-pages';
import { answerGroups } from './site-answers/library';
import { chiropracticReferralGuidance, physicalTherapyReferralGuidance, patientPhysicalTherapyReferralGuidance } from './referral-guidance';

describe('approved November 9 article and booking guidance', () => {
  it('registers one complete sourced article with the approved warning signs', () => {
    const posts = blogPosts.filter(p => p.slug === 'leg-pain-walking-spinal-stenosis');
    expect(posts).toHaveLength(1);
    const post = posts[0];
    expect(post.sections).toHaveLength(7);
    expect(post.sources).toHaveLength(6);
    expect(post.reviewedBy).toEqual(johnstonReviewer);
    expect(post.lastReviewed).toBeUndefined();
    const text = JSON.stringify(post.sections);
    for (const phrase of ['inability to empty your bladder', 'New loss of bladder or bowel control', 'circulation problem', 'acute loss of blood flow', 'not a promise to reverse narrowing']) expect(text.toLowerCase()).toContain(phrase.toLowerCase());
    expect(post.description).toContain('when circulation needs a check');
    expect(post.datePublished).toBe('2026-11-09T13:20:00-06:00');
    expect(post.dateModified).toMatch(/^2026-12-21/);
  });
  it('links from relevant PT and back pain pages', () => {
    const href = '/blog/leg-pain-walking-spinal-stenosis';
    expect(physicalTherapyPage.relatedServices.some(l => l.href === href)).toBe(true);
    expect(JSON.stringify(backPainPage)).toContain(href);
  });
  it('keeps service, FAQ, contact and answer-library guidance aligned', () => {
    expect(chiropracticPage.bookingGuidance).toBe(chiropracticReferralGuidance);
    expect(patientPhysicalTherapyReferralGuidance).toContain(physicalTherapyReferralGuidance);
    expect(physicalTherapyPage.bookingGuidance).toBe(patientPhysicalTherapyReferralGuidance);
    expect(chiropracticPage.faqs.some(f => f.answer === chiropracticReferralGuidance)).toBe(true);
    expect(physicalTherapyPage.faqs.some(f => f.answer === patientPhysicalTherapyReferralGuidance)).toBe(true);
    const answers = answerGroups.flatMap(g => g.items);
    expect(answers.some(a => a.answer === chiropracticReferralGuidance)).toBe(true);
    expect(answers.some(a => a.answer === patientPhysicalTherapyReferralGuidance)).toBe(true);
    for (const file of ['app/contact/page.tsx', 'app/faq-lafayette/page.tsx']) {
      const source = readFileSync(file, 'utf8');
      expect(source).toContain('chiropracticReferralGuidance');
      expect(source).toContain(file.includes('/contact/') ? 'physicalTherapyReferralGuidance' : 'patientPhysicalTherapyReferralGuidance');
      expect(source).not.toContain('No referral is needed to see Dr. Johnston or Dr. Reed');
    }
  });
});
