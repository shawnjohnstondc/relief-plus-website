import { describe, expect, it } from 'vitest';
import { hoursAnswer } from './hours';
import { answerGroups, libraryPath } from './library';
import type { AnswerIndex } from './search';

const index: AnswerIndex = {
  version: 1,
  pageCount: 1,
  chunks: answerGroups.flatMap(group => group.items.map((item, i) => ({
    path: `${libraryPath}#${group.id}-${i + 1}`, title: 'Patient Questions', section: group.title,
    heading: item.question, text: item.answer, questions: [item.question, ...item.aliases],
  }))),
};

const friday = 'Are you open on Friday?';
const weekend = 'Are you open on Saturday or Sunday?';
const weekly = 'What are your office hours?';
const lunch = 'Do you close for lunch?';
const holiday = 'Are you open on holidays?';
const dayHours = (day: string) => `What are your ${day} hours?`;
const passage = (heading: string) => index.chunks.find(p => p.heading === heading)!;

describe('published clinic hours', () => {
  it('answers the Friday screenshot with the closure, not a general contact page', () => {
    expect(hoursAnswer(index, 'What time are yall open on friday')).toMatchObject({
      text: 'Relief Plus is closed on Friday.', path: passage(friday).path,
    });
  });

  for (const [heading, variants] of [
    [friday, ['Friday?', 'Fri.', 'FRIDAYS', 'Fridya', 'do you work fridays', 'are you closed Fridays', 'open Friday during lunch?', "When are y'all open on Friday?", 'hey are ya’ll opened fridays',
      'Are you guys there Friday morning?', 'will yall be open this Friday afternoon?',
      'how late do you stay open fri?', 'do you see patients on Fridays?', 'Do you close at 4pm on Fridays?']],
    [weekend, ['Saturday', 'Sat & Sun', 'Sundays?', 'Do you guys open on weekends?', 'What are your weekend hours?']],
    [dayHours('Monday'), ['Mon.', 'Are y’all open Mondays', 'How early do you open on Monday?', 'Do you work Mondays?', 'are you open at 3pm on Monday', 'Are you closed for lunch on Mondays?']],
    [dayHours('Tuesday'), ['Tues.', 'TUE', 'When can I come by on Tuesday', 'what time does relief plus open on tuesdays?', 'what are your Tuesday hours?']],
    [dayHours('Wednesday'), ['Weds', 'wed.', 'When are you closing Wednesdays?', 'Wednesday at lunch?']],
    [dayHours('Thursday'), ['Thurs.', 'What about Thurs?', 'Thu', 'Thur', 'What time are yall open til on Thursday?', 'Are you open past 4 on Thursday?']],
    [weekly, ['what time do you guys open', 'yalls hours', 'evenings', 'what times i am opened', 'what times are you opened', 'what time yall open till',
      'hours', 'office hrs', 'What are your hours of operation?', 'What time does the clinic close?',
      'opening hours', 'What days are yall open?', 'when do you open and close?', 'How late are y’all there?',
      'Which days do you see patients?', 'Monday and Tuesday hours?', 'Are you open Fri-Sun?', 'business schedule']],
    [lunch, ['Lunch?', "are y'all open for lunch", 'open thru lunch', 'Lunch hours', 'are you guys open through lunch?', 'Are yall closed for lunch?', 'What are the lunch hours?',
      'Do you close over the lunch break?', 'lunchtime']],
    [holiday, ['Holiday hours?', 'open on holidays?', 'Will you be open Christmas Eve?', 'Are y’all open on Good Friday?',
      'Do you close for Mardi Gras?', 'New Year’s Day hours', 'Do you open on the 4th of July?',
      'Are you closed on Thanksgiving?', 'Open today for Labor Day?', 'Memorial Day hours']],
  ] as const) {
    it.each(variants)('uses the indexed answer and anchor for %s', question => {
      const source = passage(heading);
      expect(hoursAnswer(index, question)).toEqual({ ...source, text: source.text.replace(/^No\. /, '') });
    });
  }

  it('requires the published patient FAQ, with or without an anchor', () => {
    const faq = { ...passage(friday), path: libraryPath, text: 'Current published wording' };
    const unrelated = { ...faq, path: '/blog/test', text: 'A different article' };
    const similar = { ...faq, path: libraryPath + '-archived', text: 'Old wording' };
    expect(hoursAnswer({ ...index, chunks: [unrelated, similar] }, 'Friday hours')).toBeUndefined();
    expect(hoursAnswer({ ...index, chunks: [unrelated, similar, faq] }, 'Friday hours')).toBe(faq);
  });
});

describe('relative dates use Lafayette time and do not assert live open status', () => {
  it.each([
    ['Are you open now?', '2026-01-02T05:59:00Z', dayHours('Thursday')],
    ['are yall open right now?', '2026-01-02T06:00:00Z', friday],
    ['What time do you close tonight?', '2026-07-07T04:59:00Z', dayHours('Monday')],
    ['Are you open today?', '2026-07-07T05:00:00Z', dayHours('Tuesday')],
    ['hours this morning?', '2026-07-08T12:00:00Z', dayHours('Wednesday')],
    ['tomorrow?', '2026-07-10T05:00:00Z', weekend],
    ['what time are yall opened tmrw', '2026-07-09T17:00:00Z', friday],
    ['open tomorrow?', '2026-03-08T05:30:00Z', weekend], // Sat 23:30, before spring-forward
    ['Will you be open tomorrow?', '2026-11-01T05:30:00Z', dayHours('Monday')], // Sun 00:30, before fall-back
    ['hours for today and tomorrow?', '2026-07-06T16:00:00Z', weekly],
  ])('%s at %s', (question, instant, heading) => {
    const answer = hoursAnswer(index, question, new Date(instant));
    expect(answer?.path).toBe(passage(heading).path);
    expect(answer?.text).toContain(passage(heading).text.replace(/^No\. /, ''));
    expect(answer?.text).toContain('regular published hours in Central time');
    expect(answer?.text).toContain(passage(holiday).text);
    expect(answer?.text).toContain('337-565-4200');
    expect(answer?.text).not.toMatch(/(?:open|closed) (?:right )?now/i);
  });
  it('does not give a relative answer without the holiday notice', () => {
    expect(hoursAnswer({ ...index, chunks: [passage(friday)] }, 'today?', new Date('2026-01-02T19:00Z'))).toBeUndefined();
  });
});

describe('other questions stay with their own search handlers', () => {
  it.each([
    '', 'hello', 'Friday morning appointments', 'tomorrow appointment', 'Do you have openings Friday?', 'Is there an opening tomorrow?',
    'Any opening on Tue?', 'Can I get in Friday?', 'Can you see me today?', 'Are you accepting appointments today?',
    'Can I walk in on Friday?', 'Schedule me on Thursday', 'Is Friday available?', 'When is Dr Johnston in?',
    'Is the chiropractor open today?', 'Does Dr Reed work Fridays?', 'When does the physical therapist close?',
    'Are you open for dry needling on Friday?', 'Are you open to new patients?', 'Can I have an adjustment today?',
    'How many hours should I ice?', 'My jaw will not open', 'How do I close an open wound?',
    'I have chest pain now', 'Should I work today?', 'How close is your office?', 'Is the clinic close to me?',
    'Are you open near Baton Rouge?', 'Do you accept Aetna?', 'Does the office take calls after hours?',
    'What is your phone number?', 'How do I make an appointment?', 'How long is a visit?', 'What is dry needling?',
  ])('does not route %s to an hours answer', question => {
    expect(hoursAnswer(index, question)).toBeUndefined();
  });

  it('does not override other questions or aliases in the published patient library', () => {
    const hours = new Set([weekly, holiday, lunch, friday, weekend, ...['Monday', 'Tuesday', 'Wednesday', 'Thursday'].map(dayHours)]);
    for (const item of index.chunks) {
      if (!hours.has(item.heading)) {
        for (const question of item.questions!) expect(hoursAnswer(index, question), question).toBeUndefined();
      }
    }
  });
});
