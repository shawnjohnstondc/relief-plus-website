import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { answerGroups, libraryPath } from './library';
import { displayAnswers, type AnswerIndex } from './search';
import { correctSearchSpelling } from './spelling';

const built = process.env.RELIEF_ANSWER_INDEX_PATH;
const index: AnswerIndex = built ? JSON.parse(readFileSync(built, 'utf8')) : {
  version: 1, pageCount: 2,
  chunks: [
    ...answerGroups.flatMap(g => g.items.map((item, i) => ({
      path: libraryPath + '#' + g.id + '-' + (i + 1), title: 'Patient Questions', section: g.title,
      heading: item.question, text: item.answer, questions: [item.question, ...item.aliases],
    }))),
    { path: '/#first-visit-cost', heading: 'What will the first visit cost?',
      title: 'Home', section: 'Costs', text: 'Published visit price examples' },
  ],
};
const answers = (q: string) => displayAnswers(index, q);
const text = (q: string) => answers(q).map(p => p.text).join('\n');

describe('the answers shown to patients', () => {
  it.each([
    ['What time are yall open on friday', 'Relief Plus is closed on Friday.'],
    ['whattime areyall opne on firday', 'Relief Plus is closed on Friday.'],
    ['what time do yall shut down on thurs?', 'Thursday from 8:30 AM to 4:00 PM'],
    ['when can I call you', 'Monday and Wednesday'],
    ['What time do you go to lunch?', 'open through lunch'],
    ['When do yall come back from lunch?', 'open through lunch'],
    ['When do you open back up from lunch?', 'open through lunch'],
    ['What hours are you guys working today?', 'regular published hours in Central time'],
    ['I need to see Dr Johnston today', 'provider’s schedule'],
    ['Are you open at lunch?', 'open through lunch'],
    ['When do y’all close?', 'Monday and Wednesday'],
    ['What happens the first time I come in?', 'health history'],
    ['Are yall taking newpatients?', 'new patient'],
    ['What should I wear?', 'comfortable clothes'],
    ['What time is the last appointment?', 'latest available appointment'],
    ['Do I have sciatica?', 'not a personal diagnosis'],
    ['Could I have a herniated disc?', 'not a personal diagnosis'],
    ['Can I come in for dryneedling?', 'Yes. Relief Plus offers dry needling.'],
    ['Balance tests in Lafayette', 'check your strength and balance'],
    ['Can PT check my balance?', 'Call 911 right away'],
    ['Balance testing', 'Tell Jeanne'],
    ['How much is laser therapy?', 'cost of each laser session'],
    ['Class 4 laser price', 'cost of each laser session'],
    ['Dry needling cost', '$145'],
    ['What do you charge for dry needling?', '$65'],
    ['How long is a dry needling session?', '15 minutes'],
    ['My knee hurts', 'knee'],
    ['aching right knee', 'knee'],
    ['stiff lower back', 'back'],
    ['Do you treat lowerbackpain?', 'evaluates and treats back pain'],
    ['Do I have an appointment?', 'confirm your appointment'],
  ])('answers %s', (query, expected) => expect(text(query)).toContain(expected));

  it.each(['Do you treat a broken collarbone?', 'Do you do massage therapy?', 'do you have massage?', 'Do yall accept Cigna insurance?',
    'Can you do dry needling with blood thinners?', 'Can I get dry needling on my first visit while pregnant?', 'Is physical therapy safe for me while pregnant?'])(
    'avoids a speculative answer to %s', q => expect(answers(q)).toEqual([]));

  it.each(['Friday morning appointments', 'Can I get in Friday?', 'Any openings on Fri?', 'Do you have walk ins on Friday?'])(
    'shows both closed hours and a scheduling contact for %s', q => {
      const result = answers(q);
      expect(result[0].text).toBe('Relief Plus is closed on Friday.');
      expect(result[1].text).toContain('337-565-4200');
      expect(result[0].path).not.toBe(result[1].path);
    });
  it('explains same-day scheduling without implying a live calendar', () => {
    expect(text('Can you see me today?')).toContain('Live opening status is unavailable');
    expect(text('Can you see me today?')).toContain('same-day availability');
  });
  it.each(['How much is a visit?', 'What are your prices?', 'How much is an adjustment?', 'What is the first visit cost?'])(
    'uses the published pricing examples for %s', q => expect(answers(q)[0].path).toBe('/#first-visit-cost'));
  it.each([
    ['Who offers dry needling in Lafayette without a referral?', 'Where can I get dry needling without a referral in Lafayette?', 'local-care-1', ['Lafayette', 'Johnston', 'referral']],
    ['How much does a chiropractor cost in Lafayette without insurance?', 'How much is a chiropractic visit without insurance?', 'insurance-8', ['$145', '$74', '$45']],
    ['Where can I get chiropractic care and physical therapy under one roof?', 'Where can I get chiropractic and PT in Lafayette?', 'local-care-2', ['Johnston', 'Saucier']],
    ['Who treats sciatica near Carencro?', 'Sciatica treatment near Carencro', 'local-care-3', ['Lafayette', 'Carencro']],
    ['Which Lafayette clinics offer shockwave therapy?', 'Who offers shockwave therapy in Lafayette?', 'local-care-4', ['Relief Plus', 'Lafayette', 'shockwave']],
  ] as const)('gives a local answer to %s', (question, alternative, anchor, details) => {
    for (const query of [question, alternative]) {
      const [result] = answers(query);
      expect(result?.path).toBe(libraryPath + '#' + anchor);
      for (const detail of details) expect(result.text).toContain(detail);
    }
  });
  it('publishes the cash fees in the original pricing answer itself', () => {
    const entry = index.chunks.find(p => p.path === libraryPath + '#insurance-8');
    expect(entry?.heading).toBe('How much does a visit cost?');
    for (const price of ['$145', '$74', '$45', '$65']) expect(entry?.text).toContain(price);
    expect(entry?.text).toMatch(/insurance/i);
  });
  it.each(['What does an MRI cost?', 'Shockwave price in Lafayette', 'How much does a PRP injection cost?', 'Laser session prices'])(
    'avoids quoting unrelated cash prices for %s', q => {
      expect(text(q)).toContain('337-565-4200');
      expect(text(q)).not.toMatch(/\$(145|74|45|65)\b/);
    });
  it.each(['PT evaluation cost', 'What do you charge for dry needling?', 'How much is laser therapy?'])(
    'keeps service estimates separate for %s', q => {
      expect(text(q)).toContain('337-565-4200');
      expect(answers(q)[0].path).not.toBe('/#first-visit-cost');
    });
  it('distinguishes cash prices and insurance for combined dry needling visits', () => {
    const cost = text('What does dry needling cost with other treatments?');
    for (const price of ['$145', '$65', '$74']) expect(cost).toContain(price);
    expect(cost).toMatch(/insurance/i);
    expect(cost).toMatch(/coverage|depends on|your plan/i);
    expect([cost, text('How long is a dry needling session?')].join(' ')).not.toMatch(/most visits/i);
  });
  it('preserves the numbered treatment links for pricing', () => {
    expect(answers('Dry needling cost')[0].path).toBe(libraryPath + '#treatments-34');
    expect(answers('Laser therapy cost')[0].path).toBe(libraryPath + '#treatments-35');
  });
  it('leaves published words alone', () => {
    const words = new Set(index.chunks.flatMap(p => (p.text + ' ' + p.heading).toLowerCase().match(/[a-z]+/g) ?? []));
    expect([...words].filter(w => correctSearchSpelling(w) !== w)).toEqual([]);
  });
});
