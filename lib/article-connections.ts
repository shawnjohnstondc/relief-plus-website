import { blogPostsBySlug } from "./blog-posts";

// Keep long, established URLs independent of article order, headlines and publication dates.
const slugs = {
  needlingExperience: "what-40000-dry-needling-visits-taught-me",
  walkingPain: "leg-pain-walking-spinal-stenosis",
  ankleStability: "ankle-keeps-giving-way-after-sprain",
  meniscus: "shockwave-therapy-meniscus-tear",
  squirrelHunting: "neck-pain-after-squirrel-hunting",
  neckCollar: "cervical-collar-herniated-disc",
  neckMRI: "when-to-get-mri-neck-pain",
  roadTrip: "sciatica-road-trip-driving",
  backMRI: "when-back-pain-needs-mri",
  backMovement: "back-pain-better-with-movement",
  golfBackNine: "lower-back-pain-back-nine-golf",
  achilles: "achilles-pain-back-of-heel",
  ankleSprain: "ankle-sprain-when-to-get-checked",
  thoracicOutlet: "thoracic-outlet-syndrome-acadiana-fiddle-players-painters-hairstylists",
  peripheralNerves: "sciatica-peripheral-nerve-entrapment-hip-leg",
  bowhunting: "bowhunting-shoulder-mechanics-acadiana",
  epidural: "when-does-an-epidural-steroid-injection-work-for-sciatica",
  jawPain: "why-your-jaw-hurts-tmj-pain-guide-for-lafayette-la",
  jawCare: "treating-temporomandibular-joint-dysfunction-with-conservative-care",
  frozenShoulder: "frozen-shoulder-effective-exercises-for-regaining-your-range-of-motion",
  elbowPRP: "discover-the-power-of-prp-therapy-for-tennis-elbow-at-relief-plus",
  elbowNeedling: "dry-needling-a-game-changer-in-treating-tennis-elbow-at-relief-plus-with-dr-shawn-johnston-1",
  morningNeck: "why-your-neck-hurts-when-you-wake-up-lafayette-la-guide",
  nighttimeHands: "why-your-hands-go-numb-at-night-lafayette-la-guide",
  neckHeadache: "headache-relief-in-lafayette-la-when-its-coming-from-your-neck-and-what-actually-helps",
  migraine: "understanding-the-difference-tension-headaches-vs-migraines",
  neckManipulation: "the-safest-approach-to-cervical-spine-manipulation-reducing-risks-and-enhancing-health",
  neckTraction: "cervical-traction-a-path-to-relief-at-relief-plus-chiropractic-clinic",
  kneeOzone: "can-ozone-injections-help-your-knee-osteoarthritis-a-modern-approach-to-pain-management",
  runnersKnee: "shockwave-therapy-and-dry-needling-a-dual-approach-to-treating-runners-knee",
  sittingBack: "why-your-lower-back-hurts-when-sitting-lafayette-la-guide",
  lumbarDisc: "lumbar-disc-pain-why-your-back-isnt-just-tight-and-what-to-do-about-it",
  shoulderBlade: "understanding-scapular-dyskinesis-the-hidden-culprit-behind-shoulder-pain",
  walkingHip: "why-your-hip-hurts-when-you-walk-lafayette-la-guide",
  outerHipPain: "outer-hip-pain-side-sleeping-stretching",
  muscleInjury: "prp-and-dry-needling-complementary-approaches-to-muscle-injury-treatment-at-relief-plus",
  heelNeedling: "the-effectiveness-of-dry-needling-for-plantar-fasciitis-insights-by-dr-shawn-d-johnston-at-relief-plus",
  wristPain: "unraveling-dequervains-syndrome-innovative-treatments-at-relief-plus",
  facetPain: "facet-syndrome-how-chiropractic-adjustments-and-dry-needling-bring-relief",
  backBrace: "when-to-wear-a-back-brace-for-disc-pain-a-balanced-approach",
  liftingElbow: "why-your-elbow-hurts-when-you-lift-lafayette-la-guide",
  nightShoulder: "why-your-shoulder-hurts-when-you-sleep-lafayette-la-guide",
  firstSteps: "why-your-foot-hurts-when-you-first-wake-up-lafayette-la-guide",
  kneeStairs: "why-your-knee-hurts-when-going-up-stairs-lafayette-la-guide",
  delayedPain: "delayed-pain-after-a-car-accident-in-lafayette-la-why-symptoms-show-up-later",
  crashCare: "how-long-after-a-car-accident-should-you-see-a-chiropractor-in-lafayette-la",
  commute: "the-carencro-commute-and-the-industrial-athlete-is-your-job-winning-the-war-on-your-spine",
  standingBack: "why-your-back-hurts-when-you-stand-too-long-lafayette-la-guide",
  lowBackStability: "strengthening-your-foundation-top-three-exercises-for-low-back-stability",
  forefootPain: "understanding-and-managing-mortons-neuroma-a-comprehensive-guide",
  recurringHeadache: "headaches-that-wont-go-away-it-might-not-be-what-you-think",
  pregnancy: "pregnancy-pain-whats-normal-whats-not-and-how-to-find-relief-safely",
  piriformis: "piriformis-syndrome-and-l5-s1-disc-bulge-a-comparative-insight-by-dr-shawn-johnston-at-relief-plus",
  armNumbness: "understanding-arm-numbness-differentiating-causes-by-symptoms",
  radiatingPain: "easing-the-grip-of-disc-bulge-with-radicular-pain-traction-and-adjusting-at-relief-plus",
  musicians: "the-rhythm-of-recovery-why-acadianas-musicians-are-turning-to-chiropractic-care",
  movementVariety: "unlocking-the-bodys-potential-the-science-of-natural-movement",
  mobility: "exploring-the-mobile-stable-complex-by-janda-insights-into-functional-injuries",
  movementExercises: "integrating-developmental-kinesiology-into-everyday-life",
  breathing: "breathing-and-posture-foundations-of-optimal-health",
  combinedCare: "integrating-chiropractic-care-and-physical-therapy-for-comprehensive-pain-management",
  physicalWork: "the-carencro-workers-guide-to-lumbar-health-keeping-acadiana-strong",
  manualTherapy: "the-healing-touch-manual-therapy-techniques-for-soft-tissue-mobilization",
  trunkEndurance: "back-to-basics-core-strengthening-exercises-for-lower-back-pain-relief",
  triggerPoints: "the-strategic-use-of-trigger-point-injections-at-relief-plus",
} as const;

type Guide = keyof typeof slugs;

// A small selection for each service or condition, in addition to existing inline links.
const fromCare: Record<string, Guide[]> = {
  "/chiropractic-adjustments-lafayette": ["neckManipulation", "combinedCare", "manualTherapy"],
  "/physical-therapy-lafayette": ["movementVariety", "movementExercises", "breathing"],
  "/regenerative-cellular-therapy-lafayette": ["elbowPRP", "kneeOzone"],
  "/prp-therapy-lafayette": ["elbowPRP", "muscleInjury"],
  "/ozone-injection-therapy-lafayette": ["kneeOzone"],
  "/trigger-point-injections-lafayette": ["triggerPoints"],
  "/spinal-decompression-lafayette": ["radiatingPain", "trunkEndurance"],
  "/dry-needling-lafayette": ["needlingExperience", "elbowNeedling", "heelNeedling"],
  "/class-iv-laser-therapy-lafayette": ["meniscus"],
  "/shockwave-therapy-lafayette": ["runnersKnee"],
  "/back-pain-lafayette": ["sittingBack", "standingBack", "facetPain"],
  "/neck-pain-lafayette": ["morningNeck", "neckHeadache", "neckTraction"],
  "/sciatica-treatment-lafayette": ["peripheralNerves", "piriformis", "epidural"],
  "/herniated-disc-lafayette": ["lumbarDisc", "backBrace", "radiatingPain"],
  "/pinched-nerve-lafayette": ["armNumbness", "thoracicOutlet", "nighttimeHands"],
  "/knee-osteoarthritis-lafayette": ["kneeOzone"],
  "/rotator-cuff-pain-lafayette": ["shoulderBlade", "bowhunting"],
  "/tmj-treatment-lafayette": ["recurringHeadache"],
  "/frozen-shoulder-lafayette": ["nightShoulder"],
  "/hip-bursitis-lafayette": ["outerHipPain", "walkingHip"],
  "/tennis-elbow-lafayette": ["liftingElbow"],
  "/achilles-tendinopathy-lafayette": ["firstSteps"],
  "/si-joint-pain-lafayette": ["pregnancy", "lowBackStability"],
  "/headache-treatment-lafayette": ["migraine", "recurringHeadache"],
  "/shoulder-pain-lafayette": ["nightShoulder", "shoulderBlade", "frozenShoulder"],
  "/knee-pain-lafayette": ["kneeStairs", "runnersKnee", "meniscus"],
  "/hip-pain-lafayette": ["walkingHip", "piriformis"],
  "/plantar-fasciitis-lafayette": ["firstSteps", "heelNeedling", "forefootPain"],
  "/tendonitis-treatment-lafayette": ["wristPain", "liftingElbow", "achilles"],
  "/car-accident-injuries-lafayette": ["crashCare"],
  "/work-injury-lafayette": ["commute", "physicalWork", "musicians"],
  "/sports-injuries-lafayette": ["ankleStability", "mobility", "golfBackNine"],
};

// Follow-up questions chosen for this particular guide, rather than the newest posts.
const fromGuide: Record<Guide, Guide[]> = {
  needlingExperience: ["heelNeedling", "elbowNeedling", "muscleInjury"],
  walkingPain: ["standingBack", "walkingHip"],
  ankleStability: ["achilles", "mobility"],
  meniscus: ["kneeStairs", "runnersKnee"],
  squirrelHunting: ["bowhunting", "morningNeck"],
  neckCollar: ["neckTraction", "armNumbness"],
  neckMRI: ["armNumbness", "neckManipulation"],
  roadTrip: ["commute", "peripheralNerves"],
  backMRI: ["lumbarDisc", "facetPain"],
  backMovement: ["sittingBack", "standingBack", "golfBackNine"],
  golfBackNine: ["backMovement", "lowBackStability"],
  achilles: ["firstSteps", "heelNeedling"],
  ankleSprain: ["achilles"],
  thoracicOutlet: ["armNumbness", "musicians"],
  peripheralNerves: ["piriformis", "radiatingPain"],
  bowhunting: ["shoulderBlade", "squirrelHunting"],
  epidural: ["radiatingPain", "peripheralNerves"],
  jawPain: ["jawCare", "recurringHeadache"],
  jawCare: ["jawPain", "manualTherapy"],
  frozenShoulder: ["nightShoulder", "shoulderBlade"],
  elbowPRP: ["elbowNeedling", "liftingElbow"],
  elbowNeedling: ["needlingExperience", "elbowPRP", "liftingElbow"],
  morningNeck: ["nighttimeHands", "neckHeadache"],
  nighttimeHands: ["armNumbness", "thoracicOutlet"],
  neckHeadache: ["migraine", "recurringHeadache"],
  migraine: ["recurringHeadache", "neckHeadache"],
  neckManipulation: ["neckMRI", "neckTraction"],
  neckTraction: ["neckCollar", "neckManipulation"],
  kneeOzone: ["kneeStairs", "meniscus"],
  runnersKnee: ["kneeStairs", "meniscus"],
  sittingBack: ["backMovement", "commute"],
  lumbarDisc: ["backMRI", "backBrace"],
  shoulderBlade: ["bowhunting", "mobility"],
  walkingHip: ["outerHipPain", "walkingPain", "pregnancy"],
  outerHipPain: [],
  muscleInjury: ["triggerPoints", "elbowNeedling"],
  heelNeedling: ["firstSteps", "achilles"],
  wristPain: ["liftingElbow", "musicians"],
  facetPain: ["lumbarDisc", "standingBack"],
  backBrace: ["lumbarDisc", "lowBackStability"],
  liftingElbow: ["wristPain", "elbowPRP"],
  nightShoulder: ["frozenShoulder", "shoulderBlade"],
  firstSteps: ["heelNeedling", "forefootPain"],
  kneeStairs: ["runnersKnee", "kneeOzone"],
  delayedPain: ["crashCare"],
  crashCare: ["delayedPain"],
  commute: ["physicalWork", "roadTrip"],
  standingBack: ["walkingPain", "backMovement"],
  lowBackStability: ["trunkEndurance", "breathing"],
  forefootPain: ["firstSteps"],
  recurringHeadache: ["migraine", "jawPain"],
  pregnancy: ["walkingHip", "sittingBack"],
  piriformis: ["peripheralNerves", "walkingHip"],
  armNumbness: ["thoracicOutlet", "nighttimeHands"],
  radiatingPain: ["epidural", "backBrace"],
  musicians: ["thoracicOutlet", "wristPain"],
  movementVariety: ["mobility", "movementExercises"],
  mobility: ["movementVariety", "movementExercises"],
  movementExercises: ["lowBackStability", "breathing"],
  breathing: ["movementVariety", "morningNeck"],
  combinedCare: ["manualTherapy", "neckManipulation"],
  physicalWork: ["commute", "trunkEndurance"],
  manualTherapy: ["combinedCare", "triggerPoints"],
  trunkEndurance: ["physicalWork", "movementExercises"],
  triggerPoints: ["muscleInjury", "manualTherapy"],
};

type ReadingLink = { href: string; title: string; readTime?: string };

// Only add a care link where it complements the existing article and Related care sidebar.
const furtherCare: Partial<Record<Guide, ReadingLink>> = {
  ankleStability: { href: "/sports-injuries-lafayette", title: "Returning to sport after an injury" },
  thoracicOutlet: { href: "/work-injury-lafayette", title: "Care for symptoms during physical work" },
  bowhunting: { href: "/sports-injuries-lafayette", title: "Sports injury assessment" },
  kneeOzone: { href: "/knee-pain-lafayette", title: "Evaluation for knee pain" },
  shoulderBlade: { href: "/sports-injuries-lafayette", title: "Sports injury care" },
  muscleInjury: { href: "/sports-injuries-lafayette", title: "Returning to sport after an injury" },
  wristPain: { href: "/tendonitis-treatment-lafayette", title: "How we evaluate tendon pain" },
  pregnancy: { href: "/si-joint-pain-lafayette", title: "How we assess pain around the SI joint" },
  piriformis: { href: "/hip-pain-lafayette", title: "Hip pain evaluation" },
  mobility: { href: "/sports-injuries-lafayette", title: "Sports injury assessment" },
};

function articleLink(guide: Guide): ReadingLink {
  const post = blogPostsBySlug.get(slugs[guide]);
  if (!post) throw new Error(`Missing patient guide: ${slugs[guide]}`);
  return { href: post.path, title: post.title, readTime: post.readTime };
}

const byPath = new Map<string, readonly ReadingLink[]>();
for (const [path, guides] of Object.entries(fromCare)) {
  byPath.set(path, guides.map(articleLink));
}
for (const guide of Object.keys(slugs) as Guide[]) {
  const links = fromGuide[guide].map(articleLink);
  const care = furtherCare[guide];
  if (care) links.push(care);
  byPath.set(articleLink(guide).href, links);
}

export function relatedReading(path: string): readonly ReadingLink[] {
  return byPath.get(path) ?? [];
}
