import { correctSearchSpelling } from './spelling';
import { hoursAnswer } from './hours';
import { officeAnswer } from './office';
import { postInjectionWarning, topicAnswer } from './topics';

export type Passage = { path: string; title: string; heading: string; section: string; text: string; questions?: string[] };
export type AnswerIndex = { version: number; pageCount: number; chunks: Passage[] };

const stop = new Set('a an the is are was were be been being do does did can could would should will shall i me my we our you your it its this that these those what which who how why when where of for from to in on at by with about and or if as have has had please tell more know want need relief plus clinic office really actually hey hi hello ya offer offers help get much any anything available'.split(' '));
const aliases: Record<string, string> = {
  nerves: 'nerve', discs: 'disc', disk: 'disc', disks: 'disc', headaches: 'headache', injuries: 'injury', fridays: 'friday', saturdays: 'saturday', sundays: 'sunday',
  adjust: 'chiropractic', adjusted: 'chiropractic', adust: 'chiropractic', adjusting: 'chiropractic',
  walkins: 'walkin', walkin: 'walkin',
  costs: 'cost', price: 'cost', prices: 'cost', pricing: 'cost', fees: 'cost', fee: 'cost',
  insurance: 'insurance', insurances: 'insurance', coverage: 'insurance', plans: 'insurance',
  location: 'address', located: 'address', directions: 'address', appointments: 'appointment', schedule: 'appointment', scheduling: 'appointment', book: 'appointment', booking: 'appointment',
  treat: 'treatment', treating: 'treatment', treated: 'treatment', treatments: 'treatment', services: 'treatment', service: 'treatment',
  adjustment: 'chiropractic', adjustments: 'chiropractic', chiropractor: 'chiropractic',
  accepts: 'accept', accepted: 'accept', taking: 'accept', take: 'accept',
};
export function tokens(text: string): string[] {
  return [...new Set((text.toLowerCase().replace(/\b(?:y[’']?all|ya[’']?ll)\b/g, 'you').replace(/\bwalk[ -]?ins?\b/g, 'walkin').replace(/\b(open|opening|closed|closing)\b/g, 'hours').replace(/\bphysical therapy|\bpt\b/g, 'physiotherapy').replace(/\bteat\b/g, 'treat').match(/[a-z0-9]+/g) ?? []).filter(t => !stop.has(t)).map(t => aliases[t] ?? t))];
}

const isAnswerLibrary = (path: string) => /^\/faq-lafayette\/(patient-questions|condition-library)(?:#|$)/.test(path);

function intent(question: string) {
  const text = question.toLowerCase();
  if (/^who\b/.test(text)) return 'provider';
  if (/how much|\bcost|\bpric|\bfees?\b/.test(text)) return 'cost';
  if (/^how (do|would|can) (you|y'all|y’all)|what (treatments|can you do)/.test(text)) return 'treatment';
  if (/^what (is|are) |^explain |^how does /.test(text)) return 'definition';
  if (/^(do|can|does|will|are|is) /.test(text)) return 'availability';
  return 'other';
}

const normalizeQuestion = (value: string) => value.toLowerCase().replace(/\bdisk(s?)\b/g, 'disc$1').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
// Cache the published questions only. Patient input never becomes a cache key.
const exactQuestions = new WeakMap<AnswerIndex, Map<string, Passage>>();
function exactAnswer(index: AnswerIndex, question: string) {
  let catalog = exactQuestions.get(index);
  if (!catalog) {
    catalog = new Map();
    for (const passage of index.chunks) {
      if (!isAnswerLibrary(passage.path)) continue;
      for (const variant of passage.questions ?? []) {
        const key = normalizeQuestion(variant);
        if (!catalog.has(key)) catalog.set(key, passage);
      }
    }
    exactQuestions.set(index, catalog);
  }
  return catalog.get(normalizeQuestion(question));
}

// Compare individual variants so unrelated parts of a long answer can't
// collectively outscore a single relevant question.
function preferredAnswer(index: AnswerIndex, question: string, query: string[]): Passage | undefined {
  const ranked = index.chunks.filter(p => isAnswerLibrary(p.path) && p.questions?.length).flatMap(p => {
    const scores = p.questions!.map(variant => {
      const terms = tokens(variant);
      // "Neck injury" or "back injury" alone doesn't identify a disc problem.
      if (terms.includes('disc') && !query.includes('disc')) return 0;
      const matched = query.filter(t => terms.includes(t)).length;
      if (!terms.length || matched / query.length < 0.9) return 0;
      const overlap = 2 * matched / (query.length + terms.length);
      if (overlap < 0.72) return 0;
      return overlap + (intent(question) === intent(variant) ? 0.3 : 0);
    });
    return [{ p, score: Math.max(...scores) }];
  }).filter(d => d.score > 0).sort((a, b) => b.score - a.score);
  return ranked[0]?.p;
}

// Combine complementary published answers only when a patient needs both.
// Other search results are ranked alternatives, not parts of the same answer.
export function displayAnswers(index: AnswerIndex, rawQuestion: string): Passage[] {
  const primary = searchSite(index, rawQuestion)[0];
  if (!primary) return [];
  const question = correctSearchSpelling(rawQuestion);
  if (primary.path.endsWith('#injection-safety')) {
    // Lead with the relevant paragraph and keep every warning and contact instruction.
    const paragraphs = primary.text.split('\n\n');
    const q = question.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const jointWarning = paragraphs.some(p => p.startsWith('Go to the ER now')) &&
      ((/\b(?:hot|warm)\b/.test(q) && /\b(?:swollen|swelling|swelled)\b/.test(q)) ||
        /\b(?:sudden|severe)\b/.test(q) && /\b(?:joint|knee|hip|shoulder|ankle|elbow|wrist)\b/.test(q));
    const first = jointWarning ? 'Go to the ER now'
      : postInjectionWarning(index, q) ? 'Get medical care today'
      : /\b(?:after ?care|exercise|lift|lifting|recovery|return to work|work out|soreness|sore|stretch)\b/.test(q) ? 'After the injection'
      : /\b(?:before|prepare|preparation)\b/.test(q) ? 'Before the injection'
      : '';
    const start = paragraphs.findIndex(p => p.startsWith(first));
    if (start > 0) paragraphs.unshift(...paragraphs.splice(start, 1));
    return [{ ...primary, text: paragraphs.join('\n\n') }];
  }
  if (primary.heading === 'How much does a visit cost?' &&
      !question.toLowerCase().replace(/\b(?:how much|what|are|your|is|an?|does|it|do|you|have|list|of|the|to|for|charge|my|y[’']?all|office|visits?|prices?|pricing|costs?|fees?|rates?|appointments?)\b|[ ?.,!]/g, '')) {
    const prices = index.chunks.find(p => p.path === '/#first-visit-cost');
    if (prices) return [prices];
  }
  if (!['How do I make an appointment?', 'Can I get a same-day appointment?', 'Do you take walk-ins?',
    'When can I see a specific provider?'].includes(primary.heading)) return [primary];
  const dates = question.match(/\b(?:mon(?:day)?s?|tue(?:sday)?s?|wed(?:nesday)?s?|thu(?:rsday|rs?)?s?|fri(?:day)?s?|sat(?:urday)?s?|sun(?:day)?s?|today|tomorrow|weekends?|tonight|tmrw|this (?:morning|afternoon))\b/gi);
  const hours = dates && hoursAnswer(index, dates.join(' '));
  return hours ? [hours, primary] : [primary];
}

// Match published passages on-device. No model, query logging, patient
// records, calendar access or third-party requests.
export function searchSite(index: AnswerIndex, rawQuestion: string): Passage[] {
  const question = correctSearchSpelling(rawQuestion);
  const q = question.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const warning = postInjectionWarning(index, q);
  if (warning) return [warning];
  const exact = exactAnswer(index, question);
  if (exact) return [exact];
  const hours = hoursAnswer(index, question);
  if (hours) return [hours];
  if (/\b(?:(?:do|could|might|can) i have|is (?:it|this) possible i have|could (?:this|it) be|do you think i have|i think i (?:might )?have|can you tell if i have|am i suffering from)\b/.test(q)
      && !/\b(?:appointment|appt|visit|insurance|coverage|referral|bill|to|both)\b/.test(q)) {
    const limits = exactAnswer(index, 'Can this chat diagnose me?');
    return limits ? [limits] : [];
  }
  const office = officeAnswer(index, question);
  if (office) return [office];
  const topic = topicAnswer(index, question);
  if (topic) return [topic];

  // Don't use an educational article or a similar-sounding diagnosis as
  // proof that a treatment is offered, safe for someone or covered.
  if (/\b(?:do|can|will|would|could) (?:you(?: guys| all)?|yall|u) (?:offer|help with|have|do|provide|treat|perform|give|accept|see|take|cure)\b|\bdoes (?:relief plus|your (?:clinic|office)) (?:offer|have|do|provide|treat|accept)\b/.test(q)
      || /\b(?:insurance|in network|medicaid|blood thinners?|while pregnant|safe for me|cure|guarantee)\b/.test(q)) return [];
  if (/^(?:(?:my |a )?(?:back|neck|shoulder|knee|hip|leg|arm|joint|foot|ankle|wrist) injur(?:y|ies)|(?:nerve|joint|arm|leg|wrist|ankle|foot) pain|arthritis|osteoarthritis|bursitis|stenosis|spinal stenosis|radiculopathy|dizziness|degenerative disc(?: disease)?)$/.test(q)) {
    const assessment = exactAnswer(index, 'Do I need to choose a treatment before I come in?');
    return assessment ? [assessment] : [];
  }
  const query = tokens(question);
  if (!query.length) return [];
  const preferred = preferredAnswer(index, question, query);
  if (preferred) return [preferred];
  const documents = index.chunks.map(p => ({ p, body: tokens(`${p.heading} ${p.section} ${p.text}`), title: tokens(p.title) }));
  const weights = new Map(query.map(t => [t, Math.log(1 + documents.length / (1 + documents.filter(d => d.body.includes(t)).length))]));
  // Unknown terms must not be silently dropped (e.g. an unlisted insurer).
  if (query.some(t => !documents.some(d => d.body.includes(t) || d.title.includes(t)))) return [];
  // Operational questions are answered from the clinic's contact page, avoiding
  // clinical uses of words such as "address" or "hours" in unrelated articles.
  const contactOnly = query.some(t => ['hours', 'address', 'appointment', 'phone', 'email', 'fax'].includes(t)) && query.length <= 3;
  const ranked = documents.flatMap(({ p, body, title }) => {
    if (contactOnly && p.path !== '/contact') return [];
    if (/^(?:sources?|references?|research informing|further reading|evidence used|related (?:reading|articles|services)|find the concern)\b/i.test(p.heading)) return [];
    if (/(?:learn more|view all|read more)\s*→/i.test(p.text)) return [];
    const matched = query.filter(t => body.includes(t));
    if (matched.length / query.length < 0.75) return [];
    if (query.length === 1 && !title.includes(query[0]) && !tokens(p.heading).includes(query[0])) return [];
    // A yes/no answer to a different FAQ can be misleading when the search
    // words appear only in a side note (e.g. "injury" in collar instructions).
    if (p.heading.endsWith('?') && /^(?:usually,?\s+)?(?:yes|no)\b/i.test(p.text)) {
      const heading = tokens(p.heading);
      if (query.some(t => !heading.includes(t))) return [];
    }
    const weight = matched.reduce((sum, t) => sum + (weights.get(t) ?? 0), 0);
    const score = weight + query.filter(t => tokens(`${p.heading} ${p.section}`).includes(t)).length * 1.5 + query.filter(t => title.includes(t)).length * 0.3 + (p.path === '/contact' ? 0.8 : 0) + (p.heading.toLowerCase().startsWith('what is') ? 0.5 : 0);
    return [{ p, score }];
  }).sort((a, b) => b.score - a.score);
  const seen = new Set<string>();
  return ranked.filter(({ p, score }) => {
    if (score < (ranked[0]?.score ?? 0) * 0.75) return false;
    if (seen.has(p.text)) return false;
    seen.add(p.text);
    return true;
  }).slice(0, contactOnly ? 1 : 2).map(({ p }) => p);
}
