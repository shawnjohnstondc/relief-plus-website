import {
  adjustmentOnlyPrice, chiropracticCostAnswer, chiropracticCostQuestion,
  firstVisitPrice, insuranceCostNote, standardFollowUpPrice,
} from "./visit-pricing";
import { exerciseResponseAnswer } from "./patient-care-answers";
import { chiropracticReferralGuidance, patientPhysicalTherapyReferralGuidance } from "./referral-guidance";
export type PillarLink = {
  title: string;
  description: string;
  href: string;
};

type ContentItem = {
  title: string;
  description: string;
};

type FaqItem = {
  question: string;
  searchAliases?: string[];
  answer: string;
};

export type EducationSection = {
  navigationTitle?: string;
  id?: string;
  eyebrow: string;
  title: string;
  paragraphs?: string[];
  items?: ContentItem[];
  sources?: Array<{ label: string; href: string }>;
};

export type PillarPageData = {
  path: `/${string}`;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  heroDescription: string;
  bookingGuidance?: string;
  visitDetails?: {
    heading: string;
    rates?: { name: string; price: number }[];
    note: string;
  };
  heroPoints: string[];
  overviewTitle: string;
  overviewParagraphs: string[];
  /** Standalone definition for the FAQ when the page opens with a patient example. */
  definitionParagraphs?: string[];
  serviceTitle: string;
  serviceSteps: ContentItem[];
  whoTitle: string;
  whoDescription: string;
  considerations: ContentItem[];
  conditionsDescription: string;
  conditions: Array<{ title: string; href: string }>;
  approachDescription: string;
  relatedServices: PillarLink[];
  carePillars?: PillarLink[];
  educationNavigationLabel?: string;
  faqs: FaqItem[];
  ctaTitle: string;
  ctaDescription: string;
  educationSections?: EducationSection[];
  pageSources?: Array<{ label: string; href: string; note: string }>;
  sourcesEyebrow?: string;
  sourcesTitle?: string;
  featureImage?: {
    src: `/${string}`;
    alt: string;
    caption?: string;
    objectPosition?: string;
  };
  provider?: {
    name: string;
    href: `/${string}`;
    description: string;
  };
  answerBlock?: {
    title?: string;
    supportedTitle: string;
    supportedText: string;
    limitsTitle: string;
    limitsText: string;
  };
  showClinicalStandardsLink?: boolean;
};

export const chiropracticPage: PillarPageData = {
  bookingGuidance: chiropracticReferralGuidance,
  path: "/chiropractic-adjustments-lafayette",
  breadcrumbLabel: "Chiropractic Adjustments",
  eyebrow: "Shawn D. Johnston, D.C.",
  h1: "Chiropractic adjustments in Lafayette, LA",
  seoTitle: "Chiropractic Adjustments in Lafayette, LA",
  seoDescription:
    `Chiropractic care in Lafayette, LA with Dr. Shawn Johnston. Cash prices are $${firstVisitPrice} for the first visit, $${standardFollowUpPrice} for a standard follow-up and $${adjustmentOnlyPrice} for an adjustment only.`,
  heroDescription:
    "Dr. Shawn Johnston has practiced chiropractic in Lafayette since 2008. He’ll examine you and explain your options. Treatment can start at your first visit if it’s safe, appropriate and you agree.",
  visitDetails: {
    heading: "Chiropractic cash prices",
    rates: [
      { name: "First visit", price: firstVisitPrice },
      { name: "Standard follow-up", price: standardFollowUpPrice },
      { name: "Adjustment only", price: adjustmentOnlyPrice },
    ],
    note: `${insuranceCostNote} When scheduling, ask how much time to allow for your exam.`,
  },
  provider: {
    name: "Dr. Shawn Johnston",
    href: "/dr-shawn-johnston-dc",
    description: "Shawn D. Johnston, D.C., founded Relief Plus in 2014. He checks how your joints move and discusses which activities you want to get back to before you decide on care.",
  },
  heroPoints: [
    "Musculoskeletal examination before treatment decisions",
    "Specific care selected for the individual patient",
    "Movement and function considered alongside symptoms",
  ],
  featureImage: {
    src: "/dr-shawn-johnston-adustment.PNG",
    alt: "Dr. Shawn Johnston providing a seated neck adjustment at Relief Plus",
    caption: "Chiropractic care is selected and adapted to the individual patient after an appropriate examination.",
  },
  overviewTitle: "Chiropractic is a primary pillar of musculoskeletal care.",
  overviewParagraphs: [
    "Pain and stiffness can have several causes. Dr. Johnston asks how symptoms began and what changes them, then examines your joint movement and the activities that are difficult for you.",
    "When appropriate, an adjustment uses a controlled movement at a joint to help with restricted motion. It may be one part of care alongside exercise or physical therapy. Your findings and preferences guide the choice.",
  ],
  serviceTitle: "What chiropractic care involves.",
  serviceSteps: [
    {
      title: "Examination",
      description:
        "Care begins by discussing symptoms, health history, movement limitations, and goals, followed by an appropriate musculoskeletal examination.",
    },
    {
      title: "Individualized adjustments",
      description:
        "A chiropractic adjustment is a controlled movement applied to a joint. Technique and treatment selection depend on the examination and patient needs.",
    },
    {
      title: "Functional progression",
      description:
        "The plan may include movement guidance, exercise, rehabilitation, or another service when those options may contribute to recovery and function.",
    },
  ],
  whoTitle: "Who may be evaluated for chiropractic care?",
  whoDescription:
    "Chiropractic care may be considered for a range of musculoskeletal concerns. An evaluation helps determine whether it is appropriate and whether another service or referral should be part of the plan.",
  considerations: [
    { title: "Pain or stiffness", description: "Symptoms involving the spine, joints, or surrounding muscles." },
    { title: "Restricted movement", description: "Difficulty moving comfortably during work, exercise, or daily life." },
    { title: "Recent injury", description: "Musculoskeletal symptoms following an accident, sport, or work activity." },
    { title: "Recurring limitations", description: "Problems that continue to interfere with function or quality of life." },
  ],
  conditionsDescription:
    "These pages represent common concerns evaluated at Relief Plus. A condition name alone does not determine whether an adjustment or any particular treatment is appropriate.",
  conditions: [
    { title: "Neck Pain", href: "/neck-pain-lafayette" },
    { title: "Back Pain", href: "/back-pain-lafayette" },
    { title: "Sciatica", href: "/sciatica-treatment-lafayette" },
    { title: "Headaches", href: "/headache-treatment-lafayette" },
    { title: "Herniated Disc", href: "/herniated-disc-lafayette" },
    { title: "Pinched Nerve", href: "/pinched-nerve-lafayette" },
    { title: "Car Accident Injuries", href: "/car-accident-injuries-lafayette" },
    { title: "Work Injuries", href: "/work-injury-lafayette" },
  ],
  approachDescription:
    "Chiropractic stands alongside physical therapy and regenerative medicine at Relief Plus. Depending on the examination and goals, one pillar may lead the plan or multiple services may work together over time.",
  relatedServices: [
    {
      title: "Meet Dr. Johnston",
      description: "Learn about the Relief Plus founder’s background and approach to chiropractic care.",
      href: "/dr-shawn-johnston-dc",
    },
    {
      title: "Physical Therapy",
      description: "Progressive rehabilitation focused on mobility, strength, and function.",
      href: "/physical-therapy-lafayette",
    },
    {
      title: "Dry Needling",
      description: "A targeted option that may be considered for certain muscular concerns.",
      href: "/dry-needling-lafayette",
    },
    {
      title: "Shockwave Therapy",
      description: "An advanced treatment option evaluated for selected soft-tissue conditions.",
      href: "/shockwave-therapy-lafayette",
    },
  ],
  faqs: [
    { question: chiropracticCostQuestion, answer: chiropracticCostAnswer },
    { question: "Do I need a referral for chiropractic care?", answer: chiropracticReferralGuidance },
    {
      question: "Does every chiropractic visit include an adjustment?",
      answer: "No. Treatment decisions depend on the examination, current symptoms, health history, goals, and whether an adjustment is clinically appropriate.",
    },
    {
      question: "How many visits will I need?",
      answer: "The appropriate frequency and duration vary by condition, response, functional goals, and other individual factors. The plan should be reviewed as care progresses.",
    },
    {
      question: "Can chiropractic work with physical therapy?",
      answer: "Yes, when appropriate. Chiropractic may address joint motion while physical therapy develops mobility, strength, control, and a progressive return to activity.",
    },
  ],
  ctaTitle: "Start with a thoughtful chiropractic evaluation.",
  ctaDescription:
    "Call Relief Plus to discuss an appointment for chiropractic care in Lafayette and the surrounding Acadiana community.",
};

export const physicalTherapyPage: PillarPageData = {
  bookingGuidance: patientPhysicalTherapyReferralGuidance,
  visitDetails: {
    heading: "Your first physical therapy visit",
    note: "Jeanne Saucier, PT, has worked in physical therapy since 1993. She’ll check your movement and strength and help you choose a starting point. Ask how long the evaluation takes, what it costs and whether treatment that day costs extra.",
  },
  path: "/physical-therapy-lafayette",
  breadcrumbLabel: "Physical Therapy",
  eyebrow: "Jeanne Saucier, PT",
  h1: "Physical therapy in Lafayette, LA",
  seoTitle: "Physical Therapy in Lafayette, LA",
  seoDescription:
    "See Jeanne Saucier, PT, in Lafayette, LA for back, neck, shoulder or knee pain and sports injuries. Learn what to expect and when you need a referral.",
  heroDescription:
    "Does your knee hurt on stairs, or does shoulder pain make it hard to reach overhead? At Relief Plus, Jeanne Saucier, PT, starts with the activity you want to get back to and builds a plan around it.",
  heroPoints: [
    "Bring an example of a movement that bothers you.",
    "Ask which exercises you can practice at home.",
    "Decide with Jeanne how you’ll measure progress.",
  ],
  featureImage: {
    src: "/physical-therapy-reformer-relief-plus.png",
    alt: "Patient performing a controlled reformer exercise at Relief Plus",
    caption: "Rehabilitation can progress mobility, strength, control, and confidence around the activities that matter.",
  },
  overviewTitle: "How can physical therapy help with back or neck pain?",
  definitionParagraphs: [
    "Physical therapy starts with a practical question: what do you want to do that is difficult right now? Your assessment may look at movement, strength, balance, and endurance to find a useful starting point.",
    "Your plan may include guided exercises, movement practice, education, and hands-on care. We adjust the challenge as your strength, comfort, and confidence change.",
  ],
  overviewParagraphs: [
    "If your back starts hurting halfway through a drive, tell Jeanne how long you can sit and whether a break helps. If turning your head hurts, describe when you notice it most, such as checking your blind spot.",
    "Jeanne can check how you move, test your strength and help you find a starting point for exercise. You can track changes in everyday terms, like how far you can travel before you need to stop.",
  ],
  serviceTitle: "What happens at your first physical therapy visit?",
  serviceSteps: [
    {
      title: "Talk through your goals",
      description: "Tell Jeanne when the problem started, what makes it better or worse and which tasks you miss most at home, at work or in your sport.",
    },
    {
      title: "Check your movement",
      description: "Depending on your symptoms, Jeanne may check your balance, strength and range of motion or watch how you walk, reach or get up from a chair.",
    },
    {
      title: "Make a plan together",
      description: "Your plan may include guided exercises, hands-on care and activities to practice between visits. Ask what to do if a movement hurts.",
    },
  ],
  whoTitle: "When should you ask about physical therapy?",
  whoDescription:
    "An evaluation can help you understand what is limiting a movement and which activities to work on first. Here are a few examples you can bring up when you call.",
  considerations: [
    { title: "Shoulder pain", description: "You have trouble washing your hair or lifting a plate into a cabinet." },
    { title: "Knee or hip pain", description: "You avoid stairs or need help getting out of a low chair." },
    { title: "Sports injuries", description: "Walking feels comfortable again, but you’re unsure when to try running or changing direction." },
    { title: "Work injuries", description: "You can lift a light bag at home but struggle with the repeated lifting your job requires." },
  ],
  conditionsDescription:
    "Choose the problem closest to yours to learn what an evaluation may involve and when to seek medical care.",
  conditions: [
    { title: "Sports Injuries", href: "/sports-injuries-lafayette" },
    { title: "Shoulder Pain", href: "/shoulder-pain-lafayette" },
    { title: "Knee Pain", href: "/knee-pain-lafayette" },
    { title: "Hip Pain", href: "/hip-pain-lafayette" },
    { title: "Back Pain", href: "/back-pain-lafayette" },
    { title: "Neck Pain", href: "/neck-pain-lafayette" },
    { title: "Tendonitis", href: "/tendonitis-treatment-lafayette" },
    { title: "Work Injuries", href: "/work-injury-lafayette" },
    { title: "Car Accident Injuries", href: "/car-accident-injuries-lafayette" },
  ],
  approachDescription:
    "You can see Jeanne for physical therapy on its own. If another type of care might help, you can discuss why, what it involves and whether you want to include it.",
  relatedServices: [
    { title: "Leg pain when walking that eases with sitting", href: "/blog/leg-pain-walking-spinal-stenosis", description: "How posture and rest can help you describe symptoms, and when circulation needs checking." },
    { title: "Achilles Pain: What to Do Next", href: "/blog/achilles-pain-back-of-heel", description: "Understand heel-pain warning signs and how assessment guides tendon rehabilitation." },
    {
      title: "Ankle Sprain: When to Get Checked",
      href: "/blog/ankle-sprain-when-to-get-checked",
      description: "Read about warning signs, supported movement, and progressive return to activity after an ankle injury.",
    },
    {
      title: "Meet Jeanne Saucier, PT",
      description: "Physical therapy at Relief Plus is provided by Jeanne Saucier, PT. Learn about her education, clinical background, and approach to progressive rehabilitation.",
      href: "/jeanne-saucier-pt",
    },
    {
      title: "Chiropractic Care",
      description: "Musculoskeletal care focused on joint motion, movement, and function.",
      href: "/chiropractic-adjustments-lafayette",
    },
    {
      title: "Dry Needling",
      description: "A targeted option that may complement rehabilitation for selected muscular concerns.",
      href: "/dry-needling-lafayette",
    },
    {
      title: "Class IV Laser Therapy",
      description: "An advanced modality considered in context with the broader recovery plan.",
      href: "/class-iv-laser-therapy-lafayette",
    },
  ],
  faqs: [
    { question: "Should I keep doing a PT exercise if it hurts?", answer: exerciseResponseAnswer },
    {
      question: "Can a physical therapist check my balance?",
      searchAliases: ["balance tests", "balance testing", "do you do balance tests", "balance tests in Lafayette", "can PT check my balance"],
      answer: "Yes. Tell Jeanne if you feel unsteady when you turn, walk or get up from a chair. During a physical therapy evaluation, she may watch you do those movements and check your strength and balance. Sudden loss of balance or sudden trouble walking can be a sign of stroke. Call 911 right away if that happens.",
    },
    { question: "Do I need a referral for physical therapy?", answer: patientPhysicalTherapyReferralGuidance },
    {
      question: "What should I bring to my first PT appointment?",
      answer: "Bring a list of medicines and any referral or instructions you received. Wear clothes you can move in. It helps to write down when symptoms started and one activity you want to work on.",
    },
    {
      question: "How much will a physical therapy evaluation cost?",
      answer: "Call 337-565-4200 and ask for an estimate for a physical therapy evaluation. Tell us whether you plan to use insurance or pay directly so we can explain what is included and what you may owe.",
    },
    {
      question: "Can physical therapy and chiropractic be used together?",
      answer: "They can be coordinated when appropriate. The decision depends on the condition, examination findings, response to care, and the needs of the individual patient.",
    },
  ],
  ctaTitle: "Schedule a physical therapy evaluation.",
  ctaDescription:
    "Call our Lafayette clinic and tell us what you’re having trouble doing. We can help you check referral requirements and plan your first visit.",
  pageSources: [{
    label: "Preparing for Your Visit with a Physical Therapist",
    href: "https://www.choosept.com/why-physical-therapy/prepare",
    note: "The American Physical Therapy Association explains what to bring and what your therapist may check at the first visit.",
  }, {
    label: "Physical Therapy Guide to Balance Problems",
    href: "https://www.choosept.com/guide/physical-therapy-guide-balance-problems",
    note: "Learn how physical therapists check balance and plan care around everyday activities.",
  }, {
    label: "Signs and Symptoms of Stroke",
    href: "https://www.cdc.gov/stroke/signs-symptoms/index.html",
    note: "The CDC lists sudden problems with walking or balance among the warning signs of a stroke.",
  }],
};

export const regenerativePage: PillarPageData = {
  path: "/regenerative-cellular-therapy-lafayette",
  visitDetails: {
    heading: "Planning a consultation",
    note: "Start with a review of your diagnosis and the care you’ve already tried. When scheduling, confirm who will see you, how long the consultation takes and what it costs. Ask for a separate estimate for any proposed procedure.",
  },
  breadcrumbLabel: "Regenerative Cellular Therapy",
  eyebrow: "Medical oversight",
  h1: "Regenerative medicine in Lafayette, LA",
  seoTitle: "Regenerative Cellular Therapy in Lafayette, LA",
  seoDescription:
    "Considering a regenerative treatment in Lafayette, LA? Compare PRP and cellular therapies, what the evidence shows, risks and alternatives to discuss.",
  heroDescription:
    "Ashton Reed, MD, oversees this care. Ask what an injection contains, what evidence supports it for your condition and what risks it carries.",
  heroPoints: [
    "Advanced options evaluated for a defined musculoskeletal need",
    "Evidence and product details translated into a clear patient discussion",
    "Treatment coordinated with movement and rehabilitation when appropriate",
  ],
  featureImage: {
    src: "/ozone-therapy-preparation-relief-plus.png",
    alt: "Ozone generator with a sterile drape and prepared clinical supplies at Relief Plus",
    caption: "Advanced options begin with careful preparation, a defined clinical purpose, and an informed patient discussion.",
  },
  overviewTitle: "Advanced options can add value when the science, product, and patient align.",
  overviewParagraphs: [
    "Regenerative medicine covers several different treatments being studied for muscle, tendon, and joint problems. The name alone does not tell you whether a treatment works or is appropriate. Evidence must match the exact product and condition.",
    "We start by asking how long you have had the problem, what you have tried, and what you want to do more comfortably. Your examination helps guide a discussion of treatment, rehabilitation, and alternatives. You can ask questions before making a decision.",
  ],
  serviceTitle: "How regenerative options are considered.",
  serviceSteps: [
    {
      title: "Clinical assessment",
      description: "The process begins by evaluating the condition, symptoms, function, relevant history, prior care, and the goals that matter to the patient.",
    },
    {
      title: "Candidacy discussion",
      description: "Potential benefits, limitations, alternatives, and clinical appropriateness should be discussed before any treatment decision is made.",
    },
    {
      title: "Coordinated recovery",
      description: "When appropriate, an advanced option may be coordinated with rehabilitation, activity guidance, or another part of the broader care plan.",
    },
  ],
  whoTitle: "The best advanced-care decisions start with thoughtful candidacy.",
  whoDescription:
    "A regenerative consultation does not assume that treatment will be recommended. Candidacy depends on examination findings, the condition, health considerations, goals, and reasonable alternatives.",
  considerations: [
    { title: "The condition", description: "The tissue, joint, or musculoskeletal problem under evaluation." },
    { title: "Prior care", description: "What has already been tried and how the condition responded." },
    { title: "Functional goals", description: "The activities and quality-of-life priorities guiding the decision." },
    { title: "Clinical appropriateness", description: "Whether an option reasonably fits the patient and the overall plan." },
  ],
  conditionsDescription:
    "Advanced treatment options may be discussed for selected joint or soft-tissue concerns, but a linked condition does not establish candidacy or imply that regenerative care will be recommended.",
  conditions: [
    { title: "Shoulder Pain", href: "/shoulder-pain-lafayette" },
    { title: "Knee Pain", href: "/knee-pain-lafayette" },
    { title: "Hip Pain", href: "/hip-pain-lafayette" },
    { title: "Tendonitis", href: "/tendonitis-treatment-lafayette" },
  ],
  approachDescription:
    "Regenerative medicine does not replace a complete musculoskeletal approach. Chiropractic care, physical therapy, activity modification, or other options may be more appropriate, or may be coordinated as part of a broader plan.",
  relatedServices: [
    {
      title: "Meet Dr. Reed",
      description: "Learn about physician oversight and medical decision-making in the regenerative medicine program.",
      href: "/dr-ashton-reed-md",
    },
    {
      title: "PRP Therapy",
      description: "A separate advanced treatment page for patients exploring PRP as a possible option.",
      href: "/prp-therapy-lafayette",
    },
    {
      title: "Ozone Injection Therapy",
      description: "An injection-based option considered for selected musculoskeletal concerns.",
      href: "/ozone-injection-therapy-lafayette",
    },
    {
      title: "Regenerative Cellular Therapy",
      description: "Patient education about product identity, evidence, regulation, and informed questions.",
      href: "/regenerative-cellular-therapy-lafayette#cellular-therapy",
    },
  ],
  faqs: [
    {
      question: "Is regenerative medicine appropriate for everyone?",
      answer: "No. Candidacy depends on the condition, examination findings, health considerations, goals, prior care, and available alternatives.",
    },
    {
      question: "Does a consultation mean treatment will be recommended?",
      answer: "No. A consultation is an opportunity to evaluate the problem and discuss whether an advanced option, another form of care, or a different next step is most appropriate.",
    },
    {
      question: "Can regenerative medicine be combined with rehabilitation?",
      answer: "Rehabilitation or movement guidance may be part of the broader plan when clinically appropriate. The sequence and combination of care depend on individual needs.",
    },
  ],
  ctaTitle: "Begin with a candidacy conversation.",
  ctaDescription:
    "Call Relief Plus to discuss an evaluation and whether a regenerative medicine consultation may be an appropriate next step.",
};
