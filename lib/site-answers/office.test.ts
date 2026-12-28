import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { answerGroups, libraryPath } from './library';
import { officeAnswer } from './office';
import type { AnswerIndex } from './search';

const fixture: AnswerIndex = {
  version: 1, pageCount: 1,
  chunks: answerGroups.flatMap(g => g.items.map((item, i) => ({
    path: `${libraryPath}#${g.id}-${i + 1}`, title: 'Patient Questions', heading: item.question,
    section: g.title, text: item.answer, questions: [item.question, ...item.aliases],
  }))),
};
const indexPath = process.env.RELIEF_ANSWER_INDEX_PATH;
const index: AnswerIndex = indexPath ? JSON.parse(readFileSync(indexPath, 'utf8')) : fixture;

const cases: [string, string[]][] = [
  ['Where are you located?', ['Where are y’all at?', 'Where do I go for an appointment?', 'what’s yalls address?', 'directions please', 'Office location', 'your zip code', 'How do I get to your office?', 'address', 'Are you in Lafayette?']],
  ['Are you in Carencro?', ['Do you serve Carencro?', 'Are yall near Carencro?', 'Carencro office']],
  ['I found a different Relief Plus address online. Where should I go?', ['did you move from Carencro', 'I see two different addresses', 'Which address is correct?']],
  ['What is your phone number?', ['Can I get yalls number?', 'What’s the best phone number?', 'how do i reach the clinic', 'phone', 'call the office', 'contact info', 'How do I contact yall?', 'How can I get in touch with you?']],
  ['What is your email address?', ['E-mail address', 'can i email you?', 'what is your email', 'clinic email']],
  ['Where should my doctor fax a referral?', ['Fax #', 'Where can my doctor send a referral?', 'whats yall’s fax number?', 'fax my referral']],
  ['Can I send my MRI report or records through Ask Anything or email?', ['where do I send my X-rays', 'Can I email an MRI?', 'upload medical records', 'share imaging', 'attach reports']],
  ['Can Ask Anything tell me what is wrong or see my chart?', ['Can you pull up my chart?', 'Can this diagnose me?', 'Can you view my medical records?']],
  ['How do I make an appointment?', ['I need an appointment', 'Can yall book me?', 'schedule a visit', 'How do I get started?', 'How do I schedule?', 'appointments', 'when can I be seen', 'any openings next week?', 'when is the next available appointment?', 'I want to make an appt', 'appointment for tomorrow', 'Friday morning appointments', 'Can I get in Friday?', 'Can you see me Friday?', 'How soon can I be seen?', 'Can I come in tomorrow?', 'How do I get an appt?', 'Is there a slot tomorrow?', 'I need to come in', 'What time is the earliest appointment?', 'How do I get in to see you?', 'I need to see the doctor for back pain?']],
  ['Can I book online?', ['Can I make an appt online?', 'do yall have online scheduling?', 'can i book on your website?', 'online appointment']],
  ['Can I get a same-day appointment?', ['can you fit me in today', 'can i come in right now', 'Any openings this afternoon?', 'can i get a same day appt?', 'squeeze me in today?', 'Can I be seen today?', 'Can you see me today?', 'Can I get an adjustment today?', 'can you see me right away?', 'can yall get me in today?']],
  ['Do you take walk-ins?', ['Can I walk in?', 'Do you see walk ins?', 'Can I get in without an appointment?', 'Do I need an appointment?', 'walk-ins welcome?', 'Can I just come by?', 'Can I walk in for back pain?', 'Do I have to call first?', 'Do you take walk ins for neck pain?']],
  ['Are you accepting new patients?', ['Do you take new patients?', 'are yall seeing new patients', 'How do I become a patient?', 'new clients', 'new patient']],
  ['How do I cancel or reschedule an appointment?', ['How can I change my appointment?', 'reschedule', 'cancel my appt', 'running late', 'can i move my visit?', 'need to switch my appointment']],
  ['How do I confirm an existing appointment?', ['Do I have an appointment?', 'When is my next appointment?', 'what time is my appt', 'I need to confirm my appointment', 'Can you look up my appointment?']],
  ['How long does a visit take?', ['How long is an appointment?', 'how many minutes is my first visit', 'How much time should I allow for the visit?']],
  ['What happens at my first visit?', ['What happens my first time there?', 'what do yall do at the first appointment', 'what to expect at my first visit?', 'new patient visit', 'First visit']],
  ['Do you adjust on the first visit?', ['Will I get an adjustment the first day?', 'Can I get adjusted my 1st visit?', 'Can we start treatment on my first visit?', 'Can I be treated the same day?']],
  ['Will I be adjusted at every visit?', ['Will you crack my back every time?', 'do yall always adjust?']],
  ['How many visits will I need?', ['How many sessions?', 'how many appointments will I need?', 'how often will i have to come back?']],
  ['Do I need X-rays or an MRI before treatment?', ['MRI before I come in?', 'do i need x rays before my visit', 'Will I need imaging prior to treatment?']],
  ['Do I need a referral for chiropractic care?', ['Does my doctor have to refer me for chiropractic?', 'do i need a referral to see a chiropractor?', 'referral required?', 'Can I self-refer?']],
  ['Do I need a referral for physical therapy?', ['need PT referral?', 'does medicare require a pt referral', 'Can I do PT without a prescription?', 'need a doctors order for physical therapy?', 'Can I go straight to PT without a referral?', 'physical therapy direct access']],
  ['Do I need a VA referral for chiropractic care through VA Community Care?', ['do yall take va', 'Do I need a VA authorization?', 'veterans community care', 'VA benefits']],
  ['Can I have chiropractic and physical therapy together?', ['Can I get PT and chiropractic together?', 'PT and chiro on the same day?', 'Do you do both chiropractic and physical therapy?']],
  ['What payment methods do you accept?', ['Do you take credit cards?', 'can i use a debit card?', 'Do you accept cash?', 'Can I use an HSA?', 'How can I pay my bill?', 'available payment options', 'Are payment plans available?']],
  ['Which insurance plans do you accept?', ['Do yall take my insurance?', 'what insurances are accepted?', 'Insurance', 'Will you bill my insurance?', 'Can you check my benefits?', 'Are you in network?', 'Which plans do you take?']],
  ['Do you accept Medicare?', ['Does Relief Plus take Medicare?', 'are yall in network for medicare', 'Medicare', 'Can you treat new patients with Medicare?']],
  ['Do you accept Blue Cross and Blue Shield?', ['Do you accept BCBSLA?', 'Louisiana Blue', 'BlueCross BlueShield', 'Do yall take Blue Cross?']],
  ['Do you accept UnitedHealthcare?', ['United Health Care', 'do you take UHC?', 'UnitedHealthcare insurance']],
  ['Does insurance cover every treatment?', ['is laser therapy covered?', 'will my plan cover dry needling?', 'Does Medicare cover PT?', 'insurance coverage for shockwave', 'Do you take my insurance for dry needling?']],
  ['What does a physical therapy evaluation cost?', ['PT prices', 'physical therapy eval cost?', 'How much for a first PT visit?', 'how much for PT without insurance?']],
  ['How much does dry needling cost at Relief Plus?', ['What do you charge for dry needling?', 'Dry needling follow-up price', 'How much is my first dry needling visit?']],
  ['How long does a dry needling appointment take?', ['How long is a dry needling session?', 'How much time should I plan for a dry needling visit?', 'How long does dry needling take?']],
  ['Do I need a referral for dry needling?', ['Do I need a prescription for dry needling?', 'Can I get dry needling without a referral?']],
  ['Can I get dry needling on my first visit?', ['Do you do dry needling on the first appointment?', 'Can a new patient get dry needling?']],
  ['How much does a visit cost?', ['How much is a session?', 'What are your rates?']],
  ['How much does Class IV laser therapy cost?', ['How much is laser therapy?', 'What do you charge for laser?']],
  ['How do I get a price for a service that isn’t listed?', ['injection price', 'PRP cost', 'MRI cost', 'Shock wave prices', 'What do you charge for shockwave?']],
  ['Can I get a good faith estimate?', ['good faith estimate', 'GFE', 'Can I get a written estimate?']],
  ['Who is the chiropractor at Relief Plus?', ['who is your chiropractor', 'Dr Johnston', 'Who does adjustments?', 'what’s the chiropractors name?', 'Who is Shawn Johnston?']],
  ['Who is your physical therapist?', ['Who does PT?', 'Who is the physical therapist?', 'Jeanne Saucier', "what's the name of your physical therapist?"]],
  ['What is Dr. Reed’s role?', ['Who is your medical doctor?', 'Dr. Reed', 'who is dr ashton reed?', 'who provides medical oversight?']],
];

describe('office questions in everyday language', () => {
  for (const [heading, questions] of cases) {
    it.each(questions)('%s', q => {
      const answer = officeAnswer(index, q);
      expect(answer?.heading).toBe(heading);
      expect(answer?.path).toMatch(/^\/faq-lafayette\/patient-questions(?:#|$)/);
      expect(answer?.text).toBeTruthy();
    });
  }
  it.each(['first visit cost', 'cash prices', 'self pay', 'How much is an adjustment?', 'cost of follow-up visit', 'chiropractic prices', 'What if I have no insurance?'])('uses published pricing for %s', q => {
    const answer = officeAnswer(index, q);
    expect(answer?.heading).toBe(indexPath ? 'What will the first visit cost?' : 'How much does a visit cost?');
    if (indexPath) expect(answer?.path).toBe('/#first-visit-cost');
  });
  it.each(['Do you take Aetna insurance?', 'Do you take Cigna?', 'Do you accept an unknown plan?', 'can I get a prescription for pain medicine', 'What time do you open?', 'Why does my leg hurt when I walk?', 'Can I walk in a boot?', 'I have knee pain when I walk in the morning', 'How much weight can I lift after PT?', 'Do you address back pain?', 'Neck MRI before surgery', 'When will I be able to walk?', 'Do you treat back pain in Lafayette?', 'What is physical therapy?', 'How do you treat sciatica?', 'Do you treat neck pain?', 'What is a disc injury?', 'Do I need a referral for surgery?'])('does not substitute office guidance for %s', q => {
    expect(officeAnswer(index, q)).toBeUndefined();
  });
});

describe('directions to patient notices', () => {
  const requests = [
    ['How do I get a copy of my medical records?', '/hipaa-notice-of-privacy-practices#requests'],
    ['How can I request my chart?', '/hipaa-notice-of-privacy-practices#requests'],
    ['How do I file a privacy complaint?', '/hipaa-notice-of-privacy-practices#complaints'],
    ['Report a HIPAA violation', '/hipaa-notice-of-privacy-practices#complaints'],
    ['When will I get a good faith estimate?', '/good-faith-estimate#timing'],
    ['How soon do I get a written estimate?', '/good-faith-estimate#timing'],
    ['My bill is higher than my good faith estimate', '/good-faith-estimate#dispute'],
  ];
  const notices = indexPath ? index : {
    ...fixture,
    chunks: [...fixture.chunks, ...requests.map(([, path]) => ({ path, title: '', heading: '', section: '', text: path }))],
  };
  it.each(requests)('%s', (question, path) => {
    expect(officeAnswer(notices, question)?.path).toBe(path);
  });
  it.each(['Can I access my records here?', 'Can you view my chart?', 'Can I upload a copy of my medical records?'])(
    'keeps online access and upload questions on the safety FAQs [%s]', question => {
      expect(officeAnswer(notices, question)?.path).toContain(libraryPath);
    });
});
