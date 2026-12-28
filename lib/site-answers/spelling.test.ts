import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { conditions, conditionLibraryPath, conditionQuestions } from './condition-library';
import { answerGroups, libraryPath } from './library';
import { searchSite, type AnswerIndex } from './search';
import { correctSearchSpelling } from './spelling';
import { needsEmergencyNotice } from './safety';

const fixture: AnswerIndex = {
  version: 1, pageCount: 2, chunks: [
    ...answerGroups.flatMap(group => group.items.map(entry => ({
      path: libraryPath, title: 'Patient Questions', heading: entry.question, section: group.title,
      text: entry.answer, questions: [entry.question, ...entry.aliases],
    }))),
    ...conditions.flatMap(condition => conditionQuestions(condition).map(item => ({
      path: conditionLibraryPath + '#' + item.id, title: 'Condition Library', heading: item.question,
      section: condition.title, text: item.answer, questions: [item.question, ...item.aliases],
    }))),
  ],
};
const indexPath = process.env.RELIEF_ANSWER_INDEX_PATH;
const index: AnswerIndex = indexPath ? JSON.parse(readFileSync(indexPath, 'utf8')) : fixture;

describe('local spelling suggestions', () => {
  it.each([
    ['Dobyiu do dry needling?', 'Do you do dry needling?'],
    ['Do you do dryneedling', 'Do you do dry needling'],
    ['Doyou do dryneedlng?', 'Do you do dry needling?'],
    ['Dry neelding', 'Dry needling'],
    ['dry needeling', 'dry needling'],
    ['discinjury', 'disc injury'],
    ['physicaltherapy for sciatcia', 'physical therapy for sciatica'],
    ['chiropracter', 'chiropractor'],
  ])('suggests a correction for %s', (typed, corrected) => {
    expect(correctSearchSpelling(typed)).toBe(corrected);
    expect(correctSearchSpelling(corrected)).toBe(corrected);
  });
  it.each([
    'infection after an injection', 'not needing PT', 'Is this an injury?', 'tendinitis',
    'I injured my back', 'Aetna insurance', 'scheduled appointment', 'no MRI',
    'Can dry needling cause infection?', 'the symptom changed',
  ])('preserves %s', text => expect(correctSearchSpelling(text)).toBe(text));

  it('keeps unknown conditions and unlisted insurance plans out of suggested answers', () => {
    expect(searchSite(index, 'Do you do dryneedling for glaucoma?')).toEqual([]);
    expect(searchSite(index, 'Do you take Aetna insurence?')).toEqual([]);
  });
  it.each(['chestpain after dryneedling', 'trouble breathign', 'shortnessofbreath'])(
    'recognizes an emergency after correcting %s', q => {
      expect(needsEmergencyNotice(correctSearchSpelling(q))).toBe(true);
    },
  );
});

describe('patient search phrasing', () => {
  it.each(['Do you do dryneedling', 'Dobyiu do dry needling?', 'Do you do dry neelding?', 'Dobyiu do dryneedling?'])(
    'answers the availability question %s', q => {
      expect(searchSite(index, q)[0]?.text).toMatch(/^Yes\. Relief Plus offers dry needling\./);
    },
  );
  it.each(['dryneedling', 'dry needling', 'What is dryneedling?'])('explains %s', q => {
    expect(searchSite(index, q)[0]?.heading).toBe('What is dry needling?');
  });
  it('keeps pricing and aftercare separate from general dry needling questions', () => {
    const price = searchSite(index, 'dryneedling cost')[0];
    expect(price?.heading).toBe('How much does dry needling cost at Relief Plus?');
    expect(price?.text).toContain('$145');
    expect(price?.text).toContain('$65');
    expect(price?.text).toContain('337-565-4200');
    expect(searchSite(index, 'dryneedling aftercare')[0]?.heading).toBe('What should I watch for after dry needling?');
  });
  it.each(['disc injury', 'Disc injuries', 'disk injury', 'disc injruy', 'disc injury symptoms', 'What is a disc injury?'])(
    'explains %s without presuming a location or brace question', q => {
      const result = searchSite(index, q)[0];
      expect(result?.heading).toBe('What is a disc injury?');
      expect(result?.text).toMatch(/^A disc injury/);
      expect(result?.text).toContain('neck or lower back');
      expect(result?.text).not.toMatch(/collar|brace|jaw|TMJ/i);
    },
  );
  it.each(['disc injury treatment', 'How do you treat a disc injury?', 'do you treat disc injuries?'])(
    'finds relevant care for %s', q => {
      expect(searchSite(index, q)[0]?.heading).toBe('How do you treat a disc injury?');
    },
  );
  it.each([
    ['neck disc injury', 'cervical-disc-lesion-definition'],
    ['disc injury in lower back', 'lumbar-disc-lesion-definition'],
    ['lumbar disk injury symptoms', 'lumbar-disc-lesion-symptoms'],
  ])('respects the location in %s', (q, anchor) => {
    expect(searchSite(index, q)[0]?.path).toBe(conditionLibraryPath + '#' + anchor);
  });
  it.each(['back injury', 'neck injury'])('does not assume a disc lesion for %s', q => {
    expect(searchSite(index, q)[0]?.path ?? '').not.toContain('disc-lesion');
  });
  it('keeps an explicit collar question and a herniation question distinct', () => {
    expect(searchSite(index, 'neck brace for bulging disc')[0]?.heading).toMatch(/wear a neck brace/);
    expect(searchSite(index, 'what is a herniated disk')[0]?.heading).toBe('What is a herniated disc?');
    expect(searchSite(index, 'how do you treat a herniated disc')[0]?.heading).toBe('How do you treat a herniated disc?');
  });
  it('does not use a weak yes/no answer when only a side note matches the topic', () => {
    const collarOnly = { ...fixture, chunks: [{path: '/faq-lafayette', title: 'FAQ',
      heading: 'Should I wear a collar for a cervical disc problem?', section: 'Support',
      text: 'Usually, no. Follow your clinical team’s instructions after an injury.'}] };
    expect(searchSite(collarOnly, 'disc injury')).toEqual([]);
  });
});
