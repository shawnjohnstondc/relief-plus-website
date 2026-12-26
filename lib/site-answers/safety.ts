// Show a safety message before looking up website passages. This is a small
// set of warning phrases, never a determination that other searches are safe.
// The typing reminder is separate from the emergency alert shown on submission.
const warningPhrases = [
  /\bchest (?:pain|pains|pressure|tightness|heaviness|discomfort|squeezing|hurts?|feels? (?:heavy|tight)|is (?:tight|heavy|hurting))\b/,
  /\b(?:pain|pressure|tightness|heaviness|discomfort|squeezing) (?:in|on|across) (?:\w+ ){0,4}chest\b/,
  /\b(?:short(?:ness)? of breath|short winded|breathless(?:ness)?|trouble (?:breathing|catching (?:my |his |her |their )?breath)|difficulty (?:in )?breathing|difficult(?:y)? to breathe|hard to breathe|struggling to breathe|gasping for (?:air|breath))\b/,
  /\b(?:cant|cannot|can not|couldnt|unable to) (?:breathe|breath|catch (?:my |his |her |their )?breath|get (?:any |enough )?air)\b/,
  /\b(?:heart attack|having a stroke|signs? of (?:a )?stroke|slurred speech|face (?:is )?droop\w*|facial droop\w*|sudden (?:confusion|trouble (?:speaking|walking|seeing)))\b/,
  /\b(?:new|sudden|suddenly)\b.{0,50}\b(?:(?:one|left|right) sided?)\b.{0,30}\b(?:weak\w*|numb\w*)\b/,
  /\b(?:new|sudden|suddenly)\b.{0,15}\b(?:weak\w*|numb\w*)\b.{0,35}\b(?:(?:one|left|right) sided?)\b/,
  /\b(?:not breathing|stopped breathing|unresponsive|unconscious|wont wake up|severe bleeding|bleeding (?:that )?wont stop|throat (?:is )?closing|anaphylaxis)\b/,
  /\b(?:(?:tongue|throat) (?:is |feels? )?(?:getting )?(?:swelling|swollen|swelled)|swollen (?:tongue|throat)|swelling (?:of|in) (?:my |the |his |her |their )?(?:tongue|throat))\b/,
  /\b(?:throat (?:is |feels? )?(?:getting )?(?:tight|tighter|tightening)|(?:barely|hardly) (?:breathe|catch (?:my |his |her |their )?breath)|heavy bleeding|bleeding (?:heavily|a lot|profusely))\b/,
  /\b(?:fainted|passed out|fainting) (?:right |just )?(?:after|following|during) (?:\w+ ){0,4}(?:injections?|shots?|prp|tpi)\b/,
  /\b(?:injections?|shots?|prp|tpi) (?:\w+ ){0,8}(?:fainted|passed out)\b/,
  /\b(?:lost|lose|losing|loss of|no|new|cant|cannot|unable to)\b.{0,35}\b(?:bladder|bowel|bowels)\b.{0,15}\bcontrol\b/,
  /\b(?:lost|lose|losing|loss of|cant|cannot|unable to)\s+control\b.{0,25}\b(?:bladder|bowel|bowels|urine)\b/,
  /\b(?:saddle (?:numbness|anesthesia)|numb\w* (?:in |around )?(?:my |the )?(?:groin|genitals|saddle area|between (?:my |the )?legs))\b/,
];

export function needsEmergencyNotice(question: string): boolean {
  const text = question.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  if (warningPhrases.some(pattern => pattern.test(text))) return true;
  return /\b(?:back|spine|spinal|sciatica|leg pain)\b/.test(text) &&
    /\b(?:wet myself|peed myself|incontinence|bladder (?:control|problems)|bowel (?:control|problems)|(?:loss of|lost) (?:urine|bowel function)|(?:cant|cannot|unable to|trouble|difficulty) (?:pee|urinate|urinating|peeing|emptying (?:my |the )?bladder))\b/.test(text);
}
