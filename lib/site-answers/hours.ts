import type { AnswerIndex, Passage } from './search';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dayNames = new Map(days.flatMap(day => {
  const name = day.toLowerCase();
  return [[name, day], [name.slice(0, 3), day]] as const;
}));
dayNames.set('tues', 'Tuesday');
dayNames.set('weds', 'Wednesday');
dayNames.set('thur', 'Thursday');
dayNames.set('thurs', 'Thursday');
dayNames.set('fridya', 'Friday');

const weekly = 'What are your office hours?';
const holiday = 'Are you open on holidays?';
const weekend = 'Are you open on Saturday or Sunday?';
function headingFor(day: string) {
  if (day === 'Friday') return 'Are you open on Friday?';
  if (day === 'Saturday' || day === 'Sunday') return weekend;
  return `What are your ${day} hours?`;
}

// Recognize a complete hours request. Unrecognized words might specify a doctor,
// service, booking request or symptom, even when a day of the week is present.
const hoursWords = new Set(`
  hi hey hello good please pls thanks thank can could would will do does did is are am be i me have
  you your youre yall yalls ya u ur r all guys folks tell know wondering wanted just want need to if
  when what whats which how long early late time times days day hours hrs business office clinic
  relief plus lafayette la location opening open opened opens close closed closes closing stay
  still already usually regular normal currently operating operation there here around out
  about for or and the a on of at in by from with till til until through thru during after before over
  this next every any week weeks weekend weekends weekday weekdays morning mornings afternoon
  afternoons evening evenings night nights noon lunch lunchtime break today tonight tomorrow now
  right holiday holidays pm take taking between go
`.trim().split(/\s+/));

function normalize(question: string) {
  return question.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
    .replace(/\b(?:christmas(?: eve| day)?|xmas|new years?(?: eve| day)?|good friday|easter(?: sunday)?|mardi gras|memorial day|labor day|thanksgiving(?: day)?|independence day|fourth of july|4th of july|july 4(?:th)?|juneteenth|veterans day|mlk day|martin luther king(?: jr)? day|presidents day)\b/g, 'holiday')
    .replace(/\b(?:when|what time) (?:can|should|could|do) i call(?: you| yall| the office)?\b/g, 'office hours')
    .replace(/\b(?:when|what time) can i come by\b/g, 'when are you open')
    .replace(/\b(?:shut|shutting)(?: down)?\b/g, 'close')
    .replace(/\b(?:open (?:up|your doors)|unlock (?:the |your )?doors|start (?:the |your )?day)\b/g, 'open')
    .replace(/\b(?:wrap up|close (?:up|your doors)|lock (?:the |your )?doors|stop working)\b/g, 'close')
    .replace(/\b(?:when|what time) (?:are|is|r) (you|u|yall|the clinic|the office) (?:there|here|in)\b/g, 'when are you open')
    .replace(/\b(?:start |stop )?(?:see|seeing) patients\b/g, 'open')
    .replace(/\b(you|you guys|yall|u|office|clinic) (?:work|working)\b/g, '$1 open')
    .replace(/\b(?:after|before) work\b/g, 'hours')
    .replace(/\b(?:at|by|until|till|til|past|after|before) (?:1[0-2]|[1-9])(?: [0-5][0-9])? ?(?:[ap] ?m)?\b/g, '')
    .replace(/\b(?:office|business|clinic|work|working) (?:schedule|times|days|hours)\b/g, 'office hours')
    .replace(/\b(?:regular|normal|usual) schedule\b/g, 'office hours')
    .replace(/\b(?:(?:come|get|open|be) )?back (?:up )?from lunch\b/g, 'lunch')
    .replace(/\b(?:have|take|taking|break for) (?:a )?lunch\b/g, 'lunch')
    .replace(/\b(?:mornin|morn)\b/g, 'morning')
    .replace(/\b(?:tmrw|tmr|tomorow)\b/g, 'tomorrow')
    .replace(/\s+/g, ' ').trim();
}

export function hoursAnswer(index: AnswerIndex, question: string, now = new Date()): Passage | undefined {
  const text = normalize(question);
  if (/\b(?:an? opening|any opening|how close|close to)\b/.test(text)) return;

  const requested = new Set<string>();
  for (const word of text.split(' ')) {
    const day = dayNames.get(word) ?? dayNames.get(word.replace(/s$/, ''));
    if (day) requested.add(headingFor(day));
    else if (!hoursWords.has(word)) return;
  }

  const faq = (heading: string) => index.chunks.find(p =>
    p.heading === heading && /^\/faq-lafayette\/patient-questions(?:#|$)/.test(p.path));
  if (/\bholidays?\b/.test(text)) return faq(holiday);
  if (/\bweekends?\b/.test(text)) requested.add(weekend);
  if (/\bweekdays?\b/.test(text)) requested.add(weekly);

  const tomorrow = /\btomorrow\b/.test(text);
  const today = /\b(?:today|tonight|now|this (?:morning|afternoon|evening))\b/.test(text);
  if (today || tomorrow) {
    // Advance the local weekday rather than adding 24 hours across a DST change.
    const localDay = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'America/Chicago' }).format(now);
    if (today) requested.add(headingFor(localDay));
    if (tomorrow) requested.add(headingFor(days[(days.indexOf(localDay) + 1) % 7]));
  }

  let heading = requested.size === 1 ? [...requested][0] : weekly;
  if (!requested.size) {
    if (/\b(?:lunch|lunchtime)\b/.test(text)) heading = 'Do you close for lunch?';
    else if (!/\b(?:hours|hrs|times|open(?:s|ed|ing)?|clos(?:e[ds]?|ing)|(?:what|which) days|evenings?|how late are (?:you|yall) there)\b/.test(text)) return;
  }

  const source = faq(heading);
  if (!source) return;
  // A yes/no preface only fits the polarity of its original FAQ. Keep the
  // fact when a patient asks the inverse (e.g. “Are you closed Fridays?”).
  const answer = source.text.startsWith('No. ') ? { ...source, text: source.text.slice(4) } : source;
  if (!today && !tomorrow) return answer;
  const notice = faq(holiday);
  if (!notice) return;
  return {
    ...answer,
    text: `${answer.text}\n\nThese are the regular published hours in Central time. Live opening status is unavailable.\n\n${notice.text}`,
  };
}
