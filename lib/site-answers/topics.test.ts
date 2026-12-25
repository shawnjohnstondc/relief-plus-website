import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { conditions, conditionLibraryPath, conditionQuestions } from './condition-library';
import { answerGroups, libraryPath } from './library';
import type { AnswerIndex } from './search';
import { topicAnswer } from './topics';

const indexPath = process.env.RELIEF_ANSWER_INDEX_PATH;
const index: AnswerIndex = indexPath ? JSON.parse(readFileSync(indexPath, 'utf8')) : {
  version: 1, pageCount: 2, chunks: [
    ...answerGroups.flatMap(group => group.items.map(item => ({
      path: libraryPath, title: 'Patient Questions', heading: item.question, section: group.title,
      text: item.answer, questions: [item.question, ...item.aliases],
    }))),
    ...conditions.flatMap(condition => conditionQuestions(condition).map(item => ({
      path: conditionLibraryPath + '#' + item.id, title: 'Condition Library', heading: item.question,
      section: condition.title, text: item.answer, questions: [item.question, ...item.aliases],
    }))),
  ],
};

const services = [
  ['chiro', 'chiropractic care'], ['PT', 'physical therapy'], ['physiotherapy', 'physical therapy'],
  ['class 4 laser', 'laser therapy'], ['dry needling therapy', 'dry needling'], ['shock wave', 'shockwave therapy'],
  ['PRP shots', 'PRP therapy'], ['ozone injections', 'ozone injection therapy'],
  ['trigger point shots', 'trigger point injections'], ['decompression', 'spinal decompression'],
  ['regenerative care', 'regenerative medicine'],
];

describe('common treatment questions use published answers', () => {
  for (const [name, label] of services) {
    const available = 'Do you offer ' + label + '?';
    const explain = (label.endsWith('injections') ? 'What are ' : 'What is ') + label + '?';
    it.each(['Do yall do ', 'Hey, do you guys offer ', 'Can I get ', 'Does Relief Plus provide ', 'Does your office offer '].map(start => start + name + '?'))('availability: %s', q => {
      expect(topicAnswer(index, q)?.heading).toBe(available);
    });
    it.each([name, 'tell me about ' + name, 'Can you explain ' + name + '?', 'How does ' + name + ' work?'])('explanation: %s', q => {
      expect(topicAnswer(index, q)?.heading).toBe(explain);
    });
  }
});

describe('clinical topics match the entire phrase and type of request', () => {
  for (const [name, label, method] of [
    ['lower back pain', 'back pain'], ['stiff neck', 'neck pain'], ['sciatic nerve pain', 'sciatica'],
    ['a painful knee', 'knee pain'], ['sore hip', 'hip pain'], ['left shoulder pain', 'shoulder pain'],
    ['a headache', 'headaches'], ['jaw pain', 'TMJ pain', 'TMJ or jaw pain'], ['a pinched nerve', 'pinched nerves', 'a pinched nerve'],
    ['a car wreck', 'car accident injuries', 'injuries from a car accident'], ['a work injury', 'work injuries'],
    ['a sports injury', 'sports injuries'], ['knee arthritis', 'knee osteoarthritis'],
    ['adhesive capsulitis', 'frozen shoulder'], ['a herniated disk', 'herniated discs', 'a herniated disc'],
  ]) {
    it.each(['Do y’all treat ', 'Can you help me with ', 'Do you see patients for '].map(start => start + name + '?'))('clinic availability: %s', q => {
      expect(topicAnswer(index, q)?.heading).toBe('Do you treat ' + label + '?');
    });
    it.each(['How would you treat ', 'What do yall do for ', 'What options do you have for ', 'What is the treatment for '].map(start => start + name + '?'))('approach: %s', q => {
      expect(topicAnswer(index, q)?.heading).toBe('How do you treat ' + (method || label) + '?');
    });
  }
  it.each([
    ['What services do you guys have?', 'What services do you offer?'],
    ['Which problems do yall treat?', 'What conditions do you treat?'],
    ['My lower back hurts', 'How do you treat back pain?'],
    ['I have pain in my right shoulder', 'How do you treat shoulder pain?'],
    ['My knees hurt, can you help?', 'How do you treat knee pain?'],
    ['I get headaches', 'How do you treat headaches?'],
    ['I was in a car accident', 'How do you treat injuries from a car accident?'],
    ['What are the signs of carpal tunnel?', 'What are the symptoms of carpal tunnel syndrome?'],
    ['What is a slipped disk?', 'What is a herniated disc?'],
    ['What helps a disc injury?', 'How do you treat a disc injury?'],
    ['Can you tell me about sciatica?', 'What is sciatica?'],
    ['What helps whiplash?', 'How is whiplash usually treated?'],
  ])('everyday words: %s', (q, expected) => {
    expect(topicAnswer(index, q)?.heading).toBe(expected);
  });
  it.each([
    'Can you help with pain in my elbow?', 'Do you do spinal surgery?', 'Do you treat back pain caused by cancer?',
    'Can you do dry needling with blood thinners?', 'Is PT safe while pregnant?', 'Do you treat every case of neck pain?',
    'Do you cure sciatica?', 'Do you treat glaucoma?', 'can you help with leg pain and new weakness',
    'Do you offer injections?', 'Can you clear me to play sports?', 'What does PT cost?',
    'Do you take my insurance for dry needling?', 'can I see Dr Johnston this Friday for an adjustment?',
    'Does Medicare cover spinal decompression?', 'Do you treat a broken collarbone?', 'Do I have a herniated disc?',
  ])('does not turn a different request into a general or affirmative answer: %s', q => {
    expect(topicAnswer(index, q)).toBeUndefined();
  });
});
