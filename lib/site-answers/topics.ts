import type { AnswerIndex, Passage } from './search';

const clean = (value: string) => value.toLowerCase()
  .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
  .replace(/\b(?:ya ?ll|you all|you guys|u guys|u)\b/g, 'you')
  .replace(/\bdisk(s?)\b/g, 'disc$1');

const serviceNames = new Map<string, string>();
for (const [name, ...synonyms] of [
  ['chiropractic care', 'chiro', 'chiropractic', 'chiropractic treatment', 'adjustments', 'chiropractic adjustments', 'chiropractic adjustment', 'adjustment', 'spinal adjustments'],
  ['physical therapy', 'pt', 'p t', 'physiotherapy', 'physical rehab'],
  ['laser therapy', 'laser', 'laser treatment', 'laser treatments', 'class iv laser', 'class 4 laser', 'class iv laser therapy'],
  ['dry needling', 'dryneedling', 'dry needling therapy', 'dry needle', 'dry needles', 'dry needling treatment'],
  ['shockwave therapy', 'shockwave', 'shock wave', 'shock wave therapy', 'shockwave treatment', 'eswt'],
  ['prp therapy', 'prp', 'prp injection', 'prp injections', 'prp shots', 'platelet rich plasma', 'platelet rich plasma injections'],
  ['ozone injection therapy', 'ozone injections', 'ozone injection', 'ozone shots'],
  ['trigger point injections', 'trigger point injection', 'trigger point shots'],
  ['spinal decompression', 'decompression therapy', 'spinal decompression therapy', 'decompression'],
  ['regenerative medicine', 'regenerative care'],
]) {
  for (const synonym of [name, ...synonyms]) serviceNames.set(synonym, name);
}

// Only match complete phrases. A sore knee is a symptom, not enough to infer
// arthritis, and an unrelated qualifier must not disappear from a question.
function normalizeTopic(raw: string) {
  const value = raw.replace(/^(?:a|an|my|the) /, '')
    .replace(/^(sore|stiff|aching|painful) (?:left|right|both) /, '$1 ')
    .replace(/^(sore|stiff|aching|painful) (?:low|lower|mid|middle|upper) back$/, '$1 back')
    .replace(/^(?:left|right|both) /, '')
    .replace(/^(?:low|lower|mid|middle|upper) back\b/, 'back')
    .replace(/^lumbar pain$/, 'back pain')
    .replace(/^back ?ache(s)?$/, 'back pain')
    .replace(/^head aches?$/, 'headache')
    .replace(/^(?:sciatic|sciatic nerve|sciatica)(?: pain)?$/, 'sciatica')
    .replace(/^(?:slipped|ruptured) discs?$/, 'herniated disc')
    .replace(/^disc herniation$/, 'herniated disc')
    .replace(/^(?:bulging disc|disc bulge|disc injuries|injured disc)$/, 'disc injury')
    .replace(/^(?:(?:auto|car|motor vehicle) (?:wreck|crash|accident)|wreck)s?(?: injur(?:y|ies))?$/, 'car accident injuries')
    .replace(/^(?:sports?|athletic) injur(?:y|ies)$/, 'sports injuries')
    .replace(/^(?:work|workplace|on the job) injur(?:y|ies)$/, 'work injuries');
  const body = /^(?:sore |stiff |aching |painful )?(back|neck|hip|shoulder|knee|jaw)s?(?: pains?| hurts?| ach(?:es?|ing)| soreness| stiffness| is sore| is stiff| is hurting| are sore| are hurting)?$/.exec(value);
  return body ? body[1] + ' pain' : value;
}

// The reviewed "How do you treat ..." entries carry their own alternate names.
function treatment(entries: Passage[], topic: string) {
  return entries.find(p => p.heading.startsWith('How do you treat ') &&
    p.questions?.some(q => clean(q).replace(/^how do you treat (?:a |an )?/, '') === topic));
}

// Keep each procedure's warning signs, aftercare and contact instructions together.
const injectionGuides = [
  [/\b(?:prp|platelet rich plasma)\b/, '/prp-therapy-lafayette'],
  [/\bozone (?:injections?|shots?)\b/, '/ozone-injection-therapy-lafayette'],
  [/\b(?:trigger point (?:injections?|shots?)|tpi)\b/, '/trigger-point-injections-lafayette'],
] as const;

function injectionGuide(q: string) {
  const matches = injectionGuides.filter(([pattern]) => pattern.test(q));
  if (matches.length !== 1) return;
  const [pattern, path] = matches[0];
  const beforeName = q.slice(0, q.search(pattern));
  const after = /\b(?:after|following|since|got|had|received) (?:i |we |he |she |they )?(?:(?:got|had|received) )?(?:my |his |her |their |the |an? )?(?:first |last |second |third |recent )?$/.test(beforeName);
  return { path: path + '#injection-safety', after };
}

// Escalate only warning signs linked to a procedure that already happened.
// Routine questions about hours, appointments and suitability keep their usual routes.
export function postInjectionWarning(index: AnswerIndex, q: string) {
  if (!/\b(?:fever|feverish|chills|pus|infect(?:ion|ed)|redness|hot to (?:the )?touch|warmth|swollen|swelling|swelled|(?:increasing|worsening|worse|severe|sudden) (?:(?:joint|knee|hip|shoulder|ankle|elbow|wrist) )?pain|pain (?:is )?(?:getting )?(?:worse|worsening|increasing))\b/.test(q)) return;
  const guide = injectionGuide(q);
  if (guide?.after) return index.chunks.find(p => p.path === guide.path);
}

function injectionSafety(index: AnswerIndex, q: string) {
  if (/\b(?:costs?|prices?|insurance|cover(?:age|ed)?|blood thinners?|pregnant|safe for me|offer|book|schedule|availability)\b/.test(q)) return;
  const guide = injectionGuide(q);
  if (!guide) return;
  if (guide.after ||
      /\b(?:after ?care|side effects?|warning signs?|risks?|recovery|sore(?:ness)?|bruis(?:e|ing)|fever|swollen|swelling|redness|pus|chills|worsening)\b/.test(q)) {
    return index.chunks.find(p => p.path === guide.path);
  }
}

export function topicAnswer(index: AnswerIndex, question: string): Passage | undefined {
  const q = clean(question)
    .replace(/^(?:hi|hey|hello|good morning|good afternoon) /, '')
    .replace(/^(?:please |pls )?(?:tell me )?(?:(?:can|could|would) you (?:please )?(?:tell me|let me know) (?:if |whether )?|i (?:wanted to know|was wondering) (?:if |whether )?)?/, '')
    .replace(/ (?:please|pls|thanks|thank you)$/, '')
    .replace(/ (?:there|here|at relief plus|at your clinic|in lafayette)$/, '')
    .replace(/\b(?:does|can) (?:relief plus|your (?:clinic|office|team))\b/g, 'do you')
    .replace(/^what (?:is|are) (?:the )?(?:treatments?|treatment options) for /, 'treatment for ');

  const safety = injectionSafety(index, q);
  if (safety) return safety;
  const entries = index.chunks.filter(p => /^\/faq-lafayette\/patient-questions(?:#|$)/.test(p.path) && p.questions?.length);
  const faq = (heading: string) => entries.find(p => clean(p.heading) === heading);
  if (/^(?:does dry needling hurt|is dry needling painful|what does dry needling feel like|does it hurt to get dry needling)$/.test(q))
    return index.chunks.find(p => p.path === '/dry-needling-lafayette' && p.text.includes('Patients may feel pressure'));
  if (/^(?:who (?:does|performs|provides|offers) dry needling|does dr johnston (?:do|perform|provide) dry needling)$/.test(q))
    return index.chunks.find(p => p.path === '/dry-needling-lafayette' && p.text.includes('provides dry needling'));
  if (/^(?:is dry needling (?:the same (?:thing )?as |like )?acupuncture|dry needling (?:vs|versus|and) acupuncture|whats the difference between dry needling and acupuncture)$/.test(q))
    return faq('what is dry needling');
  if (/^(?:(?:do|can|will|would) you (?:crack|pop|adjust) (?:my )?(?:back|neck)|can i get adjusted)$/.test(q))
    return faq('will i be adjusted at every visit');
  if (/^(?:why (?:does|do) (?:my )?legs? hurt when i walk|(?:my )?legs? (?:hurt|hurts|ache|aches|pain) (?:when i walk|walking|when walking)|pain in (?:my )?legs? (?:when i walk|walking|when walking))$/.test(q))
    return index.chunks.find(p => p.path === '/blog/leg-pain-walking-spinal-stenosis' && p.heading.startsWith('Does stopping help'));

  if (/^(?:(?:what|which)(?: kinds? of)? )?(?:services|treatments|therapies|types of care)(?: (?:(?:do )?you (?:offer|provide|have|do)|are available|offered))?$|^what do you (?:do|offer|provide)$/.test(q)) {
    return faq('what services do you offer');
  }
  if (/^(?:what (?:do you (?:treat|help with)|can you help with)|(?:(?:what|which)(?: kinds? of)? )?(?:conditions|injuries|problems)(?: (?:(?:do )?you (?:treat|see|help with)|treated))?)$/.test(q)) {
    return faq('what conditions do you treat');
  }

  const availability = /^(?:(?:(?:do|can|will|would|could) )?you (?:do|offer|provide|perform|have|use|give|treat|see|help(?: me)?(?: with)?|work with|take care of)(?: patients? (?:with|for)| people with| for)?|(?:can|could) i (?:get|come in for|be seen for|see you for)|are you (?:offering|treating)|is it possible to get) (.+)$/.exec(q)
    ?? /^(?:is|are) (.+) (?:available|offered|something you (?:offer|do|treat))$/.exec(q);
  const care = /^(?:how (?:do|would|can) you (?:treat|manage|help(?: me)?(?: with)?|handle)|what (?:do|would|can) you (?:do|offer|recommend|use)(?: for| about| to treat)|what (?:treatments?|therapies|options) (?:do you (?:use|offer|have)|are available) for|what helps(?: with)?|(?:care|treatments?|treatment options) for) (.+)$/.exec(q)
    ?? /^(.+) (?:care|treatment|treatments|treatment options)$/.exec(q)
    ?? /^how (?:is|are) (.+) (?:treated|managed)$/.exec(q);
  const explain = /^(?:what is|whats|what are|(?:can you )?explain|(?:tell me )?(?:more )?about) (.+)$/.exec(q)
    ?? /^how (?:does|do) (.+) work$/.exec(q)
    ?? /^what does (.+) mean$/.exec(q);
  const symptoms = /^(?:(?:what are|whatre) )?(?:the )?(?:signs|symptoms) of (.+)$/.exec(q)
    ?? /^what does (.+) feel like$/.exec(q)
    ?? /^(.+) symptoms$/.exec(q);

  const raw = (availability || symptoms || explain || care)?.[1] ?? q
    .replace(/^(?:ive got|i have|i am having|im having|i get|i suffer from|i am dealing with|im dealing with|having|dealing with|i was in|i got in|i hurt my) /, '')
    .replace(/ (?:can you help(?: me)?|what can you do|what should i do)$/, '');
  const name = raw.replace(/^(?:a|an|the|my) /, '');
  const service = serviceNames.get(name) ?? serviceNames.get(q);
  if (service && !symptoms) {
    if (availability) return faq('do you offer ' + service);
    return faq((service.endsWith('injections') ? 'what are ' : 'what is ') + service);
  }

  // Only patient FAQs confirm services. The separate condition library
  // describes general care and cannot establish clinic availability.
  const topic = normalizeTopic(name.replace(/ treatments?$/, '').replace(/^(?:pain|aching) (?:in|around) (?:my |the )?/, ''));
  if (availability) {
    const canonical = faq('do you treat ' + topic);
    if (canonical) return canonical;
    const match = treatment(entries, topic);
    if (!match) return;
    return entries.find(p => p.heading.startsWith('Do you treat ') &&
      match.questions?.some(v => clean(v) === 'how ' + clean(p.heading))) ?? match;
  }
  if (!symptoms && care) {
    const match = treatment(entries, topic);
    if (match) return match;
  }
  const key = symptoms ? topic + ' symptoms' : 'what is ' + topic;
  const direct = entries.find(p => p.questions?.some(v => clean(v).replace(/^what is (?:a|an) /, 'what is ') === key));
  if (direct) return direct;
  const section = symptoms ? 'symptoms' : care ? 'care' : 'definition';
  const library = index.chunks.find(p => p.path.startsWith('/faq-lafayette/condition-library#') &&
    p.path.endsWith('-' + section) && p.questions?.some(v => clean(v) === name + (symptoms ? ' symptoms' : care ? ' treatment' : '')));
  if (library || symptoms || (explain && !care)) return library;
  return treatment(entries, topic);
}
