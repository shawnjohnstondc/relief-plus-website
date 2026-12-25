// Check common clinic vocabulary on this device. Do not upload a draft, learn
// from it, or drop unfamiliar words (especially plan names and qualifiers).
const phrases = [
  "dry needling", "physical therapy", "laser therapy", "shockwave therapy",
  "spinal decompression", "trigger point", "back pain", "neck pain", "leg pain",
  "lower back pain", "low back pain", "upper back pain", "shoulder pain", "knee pain", "hip pain", "carpal tunnel", "pinched nerve",
  "disc injury", "herniated disc", "bulging disc", "office hours", "first visit",
  "chest pain", "trouble breathing", "shortness of breath", "heart attack",
];
const corrections = new Map<string, string>([
  ...phrases.map((phrase): [string, string] => [phrase.replaceAll(" ", ""), phrase]),
  ["doyou", "do you"], ["doyoudo", "do you do"], ["dobyiu", "do you"],
  ["dobyou", "do you"], ["doyiu", "do you"], ["canyou", "can you"],
  ["whatis", "what is"], ["howmuch", "how much"], ["doyall", "do y'all"],
  ["injruy", "injury"], ["injry", "injury"], ["discinjuries", "disc injuries"],
  ["diskinjury", "disk injury"],
  ["whattime", "what time"], ["whatime", "what time"], ["whattimes", "what times"],
  ["areyall", "are y'all"], ["yallopen", "y'all open"], ["areyou", "are you"],
  ["areyouopen", "are you open"], ["whatday", "what day"], ["whatdays", "what days"],
  ["houres", "hours"], ["hourse", "hours"], ["huors", "hours"], ["housr", "hours"],
  ["opne", "open"], ["opem", "open"], ["opeen", "open"], ["clsoe", "close"],
  ["clsoed", "closed"], ["tommorow", "tomorrow"], ["tomorow", "tomorrow"],
  ["firday", "friday"], ["fridya", "friday"], ["fridy", "friday"], ["frday", "friday"],
  ["sonday", "sunday"], ["tusday", "tuesday"], ["tueday", "tuesday"],
  ["wednsday", "wednesday"], ["wensday", "wednesday"], ["thrusday", "thursday"],
  ["thurday", "thursday"], ["saterday", "saturday"], ["satuday", "saturday"], ["moday", "monday"],
  ["phonenumber", "phone number"], ["newpatient", "new patient"], ["newpatients", "new patients"],
  ["adress", "address"], ["addres", "address"], ["insurence", "insurance"],
]);

const terms = [
  "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
  "needling", "physical", "therapy", "therapist", "chiropractor", "chiropractic",
  "herniated", "herniation", "bulging", "sciatica", "sciatic", "decompression",
  "shockwave", "tendonitis", "arthritis", "bursitis", "shoulder", "cervical",
  "lumbar", "whiplash", "migraine", "headache", "exercise", "rehabilitation",
  "treatment", "appointment", "insurance", "referral", "schedule", "symptoms",
  "weakness", "numbness", "breathing", "pressure", "tingling", "injury",
  "injuries", "adjustment", "evaluation", "consultation",
];
const vocabulary = [...terms, ...phrases.map(phrase => phrase.replaceAll(" ", ""))];
const dictionary = new Set(vocabulary);
// Avoid overriding real words. In particular, keep "infection" and "injection"
// out of fuzzy matching altogether, since a single edit separates them.
const keep = new Set(["needing", "building", "leading", "injures", "injure", "injured",
  "scheduled", "symptom", "tendinitis", "exercised", "exercises", "shoulders"]);

// One insertion, deletion, substitution or transposition. Never guess between
// two equally close terms, or change a short word such as "no", "PT" or "MRI".
function oneEditAway(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) {
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  }
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

function spelling(word: string) {
  const key = word.toLowerCase();
  const exact = corrections.get(key);
  if (exact) return exact;
  if (key.length < 6 || key.length > 24 || dictionary.has(key) || keep.has(key)) return;
  if (key.endsWith("s") && dictionary.has(key.slice(0, -1))) return;
  const candidates = vocabulary.filter(term => term[0] === key[0] && oneEditAway(key, term));
  if (candidates.length === 1) return corrections.get(candidates[0]) ?? candidates[0];
}

export function correctSearchSpelling(question: string) {
  return question.replace(/\b[a-z]+\b/gi, word => {
    const replacement = spelling(word);
    if (!replacement) return word;
    return /^[A-Z]/.test(word) ? replacement[0].toUpperCase() + replacement.slice(1) : replacement;
  });
}
