import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { procedureSafety } from './procedure-safety';
import { needsEmergencyNotice } from './site-answers/safety';
import { displayAnswers, type AnswerIndex } from './site-answers/search';
import { postInjectionWarning, topicAnswer } from './site-answers/topics';

const prp = '/prp-therapy-lafayette';
const ozone = '/ozone-injection-therapy-lafayette';
const trigger = '/trigger-point-injections-lafayette';
const indexPath = process.env.RELIEF_ANSWER_INDEX_PATH;
const index: AnswerIndex = indexPath ? JSON.parse(readFileSync(indexPath, 'utf8')) : {
  version: 1, pageCount: 3,
  chunks: Object.entries(procedureSafety).flatMap(([path, guide]) => guide ? [{
    path: path + '#injection-safety', title: guide.title, heading: guide.title, section: guide.title, text: guide.after,
  }] : []),
};

describe('injection aftercare', () => {
  it('keeps procedure-specific precautions and sources on the intended pages', () => {
    expect(Object.keys(procedureSafety).sort()).toEqual([prp, ozone, trigger].sort());
    expect(procedureSafety[prp]?.before).toContain('ibuprofen');
    expect(procedureSafety[ozone]?.before).toContain('toxic gas');
    expect(procedureSafety[trigger]?.emergencyNote).toContain('collapsed lung');
    for (const guide of Object.values(procedureSafety)) {
      expect(guide?.sources.length).toBeGreaterThanOrEqual(2);
      for (const source of guide?.sources ?? []) expect(new URL(source.href).protocol).toBe('https:');
    }
  });

  it.each([
    ['PRP aftercare', prp],
    ['I have a fever after my PRP injection', prp],
    ['Can you see me today for fever after PRP?', prp],
    ['Should I call the office for fever after PRP?', prp],
    ['My knee is hot and swollen after PRP, can I make an appointment?', prp],
    ['I think I have an infection after PRP', prp],
    ['Fever after a PRP shot while on blood thinners', prp],
    ['Should I book a visit for chills since I had my trigger point injection?', trigger],
    ['I got an ozone injection and have pus at the site, are you open today?', ozone],
    ['Can I exercise after platelet-rich plasma?', prp],
    ['What should I watch for after an ozone injection?', ozone],
    ['What are the risks of ozone shots?', ozone],
    ['My knee is swollen after the ozone injection', ozone],
    ['Is soreness normal after trigger point injections?', trigger],
    ['Trigger-point shot side effects', trigger],
    ['TPI recovery', trigger],
  ])('shows the relevant safety passage for %s', (question, path) => {
    expect(needsEmergencyNotice(question)).toBe(false);
    expect(displayAnswers(index, question).map(p => p.path)).toEqual([path + '#injection-safety']);
  });

  it.each([
    'Do you offer PRP?', 'Is PRP safe for me?', 'Can I get PRP after surgery?',
    'Ozone exposure risks', 'PRP vs trigger point injection risks', 'PRP risks while pregnant',
    'Is my injection covered by insurance after PRP?',
  ])('keeps other questions out of the aftercare shortcut: %s', question => {
    expect(topicAnswer(index, question)?.path ?? '').not.toContain('#injection-safety');
  });

  it.each([
    'Can I book a PRP appointment after my fever goes away?',
    'Can I see you for a swollen knee before PRP?',
    'Can I schedule a visit after PRP?',
    'Can I use a hot pack after PRP?',
    'Can you see me today about infection risks with ozone shots?',
    'What do you charge for PRP for knee swelling?',
  ])('does not override ordinary routing for %s', question => {
    expect(postInjectionWarning(index, question.toLowerCase())).toBeUndefined();
  });

  it.each([
    'My tongue is swelling after PRP', 'Swelling of my throat', 'Swollen tongue after a shot',
    'My throat feels swollen', 'I fainted after my trigger point injection', 'Passed out after PRP',
    'Bleeding heavily after ozone injections', 'Heavy bleeding', 'Chest pain after a trigger-point shot',
    'Trouble breathing after PRP', 'Sudden weakness on one side after injection',
    'I got a trigger point shot then fainted', 'I had a shot and I can barely breathe',
    'I am bleeding a lot after my shot', 'My throat is getting tight after PRP',
    'After ozone injection my tongue swelled up', 'I can barely breathe after my shot',
    'My tongue swelled up after an ozone injection', 'After my PRP my throat feels tight',
    'After the injection I am bleeding a lot', 'I got PRP this morning and passed out',
  ])('interrupts routine search for %s', question => {
    expect(needsEmergencyNotice(question)).toBe(true);
  });

  it.each([
    'I am afraid of fainting before a shot', 'Do PRP shots cause bruising?',
    'Can I get an injection for tight muscles?', 'A little bleeding after PRP',
    'My knee swelled up after PRP', 'Where can I learn breathing exercises?',
  ])('keeps ordinary questions out of the emergency alert: %s', question => {
    expect(needsEmergencyNotice(question)).toBe(false);
  });

  if (indexPath) {
    it.each([
      ['Can you see me today for fever after PRP?', 'Get medical care today'],
      ['My knee is hot and swollen after PRP, can I make an appointment?', 'Go to the ER now'],
      ['My knee swelled up and feels hot after an ozone shot. Are you open?', 'Go to the ER now'],
      ['Can I exercise after PRP?', 'After the injection'],
      ['TPI recovery', 'After the injection'],
    ])('leads with relevant guidance and retains all warnings for %s', (question, opening) => {
      const [result] = displayAnswers(index, question);
      expect(result.text.startsWith(opening)).toBe(true);
      expect(result.text).toContain('Call 911 now');
      const source = index.chunks.find(p => p.path === result.path);
      expect(result.text.split('\n\n').sort()).toEqual(source?.text.split('\n\n').sort());
    });


    it.each([prp, ozone, trigger])('publishes all warnings and follow-up advice in one result for %s', path => {
      const results = index.chunks.filter(p => p.path === path + '#injection-safety');
      expect(results).toHaveLength(1);
      const [passage] = results;
      expect(passage.text).toMatch(/^Call 911 now/);
      expect(passage.text).toContain('Get medical care today');
      expect(passage.text).toContain(path === trigger ? 'collapsed lung' : 'Go to the ER now');
      expect(passage.text).toContain('blood thinners');
      expect(passage.text).toContain('After the injection');
      expect(passage.text).toContain('(337) 565-4200');
    });
  }
});
