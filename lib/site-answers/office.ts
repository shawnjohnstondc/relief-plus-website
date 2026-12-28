import type { AnswerIndex, Passage } from './search';

// Select a published answer, never infer coverage, a price or an open slot.
// An exact FAQ match and the hours handler take precedence over these patterns.
export function officeAnswer(index: AnswerIndex, question: string): Passage | undefined {
  const q = question.toLowerCase()
    .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
    .replace(/\b(?:yall|you all|you guys|u)\b/g, 'you')
    .replace(/\b(?:appts?|apt|appointments?)\b/g, 'appointment')
    .replace(/\b(?:physical therapy|physiotherapy|p t)\b/g, 'pt')
    .replace(/\b(?:referal|referrals)\b/g, 'referral');
  const has = (pattern: RegExp) => pattern.test(q);
  const faq = (heading: string) => index.chunks.find(p =>
    p.heading === heading && /^\/faq-lafayette\/patient-questions(?:#|$)/.test(p.path));
  const phone = () => faq('What is your phone number?');
  const book = () => faq('How do I make an appointment?');
  const address = () => faq('Where are you located?');
  const pt = has(/\b(?:pt|physical therapist)\b/);
  const chiropractic = has(/\b(?:chiro|chiropract\w*|adjustments?)\b/);
  const first = has(/\b(?:first|1st|initial|new patient)\b/);
  const visit = has(/\b(?:appointment|visits?|sessions?|consultation|eval(?:uation)?|exam)\b/);

  if (has(/\b(?:what (?:can|do|should|shall) i wear|what to wear|how should i dress|clothes to wear)\b/) &&
      !has(/\b(?:brace|collar|boot|support|splint|shoes?)\b/))
    return faq('What should I wear to my visit?');
  if (has(/\b(?:last|latest|first available|earliest available) appointment\b/) ||
      (has(/\b(?:doctor|dr|johnston|saucier|reed|therapist|chiropractor)\b/) &&
       has(/\b(?:hours|schedule|working|today|tomorrow|available|in the office|fridays?|mondays?|tuesdays?|wednesdays?|thursdays?|saturdays?|sundays?)\b/)))
    return faq('When can I see a specific provider?') ?? book();
  if (has(/^(?:can|may|could|should) i call(?: you| the office)?(?: now| today| right now)?$/)) return phone();

  // Send requests for instructions to the published section. Keep questions
  // about access through this search box on the privacy and safety FAQs.
  const notice = (path: string) => index.chunks.find(p => p.path === path);
  const estimate = has(/\bgood faith|\bgfe\b|\b(?:written|uninsured|self pay) estimate\b/);
  if (estimate && has(/\b(?:dispute|overcharged|higher|more than|400)\b/))
    return notice('/good-faith-estimate#dispute');
  if (estimate && has(/\b(?:when|how long|how soon|how many days|deadline|business days|timing)\b/))
    return notice('/good-faith-estimate#timing');
  if (has(/\b(?:hipaa|privacy)\b/) && has(/\b(?:complaints?|violation|report|violated)\b/))
    return notice('/hipaa-notice-of-privacy-practices#complaints');
  if (has(/\b(?:my (?:medical |health )?(?:chart|records)|medical records|health records)\b/) &&
      has(/\b(?:copy|copies|request|obtain|get my|how (?:do|can) i access)\b/) &&
      !has(/\b(?:send|upload|email|fax|here|chat|search|online|through|ask anything|ask relief)\b/))
    return notice('/hipaa-notice-of-privacy-practices#requests');

  // Records and referral routing come before a generic contact lookup.
  if (has(/\b(?:mri|x rays?|xrays?|reports?|imaging|records?|files?|private details|medical information|test results?|scans?)\b/) &&
      has(/\b(?:send|submit|upload|share|e ?mail|text|transfer|post|message|attach|fax)\b/))
    return faq('Can I send my MRI report or records through Ask Anything or email?');
  if (has(/\b(?:my (?:medical )?(?:chart|records|results|treatment plan)|access my records|diagnose me|diagnose online|what is wrong with me|whats wrong with me)\b/))
    return faq('Can Ask Anything tell me what is wrong or see my chart?');
  if (has(/\bfax\b|\b(?:send|submit) (?:my |a |the )?referral\b/)) return faq('Where should my doctor fax a referral?');
  if (has(/\be ?mail\b/)) return faq('What is your email address?');
  if (has(/\b(?:phone number|telephone|office number|contact (?:number|info|information)|number to call|call (?:you|the office|relief plus)|(?:contact|reach) (?:you|the clinic|the office|your office|relief plus)|get (?:in touch|ahold|a hold) (?:with|of) (?:you|the office))\b/) ||
      has(/^(?:(?:what is|whats|can i (?:get|have)) )?(?:(?:your|yalls|the|office|clinic|relief plus|front desk) )*(?:phone|number|contact|contact you|call|call me|call back)$/))
    return phone();
  if (has(/\b(?:old|different|conflicting|wrong|two|moved|move|which|correct)\b/) && has(/\b(?:address(?:es)?|locations?|carencro|lafayette)\b/))
    return faq('I found a different Relief Plus address online. Where should I go?');
  if (has(/\bcarencro\b/) && has(/\b(?:serve|near|located|location|address|are you in|by|close to|office|clinic|where)\b|^carencro$/))
    return faq('Are you in Carencro?');
  if (has(/\b(?:located|directions|street address|zip code|driving directions|where (?:are|is|can i find) (?:you|relief plus|the (?:clinic|office)|your (?:office|clinic|location))|where to find you|where do i go for (?:an?|my) (?:appointment|visit)|how (?:do|can) i get to (?:you|your office|your clinic|the office|the clinic|relief plus)|(?:are you|is relief plus) in lafayette)\b/) ||
      has(/^(?:(?:what is|whats|can i (?:get|have)|give me|where is|please|send me|your|yalls|the|office|physical|clinic|relief plus) )*(?:address|location|map|lafayette|locations)$/))
    return address();

  const dryNeedling = has(/\bdry needl(?:ing|e)\b/);
  if (dryNeedling && has(/\b(?:blood thinners?|pregnant|safe for me|aftercare|sore(?:ness)?|bruising|side effects?|risks?)\b/)) return;

  // Distinguish a doctor's order for therapy from a general coverage question.
  if (has(/\b(?:referral|prescription|order) for therapy\b/)) return faq('Do I need a referral for physical therapy?');
  const referral = has(/\b(?:referral|referred|refer me|prescription|doctors? (?:order|note|script)|order for pt|direct access|self refer|need (?:my |a )?doctor(?:s)? (?:first|to)|doctor before)\b/);
  if (has(/\b(?:va|veterans? community care)\b/) && !pt && (referral || has(/\b(?:authorization|coverage|benefits?|community care|accept|take|use)\b|^va$/)))
    return faq('Do I need a VA referral for chiropractic care through VA Community Care?');
  if (referral && !has(/\b(?:surgery|surgeon|drug|medication|meds|injection|pain pills|prescribe|mri|x ray|specialist)\b/)) {
    if (pt) return faq('Do I need a referral for physical therapy?');
    if (dryNeedling) return faq('Do I need a referral for dry needling?');
    if (chiropractic || has(/\breferral\b|\bself refer\b/)) return faq('Do I need a referral for chiropractic care?');
  }
  if (estimate) return faq('Can I get a good faith estimate?');
  if (has(/\b(?:payment (?:methods?|options?|plans?)|ways? to pay|how (?:do|can) i pay|pay (?:my|a) bill|pay online|forms of payment|credit cards?|debit cards?|hsa|fsa|financing|carecredit|care credit|visa|mastercard|accept cash|take cash|pay (?:with |by )?(?:cash|card))\b/))
    return faq('What payment methods do you accept?') ?? phone();

  const cost = has(/\b(?:prices?|pricing|costs?|fees?|charges?|rates?|how much|pay out of pocket|self pay|cash (?:pay|visit|first|only|discount)|without insurance|no insurance|uninsured)\b|^cash$/);
  const insurance = has(/\b(?:insurance|insurances|insured|plans?|network|coverage|benefits?|medicare|covered|cover|covers|carrier|copay|deductible|in network)\b/);
  const otherService = has(/\b(?:mri|x rays?|xrays?|imaging|scans?|prp|platelet rich plasma|ozone|injections?|shock ?wave|eswt|decompression|regenerative|cellular|massage)\b/);
  const service = pt || chiropractic || dryNeedling || otherService || has(/\b(?:therapy|laser|physical rehab|treatments?|services?)\b/);
  if (has(/\b(?:cover(?:ed|age|s)?|insurance (?:pay|pays)|pay for|(?:take|accept|use|bill) (?:my |our )?insurance)\b/) && service && insurance)
    return faq('Does insurance cover every treatment?');
  if (cost && !has(/\bhow much (?:water|pain|exercise|weight|time|sleep|walking|rest|ice|activity|pressure|longer|should i|can i|do i need|can you lift)\b/)) {
    if (pt) return faq('What does a physical therapy evaluation cost?');
    // Chiropractic prices are not estimates for imaging or other procedures.
    if (otherService) return faq('How do I get a price for a service that isn’t listed?');
    if (has(/\blaser\b/)) return faq('How much does Class IV laser therapy cost?');
    if (dryNeedling) return faq('How much does dry needling cost at Relief Plus?');
    if (chiropractic || (!service && (first || has(/\b(?:cash|self pay|follow up|without insurance|no insurance|uninsured|out of pocket)\b/))))
      return index.chunks.find(p => p.path === '/#first-visit-cost') ?? faq('How much does a visit cost?');
    if (service) return faq('How do I get a price for a service that isn’t listed?');
    if (visit || has(/\b(?:prices?|pricing|costs?|fees?|rates?|charges?|how much do you charge)\b|^how much$/))
      return faq('How much does a visit cost?');
  }

  // Only named plans with published FAQs, plus truly generic insurance queries.
  // In particular, never strip an unknown insurer out of "Do you take X insurance?"
  if (has(/\b(?:accept|take|taking|network|insurance|work with|bill|use|participate|coverage|covered|patients? with)\b/) || q.split(' ').length <= 5) {
    if (has(/\b(?:bcbs(?:la)?|blue ?cross|blue ?shield|louisiana blue)\b/) && !has(/\bmri\b/)) return faq('Do you accept Blue Cross and Blue Shield?');
    if (has(/\b(?:uhc|united ?health ?care)\b/)) return faq('Do you accept UnitedHealthcare?');
    if (has(/\bhealthy blue\b/)) return faq('Do you accept Healthy Blue?');
    if (has(/\bverity\b/)) return faq('Do you accept Verity?');
    if (has(/\bmedicare\b/)) return faq('Do you accept Medicare?');
  }
  if (insurance && !has(/\b(?:payment|treatment plan|care plan|exercise plan|plan of care)\b/)) {
    const remaining = q.replace(/\b(?:does|do|are|is|can|will|please|i|my|we|you|your|yalls|any|a|the|at|with|in|out|of|what|whats|which|how|all|types?|kinds?|relief|plus|office|clinic|accept(?:s|ed)?|take|taking|use|work|bill|file|verify|check|participate|insurances?|plans?|network|coverage|benefits?|carriers?|copay|deductible)\b/g, '').trim();
    if (!remaining) return faq('Which insurance plans do you accept?');
  }
  if (has(/\b(?:what to bring|bring (?:to|with|for|my|anything)|what (?:do|should|must|can) i (?:need to )?bring|paperwork|intake forms?|patient forms?|fill out forms?)\b/))
    return index.chunks.find(p => p.path === '/new-patients#what-to-bring') ?? faq('What should I bring to my first visit?');
  if (has(/\b(?:x rays?|xrays?|mri|imaging)\b/) && has(/\b(?:before|prior to|first visit|to start)\b/) &&
      !has(/\b(?:surgery|injection|epidural|neck)\b/)) return faq('Do I need X-rays or an MRI before treatment?');
  if (has(/\b(?:how many (?:visits|sessions|treatments|appointment|times (?:do|will) i (?:need to |have to )?come)|how often (?:will|do|should) i (?:need to come|have to come|come|visit)|number of visits)\b/))
    return faq('How many visits will I need?');
  if (has(/\b(?:adjust\w*|crack\w*)\b/) && has(/\b(?:(?:every|each) (?:visit|appointment|time)|always)\b/)) return faq('Will I be adjusted at every visit?');
  const duration = has(/\b(?:how long|duration|length|minutes|time should i (?:plan|allow))\b/);
  if (dryNeedling && !has(/\b(?:book|schedule|make|change|cancel|reschedule|after|before|until)\b/)) {
    if ((visit && duration) || has(/^(?:how (?:long|much time|many minutes) does dry needling (?:(?:usually|typically) )?take|dry needling duration)$/))
      return faq('How long does a dry needling appointment take?');
    if (!insurance && ((first && visit) || has(/\bnew patients?\b/))) return faq('Can I get dry needling on my first visit?');
  }
  if ((first || has(/\bsame day\b/)) && has(/\b(?:adjust\w*|crack\w*|(?:be|get) treated|treat me|start (?:care|treatment)|receive treatment)\b/))
    return faq('Do you adjust on the first visit?');
  if (visit && duration)
    return faq('How long does a visit take?') ?? phone();
  if ((first && visit && !has(/\b(?:book|schedule|make|change|cancel|reschedule)\b/)) ||
      has(/\b(?:what (?:happens|to expect) (?:when i|at my|on my)|first time (?:here|there|patient|i come|i visit)|first time coming)\b/))
    return faq('What happens at my first visit?');
  if (pt && chiropractic && has(/\b(?:both|together|and|combine|same day)\b/))
    return faq('Can I have chiropractic and physical therapy together?');

  if (has(/\b(?:cancel|cancellation|reschedule|re schedule|(?:change|move|switch) (?:my|an?|the) (?:appointment|visit)|running late|missed my appointment)\b/))
    return faq('How do I cancel or reschedule an appointment?') ?? book();
  if (has(/\b(?:confirm|verify|check|when is|whens|what time is|do i have|look up|find|see|show) (?:my |an |our |me my )?(?:next |upcoming |scheduled )?appointment\b|\bmy appointment (?:time|date|today|tomorrow)\b/))
    return faq('How do I confirm an existing appointment?') ?? phone();
  if ((has(/\bwalk ?ins?\b/) && (!has(/\b(?:pain|hurt|hurts|boot|shoes?|legs?|knee|feet|stairs|walking)\b/) || has(/\bwalk ?ins? for\b/))) ||
      has(/\b(?:without (?:an |a )?appointment|(?:do i|would i|will i|do we|do you) (?:need|require) (?:an |a )?appointment|just (?:come|stop|drop) (?:by|in)|appointment required|do i (?:have|need) to call first)\b/))
    return faq('Do you take walk-ins?');
  if (has(/\b(?:online|on (?:your|the|this) website|through (?:your|the|this) (?:site|website))\b/) &&
      has(/\b(?:book\w*|schedul\w*|appointment|sign up)\b/)) return faq('Can I book online?');
  const booking = has(/\b(?:slots?|openings?|see me|fit me in|come in|get (?:me )?in|be seen|squeeze me in|availability|book(?:ing)?|schedule|scheduling)\b/);
  if (has(/^(?:can|could) i (?:come in|be seen) for /) && !has(/\b(?:today|tomorrow|now|morning|afternoon|week|appointment|asap)\b/)) return;
  if (has(/\b(?:same day|today|right now|right away|this (?:morning|afternoon)|asap|immediately|squeeze me in)\b/) &&
      (booking || has(/\b(?:appointment|available|get (?:an adjustment|adjusted))\b/)))
    return faq('Can I get a same-day appointment?');
  if (has(/\b(?:new patients?|new clients?|become a patient|first time scheduling)\b/))
    return faq('Are you accepting new patients?') ?? book();
  if (has(/\b(?:book(?:ing)?|schedule (?:me|an?|my|the|your|pt|chiropractic|appointment)|scheduling|(?:make|get|need|request|taking) (?:an? |my )?appointment|openings?|appointment slots?|next available|availability|available appointment|earliest appointment|see the chiropractor|need to see (?:the|a) doctor|how (?:can|do) i get (?:seen|started))\b/) ||
      (booking && has(/\b(?:can (?:i|you)|need to|how (?:do|soon)|when|could (?:i|you)|any slots?)\b/)) ||
      ((booking || has(/\bappointment\b/)) && has(/\b(?:morning|afternoon|tomorrow|next week|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/)) ||
      has(/^(?:appointment|schedule|how to schedule)$/))
    return book();

  if (has(/\b(?:who|whos|name|meet|which doctor)\b/) || has(/^(?:dr )?(?:(?:shawn (?:d )?)?johnston|(?:ashton )?reed|(?:jeanne )?saucier)$/)) {
    if (has(/\b(?:saucier|jeanne|physical therapist|pt)\b/)) return faq('Who is your physical therapist?');
    if (has(/\b(?:reed|ashton|medical oversight|medical doctor|regenerative medicine)\b/)) return faq('What is Dr. Reed’s role?');
    if (chiropractic || has(/\b(?:johnston|shawn|adjusts|adjust)\b/)) return faq('Who is the chiropractor at Relief Plus?');
    if (has(/\b(?:team|doctors?|providers?|will i see|staff|treats me)\b/))
      return index.chunks.find(p => p.path === '/faq-lafayette' && p.heading === 'What are the providers’ roles?') ?? faq('Will I see all three providers?');
  }
  return undefined;
}
